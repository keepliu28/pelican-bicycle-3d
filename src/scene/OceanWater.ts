import * as THREE from 'three';
import { SCENE_BOUNDS } from '../types';

const MAX_PILINGS = 24;

const WATER_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  varying float vWaveH;

  float waveHeight(vec2 p, float t) {
    float w = 0.0;
    w += sin(dot(p, vec2(1.9, 1.3)) + t * 1.85) * 0.018;
    w += sin(dot(p, vec2(-1.4, 2.4)) + t * 2.25) * 0.013;
    w += cos(dot(p, vec2(3.2, -2.1)) + t * 2.9) * 0.007;
    w += sin(dot(p, vec2(5.1, 4.3)) - t * 3.5) * 0.004;
    return w;
  }

  void main() {
    vUv = uv;
    vec3 pos = position;
    vec4 wp0 = modelMatrix * vec4(pos, 1.0);
    float h = waveHeight(wp0.xz, uTime);
    pos.y += h;
    vWaveH = h;
    vec4 wp = modelMatrix * vec4(pos, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const WATER_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform vec3 uSkyColor;
  uniform vec3 uShallowColor;
  uniform vec3 uDeepColor;
  uniform vec3 uLampPos;
  uniform float uLampStrength;
  uniform vec2 uPilings[${MAX_PILINGS}];
  uniform int uPilingCount;

  varying vec3 vWorldPos;
  varying vec2 vUv;
  varying float vWaveH;

  // 与 CPU getCoastSignedDistance 完全一致的海岸线有向距离（<0 在海里）
  float coastSD(vec2 p) {
    vec2 d = p - vec2(3.65, 3.35);
    float r = length(d);
    float angle = atan(d.y, d.x);
    float wave = 0.22 * sin(angle * 3.0 + 0.5) + 0.10 * cos(angle * 5.0 - 0.8);
    return r - (3.22 + wave);
  }

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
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

  // 解析高频水面微涟漪法线
  vec3 computeWaterNormal(vec2 p, float t) {
    float eps = 0.04;
    float h0 =
      sin(dot(p, vec2(2.4, 1.8)) + t * 2.1) * 0.020 +
      sin(dot(p, vec2(-2.2, 3.1)) + t * 2.6) * 0.014 +
      noise(p * 3.8 + vec2(t * 0.45, -t * 0.35)) * 0.022 +
      noise(p * 8.5 + vec2(-t * 0.7, t * 0.55)) * 0.010;
    float hx =
      sin(dot(p + vec2(eps, 0.0), vec2(2.4, 1.8)) + t * 2.1) * 0.020 +
      sin(dot(p + vec2(eps, 0.0), vec2(-2.2, 3.1)) + t * 2.6) * 0.014 +
      noise((p + vec2(eps, 0.0)) * 3.8 + vec2(t * 0.45, -t * 0.35)) * 0.022 +
      noise((p + vec2(eps, 0.0)) * 8.5 + vec2(-t * 0.7, t * 0.55)) * 0.010;
    float hz =
      sin(dot(p + vec2(0.0, eps), vec2(2.4, 1.8)) + t * 2.1) * 0.020 +
      sin(dot(p + vec2(0.0, eps), vec2(-2.2, 3.1)) + t * 2.6) * 0.014 +
      noise((p + vec2(0.0, eps)) * 3.8 + vec2(t * 0.45, -t * 0.35)) * 0.022 +
      noise((p + vec2(0.0, eps)) * 8.5 + vec2(-t * 0.7, t * 0.55)) * 0.010;

    vec3 n = normalize(vec3(-(hx - h0) / eps, 1.0, -(hz - h0) / eps));
    return n;
  }

  // 优雅浅海焦散网纹
  float caustics(vec2 p, float t) {
    vec2 a = p * 3.2 + vec2(t * 0.35, -t * 0.25);
    vec2 b = p * 4.4 - vec2(t * 0.28, t * 0.42);
    float c1 = abs(sin(a.x + sin(a.y * 1.4)) * cos(a.y + cos(a.x * 1.2)));
    float c2 = abs(sin(b.x - cos(b.y * 1.3)) * cos(b.y + sin(b.x * 1.5)));
    return pow(clamp(1.0 - min(c1, c2), 0.0, 1.0), 5.0);
  }

  void main() {
    vec2 p = vWorldPos.xz;
    // 严格裁切在 8m × 8m 底座与海岸线水域内
    if (abs(p.x) > 3.98 || abs(p.y) > 3.98) discard;
    float sd = coastSD(p);
    if (sd > 0.12) discard;

    float depth = clamp(-sd * 0.48, 0.0, 1.0);
    vec3 N = computeWaterNormal(p, uTime);
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 L = normalize(uSunDir);

    // 菲涅尔反射系数（Schlick 近似）
    float NdotV = max(dot(N, V), 0.0);
    float fresnel = 0.03 + 0.97 * pow(1.0 - NdotV, 4.2);

    // 比尔-朗伯深浅水色过渡 + 水下柔和焦散光斑
    vec3 waterBody = mix(uShallowColor, uDeepColor, pow(depth, 0.78));
    float caust = caustics(p, uTime) * (1.0 - depth * 0.45);
    waterBody += uSunColor * caust * 0.22;

    // 漫反射天光反射
    vec3 R = reflect(-V, N);
    float skyGrad = smoothstep(-0.1, 0.6, R.y);
    vec3 envRefl = mix(uSunColor * 0.55, uSkyColor * 1.1, skyGrad);

    vec3 col = mix(waterBody, envRefl, clamp(fresnel * 0.85, 0.08, 0.92));

    // 电影级太阳镜面碎金高光（双层 Blinn-Phong：锐利耀斑 + 柔和波光带）
    vec3 H = normalize(L + V);
    float NdotH = max(dot(N, H), 0.0);
    float glintSharp = pow(NdotH, 320.0) * 3.8;
    float glintBroad = pow(NdotH, 36.0) * 0.32;
    col += uSunColor * (glintSharp + glintBroad);

    // 夜景路灯暖光倒影在水波上摇曳
    if (uLampStrength > 0.05) {
      vec3 toLamp = uLampPos - vWorldPos;
      float lampDist = length(toLamp);
      vec3 LL = toLamp / max(lampDist, 0.001);
      vec3 HL = normalize(LL + V);
      float lampSpec = pow(max(dot(N, HL), 0.0), 48.0) / (1.0 + lampDist * lampDist * 0.16);
      col += vec3(1.0, 0.68, 0.30) * lampSpec * uLampStrength * 2.2;
    }

    // 海岸动态白色拍浪泡沫
    float foamNoise = noise(p * 7.5 + vec2(uTime * 0.5, -uTime * 0.4));
    float shoreWave = sin(sd * 22.0 + uTime * 2.8 + foamNoise * 3.2);
    float shoreFoam = smoothstep(-0.32, 0.04, sd) * (0.55 + 0.45 * shoreWave) * smoothstep(0.25, 0.68, foamNoise);

    // 木栈道泡水木桩周围一圈圈微泡沫
    float pilingFoam = 0.0;
    for (int i = 0; i < ${MAX_PILINGS}; i++) {
      if (i >= uPilingCount) break;
      float d = length(p - uPilings[i]);
      float ring = smoothstep(0.32, 0.11, d) * (0.55 + 0.45 * sin(d * 30.0 - uTime * 3.4));
      pilingFoam = max(pilingFoam, ring * smoothstep(0.22, 0.65, foamNoise));
    }

    float totalFoam = clamp(shoreFoam + pilingFoam * 0.85, 0.0, 1.0);
    vec3 foamColor = mix(vec3(0.82, 0.90, 0.94), vec3(1.0, 0.96, 0.90), clamp(dot(N, L) * 0.5 + 0.5, 0.0, 1.0));
    col = mix(col, foamColor, totalFoam * 0.82);

    // 浅岸处高度透明可见海底鹅卵石与海星，深处渐增浑厚感
    float alpha = mix(0.46, 0.89, pow(depth, 0.55));
    alpha = clamp(alpha + totalFoam * 0.42 + fresnel * 0.25, 0.0, 0.97);
    alpha *= smoothstep(0.11, -0.02, sd);

    gl_FragColor = vec4(col, alpha);
  }
`;

export class OceanWater {
  public readonly group = new THREE.Group();
  private readonly material: THREE.ShaderMaterial;
  private readonly sideWallMat: THREE.MeshPhysicalMaterial;

  constructor(pilingCoords: THREE.Vector2[]) {
    const pilingsUniform: THREE.Vector2[] = [];
    for (let i = 0; i < MAX_PILINGS; i++) {
      pilingsUniform.push(pilingCoords[i] ? pilingCoords[i].clone() : new THREE.Vector2(99, 99));
    }

    this.material = new THREE.ShaderMaterial({
      vertexShader: WATER_VERTEX_SHADER,
      fragmentShader: WATER_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uSunDir: { value: new THREE.Vector3(0.6, 0.35, 0.5).normalize() },
        uSunColor: { value: new THREE.Color('#ffbe78') },
        uSkyColor: { value: new THREE.Color('#8bb6e6') },
        uShallowColor: { value: new THREE.Color('#3db0a8') },
        uDeepColor: { value: new THREE.Color('#0c4f63') },
        uLampPos: { value: new THREE.Vector3(-0.35, 2.75, -0.25) },
        uLampStrength: { value: 0.2 },
        uPilings: { value: pilingsUniform },
        uPilingCount: { value: Math.min(pilingCoords.length, MAX_PILINGS) },
      },
    });

    // 高密度网格支撑流畅波浪顶点起伏（精确覆于 8m × 8m 区域）
    const waterGeo = new THREE.PlaneGeometry(SCENE_BOUNDS.size - 0.04, SCENE_BOUNDS.size - 0.04, 120, 120);
    waterGeo.rotateX(-Math.PI / 2);
    const waterMesh = new THREE.Mesh(waterGeo, this.material);
    waterMesh.position.y = SCENE_BOUNDS.waterLevel;
    waterMesh.renderOrder = 2;
    this.group.add(waterMesh);

    // 8m×8m 立体断面底座东南两侧的翡翠半透明玻璃海墙断面（Diorama Cutaway Water Edge！）
    this.sideWallMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#197a87'),
      roughness: 0.08,
      metalness: 0.0,
      transparent: true,
      opacity: 0.62,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      side: THREE.DoubleSide,
      depthWrite: false,
    });

    const wallH = SCENE_BOUNDS.waterLevel - (SCENE_BOUNDS.baseBottom + 0.14);
    const wallY = SCENE_BOUNDS.waterLevel - wallH / 2;

    // 东侧断面水墙 (x = +3.99, z ∈ [0.15, 3.99])
    const eastWall = new THREE.Mesh(new THREE.PlaneGeometry(3.84, wallH), this.sideWallMat);
    eastWall.rotation.y = Math.PI / 2;
    eastWall.position.set(3.99, wallY, 2.07);
    eastWall.renderOrder = 3;
    this.group.add(eastWall);

    // 南侧断面水墙 (z = +3.99, x ∈ [0.45, 3.99])
    const southWall = new THREE.Mesh(new THREE.PlaneGeometry(3.54, wallH), this.sideWallMat);
    southWall.position.set(2.22, wallY, 3.99);
    southWall.renderOrder = 3;
    this.group.add(southWall);
  }

  public syncLighting(
    sunDir: THREE.Vector3,
    sunColor: THREE.Color,
    skyColor: THREE.Color,
    shallowColor: THREE.Color,
    deepColor: THREE.Color,
    lampStrength: number
  ): void {
    this.material.uniforms.uSunDir.value.copy(sunDir);
    this.material.uniforms.uSunColor.value.copy(sunColor);
    this.material.uniforms.uSkyColor.value.copy(skyColor);
    this.material.uniforms.uShallowColor.value.copy(shallowColor);
    this.material.uniforms.uDeepColor.value.copy(deepColor);
    this.material.uniforms.uLampStrength.value = lampStrength;
    this.sideWallMat.color.copy(shallowColor).lerp(deepColor, 0.55);
  }

  public sampleWaveHeight(x: number, z: number, time: number): number {
    let w = 0;
    w += Math.sin(x * 1.9 + z * 1.3 + time * 1.85) * 0.018;
    w += Math.sin(-x * 1.4 + z * 2.4 + time * 2.25) * 0.013;
    w += Math.cos(x * 3.2 - z * 2.1 + time * 2.9) * 0.007;
    return SCENE_BOUNDS.waterLevel + w;
  }

  public update(elapsed: number): void {
    this.material.uniforms.uTime.value = elapsed;
  }
}
