import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { CameraMode, LightingMood } from './types';
import { RidingTrack } from './utils/math';
import { CoastalAudioEngine } from './utils/audio';
import { createTextureLibrary } from './textures/pbrFactory';
import { CinematicEnvironment } from './rendering/environment';
import { CinematicPostPipeline } from './rendering/postProcess';
import { CoastalDiorama } from './scene/CoastalDiorama';
import { VintageBicycle } from './entities/Bicycle';
import { HeroPelican } from './entities/Pelican';
import { HarborSeagulls } from './entities/Seagulls';
import { HudController } from './ui/HudController';

/**
 * 轮胎压过海滨石板与木栈道时扬起的细微阳光尘雾粒子池
 */
class TireDustTrail {
  public readonly points: THREE.Points;
  private readonly count = 48;
  private readonly positions: Float32Array;
  private readonly velocities: Float32Array;
  private readonly ages: Float32Array;
  private readonly sizes: Float32Array;
  private spawnIdx = 0;
  private spawnAccum = 0;

  constructor() {
    this.positions = new Float32Array(this.count * 3);
    this.velocities = new Float32Array(this.count * 3);
    this.ages = new Float32Array(this.count).fill(99);
    this.sizes = new Float32Array(this.count);

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(this.sizes, 1));
    geo.setAttribute('aAge', new THREE.BufferAttribute(this.ages, 1));

    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uColor: { value: new THREE.Color('#ead4b0') },
      },
      vertexShader: /* glsl */ `
        attribute float aSize;
        attribute float aAge;
        varying float vLife;
        void main() {
          vLife = clamp(1.0 - aAge / 1.15, 0.0, 1.0);
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = aSize * (1.0 + (1.0 - vLife) * 1.8) * (42.0 / max(-mv.z, 0.5));
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uColor;
        varying float vLife;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          float alpha = smoothstep(0.5, 0.08, d) * vLife * 0.28;
          if (alpha < 0.005) discard;
          gl_FragColor = vec4(uColor, alpha);
        }
      `,
    });

    this.points = new THREE.Points(geo, mat);
    this.points.frustumCulled = false;
  }

  public update(dt: number, wheelWorldPos: THREE.Vector3, backwardDir: THREE.Vector3, speed: number): void {
    this.spawnAccum += dt * speed * 14.0;
    while (this.spawnAccum >= 1.0 && speed > 0.25) {
      this.spawnAccum -= 1.0;
      const i = this.spawnIdx;
      this.spawnIdx = (this.spawnIdx + 1) % this.count;
      this.positions[i * 3] = wheelWorldPos.x + (Math.random() - 0.5) * 0.06;
      this.positions[i * 3 + 1] = wheelWorldPos.y + 0.03 + Math.random() * 0.04;
      this.positions[i * 3 + 2] = wheelWorldPos.z + (Math.random() - 0.5) * 0.06;
      this.velocities[i * 3] = backwardDir.x * 0.28 + (Math.random() - 0.5) * 0.14;
      this.velocities[i * 3 + 1] = 0.16 + Math.random() * 0.18;
      this.velocities[i * 3 + 2] = backwardDir.z * 0.28 + (Math.random() - 0.5) * 0.14;
      this.ages[i] = 0;
      this.sizes[i] = 0.7 + Math.random() * 1.1;
    }

    for (let i = 0; i < this.count; i++) {
      if (this.ages[i] < 1.2) {
        this.ages[i] += dt;
        this.positions[i * 3] += this.velocities[i * 3] * dt;
        this.positions[i * 3 + 1] += this.velocities[i * 3 + 1] * dt;
        this.positions[i * 3 + 2] += this.velocities[i * 3 + 2] * dt;
        this.velocities[i * 3 + 1] *= 0.96;
      }
    }
    this.points.geometry.attributes.position.needsUpdate = true;
    this.points.geometry.attributes.aAge.needsUpdate = true;
    this.points.geometry.attributes.aSize.needsUpdate = true;
  }
}

class PelicanDioramaApp {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene = new THREE.Scene();
  private readonly camera: THREE.PerspectiveCamera;
  private readonly controls: OrbitControls;
  private readonly environment: CinematicEnvironment;
  private readonly post: CinematicPostPipeline;
  private readonly diorama: CoastalDiorama;
  private readonly bicycle: VintageBicycle;
  private readonly pelican: HeroPelican;
  private readonly seagulls: HarborSeagulls;
  private readonly dustTrail = new TireDustTrail();
  private readonly track = new RidingTrack();
  private readonly audio = new CoastalAudioEngine();
  private readonly hud: HudController;

  private readonly isMobile: boolean;
  private isPortrait = false;
  private cameraMode: CameraMode = 'follow';
  private playing = true;
  private slowMo = false;
  private elapsed = 0;
  // 起始放在东南红杉木栈道转入港湾的最佳黄金构图段！
  private trackDistance = 2.6;
  private baseSpeed = 1.62; // 约 9.8 秒优雅绕行 8m×8m 海港一圈

  private readonly camTargetPos = new THREE.Vector3();
  private readonly camTargetLook = new THREE.Vector3();
  private readonly smoothLook = new THREE.Vector3();
  private readonly rearWheelWorld = new THREE.Vector3();
  private readonly backDir = new THREE.Vector3();
  private lastTime = performance.now();

  constructor() {
    const container = document.getElementById('app')!;
    const width = window.innerWidth;
    const height = window.innerHeight;
    this.isMobile =
      /Android|iPhone|iPad|iPod|Mobile|MicroMessenger/i.test(navigator.userAgent) ||
      window.matchMedia('(pointer: coarse)').matches ||
      width < 768;
    this.isPortrait = height > width;

    // 电影级 ACES Filmic 色调映射 + 自适应移动端 GPU 像素比与柔和阴影
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: true,
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, this.isMobile ? 1.5 : 2));
    this.renderer.setSize(width, height);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    container.appendChild(this.renderer.domElement);

    // 桌面 38° 电影定焦；手机竖屏自动拓宽至 50° 保证完整容纳骑行主体与 8m×8m 底座
    this.camera = new THREE.PerspectiveCamera(this.isPortrait ? 50 : 38, width / height, 0.08, 160);
    this.camera.position.set(5.6, 3.6, 5.8);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.06;
    this.controls.enablePan = !this.isMobile; // 手机端禁用平移防止双指把场景拖出画面
    this.controls.rotateSpeed = this.isMobile ? 0.85 : 1.0;
    this.controls.minDistance = 0.75;
    this.controls.maxDistance = 20.0;
    this.controls.maxPolarAngle = Math.PI * 0.495;
    this.controls.target.set(0, 0.75, 0);

    // 首次触控或 4.2 秒后淡出手势提示浮条
    const hintEl = document.getElementById('touch-hint');
    const dismissHint = () => hintEl?.classList.add('fade-out');
    window.setTimeout(dismissHint, 4200);
    this.renderer.domElement.addEventListener('pointerdown', dismissHint, { once: true });

    // 用户拖拽鼠标/单指滑动时自动切到自由漫游视角，不跟镜头抢控制权
    this.controls.addEventListener('start', () => {
      if (this.cameraMode !== 'orbit') {
        this.cameraMode = 'orbit';
        this.hud.setActiveCamera('orbit');
      }
    });

    // 1. 烘焙程序化高清 PBR 贴图库
    const textures = createTextureLibrary();

    // 2. 物理天空、太阳轮廓光、PMREM HDRI 环境反射
    this.environment = new CinematicEnvironment(this.scene, this.renderer, this.isMobile);

    // 3. 精确 8m×8m 海滨栈道微缩世界 + GLSL 浅海水体
    this.diorama = new CoastalDiorama(textures, this.track);
    this.scene.add(this.diorama.group);

    // 4. 博物馆级复古巡航自行车 + 骑乘主角鹈鹕
    this.bicycle = new VintageBicycle(textures);
    this.pelican = new HeroPelican(textures);
    this.bicycle.leanPivot.add(this.pelican.group);
    this.scene.add(this.bicycle.root);

    // 5. 高空海鸥与长椅互动海鸥 + 轮胎微尘
    this.seagulls = new HarborSeagulls(this.diorama.benchPerchPos);
    this.scene.add(this.seagulls.group);
    this.scene.add(this.dustTrail.points);

    // 6. 电影级后期合成管线
    this.post = new CinematicPostPipeline(this.renderer, this.scene, this.camera, width, height, this.isMobile);

    // 7. 同步初始黄金时刻光影给水体、路灯与车灯
    this.applyMood('golden');

    // 8. 极简无障碍中文控制面板
    this.hud = new HudController({
      onCameraChange: (mode) => this.setCameraMode(mode),
      onMoodChange: (mood) => this.applyMood(mood),
      onTogglePlay: () => {
        this.playing = !this.playing;
        return this.playing;
      },
      onToggleSlowMo: () => {
        this.slowMo = !this.slowMo;
        return this.slowMo;
      },
      onRingBell: () => this.triggerBell(),
      onToggleAudio: () => this.audio.toggle(),
    });

    window.addEventListener('resize', () => this.handleResize());

    // 预热一步物理让围巾与 IK 首帧即处于完美自然飘扬姿态（绝不出现第 0 帧生硬折角！）
    for (let i = 0; i < 40; i++) {
      this.stepSimulation(1 / 60, false);
    }
    this.snapCameraImmediate();

    // 暴露调试与多角度质检接口
    (window as unknown as Record<string, unknown>).__PELICAN_STUDIO__ = {
      setCamera: (mode: CameraMode) => {
        this.setCameraMode(mode);
        this.hud.setActiveCamera(mode);
        this.snapCameraImmediate();
        this.post.render(this.elapsed);
      },
      setMood: (mood: LightingMood) => {
        this.applyMood(mood);
        this.hud.setActiveMood(mood);
        this.post.render(this.elapsed);
      },
      setPaused: (paused: boolean) => {
        this.playing = !paused;
        this.hud.setPlaying(this.playing);
      },
      setDistance: (dist: number) => {
        this.trackDistance = dist;
        for (let i = 0; i < 20; i++) this.stepSimulation(1 / 60, false);
        this.snapCameraImmediate();
        this.post.render(this.elapsed);
      },
      setOrbitPose: (pos: [number, number, number], target: [number, number, number]) => {
        this.cameraMode = 'orbit';
        this.hud.setActiveCamera('orbit');
        this.camera.position.set(pos[0], pos[1], pos[2]);
        this.controls.target.set(target[0], target[1], target[2]);
        this.controls.update();
        this.post.render(this.elapsed);
      },
      triggerBell: () => this.triggerBell(),
      setUiHidden: (hidden: boolean) => this.hud.setUiHidden(hidden),
      stepFrames: (n: number) => {
        for (let i = 0; i < n; i++) this.stepSimulation(1 / 60, false);
        this.updateCamera(1 / 60);
        this.post.render(this.elapsed);
      },
    };

    this.hud.hideLoader();
    this.animate();
  }

  private applyMood(mood: LightingMood): void {
    const cfg = this.environment.applyMood(mood);
    this.diorama.setLampFactor(cfg.lampFactor);
    this.bicycle.setLampFactor(cfg.lampFactor);
    this.diorama.water.syncLighting(
      cfg.sunDir,
      cfg.sunColor,
      cfg.hemiSky,
      cfg.waterShallow,
      cfg.waterDeep,
      cfg.lampFactor
    );
    this.post.setMood(mood);
  }

  private setCameraMode(mode: CameraMode): void {
    this.cameraMode = mode;
    if (mode === 'orbit') {
      this.controls.target.copy(this.smoothLook);
    }
  }

  private triggerBell(): void {
    this.audio.ringBell();
    this.bicycle.triggerBell();
    this.pelican.triggerBellReaction();
    this.seagulls.triggerStartle();
  }

  private computeDesiredCamera(): void {
    const bikePos = this.bicycle.root.position;
    const forward = new THREE.Vector3(0, 0, 1).applyQuaternion(this.bicycle.root.quaternion).normalize();
    const right = new THREE.Vector3(-1, 0, 0).applyQuaternion(this.bicycle.root.quaternion).normalize();
    const left = right.clone().negate();
    // 手机竖屏自动拉开镜头呼吸距，确保鹈鹕与 8m×8m 微缩台全幅完整入镜、绝不截断
    const pScale = this.isPortrait ? 1.32 : 1.0;

    if (this.cameraMode === 'follow') {
      this.camTargetPos
        .copy(bikePos)
        .addScaledVector(forward, 1.95 * pScale)
        .addScaledVector(right, 2.15 * pScale)
        .add(new THREE.Vector3(0, 1.38 * (this.isPortrait ? 1.15 : 1.0), 0));
      this.camTargetLook
        .copy(bikePos)
        .add(new THREE.Vector3(0, this.isPortrait ? 0.86 : 0.96, 0))
        .addScaledVector(forward, 0.12);
    } else if (this.cameraMode === 'overview') {
      const orbitDrift = Math.sin(this.elapsed * 0.14) * 0.55;
      const ov = this.isPortrait ? 1.48 : 1.0;
      this.camTargetPos.set((6.7 + orbitDrift) * ov, 5.4 * (this.isPortrait ? 1.38 : 1.0), (7.1 - orbitDrift * 0.5) * ov);
      this.camTargetLook.set(0.0, this.isPortrait ? 0.05 : 0.25, 0.1);
    } else if (this.cameraMode === 'portrait') {
      this.camTargetPos
        .copy(bikePos)
        .addScaledVector(forward, 1.38 * pScale)
        .addScaledVector(left, 0.92 * pScale)
        .add(new THREE.Vector3(0, 1.48, 0));
      this.camTargetLook.copy(bikePos).add(new THREE.Vector3(0, 1.32, 0)).addScaledVector(forward, 0.22);
    } else if (this.cameraMode === 'drivetrain') {
      const dtScale = this.isPortrait ? 1.36 : 1.0;
      this.camTargetPos
        .copy(bikePos)
        .addScaledVector(right, 1.32 * dtScale)
        .addScaledVector(forward, -0.18)
        .add(new THREE.Vector3(0, 0.56, 0));
      this.camTargetLook.copy(bikePos).add(new THREE.Vector3(0, 0.44, 0)).addScaledVector(forward, -0.22);
    }
  }

  private snapCameraImmediate(): void {
    if (this.cameraMode === 'orbit') return;
    this.computeDesiredCamera();
    this.camera.position.copy(this.camTargetPos);
    this.smoothLook.copy(this.camTargetLook);
    this.camera.lookAt(this.smoothLook);
    this.controls.target.copy(this.smoothLook);
  }

  private updateCamera(dt: number): void {
    if (this.cameraMode === 'orbit') {
      this.controls.update();
      return;
    }
    this.computeDesiredCamera();
    const posLerp = 1 - Math.exp(-dt * (this.cameraMode === 'drivetrain' || this.cameraMode === 'portrait' ? 10 : 4.2));
    const lookLerp = 1 - Math.exp(-dt * 9.5);

    this.camera.position.lerp(this.camTargetPos, posLerp);
    this.smoothLook.lerp(this.camTargetLook, lookLerp);

    // 极细腻电影微幅呼吸稳定感
    const swayY = this.cameraMode === 'follow' ? Math.sin(this.elapsed * 1.4) * 0.012 : 0;
    this.camera.lookAt(this.smoothLook.x, this.smoothLook.y + swayY, this.smoothLook.z);
    this.controls.target.copy(this.smoothLook);
  }

  private stepSimulation(dt: number, withAudio = true): void {
    this.elapsed += dt;

    // 随弯道曲率微微变速，入弯略减速、出弯轻提速，骑行节奏极其真实自然
    const preSample = this.track.sampleAtDistance(this.trackDistance);
    const curveSlow = 1 - Math.min(Math.abs(preSample.curvature) * 0.28, 0.22);
    const speed = this.baseSpeed * curveSlow;
    this.trackDistance = (this.trackDistance + speed * dt) % this.track.totalLength;

    const sample = this.track.sampleAtDistance(this.trackDistance);
    const anchors = this.bicycle.update(
      dt,
      this.elapsed,
      sample.position,
      sample.tangent,
      sample.curvature,
      speed,
      sample.onBoardwalk
    );

    this.pelican.update(dt, this.elapsed, anchors);
    this.diorama.update(this.elapsed);
    this.environment.update(this.elapsed);
    this.seagulls.update(dt, this.elapsed, sample.position);

    // 后轮路面尘雾
    this.backDir.copy(sample.tangent).negate();
    this.rearWheelWorld.copy(sample.position).addScaledVector(this.backDir, 0.58);
    this.dustTrail.update(dt, this.rearWheelWorld, this.backDir, speed);

    if (withAudio) {
      this.audio.update(dt, this.elapsed, speed, anchors.isCoasting, anchors.onBoardwalk);
    }
  }

  private handleResize(): void {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.isPortrait = h > w;
    this.camera.fov = this.isPortrait ? 50 : 38;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
    this.post.resize(w, h);
  }

  private animate = (): void => {
    requestAnimationFrame(this.animate);
    const now = performance.now();
    const rawDt = Math.min((now - this.lastTime) / 1000, 0.05);
    this.lastTime = now;

    this.hud.tickFps(rawDt);

    if (this.playing) {
      const simDt = rawDt * (this.slowMo ? 0.35 : 1.0);
      this.stepSimulation(simDt, true);
    }
    this.updateCamera(rawDt);
    this.post.render(this.elapsed);
  };
}

new PelicanDioramaApp();
