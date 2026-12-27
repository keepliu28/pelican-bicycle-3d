import * as THREE from 'three';
import { LightingMood } from '../types';

interface MoodConfig {
  sunDir: THREE.Vector3;
  sunColor: THREE.Color;
  sunIntensity: number;
  hemiSky: THREE.Color;
  hemiGround: THREE.Color;
  hemiIntensity: number;
  rimColor: THREE.Color;
  rimIntensity: number;
  skyTop: THREE.Color;
  skyHorizon: THREE.Color;
  skyGlow: THREE.Color;
  fogColor: THREE.Color;
  fogDensity: number;
  exposure: number;
  lampFactor: number; // 0 白天关灯, 1 夜景全亮
  waterDeep: THREE.Color;
  waterShallow: THREE.Color;
}

const MOODS: Record<LightingMood, MoodConfig> = {
  golden: {
    sunDir: new THREE.Vector3(6.8, 3.2, 5.2).normalize(),
    sunColor: new THREE.Color('#ffbe78'),
    sunIntensity: 3.45,
    hemiSky: new THREE.Color('#8bb6e6'),
    hemiGround: new THREE.Color('#b07c52'),
    hemiIntensity: 1.05,
    rimColor: new THREE.Color('#ff964f'),
    rimIntensity: 1.25,
    skyTop: new THREE.Color('#21456e'),
    skyHorizon: new THREE.Color('#f4a66a'),
    skyGlow: new THREE.Color('#ffe0a3'),
    fogColor: new THREE.Color('#d79d76'),
    fogDensity: 0.015,
    exposure: 1.08,
    lampFactor: 0.22,
    waterDeep: new THREE.Color('#0c4f63'),
    waterShallow: new THREE.Color('#3db0a8'),
  },
  morning: {
    sunDir: new THREE.Vector3(-5.8, 5.6, 5.0).normalize(),
    sunColor: new THREE.Color('#fff2dc'),
    sunIntensity: 3.1,
    hemiSky: new THREE.Color('#b8daf5'),
    hemiGround: new THREE.Color('#9fa296'),
    hemiIntensity: 1.25,
    rimColor: new THREE.Color('#cde7ff'),
    rimIntensity: 0.9,
    skyTop: new THREE.Color('#4a83b8'),
    skyHorizon: new THREE.Color('#d8e8f2'),
    skyGlow: new THREE.Color('#fff7e2'),
    fogColor: new THREE.Color('#c8dce8'),
    fogDensity: 0.02,
    exposure: 1.05,
    lampFactor: 0.0,
    waterDeep: new THREE.Color('#14627c'),
    waterShallow: new THREE.Color('#4fc7be'),
  },
  twilight: {
    sunDir: new THREE.Vector3(5.5, 1.8, -5.8).normalize(),
    sunColor: new THREE.Color('#7ca3e8'),
    sunIntensity: 1.25,
    hemiSky: new THREE.Color('#273e6e'),
    hemiGround: new THREE.Color('#1d2433'),
    hemiIntensity: 0.72,
    rimColor: new THREE.Color('#5a89d6'),
    rimIntensity: 0.95,
    skyTop: new THREE.Color('#081022'),
    skyHorizon: new THREE.Color('#263a62'),
    skyGlow: new THREE.Color('#536399'),
    fogColor: new THREE.Color('#162138'),
    fogDensity: 0.019,
    exposure: 1.12,
    lampFactor: 1.0,
    waterDeep: new THREE.Color('#061a2c'),
    waterShallow: new THREE.Color('#134d63'),
  },
};

const SKY_VERTEX_SHADER = /* glsl */ `
  varying vec3 vWorldDir;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldDir = normalize(position);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const SKY_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uTopColor;
  uniform vec3 uHorizonColor;
  uniform vec3 uGlowColor;
  uniform vec3 uSunDir;
  uniform float uNightFactor;
  uniform float uTime;
  varying vec3 vWorldDir;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }
  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p *= 2.04;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 dir = normalize(vWorldDir);
    // 消除硬海平线切痕：地平线上下用大气散射平滑过渡，营造电影画卷柔焦景深感
    float horizonBand = exp(-pow((dir.y - 0.02) * 5.2, 2.0));
    vec3 deepSeaMist = mix(uTopColor * 0.42, uHorizonColor * 0.68, 0.45);
    vec3 skyGrad = mix(uHorizonColor, uTopColor, pow(clamp(dir.y, 0.0, 1.0), 0.58));
    vec3 col = mix(deepSeaMist, skyGrad, smoothstep(-0.22, 0.08, dir.y));
    col = mix(col, uHorizonColor * 1.06, horizonBand * 0.42);

    // 太阳大气米氏散射光晕 + 柔和日盘
    float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);
    float sunHalo = pow(sunDot, 10.0) * 0.52 + pow(sunDot, 95.0) * 0.95;
    float sunDisk = smoothstep(0.9978, 0.9993, sunDot) * (1.0 - uNightFactor * 0.55);
    col += uGlowColor * (sunHalo * (1.0 - uNightFactor * 0.5) + sunDisk * 2.2);

    // 柔和远景海面波光反照（平滑渐变过渡，完全无硬水平线切痕！）
    float seaRefl = pow(max(dot(normalize(vec3(dir.x, 0.0, dir.z)), normalize(vec3(uSunDir.x, 0.0, uSunDir.z))), 0.0), 12.0);
    float belowFade = smoothstep(-0.45, -0.05, dir.y) * smoothstep(0.10, -0.06, dir.y);
    col += uGlowColor * seaRefl * belowFade * (0.24 - uNightFactor * 0.15);

    // 轻柔电影感高空卷云
    if (dir.y > 0.02) {
      vec2 cloudUV = dir.xz / (dir.y + 0.24) * 1.25 + vec2(uTime * 0.008, -uTime * 0.004);
      float c = fbm(cloudUV);
      float cloudMask = smoothstep(0.46, 0.78, c) * smoothstep(0.02, 0.22, dir.y) * smoothstep(0.92, 0.35, dir.y);
      vec3 cloudLit = mix(uHorizonColor * 1.12, uGlowColor * 1.28, pow(sunDot, 3.0));
      col = mix(col, cloudLit, cloudMask * (0.52 - uNightFactor * 0.24));
    }

    // 蓝调夜景柔和星点
    if (uNightFactor > 0.2 && dir.y > 0.08) {
      vec2 starGrid = floor(dir.xz / (dir.y + 0.15) * 140.0);
      float s = hash(starGrid);
      if (s > 0.995) {
        float twinkle = 0.65 + 0.35 * sin(uTime * 2.5 + s * 60.0);
        col += vec3(0.85, 0.92, 1.0) * uNightFactor * twinkle * smoothstep(0.08, 0.35, dir.y) * 1.1;
      }
    }

    gl_FragColor = vec4(col, 1.0);
  }
`;

export class CinematicEnvironment {
  public readonly sunLight: THREE.DirectionalLight;
  public readonly rimLight: THREE.DirectionalLight;
  public readonly hemiLight: THREE.HemisphereLight;
  public readonly skyMesh: THREE.Mesh;
  public readonly dustParticles: THREE.Points;
  public currentMood: LightingMood = 'golden';

  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene: THREE.Scene;
  private readonly pmrem: THREE.PMREMGenerator;
  private envRenderTarget: THREE.WebGLRenderTarget | null = null;
  private readonly skyMaterial: THREE.ShaderMaterial;
  private readonly dustMaterial: THREE.ShaderMaterial;

  constructor(scene: THREE.Scene, renderer: THREE.WebGLRenderer, isMobile = false) {
    this.scene = scene;
    this.renderer = renderer;
    this.pmrem = new THREE.PMREMGenerator(renderer);
    this.pmrem.compileEquirectangularShader();

    // 主太阳平行光 —— 阴影视锥紧贴 8m×8m 边界；手机端自动降级到 1024 保 60 FPS 低发热
    this.sunLight = new THREE.DirectionalLight(0xffbe78, 3.45);
    this.sunLight.castShadow = true;
    const shadowSize = isMobile ? 1024 : 2048;
    this.sunLight.shadow.mapSize.set(shadowSize, shadowSize);
    this.sunLight.shadow.camera.near = 1.0;
    this.sunLight.shadow.camera.far = 26.0;
    this.sunLight.shadow.camera.left = -5.6;
    this.sunLight.shadow.camera.right = 5.6;
    this.sunLight.shadow.camera.top = 5.6;
    this.sunLight.shadow.camera.bottom = -5.6;
    this.sunLight.shadow.bias = -0.00045;
    this.sunLight.shadow.normalBias = 0.018;
    scene.add(this.sunLight);
    scene.add(this.sunLight.target);

    // 电影感背侧暖轮廓光（Rim Light），点亮羽毛边缘与黄铜构件
    this.rimLight = new THREE.DirectionalLight(0xff964f, 1.25);
    this.rimLight.position.set(-6.5, 4.2, -5.5);
    scene.add(this.rimLight);

    // 天空/地面反弹半球光
    this.hemiLight = new THREE.HemisphereLight(0x8bb6e6, 0xb07c52, 1.05);
    scene.add(this.hemiLight);

    // 物理程序化天空穹顶
    this.skyMaterial = new THREE.ShaderMaterial({
      vertexShader: SKY_VERTEX_SHADER,
      fragmentShader: SKY_FRAGMENT_SHADER,
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        uTopColor: { value: new THREE.Color() },
        uHorizonColor: { value: new THREE.Color() },
        uGlowColor: { value: new THREE.Color() },
        uSunDir: { value: new THREE.Vector3(1, 0.4, 1).normalize() },
        uNightFactor: { value: 0 },
        uTime: { value: 0 },
      },
    });
    this.skyMesh = new THREE.Mesh(new THREE.SphereGeometry(75, 40, 24), this.skyMaterial);
    scene.add(this.skyMesh);

    // 8m×8m 场景上空漂浮的阳光微尘 / 海雾金粉粒子
    const count = 260;
    const positions = new Float32Array(count * 3);
    const phases = new Float32Array(count);
    const sizes = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 7.6;
      positions[i * 3 + 1] = 0.25 + Math.random() * 3.6;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 7.6;
      phases[i] = Math.random() * Math.PI * 2;
      sizes[i] = 0.6 + Math.random() * 1.4;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    dustGeo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    dustGeo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));

    this.dustMaterial = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new THREE.Color('#ffe0aa') },
        uOpacity: { value: 0.45 },
      },
      vertexShader: /* glsl */ `
        attribute float aPhase;
        attribute float aSize;
        uniform float uTime;
        varying float vAlpha;
        void main() {
          vec3 p = position;
          p.x += sin(uTime * 0.35 + aPhase) * 0.22;
          p.y += cos(uTime * 0.28 + aPhase * 1.3) * 0.14;
          p.z += cos(uTime * 0.31 + aPhase * 0.7) * 0.22;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = aSize * (28.0 / max(-mv.z, 1.0));
          vAlpha = 0.45 + 0.55 * sin(uTime * 1.6 + aPhase * 3.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uColor;
        uniform float uOpacity;
        varying float vAlpha;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          float soft = smoothstep(0.5, 0.05, d);
          gl_FragColor = vec4(uColor, soft * vAlpha * uOpacity);
        }
      `,
    });
    this.dustParticles = new THREE.Points(dustGeo, this.dustMaterial);
    scene.add(this.dustParticles);

    this.applyMood('golden');
  }

  public applyMood(mood: LightingMood): MoodConfig {
    this.currentMood = mood;
    const cfg = MOODS[mood];

    this.sunLight.position.copy(cfg.sunDir).multiplyScalar(11.5);
    this.sunLight.color.copy(cfg.sunColor);
    this.sunLight.intensity = cfg.sunIntensity;

    this.rimLight.position.copy(cfg.sunDir).multiplyScalar(-9.5);
    this.rimLight.position.y = 4.2;
    this.rimLight.color.copy(cfg.rimColor);
    this.rimLight.intensity = cfg.rimIntensity;

    this.hemiLight.color.copy(cfg.hemiSky);
    this.hemiLight.groundColor.copy(cfg.hemiGround);
    this.hemiLight.intensity = cfg.hemiIntensity;

    this.skyMaterial.uniforms.uTopColor.value.copy(cfg.skyTop);
    this.skyMaterial.uniforms.uHorizonColor.value.copy(cfg.skyHorizon);
    this.skyMaterial.uniforms.uGlowColor.value.copy(cfg.skyGlow);
    this.skyMaterial.uniforms.uSunDir.value.copy(cfg.sunDir);
    this.skyMaterial.uniforms.uNightFactor.value = mood === 'twilight' ? 1.0 : 0.0;

    this.scene.fog = new THREE.FogExp2(cfg.fogColor.getHex(), cfg.fogDensity);
    this.renderer.toneMappingExposure = cfg.exposure;

    this.dustMaterial.uniforms.uColor.value.set(
      mood === 'twilight' ? '#ffd782' : mood === 'morning' ? '#ffffff' : '#ffe2ad'
    );
    this.dustMaterial.uniforms.uOpacity.value = mood === 'twilight' ? 0.55 : 0.36;

    this.bakePMREMEnvironment();
    return cfg;
  }

  public getMoodConfig(): MoodConfig {
    return MOODS[this.currentMood];
  }

  /**
   * 从当前物理天空盒实时烘焙高动态环境反射贴图（PMREM），
   * 让黄铜、辐条、漆面、护目镜镜片和海水呈现真实电影级反射
   */
  private bakePMREMEnvironment(): void {
    const envScene = new THREE.Scene();
    const envSky = new THREE.Mesh(new THREE.SphereGeometry(20, 24, 16), this.skyMaterial);
    envScene.add(envSky);

    // 添加额外暖反光卡增强金属高光层次
    const keyCard = new THREE.Mesh(
      new THREE.PlaneGeometry(8, 8),
      new THREE.MeshBasicMaterial({
        color: this.sunLight.color,
        side: THREE.DoubleSide,
      })
    );
    keyCard.position.copy(this.sunLight.position).normalize().multiplyScalar(14);
    keyCard.lookAt(0, 0, 0);
    envScene.add(keyCard);

    if (this.envRenderTarget) {
      this.envRenderTarget.dispose();
    }
    this.envRenderTarget = this.pmrem.fromScene(envScene, 0.035);
    this.scene.environment = this.envRenderTarget.texture;
    this.scene.environmentIntensity = this.currentMood === 'twilight' ? 0.72 : 1.05;
  }

  public update(elapsed: number): void {
    this.skyMaterial.uniforms.uTime.value = elapsed;
    this.dustMaterial.uniforms.uTime.value = elapsed;
  }
}
