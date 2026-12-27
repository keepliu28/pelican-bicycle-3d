import * as THREE from 'three';

/**
 * 确定性伪随机数（保证每次加载布局一致且可复现）
 */
export function createSeededRandom(seed = 8082026): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * 2D 平滑值噪声与 FBM（用于程序化地形、石板起伏、云层与水底沙床）
 */
function hash2(ix: number, iz: number): number {
  const n = Math.sin(ix * 127.1 + iz * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

export function valueNoise2D(x: number, z: number): number {
  const ix = Math.floor(x);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx);
  const uz = fz * fz * (3 - 2 * fz);
  const a = hash2(ix, iz);
  const b = hash2(ix + 1, iz);
  const c = hash2(ix, iz + 1);
  const d = hash2(ix + 1, iz + 1);
  return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
}

export function fbm2D(x: number, z: number, octaves = 4): number {
  let value = 0;
  let amp = 0.5;
  let freq = 1;
  for (let i = 0; i < octaves; i++) {
    value += amp * valueNoise2D(x * freq, z * freq);
    freq *= 2.02;
    amp *= 0.5;
  }
  return value;
}

/**
 * 海岸线有向距离函数：
 * > 0 表示在陆地（海港青石地/沙滩/微广场）
 * < 0 表示在东南侧浅海港湾水域
 * 精确控制在 8m × 8m（[-4, 4] × [-4, 4]）内，让东南角 ~38% 为清澈浅海，
 * 环形骑行路线穿过水域的部分由架空红杉木栈道完美跨越！
 */
export function getCoastSignedDistance(x: number, z: number): number {
  // 港湾弧线：以 (3.55, 3.35) 为海湾外心，自然海湾半径约 3.25m + 柔和有机海岸波纹
  const dx = x - 3.65;
  const dz = z - 3.35;
  const r = Math.hypot(dx, dz);
  const angle = Math.atan2(dz, dx);
  const organicWave = 0.22 * Math.sin(angle * 3.0 + 0.5) + 0.1 * Math.cos(angle * 5.0 - 0.8);
  const bayRadius = 3.22 + organicWave;
  return r - bayRadius;
}

/**
 * 判断某点是否在架空木栈道区域（即靠近水域且位于骑行环道上方）
 */
export function isOverWater(x: number, z: number): boolean {
  return getCoastSignedDistance(x, z) < 0.05;
}

/**
 * 海底沙床真实高度（用于水体渲染与海底几何一致）
 */
export function getSeabedHeight(x: number, z: number): number {
  const sd = getCoastSignedDistance(x, z);
  if (sd >= 0.35) return 0.0;
  // 从岸线向下平缓过渡至浅海沙床 -0.66m
  const t = THREE.MathUtils.clamp((0.35 - sd) / 1.85, 0, 1);
  const smooth = t * t * (3 - 2 * t);
  const ripples = (fbm2D(x * 1.9 + 3.1, z * 1.9 - 1.7, 3) - 0.5) * 0.07;
  return THREE.MathUtils.lerp(-0.04, -0.64, smooth) + ripples * smooth;
}

/**
 * 构建 8m × 8m 内部平滑闭合骑行赛道（完美绕过中心广场，穿行石板港道与架空木栈道）
 */
export class RidingTrack {
  public readonly curve: THREE.CatmullRomCurve3;
  public readonly totalLength: number;
  private readonly samples = 360;
  private readonly lutPoints: THREE.Vector3[] = [];
  private readonly lutTangents: THREE.Vector3[] = [];
  private readonly lutCurvatures: number[] = [];

  constructor() {
    // 16 个精心调校的控制点，构成圆润略带有机曲线变化的 8m×8m 内部闭环（X ∈ [-2.68, 2.68], Z ∈ [-2.52, 2.52]）
    const pts: THREE.Vector3[] = [];
    const count = 16;
    for (let i = 0; i < count; i++) {
      // 顺时针（从上往下看）骑行：让靠中心广场一侧与外侧海景交错，东南段在栈道上临海！
      const a = (i / count) * Math.PI * 2;
      const rx = 2.54 + 0.14 * Math.cos(2 * a - 0.6) + 0.08 * Math.sin(3 * a + 0.4);
      const rz = 2.40 + 0.12 * Math.sin(2 * a + 0.5) - 0.07 * Math.cos(3 * a);
      const x = Math.cos(a) * rx;
      const z = Math.sin(a) * rz;
      // 栈道段极轻微抬升 1.6cm，呈现木栈道略高于石板的细腻建筑感
      const waterDepth = THREE.MathUtils.clamp(-getCoastSignedDistance(x, z) * 1.5, 0, 1);
      const y = 0.016 * waterDepth;
      pts.push(new THREE.Vector3(x, y, z));
    }
    this.curve = new THREE.CatmullRomCurve3(pts, true, 'centripetal', 0.5);
    this.totalLength = this.curve.getLength();

    // 预采样位置、切线、有符号曲率（用于精确阿克曼转向角与压弯倾角）
    for (let i = 0; i < this.samples; i++) {
      const u = i / this.samples;
      this.lutPoints.push(this.curve.getPointAt(u));
      this.lutTangents.push(this.curve.getTangentAt(u).normalize());
    }
    for (let i = 0; i < this.samples; i++) {
      const prev = this.lutTangents[(i - 1 + this.samples) % this.samples];
      const next = this.lutTangents[(i + 1) % this.samples];
      const ds = (2 * this.totalLength) / this.samples;
      // 叉乘 Y 分量给出在 XZ 平面内的有符号转向曲率
      // 在右手系中：forward × next.y > 0 表示向左转（逆时针）
      const crossY = prev.z * next.x - prev.x * next.z;
      const dot = THREE.MathUtils.clamp(prev.x * next.x + prev.z * next.z, -1, 1);
      const dTheta = Math.atan2(crossY, dot);
      this.lutCurvatures.push(dTheta / ds);
    }
  }

  public sampleAtDistance(dist: number): {
    position: THREE.Vector3;
    tangent: THREE.Vector3;
    curvature: number;
    u: number;
    onBoardwalk: boolean;
  } {
    const wrapped = ((dist % this.totalLength) + this.totalLength) % this.totalLength;
    const u = wrapped / this.totalLength;
    const f = u * this.samples;
    const i0 = Math.floor(f) % this.samples;
    const i1 = (i0 + 1) % this.samples;
    const frac = f - Math.floor(f);

    const position = new THREE.Vector3().lerpVectors(this.lutPoints[i0], this.lutPoints[i1], frac);
    const tangent = new THREE.Vector3()
      .lerpVectors(this.lutTangents[i0], this.lutTangents[i1], frac)
      .normalize();
    const curvature = THREE.MathUtils.lerp(this.lutCurvatures[i0], this.lutCurvatures[i1], frac);
    const onBoardwalk = isOverWater(position.x, position.z);
    return { position, tangent, curvature, u, onBoardwalk };
  }

  /**
   * 计算任意点 (x, z) 到赛道中心线的近似最小距离（用于铺设路面与避免道具挡路）
   */
  public distanceToTrack(x: number, z: number): number {
    let minD2 = Infinity;
    for (let i = 0; i < this.samples; i += 2) {
      const p = this.lutPoints[i];
      const dx = x - p.x;
      const dz = z - p.z;
      const d2 = dx * dx + dz * dz;
      if (d2 < minD2) minD2 = d2;
    }
    return Math.sqrt(minD2);
  }
}

/**
 * 精确解析 2-Bone Inverse Kinematics（用于鹈鹕双腿锁定踏板 + 双翅锁定车把）
 * 给定根部 root、目标 target、两段骨长 lenA / lenB，以及极向量 poleDir（决定肘/膝弯曲方向），
 * 返回中关节 mid 与实际到达末端 end（带柔和防拉伸保护）。
 */
export function solveTwoBoneIK(
  root: THREE.Vector3,
  target: THREE.Vector3,
  lenA: number,
  lenB: number,
  poleDir: THREE.Vector3,
  outMid: THREE.Vector3,
  outEnd?: THREE.Vector3
): void {
  const dir = _ikTmp1.subVectors(target, root);
  const rawDist = dir.length();
  const minD = Math.abs(lenA - lenB) + 0.008;
  const maxD = lenA + lenB - 0.004;
  const d = THREE.MathUtils.clamp(rawDist, minD, maxD);

  if (rawDist > 1e-6) {
    dir.multiplyScalar(1 / rawDist);
  } else {
    dir.set(0, -1, 0);
  }

  // 余弦定理求 root->mid 与 root->target 夹角
  const cosAngle = THREE.MathUtils.clamp(
    (lenA * lenA + d * d - lenB * lenB) / (2 * lenA * d),
    -1,
    1
  );
  const sinAngle = Math.sqrt(Math.max(0, 1 - cosAngle * cosAngle));

  // 正交化 poleDir 到与 dir 垂直的弯曲平面内
  const bendAxis = _ikTmp2.copy(poleDir).addScaledVector(dir, -poleDir.dot(dir));
  if (bendAxis.lengthSq() < 1e-6) {
    bendAxis.set(0, 0, 1).addScaledVector(dir, -dir.z);
  }
  bendAxis.normalize();

  outMid
    .copy(root)
    .addScaledVector(dir, lenA * cosAngle)
    .addScaledVector(bendAxis, lenA * sinAngle);

  if (outEnd) {
    outEnd.copy(root).addScaledVector(dir, d);
  }
}

const _ikTmp1 = new THREE.Vector3();
const _ikTmp2 = new THREE.Vector3();

/**
 * 阻尼弹簧状态（用于喉囊晃动、头冠羽毛弹性、按铃兴奋反应、车身颠簸）
 */
export class Spring1D {
  public value: number;
  public velocity = 0;
  constructor(
    initial = 0,
    public stiffness = 120,
    public damping = 14
  ) {
    this.value = initial;
  }

  public step(target: number, dt: number): number {
    const safeDt = Math.min(dt, 0.04);
    const force = (target - this.value) * this.stiffness - this.velocity * this.damping;
    this.velocity += force * safeDt;
    this.value += this.velocity * safeDt;
    return this.value;
  }

  public impulse(dv: number): void {
    this.velocity += dv;
  }
}

/**
 * 将圆柱或胶囊精确对齐到空间两点 a -> b 之间
 */
export function alignMeshBetween(
  obj: THREE.Object3D,
  a: THREE.Vector3,
  b: THREE.Vector3,
  scaleY = true
): void {
  const diff = _alignDiff.subVectors(b, a);
  const len = diff.length();
  obj.position.copy(a).addScaledVector(diff, 0.5);
  if (len > 1e-6) {
    obj.quaternion.setFromUnitVectors(_upVec, diff.divideScalar(len));
  }
  if (scaleY) {
    obj.scale.set(1, Math.max(len, 1e-4), 1);
  }
}

/**
 * 骨骼段起点精准定位（适用于局部几何从 y=0 生长到 y=designLen 的骨骼组件）
 * 将节点原点精确钉在关节 a，局部 +Y 严格指向关节 b，并可选带侧向参考向量消除扭转翻转。
 */
export function placeBoneFromTo(
  obj: THREE.Object3D,
  a: THREE.Vector3,
  b: THREE.Vector3,
  designLen: number,
  sideHint?: THREE.Vector3
): void {
  const diff = _alignDiff.subVectors(b, a);
  const len = diff.length();
  obj.position.copy(a);
  if (len > 1e-6) {
    const yAxis = diff.multiplyScalar(1 / len);
    if (sideHint) {
      const zAxis = _boneZ.crossVectors(sideHint, yAxis);
      if (zAxis.lengthSq() > 1e-6) {
        zAxis.normalize();
        const xAxis = _boneX.crossVectors(yAxis, zAxis).normalize();
        _boneMat.makeBasis(xAxis, yAxis, zAxis);
        obj.quaternion.setFromRotationMatrix(_boneMat);
      } else {
        obj.quaternion.setFromUnitVectors(_upVec, yAxis);
      }
    } else {
      obj.quaternion.setFromUnitVectors(_upVec, yAxis);
    }
  }
  obj.scale.set(1, len / Math.max(designLen, 1e-4), 1);
}

const _alignDiff = new THREE.Vector3();
const _upVec = new THREE.Vector3(0, 1, 0);
const _boneX = new THREE.Vector3();
const _boneZ = new THREE.Vector3();
const _boneMat = new THREE.Matrix4();
