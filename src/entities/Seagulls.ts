import * as THREE from 'three';

interface FlyingGull {
  root: THREE.Group;
  leftWing: THREE.Group;
  rightWing: THREE.Group;
  radius: number;
  altitude: number;
  speed: number;
  phase: number;
}

/**
 * 海港生命力互动海鸥系统：
 * 1. 两只在 8m×8m 上空优雅盘旋滑翔并周期拍翅的海鸥
 * 2. 一只栖息在中央广场木长椅靠背上的互动小海鸥：实时扭头盯着骑车鹈鹕，听到车铃会吓一跳原地扑棱翅膀起跳！
 */
export class HarborSeagulls {
  public readonly group = new THREE.Group();
  private readonly flyers: FlyingGull[] = [];
  private readonly perchGull: THREE.Group;
  private readonly perchHead: THREE.Group;
  private readonly perchWingL: THREE.Group;
  private readonly perchWingR: THREE.Group;
  private readonly perchBasePos: THREE.Vector3;
  private startleTimer = 0;

  constructor(benchPerchPos: THREE.Vector3) {
    this.perchBasePos = benchPerchPos.clone();

    const whiteMat = new THREE.MeshStandardMaterial({ color: '#f7f3eb', roughness: 0.65 });
    const grayWingMat = new THREE.MeshStandardMaterial({ color: '#8e9ea8', roughness: 0.62 });
    const tipBlackMat = new THREE.MeshStandardMaterial({ color: '#24292e', roughness: 0.5 });
    const beakMat = new THREE.MeshStandardMaterial({ color: '#f0b13a', roughness: 0.42 });
    const eyeMat = new THREE.MeshStandardMaterial({ color: '#141414', roughness: 0.15 });

    // ---- 1. 两只高空盘旋滑翔海鸥（严格控制在 8m × 8m 上空半径 <= 3.1m 内） ----
    const flyConfigs = [
      { radius: 2.85, altitude: 3.55, speed: 0.46, phase: 0.4 },
      { radius: 2.15, altitude: 4.15, speed: -0.38, phase: 3.1 },
    ];
    for (const cfg of flyConfigs) {
      const root = new THREE.Group();
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 10), whiteMat);
      body.scale.set(0.62, 0.56, 1.85);
      body.castShadow = true;
      root.add(body);

      const head = new THREE.Mesh(new THREE.SphereGeometry(0.052, 10, 8), whiteMat);
      head.position.set(0, 0.025, 0.14);
      root.add(head);

      const beak = new THREE.Mesh(new THREE.ConeGeometry(0.015, 0.068, 6), beakMat);
      beak.rotation.x = Math.PI / 2;
      beak.position.set(0, 0.018, 0.205);
      root.add(beak);

      const tail = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.012, 0.12), whiteMat);
      tail.position.set(0, 0.01, -0.17);
      root.add(tail);

      const buildFlyWing = (side: 1 | -1) => {
        const wg = new THREE.Group();
        wg.position.set(side * 0.04, 0.02, 0.02);
        const inner = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.014, 0.11), grayWingMat);
        inner.position.set(side * 0.12, 0, -0.01);
        inner.castShadow = true;
        wg.add(inner);
        const outer = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.011, 0.082), tipBlackMat);
        outer.position.set(side * 0.31, -0.01, -0.035);
        outer.rotation.y = -side * 0.24;
        outer.castShadow = true;
        wg.add(outer);
        return wg;
      };

      const leftWing = buildFlyWing(1);
      const rightWing = buildFlyWing(-1);
      root.add(leftWing, rightWing);
      this.group.add(root);

      this.flyers.push({ root, leftWing, rightWing, ...cfg });
    }

    // ---- 2. 长椅靠背上呆萌好奇的互动小海鸥 ----
    this.perchGull = new THREE.Group();
    this.perchGull.position.copy(this.perchBasePos);

    // 橘色双脚紧抓长椅顶缘
    for (const sx of [-0.026, 0.026]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.085, 6), beakMat);
      leg.position.set(sx, 0.042, 0);
      this.perchGull.add(leg);
    }

    const pBody = new THREE.Mesh(new THREE.SphereGeometry(0.075, 14, 12), whiteMat);
    pBody.scale.set(0.82, 0.85, 1.38);
    pBody.position.set(0, 0.125, -0.01);
    pBody.rotation.x = 0.22;
    pBody.castShadow = true;
    this.perchGull.add(pBody);

    const pTail = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.014, 0.10), tipBlackMat);
    pTail.position.set(0, 0.095, -0.125);
    pTail.rotation.x = -0.32;
    this.perchGull.add(pTail);

    // 可受惊扑棱的双收拢翅膀
    const makePerchWing = (side: 1 | -1) => {
      const g = new THREE.Group();
      g.position.set(side * 0.056, 0.145, 0.0);
      const w = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), grayWingMat);
      w.scale.set(0.32, 0.72, 1.65);
      w.position.set(side * 0.008, -0.015, -0.03);
      w.castShadow = true;
      g.add(w);
      return g;
    };
    this.perchWingL = makePerchWing(1);
    this.perchWingR = makePerchWing(-1);
    this.perchGull.add(this.perchWingL, this.perchWingR);

    // 可独立追踪骑车鹈鹕的小脑袋！
    this.perchHead = new THREE.Group();
    this.perchHead.position.set(0, 0.195, 0.055);
    const hMesh = new THREE.Mesh(new THREE.SphereGeometry(0.050, 12, 10), whiteMat);
    hMesh.castShadow = true;
    this.perchHead.add(hMesh);
    const hBeak = new THREE.Mesh(new THREE.ConeGeometry(0.014, 0.058, 6), beakMat);
    hBeak.rotation.x = Math.PI / 2;
    hBeak.position.set(0, -0.005, 0.068);
    this.perchHead.add(hBeak);
    for (const sx of [-0.036, 0.036]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.008, 8, 6), eyeMat);
      eye.position.set(sx, 0.012, 0.028);
      this.perchHead.add(eye);
    }
    this.perchGull.add(this.perchHead);
    this.group.add(this.perchGull);
  }

  public triggerStartle(): void {
    this.startleTimer = 1.25;
  }

  public update(dt: number, elapsed: number, pelicanWorldPos: THREE.Vector3): void {
    // 1. 高空盘旋海鸥流畅飞翔（间歇优雅滑翔 + 柔和拍翅）
    for (const f of this.flyers) {
      const a = elapsed * f.speed + f.phase;
      const x = Math.cos(a) * f.radius;
      const z = Math.sin(a) * f.radius;
      const y = f.altitude + Math.sin(elapsed * 0.9 + f.phase) * 0.22;
      f.root.position.set(x, y, z);

      const dirSign = Math.sign(f.speed);
      const tx = -Math.sin(a) * dirSign;
      const tz = Math.cos(a) * dirSign;
      f.root.rotation.set(0, Math.atan2(tx, tz), -dirSign * 0.24);

      // 5 秒周期内 2 秒轻拍翅膀，3 秒展翅滑翔
      const glideMod = (elapsed + f.phase * 2) % 5.0;
      const flap = glideMod < 2.1 ? Math.sin(glideMod * 11.0) * 0.55 : 0.14;
      f.leftWing.rotation.z = flap;
      f.rightWing.rotation.z = -flap;
    }

    // 2. 长椅小海鸥实时扭头盯着骑车鹈鹕，听见车铃就吓一跳扑棱翅膀！
    const dx = pelicanWorldPos.x - this.perchBasePos.x;
    const dz = pelicanWorldPos.z - this.perchBasePos.z;
    const targetYaw = Math.atan2(dx, dz);
    this.perchGull.rotation.y = targetYaw * 0.32;
    this.perchHead.rotation.y = targetYaw * 0.68 + Math.sin(elapsed * 2.1) * 0.06;
    this.perchHead.rotation.z = Math.sin(elapsed * 1.4) * 0.12;

    if (this.startleTimer > 0) {
      this.startleTimer = Math.max(0, this.startleTimer - dt);
      const p = 1 - this.startleTimer / 1.25;
      const hop = Math.sin(Math.min(p * 1.4, 1) * Math.PI) * 0.22;
      this.perchGull.position.set(this.perchBasePos.x, this.perchBasePos.y + hop, this.perchBasePos.z);
      const panicFlap = Math.sin(elapsed * 32) * 0.72 + 0.45;
      this.perchWingL.rotation.z = panicFlap;
      this.perchWingR.rotation.z = -panicFlap;
    } else {
      this.perchGull.position.copy(this.perchBasePos);
      this.perchWingL.rotation.z = THREE.MathUtils.lerp(this.perchWingL.rotation.z, 0, Math.min(1, dt * 8));
      this.perchWingR.rotation.z = THREE.MathUtils.lerp(this.perchWingR.rotation.z, 0, Math.min(1, dt * 8));
    }
  }
}
