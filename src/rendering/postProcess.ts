import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { LightingMood } from '../types';

/**
 * 电影调色与光学微调着色器：
 * - 极克制的阴影/高光分离色调（Teal Shadows × Warm Highlights）
 * - 柔和胶片暗角（Vignette）
 * - 极微弱光学边缘色散与胶片微颗粒
 */
const CinemaGradeShader = {
  uniforms: {
    tDiffuse: { value: null },
    uVignette: { value: 0.28 },
    uSaturation: { value: 1.07 },
    uWarmth: { value: 0.04 },
    uShadowTint: { value: new THREE.Color('#0c2233') },
    uTime: { value: 0 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uVignette;
    uniform float uSaturation;
    uniform float uWarmth;
    uniform vec3 uShadowTint;
    uniform float uTime;
    varying vec2 vUv;

    float rand(vec2 co) {
      return fract(sin(dot(co, vec2(12.9898, 78.233))) * 43758.5453);
    }

    void main() {
      vec2 centered = vUv - 0.5;
      float dist = length(centered);

      // 极细腻镜头边缘色差（仅最外缘可见一丝光学通透感）
      vec2 caOffset = centered * dist * 0.0022;
      float r = texture2D(tDiffuse, vUv + caOffset).r;
      float g = texture2D(tDiffuse, vUv).g;
      float b = texture2D(tDiffuse, vUv - caOffset).b;
      vec3 col = vec3(r, g, b);

      // 暗部冷海蓝 + 高光暖金微调
      float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(col, col + uShadowTint * 0.14, (1.0 - smoothstep(0.0, 0.35, luma)) * 0.45);
      col += vec3(uWarmth, uWarmth * 0.45, -uWarmth * 0.35) * smoothstep(0.45, 1.0, luma);

      // 电影饱和度微调
      vec3 gray = vec3(dot(col, vec3(0.299, 0.587, 0.114)));
      col = mix(gray, col, uSaturation);

      // 胶片柔暗角
      float vig = smoothstep(0.88, 0.26, dist);
      col *= mix(1.0 - uVignette, 1.0, vig);

      // 极轻胶片细颗粒防止色带
      float grain = (rand(vUv * 800.0 + fract(uTime)) - 0.5) * 0.012;
      col += grain;

      gl_FragColor = vec4(max(col, 0.0), 1.0);
    }
  `,
};

export class CinematicPostPipeline {
  public readonly composer: EffectComposer;
  private readonly bloomPass: UnrealBloomPass;
  private readonly gradePass: ShaderPass;

  constructor(
    renderer: THREE.WebGLRenderer,
    scene: THREE.Scene,
    camera: THREE.PerspectiveCamera,
    width: number,
    height: number,
    isMobile = false
  ) {
    // 桌面端 4x MSAA 浮点缓冲；移动端自适应 2x/无超载像素比兼顾抗锯齿与微信/iOS 流畅度
    const rt = new THREE.WebGLRenderTarget(width, height, {
      type: isMobile ? THREE.UnsignedByteType : THREE.HalfFloatType,
      samples: isMobile ? 2 : 4,
    });
    this.composer = new EffectComposer(renderer, rt);
    this.composer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
    this.composer.setSize(width, height);

    const renderPass = new RenderPass(scene, camera);
    this.composer.addPass(renderPass);

    // 极克制的高阈值电影辉光：仅作用于海面碎金、路灯玻璃与金属强高光
    this.bloomPass = new UnrealBloomPass(new THREE.Vector2(width, height), 0.24, 0.55, 0.92);
    this.composer.addPass(this.bloomPass);

    this.gradePass = new ShaderPass(CinemaGradeShader);
    this.composer.addPass(this.gradePass);

    const outputPass = new OutputPass();
    this.composer.addPass(outputPass);
  }

  public setMood(mood: LightingMood): void {
    if (mood === 'twilight') {
      this.bloomPass.strength = 0.44;
      this.bloomPass.threshold = 0.78;
      this.gradePass.uniforms.uWarmth.value = 0.015;
      this.gradePass.uniforms.uVignette.value = 0.34;
    } else if (mood === 'morning') {
      this.bloomPass.strength = 0.16;
      this.bloomPass.threshold = 0.95;
      this.gradePass.uniforms.uWarmth.value = 0.01;
      this.gradePass.uniforms.uVignette.value = 0.20;
    } else {
      this.bloomPass.strength = 0.24;
      this.bloomPass.threshold = 0.90;
      this.gradePass.uniforms.uWarmth.value = 0.045;
      this.gradePass.uniforms.uVignette.value = 0.27;
    }
  }

  public resize(width: number, height: number): void {
    this.composer.setSize(width, height);
    this.bloomPass.setSize(width, height);
  }

  public render(elapsed: number): void {
    this.gradePass.uniforms.uTime.value = elapsed;
    this.composer.render();
  }
}
