import * as THREE from 'three';
import { BikeAnchors } from '../types';
import { TextureLibrary } from '../textures/pbrFactory';
import { createSeededRandom, placeBoneFromTo, solveTwoBoneIK, Spring1D } from '../utils/math';

interface VerletRibbon {
  nodes: THREE.Vector3[];
  prevNodes: THREE.Vector3[];
  segLen: number;
  width: number;
  mesh: THREE.Mesh;
  geometry: THREE.BufferGeometry;
}

interface WingRig {
  side: 1 | -1;
  shoulderLocal: THREE.Vector3;
  upperGroup: THREE.Group;
  forearmGroup: THREE.Group;
  handGroup: THREE.Group;
  primaryQuills: THREE.Mesh[];
}

interface LegRig {
  side: 1 | -1;
  hipLocal: THREE.Vector3;
  upperGroup: THREE.Group;
  lowerGroup: THREE.Group;
  footGroup: THREE.Group;
}

const UPPER_LEG_LEN = 0.43;
const LOWER_LEG_LEN = 0.42;
const UPPER_WING_LEN = 0.25;
const FOREARM_WING_LEN = 0.24;

/**
 * 电影级主角鹈鹕（Captain Pelly · White Coastal Pelican）
 * - Loft 有机流线饱满身躯 + 丝绒柔和覆羽材质 + 顺流贴服实体羽片
 * - 优雅 S 型 4 节柔性长颈 + 一体化顶点色渐变雕塑长喙 + 圆润 Q 弹半透明橘金喉囊
 * - 皮克斯级晶莹大眼（高反差瞳孔、琥珀金虹膜、立体眉弓、自然眨眼与眼球预视追踪）
 * - 复古黄铜飞行护目镜 + 双条实时 Verlet 物理红白条纹丝绸围巾
 * - 精准起点对齐 2-Bone IK 双腿（严丝合缝锁死水平踏板）与双翅（优雅贴合流线飞羽握紧牛皮车把）
 */
export class HeroPelican {
  public readonly group = new THREE.Group();

  private readonly torsoPivot = new THREE.Group();
  private readonly tailPivot = new THREE.Group();
  private readonly neck0 = new THREE.Group();
  private readonly neck1 = new THREE.Group();
  private readonly neck2 = new THREE.Group();
  private readonly headPivot = new THREE.Group();
  private readonly jawPivot = new THREE.Group();
  private readonly pouchMesh!: THREE.Mesh;
  private readonly crestGroup = new THREE.Group();

  private readonly leftEyePivot = new THREE.Group();
  private readonly rightEyePivot = new THREE.Group();
  private readonly upperEyelids: THREE.Mesh[] = [];
  private readonly lowerEyelids: THREE.Mesh[] = [];

  private readonly wings: [WingRig, WingRig];
  private readonly legs: [LegRig, LegRig];
  private readonly scarfAnchor = new THREE.Object3D();
  private readonly scarfRibbons: VerletRibbon[] = [];

  // 二级阻尼弹簧与表情物理
  private readonly pouchSpring = new Spring1D(0, 145, 9.5);
  private readonly crestSpring = new Spring1D(0, 95, 8.0);
  private readonly bodyBobSpring = new Spring1D(0, 160, 14);
  private blinkTimer = 2.6;
  private blinkPhase = 0;
  private happyBounce = 0;

  // 复用临时变量避免 GC
  private readonly tmpMid = new THREE.Vector3();
  private readonly tmpEnd = new THREE.Vector3();
  private readonly tmpRoot = new THREE.Vector3();
  private readonly tmpTarget = new THREE.Vector3();
  private readonly tmpPole = new THREE.Vector3();
  private readonly tmpSide = new THREE.Vector3();
  private readonly tmpWorldA = new THREE.Vector3();
  private readonly invGroupMat = new THREE.Matrix4();

  constructor(textures: TextureLibrary) {
    const rand = createSeededRandom(47472026);

    // ---- 电影级丝绒羽毛与生物 PBR 材质 ----
    const whitePlumageMat = new THREE.MeshPhysicalMaterial({
      color: '#fdf9f1',
      map: textures.featherBody.map,
      normalMap: textures.featherBody.normalMap,
      normalScale: new THREE.Vector2(0.32, 0.32),
      roughnessMap: textures.featherBody.roughnessMap,
      roughness: 0.76,
      metalness: 0.0,
      sheen: 0.82,
      sheenRoughness: 0.58,
      sheenColor: new THREE.Color('#fff4dc'),
    });

    const warmCreamFeatherMat = new THREE.MeshPhysicalMaterial({
      color: '#fbf3e4',
      map: textures.featherCard.map,
      alphaMap: textures.featherCard.alphaMap,
      normalMap: textures.featherCard.normalMap,
      normalScale: new THREE.Vector2(0.55, 0.55),
      alphaTest: 0.36,
      roughness: 0.72,
      sheen: 0.65,
      sheenColor: new THREE.Color('#ffebd0'),
      side: THREE.DoubleSide,
    });

    const charcoalPrimaryMat = new THREE.MeshPhysicalMaterial({
      color: '#222730',
      map: textures.featherCard.map,
      alphaMap: textures.featherCard.alphaMap,
      normalMap: textures.featherCard.normalMap,
      normalScale: new THREE.Vector2(0.65, 0.65),
      alphaTest: 0.36,
      roughness: 0.44,
      metalness: 0.14,
      sheen: 0.55,
      sheenColor: new THREE.Color('#647b96'),
      side: THREE.DoubleSide,
    });

    // 一体化顶点色渐变雕塑长喙材质
    const billVertexMat = new THREE.MeshPhysicalMaterial({
      vertexColors: true,
      roughness: 0.30,
      metalness: 0.02,
      clearcoat: 0.52,
      clearcoatRoughness: 0.24,
    });

    const jawRimMat = new THREE.MeshPhysicalMaterial({
      color: '#f2a549',
      roughness: 0.34,
      clearcoat: 0.42,
    });

    // 半透明圆润弹性橘金喉囊（阳光逆光透出温暖蜜桃红次表面质感！）
    const pouchMat = new THREE.MeshPhysicalMaterial({
      color: '#f38c40',
      emissive: new THREE.Color('#c84a16'),
      emissiveIntensity: 0.18,
      roughness: 0.44,
      metalness: 0.0,
      clearcoat: 0.28,
      clearcoatRoughness: 0.4,
      sheen: 0.6,
      sheenColor: new THREE.Color('#ffc98a'),
      transmission: 0.10,
      thickness: 0.24,
    });

    const legScaleMat = new THREE.MeshStandardMaterial({
      color: '#f08a2e',
      map: textures.birdScales.map,
      normalMap: textures.birdScales.normalMap,
      normalScale: new THREE.Vector2(0.85, 0.85),
      roughnessMap: textures.birdScales.roughnessMap,
      roughness: 0.52,
    });

    const brassMat = new THREE.MeshStandardMaterial({
      color: '#ddb05a',
      roughness: 0.22,
      metalness: 0.92,
      roughnessMap: textures.brushedMetal.roughnessMap,
    });

    const leatherMat = new THREE.MeshStandardMaterial({
      map: textures.leather.map,
      normalMap: textures.leather.normalMap,
      roughness: 0.55,
    });

    const scarfMat = new THREE.MeshPhysicalMaterial({
      map: textures.scarf.map,
      normalMap: textures.scarf.normalMap,
      roughnessMap: textures.scarf.roughnessMap,
      roughness: 0.58,
      sheen: 0.78,
      sheenRoughness: 0.4,
      sheenColor: new THREE.Color('#ffe0cf'),
      side: THREE.DoubleSide,
    });

    // ---- 1. 有机饱满流线躯干（稳坐鞍座上方且完整包覆，绝不漏出鞍座穿模！） ----
    this.torsoPivot.position.set(0, 0.92, -0.25);
    this.group.add(this.torsoPivot);

    const torsoMesh = this.buildOrganicTorso(whitePlumageMat, warmCreamFeatherMat, rand);
    this.torsoPivot.add(torsoMesh);

    // ---- 2. 11 根分层实体扇形尾羽 ----
    this.tailPivot.position.set(0, 0.09, -0.20);
    this.buildLayeredTail(warmCreamFeatherMat, charcoalPrimaryMat);
    this.torsoPivot.add(this.tailPivot);

    // ---- 3. 优雅 S 型 4 节长颈 + 雕塑头喙喉囊 + 皮克斯大眼 + 黄铜护目镜 ----
    this.buildArticulatedNeckAndHead(
      whitePlumageMat,
      warmCreamFeatherMat,
      billVertexMat,
      jawRimMat,
      pouchMat,
      brassMat,
      leatherMat,
      scarfMat,
      textures
    );

    this.pouchMesh = this.jawPivot.getObjectByName('gularPouch') as THREE.Mesh;

    // ---- 4. 双条实时 Verlet 物理红白条纹丝绸围巾飘带 ----
    this.initScarfRibbons(scarfMat);

    // ---- 5. 左右双翅（精准起点对齐 2-Bone IK + 顺流流线羽翼） ----
    const leftWing = this.buildWingRig(1, whitePlumageMat, warmCreamFeatherMat, charcoalPrimaryMat);
    const rightWing = this.buildWingRig(-1, whitePlumageMat, warmCreamFeatherMat, charcoalPrimaryMat);
    this.wings = [leftWing, rightWing];

    // ---- 6. 左右双腿（精准起点对齐 2-Bone IK + 锥形白羽大腿 + 鳞片胫骨 + 三趾大脚蹼） ----
    const leftLeg = this.buildLegRig(1, whitePlumageMat, legScaleMat);
    const rightLeg = this.buildLegRig(-1, whitePlumageMat, legScaleMat);
    this.legs = [leftLeg, rightLeg];
  }

  /**
   * 弧曲微拱的实体羽片几何体（羽根在 y=0，沿 +Y 生长到 length）
   */
  private createCurvedFeatherGeo(width: number, length: number, curl = 0.025): THREE.BufferGeometry {
    const geo = new THREE.PlaneGeometry(width, length, 4, 8);
    geo.translate(0, length * 0.5, 0);
    const pos = geo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const t = y / length;
      const nx = x / (width * 0.5);
      const zCurve = -t * t * curl - (1 - nx * nx) * width * 0.09;
      pos.setZ(i, zCurve);
    }
    geo.computeVertexNormals();
    return geo;
  }

  /**
   * 雕刻水鸟饱满流线躯干 Loft 网格 + 贴服顺向丝绒覆羽层次
   */
  private buildOrganicTorso(
    whitePlumageMat: THREE.Material,
    featherCardMat: THREE.Material,
    rand: () => number
  ): THREE.Group {
    const g = new THREE.Group();

    const slices = 32;
    const radial = 28;
    const spinePts = [
      new THREE.Vector3(0, 0.08, -0.22), // 尾基
      new THREE.Vector3(0, 0.075, -0.09), // 饱满坐臀
      new THREE.Vector3(0, 0.14, 0.03),  // 圆润腹胸
      new THREE.Vector3(0, 0.255, 0.14), // 挺拔饱满白胸脯
      new THREE.Vector3(0, 0.365, 0.16), // 柔顺肩颈根
    ];
    const spineCurve = new THREE.CatmullRomCurve3(spinePts);

    const positions: number[] = [];
    const uvs: number[] = [];
    const indices: number[] = [];
    const featherSlots: { pos: THREE.Vector3; normal: THREE.Vector3; dir: THREE.Vector3; scale: number }[] = [];

    for (let i = 0; i <= slices; i++) {
      const t = i / slices;
      const center = spineCurve.getPoint(t);
      const tangent = spineCurve.getTangent(t).normalize();
      const up = new THREE.Vector3(0, 1, 0);
      const right = new THREE.Vector3().crossVectors(up, tangent).normalize();
      const localUp = new THREE.Vector3().crossVectors(tangent, right).normalize();

      const env = Math.sin(Math.pow(t, 0.68) * Math.PI);
      const rx = Math.max(0.016, 0.205 * env * (1 + 0.12 * Math.sin(t * Math.PI)));
      const ry = Math.max(0.016, 0.185 * env * (0.94 + 0.20 * Math.sin(t * Math.PI * 1.1)));

      for (let j = 0; j <= radial; j++) {
        const u = j / radial;
        const a = u * Math.PI * 2;
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        const bellyBoost = sa < 0 ? 1.06 : 0.96;
        const px = center.x + right.x * ca * rx + localUp.x * sa * ry * bellyBoost;
        const py = center.y + right.y * ca * rx + localUp.y * sa * ry * bellyBoost;
        const pz = center.z + right.z * ca * rx + localUp.z * sa * ry * bellyBoost;

        positions.push(px, py, pz);
        uvs.push(u, t);

        // 在背侧与胸侧贴服顺流羽毛卡片，微倾贴合体表避免生硬翘起
        if (i >= 6 && i <= slices - 6 && i % 3 === 0 && j < radial && j % 2 === 0 && sa > -0.15) {
          const p = new THREE.Vector3(px, py, pz);
          const n = p.clone().sub(center).normalize();
          const dir = tangent.clone().negate().addScaledVector(n, 0.04).normalize();
          featherSlots.push({ pos: p, normal: n, dir, scale: 0.62 + 0.30 * env });
        }
      }
    }

    const stride = radial + 1;
    for (let i = 0; i < slices; i++) {
      for (let j = 0; j < radial; j++) {
        const a = i * stride + j;
        indices.push(a, a + stride, a + 1, a + 1, a + stride, a + stride + 1);
      }
    }

    const torsoGeo = new THREE.BufferGeometry();
    torsoGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    torsoGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    torsoGeo.setIndex(indices);
    torsoGeo.computeVertexNormals();

    const torsoMesh = new THREE.Mesh(torsoGeo, whitePlumageMat);
    torsoMesh.castShadow = true;
    torsoMesh.receiveShadow = true;
    g.add(torsoMesh);

    // 顺流贴服躯干的实体柔美覆羽（羽面严格贴合体表法线，剪影蓬松柔和不炸毛！）
    const cardGeo = this.createCurvedFeatherGeo(0.058, 0.105, 0.012);
    const cardInst = new THREE.InstancedMesh(cardGeo, featherCardMat, featherSlots.length);
    const dummy = new THREE.Object3D();
    const yAxis = new THREE.Vector3();
    const xAxis = new THREE.Vector3();
    const zAxis = new THREE.Vector3();
    const mat = new THREE.Matrix4();
    const tint = new THREE.Color();

    featherSlots.forEach((slot, idx) => {
      dummy.position.copy(slot.pos).addScaledVector(slot.normal, -0.002);
      yAxis.copy(slot.dir).normalize();
      xAxis.crossVectors(yAxis, slot.normal).normalize();
      zAxis.crossVectors(xAxis, yAxis).normalize();
      mat.makeBasis(xAxis, yAxis, zAxis);
      dummy.quaternion.setFromRotationMatrix(mat);
      const sc = slot.scale * (0.85 + rand() * 0.22);
      dummy.scale.set(sc, sc, sc);
      dummy.updateMatrix();
      cardInst.setMatrixAt(idx, dummy.matrix);

      const warm = 0.96 + rand() * 0.04;
      tint.setRGB(warm, warm * 0.985, warm * 0.96);
      cardInst.setColorAt(idx, tint);
    });
    cardInst.castShadow = true;
    cardInst.receiveShadow = true;
    g.add(cardInst);

    return g;
  }

  private buildLayeredTail(whiteCardMat: THREE.Material, darkCardMat: THREE.Material): void {
    const outerGeo = this.createCurvedFeatherGeo(0.056, 0.23, 0.032);
    const innerGeo = this.createCurvedFeatherGeo(0.050, 0.17, 0.022);

    for (let i = -4; i <= 4; i++) {
      const f = new THREE.Mesh(outerGeo, Math.abs(i) === 4 ? darkCardMat : whiteCardMat);
      f.rotation.x = -Math.PI * 0.56 + Math.abs(i) * 0.025;
      f.rotation.z = i * 0.12;
      f.position.set(i * 0.011, 0.02 - Math.abs(i) * 0.004, -0.02);
      f.castShadow = true;
      this.tailPivot.add(f);
    }
    for (let i = -2; i <= 2; i++) {
      const topCovert = new THREE.Mesh(innerGeo, whiteCardMat);
      topCovert.rotation.x = -Math.PI * 0.50;
      topCovert.rotation.z = i * 0.13;
      topCovert.position.set(i * 0.013, 0.042, 0.01);
      this.tailPivot.add(topCovert);
    }
  }

  private buildArticulatedNeckAndHead(
    whitePlumageMat: THREE.Material,
    whiteCardMat: THREE.Material,
    billVertexMat: THREE.Material,
    jawRimMat: THREE.Material,
    pouchMat: THREE.Material,
    brassMat: THREE.Material,
    leatherMat: THREE.Material,
    scarfMat: THREE.Material,
    textures: TextureLibrary
  ): void {
    // 真正优雅的水鸟 S 型柔性颈部：肩根略后仰 -> 中颈优雅前拱上扬 -> 头颅舒展前看！
    this.neck0.position.set(0, 0.34, 0.145);
    this.torsoPivot.add(this.neck0);

    // 饱满胸颈过渡绒球 + 红白水手围巾领圈
    const neckCollar = new THREE.Mesh(new THREE.SphereGeometry(0.115, 20, 16), whitePlumageMat);
    neckCollar.scale.set(1.02, 0.92, 1.08);
    neckCollar.castShadow = true;
    this.neck0.add(neckCollar);

    const scarfWrap = new THREE.Mesh(new THREE.TorusGeometry(0.098, 0.028, 14, 28), scarfMat);
    scarfWrap.rotation.x = Math.PI / 2 + 0.22;
    scarfWrap.position.set(0, 0.032, 0.008);
    scarfWrap.castShadow = true;
    this.neck0.add(scarfWrap);

    const scarfKnot = new THREE.Mesh(new THREE.SphereGeometry(0.038, 12, 10), scarfMat);
    scarfKnot.scale.set(1.15, 0.85, 0.95);
    scarfKnot.position.set(0, 0.012, -0.10);
    scarfKnot.castShadow = true;
    this.neck0.add(scarfKnot);

    this.scarfAnchor.position.set(0, 0.012, -0.118);
    this.neck0.add(this.scarfAnchor);

    // 3 节流畅融合 S 型鹅颈（带圆滑关节过渡球）
    const makeNeckSegment = (len: number, rBot: number, rTop: number) => {
      const g = new THREE.Group();
      const cyl = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, len, 20, 6), whitePlumageMat);
      cyl.position.y = len * 0.5;
      cyl.castShadow = true;
      cyl.receiveShadow = true;
      g.add(cyl);
      const joint = new THREE.Mesh(new THREE.SphereGeometry(rTop * 1.02, 16, 12), whitePlumageMat);
      joint.position.y = len;
      g.add(joint);
      return g;
    };

    // S 形底座：先柔和向后上方起势 (-0.28)，再向前上方挺拔上扬 (+0.54)，顶部舒展微收 (-0.18)！
    this.neck0.add(makeNeckSegment(0.135, 0.092, 0.072));
    this.neck0.rotation.x = -0.26;

    this.neck1.position.set(0, 0.135, 0);
    this.neck1.add(makeNeckSegment(0.145, 0.072, 0.062));
    this.neck1.rotation.x = 0.50;
    this.neck0.add(this.neck1);

    this.neck2.position.set(0, 0.145, 0);
    this.neck2.add(makeNeckSegment(0.120, 0.062, 0.058));
    this.neck2.rotation.x = -0.22;
    this.neck1.add(this.neck2);

    // 颈背顺流柔和蓬松小冠羽
    const maneGeo = this.createCurvedFeatherGeo(0.034, 0.088, 0.028);
    for (let i = 0; i < 5; i++) {
      const mf = new THREE.Mesh(maneGeo, whiteCardMat);
      mf.position.set((i % 2 === 0 ? 1 : -1) * 0.01, 0.03 + i * 0.022, -0.054);
      mf.rotation.x = -Math.PI * 0.78;
      mf.rotation.z = (i % 2 === 0 ? 1 : -1) * 0.12;
      this.neck1.add(mf);
    }

    // ---- 头部总成 ----
    this.headPivot.position.set(0, 0.120, 0.015);
    this.neck2.add(this.headPivot);

    // 雕塑流线鹅蛋头颅 + 丰润腮羽面颊
    const headGeo = new THREE.SphereGeometry(0.088, 24, 18);
    headGeo.scale(0.88, 0.94, 1.18);
    const headMesh = new THREE.Mesh(headGeo, whitePlumageMat);
    headMesh.position.set(0, 0.024, 0.018);
    headMesh.castShadow = true;
    headMesh.receiveShadow = true;
    this.headPivot.add(headMesh);

    // 皮克斯俏皮头顶冠羽簇（3 撮微翘流线绒羽）
    this.crestGroup.position.set(0, 0.102, -0.028);
    const crestGeo = this.createCurvedFeatherGeo(0.030, 0.105, 0.042);
    for (const c of [
      { rx: -1.18, rz: 0.0, s: 1.12 },
      { rx: -1.36, rz: 0.22, s: 0.88 },
      { rx: -1.34, rz: -0.22, s: 0.88 },
    ]) {
      const cf = new THREE.Mesh(crestGeo, whiteCardMat);
      cf.rotation.set(c.rx, 0, c.rz);
      cf.scale.setScalar(c.s);
      cf.castShadow = true;
      this.crestGroup.add(cf);
    }
    this.headPivot.add(this.crestGroup);

    // ---- 一体化高细分顶点色渐变雕刻上喙（喙脊+扁匙+柔和微勾喙尖浑然一体！） ----
    const billGroup = new THREE.Group();
    billGroup.position.set(0, 0.024, 0.092);
    billGroup.rotation.x = 0.08;

    const upperLen = 0.345;
    const uSlices = 28;
    const uRad = 20;
    const uPos: number[] = [];
    const uCols: number[] = [];
    const uIdx: number[] = [];

    const cRoot = new THREE.Color('#f6c96b');
    const cMid = new THREE.Color('#f19d42');
    const cRidge = new THREE.Color('#e36e38');
    const cTip = new THREE.Color('#d64f2c');
    const tmpCol = new THREE.Color();

    for (let i = 0; i <= uSlices; i++) {
      const t = i / uSlices;
      const z = t * upperLen;
      const tipTaper = Math.pow(Math.max(0, 1 - Math.pow(t, 5.2)), 0.48);
      const width = 0.044 * (1 - 0.18 * t) * tipTaper + 0.002;
      const height = 0.038 * (1 - 0.62 * t) * tipTaper + 0.002;
      // 末端平滑柔和微弯下勾（自然形成优雅喙钩 unguis，完全一体化！）
      const hookDrop = t > 0.82 ? Math.pow((t - 0.82) / 0.18, 2.2) * 0.036 : 0;
      const yBase = -t * t * 0.012 - hookDrop;

      for (let j = 0; j <= uRad; j++) {
        const a = (j / uRad) * Math.PI * 2;
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        // 顶部柔和隆起中央角质脊梁 + 底部平坦贴合下颌
        const ridgeBump = sa > 0.65 ? Math.pow((sa - 0.65) / 0.35, 1.6) * 0.008 * (1 - t * 0.6) : 0;
        const yOff = sa >= 0 ? Math.pow(sa, 0.82) * height + ridgeBump : sa * height * 0.2;
        uPos.push(ca * width, yBase + yOff, z);

        // 平滑自然角质渐变色（根部鹅黄 -> 喙身琥珀 -> 脊梁和喙尖温暖珊瑚红）
        tmpCol.copy(cRoot).lerp(cMid, THREE.MathUtils.smoothstep(t, 0.08, 0.72));
        if (sa > 0.68) {
          tmpCol.lerp(cRidge, ((sa - 0.68) / 0.32) * 0.55);
        }
        tmpCol.lerp(cTip, THREE.MathUtils.smoothstep(t, 0.78, 1.0));
        uCols.push(tmpCol.r, tmpCol.g, tmpCol.b);
      }
    }
    const uStride = uRad + 1;
    for (let i = 0; i < uSlices; i++) {
      for (let j = 0; j < uRad; j++) {
        const a = i * uStride + j;
        uIdx.push(a, a + uStride, a + 1, a + 1, a + uStride, a + uStride + 1);
      }
    }
    const upperBillGeo = new THREE.BufferGeometry();
    upperBillGeo.setAttribute('position', new THREE.Float32BufferAttribute(uPos, 3));
    upperBillGeo.setAttribute('color', new THREE.Float32BufferAttribute(uCols, 3));
    upperBillGeo.setIndex(uIdx);
    upperBillGeo.computeVertexNormals();
    const upperBillMesh = new THREE.Mesh(upperBillGeo, billVertexMat);
    upperBillMesh.castShadow = true;
    upperBillMesh.receiveShadow = true;
    billGroup.add(upperBillMesh);

    // ---- 下颌骨弓 + 圆润饱满 Q 弹橘金半透明大喉囊 ----
    this.jawPivot.position.set(0, -0.006, 0.002);
    billGroup.add(this.jawPivot);

    const jawPts = [
      new THREE.Vector3(0.038, 0.0, -0.005),
      new THREE.Vector3(0.033, -0.008, 0.14),
      new THREE.Vector3(0.022, -0.015, 0.27),
      new THREE.Vector3(0.0, -0.020, 0.328),
      new THREE.Vector3(-0.022, -0.015, 0.27),
      new THREE.Vector3(-0.033, -0.008, 0.14),
      new THREE.Vector3(-0.038, 0.0, -0.005),
    ];
    const jawRim = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(jawPts), 30, 0.0082, 8, false),
      jawRimMat
    );
    jawRim.castShadow = true;
    this.jawPivot.add(jawRim);

    // 圆润丰满的“U形水滴吊袋”大喉囊（底部圆滑丰润，绝不尖锐！）
    const pouchGeo = new THREE.SphereGeometry(1, 28, 22);
    const pAttr = pouchGeo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pAttr.count; i++) {
      const x = pAttr.getX(i);
      const y = pAttr.getY(i);
      const z = pAttr.getZ(i);
      const nz = (z + 1) * 0.5; // 0 咽喉根, 1 喙尖
      const widthEnv = Math.pow(Math.sin(Math.pow(nz, 0.78) * Math.PI), 0.72) * 0.056 + 0.005;
      // 圆润饱满 U 型垂度分布（前中后弧度优雅圆润，无缝衔接下颈喉部）
      const sagEnv = Math.pow(Math.sin(Math.pow(nz, 0.85) * Math.PI), 0.65);
      const sagDepth = sagEnv * 0.128;
      const py = y > 0 ? y * 0.014 : y * sagDepth;
      const pz = nz * 0.33 - 0.032;
      pAttr.setXYZ(i, x * widthEnv, py - 0.004, pz);
    }
    pouchGeo.computeVertexNormals();
    const pouchMesh = new THREE.Mesh(pouchGeo, pouchMat);
    pouchMesh.name = 'gularPouch';
    pouchMesh.castShadow = true;
    pouchMesh.receiveShadow = true;
    this.jawPivot.add(pouchMesh);

    this.headPivot.add(billGroup);

    // ---- 皮克斯动画主角级传神大眼睛（清晰乌黑瞳孔 + 闪耀琥珀金虹膜 + 明亮眼神光 + 立体眉羽弧！） ----
    const eyeBallMat = new THREE.MeshStandardMaterial({
      map: textures.eyeIrisMap,
      roughness: 0.10,
      metalness: 0.02,
    });
    const corneaMat = new THREE.MeshPhysicalMaterial({
      color: '#ffffff',
      roughness: 0.02,
      metalness: 0.0,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
      transparent: true,
      opacity: 0.18,
    });
    const eyeRingMat = new THREE.MeshStandardMaterial({ color: '#f2ba58', roughness: 0.62 });
    const lidMat = new THREE.MeshStandardMaterial({ color: '#f5ead6', roughness: 0.74 });

    for (const side of [1, -1] as const) {
      const socket = new THREE.Group();
      socket.position.set(side * 0.055, 0.048, 0.072);
      // 眼睛略微前转至 32° 让正面和 3/4 英雄镜头都充满灵动眼神魅力！
      socket.rotation.y = side * 0.54;

      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.0255, 0.0052, 10, 22), eyeRingMat);
      ring.position.z = 0.002;
      socket.add(ring);

      const eyePivot = side === 1 ? this.leftEyePivot : this.rightEyePivot;
      const ball = new THREE.Mesh(new THREE.SphereGeometry(0.024, 20, 16), eyeBallMat);
      ball.rotation.y = -Math.PI / 2;
      eyePivot.add(ball);

      const cornea = new THREE.Mesh(new THREE.SphereGeometry(0.0252, 16, 12), corneaMat);
      eyePivot.add(cornea);
      socket.add(eyePivot);

      // 俏皮白色立体眉弓（赋予角色自信与爽朗神态！）
      const brow = new THREE.Mesh(new THREE.CapsuleGeometry(0.0065, 0.026, 4, 8), whitePlumageMat);
      brow.rotation.z = Math.PI / 2 + side * 0.18;
      brow.position.set(0, 0.029, 0.008);
      socket.add(brow);

      const upperLid = new THREE.Mesh(
        new THREE.SphereGeometry(0.0262, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.52),
        lidMat
      );
      upperLid.rotation.x = -0.88;
      socket.add(upperLid);
      this.upperEyelids.push(upperLid);

      const lowerLid = new THREE.Mesh(
        new THREE.SphereGeometry(0.0260, 16, 10, 0, Math.PI * 2, Math.PI * 0.48, Math.PI * 0.52),
        lidMat
      );
      lowerLid.rotation.x = 0.80;
      socket.add(lowerLid);
      this.lowerEyelids.push(lowerLid);

      this.headPivot.add(socket);
    }

    // ---- 复古黄铜飞行员护目镜（潇洒架在额头，镜片透出琥珀光学反光！） ----
    const goggles = new THREE.Group();
    goggles.position.set(0, 0.092, 0.044);
    goggles.rotation.x = -0.56;

    const amberLensMat = new THREE.MeshPhysicalMaterial({
      color: '#eb9d34',
      roughness: 0.06,
      metalness: 0.14,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.76,
    });

    for (const side of [-1, 1]) {
      const cup = new THREE.Group();
      cup.position.set(side * 0.042, 0, 0.015);
      cup.rotation.y = side * 0.22;

      const brassRim = new THREE.Mesh(new THREE.CylinderGeometry(0.029, 0.031, 0.022, 20, 1, true), brassMat);
      brassRim.rotation.x = Math.PI / 2;
      brassRim.castShadow = true;
      cup.add(brassRim);

      const ringFront = new THREE.Mesh(new THREE.TorusGeometry(0.029, 0.0046, 8, 20), brassMat);
      ringFront.position.z = 0.011;
      cup.add(ringFront);

      const cushion = new THREE.Mesh(new THREE.TorusGeometry(0.030, 0.0065, 8, 18), leatherMat);
      cushion.position.z = -0.010;
      cup.add(cushion);

      const glass = new THREE.Mesh(new THREE.SphereGeometry(0.027, 16, 12), amberLensMat);
      glass.scale.set(1, 1, 0.35);
      glass.position.z = 0.008;
      cup.add(glass);

      goggles.add(cup);
    }

    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.014, 0.008), leatherMat);
    bridge.position.set(0, 0, 0.018);
    goggles.add(bridge);

    const strap = new THREE.Mesh(new THREE.TorusGeometry(0.084, 0.009, 8, 28), leatherMat);
    strap.rotation.x = Math.PI / 2;
    strap.scale.set(0.95, 1.15, 1);
    strap.position.set(0, -0.01, -0.048);
    goggles.add(strap);

    this.headPivot.add(goggles);
  }

  private initScarfRibbons(scarfMat: THREE.Material): void {
    const configs = [
      { count: 14, segLen: 0.044, width: 0.072 },
      { count: 11, segLen: 0.040, width: 0.054 },
    ];

    for (const cfg of configs) {
      const nodes: THREE.Vector3[] = [];
      const prevNodes: THREE.Vector3[] = [];
      for (let i = 0; i < cfg.count; i++) {
        const p = new THREE.Vector3(0, 1.27 - i * 0.01, -0.22 - i * cfg.segLen);
        nodes.push(p);
        prevNodes.push(p.clone());
      }

      const vertCount = cfg.count * 2;
      const positions = new Float32Array(vertCount * 3);
      const uvs = new Float32Array(vertCount * 2);
      const indices: number[] = [];

      for (let i = 0; i < cfg.count; i++) {
        const v = i / (cfg.count - 1);
        uvs[i * 4] = 0;
        uvs[i * 4 + 1] = v;
        uvs[i * 4 + 2] = 1;
        uvs[i * 4 + 3] = v;
        if (i < cfg.count - 1) {
          const a = i * 2;
          indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
        }
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
      geo.setIndex(indices);

      const mesh = new THREE.Mesh(geo, scarfMat);
      mesh.castShadow = true;
      mesh.frustumCulled = false;
      this.group.add(mesh);

      this.scarfRibbons.push({
        nodes,
        prevNodes,
        segLen: cfg.segLen,
        width: cfg.width,
        mesh,
        geometry: geo,
      });
    }
  }

  /**
   * 雕塑级双翅：所有几何体严格从 y=0（起点关节）生长到 y=designLen（终点关节），
   * 配合 placeBoneFromTo + sideHint 锁死翼背朝向，羽毛顺滑向后下展布，绝不偏移、绝不炸毛！
   */
  private buildWingRig(
    side: 1 | -1,
    whitePlumageMat: THREE.Material,
    whiteCardMat: THREE.Material,
    blackCardMat: THREE.Material
  ): WingRig {
    const upperGroup = new THREE.Group();
    const forearmGroup = new THREE.Group();
    const handGroup = new THREE.Group();
    const primaryQuills: THREE.Mesh[] = [];

    // 1. 上臂羽翼（y: 0 -> UPPER_WING_LEN = 0.25）
    // 丰润水滴肩羽完美融入躯干，彻底消除僵硬球关节感
    const shoulderCap = new THREE.Mesh(new THREE.SphereGeometry(0.078, 18, 14), whitePlumageMat);
    shoulderCap.scale.set(0.82, 1.05, 1.32);
    shoulderCap.position.set(0, 0.01, -0.01);
    shoulderCap.castShadow = true;
    upperGroup.add(shoulderCap);

    // 饱满流线翼型上臂实体（沿 +Y，Z 方向呈厚水鸟翼弦）
    const upperProfile = [
      new THREE.Vector2(0.062, 0.0),
      new THREE.Vector2(0.066, 0.07),
      new THREE.Vector2(0.056, 0.17),
      new THREE.Vector2(0.048, UPPER_WING_LEN),
    ];
    const upperBody = new THREE.Mesh(new THREE.LatheGeometry(upperProfile, 18), whitePlumageMat);
    upperBody.scale.set(0.76, 1.0, 1.38);
    upperBody.castShadow = true;
    upperGroup.add(upperBody);

    const elbowBall = new THREE.Mesh(new THREE.SphereGeometry(0.049, 16, 12), whitePlumageMat);
    elbowBall.position.y = UPPER_WING_LEN;
    elbowBall.scale.set(0.84, 1.05, 1.24);
    upperGroup.add(elbowBall);

    // 沿上臂下后缘（-Z 侧）层层紧密覆盖的 7 片柔美大覆羽（自然包裹过渡肘部！）
    const covGeo = this.createCurvedFeatherGeo(0.076, 0.185, 0.024);
    for (let i = 0; i < 7; i++) {
      const f = new THREE.Mesh(covGeo, whiteCardMat);
      f.position.set(0, 0.02 + i * 0.036, -0.042);
      f.rotation.set(-0.68 - i * 0.05, 0, 0);
      f.castShadow = true;
      upperGroup.add(f);
    }

    // 2. 前臂羽翼（y: 0 -> FOREARM_WING_LEN = 0.24）
    const foreProfile = [
      new THREE.Vector2(0.048, 0.0),
      new THREE.Vector2(0.044, 0.09),
      new THREE.Vector2(0.036, 0.18),
      new THREE.Vector2(0.028, FOREARM_WING_LEN),
    ];
    const foreBody = new THREE.Mesh(new THREE.LatheGeometry(foreProfile, 16), whitePlumageMat);
    foreBody.scale.set(0.74, 1.0, 1.32);
    foreBody.castShadow = true;
    forearmGroup.add(foreBody);

    // 沿前臂下后缘（-Z）紧密层叠、优雅向后下垂展的 7 根次级飞羽（白 -> 炭黑自然过渡）
    const secGeo = this.createCurvedFeatherGeo(0.062, 0.20, 0.026);
    for (let i = 0; i < 7; i++) {
      const sf = new THREE.Mesh(secGeo, i >= 5 ? blackCardMat : whiteCardMat);
      sf.position.set(0, 0.015 + i * 0.032, -0.034);
      sf.rotation.set(-1.35 - i * 0.05, 0, 0);
      sf.castShadow = true;
      forearmGroup.add(sf);
    }

    // 3. 翼尖手部（精准落在牛皮车把握把上！）
    const wristPad = new THREE.Mesh(new THREE.SphereGeometry(0.032, 14, 10), whitePlumageMat);
    wristPad.scale.set(0.95, 0.78, 1.25);
    wristPad.castShadow = true;
    handGroup.add(wristPad);

    // 3 根轻巧包裹抓握牛皮车把的柔韧白羽指尖
    const fingerGeo = this.createCurvedFeatherGeo(0.020, 0.062, 0.038);
    for (let k = -1; k <= 1; k++) {
      const tip = new THREE.Mesh(fingerGeo, whiteCardMat);
      tip.position.set(side * 0.008, 0.014, k * 0.015);
      tip.rotation.set(1.75, 0, -side * 0.35);
      handGroup.add(tip);
    }

    // 5 根白鹈鹕招牌炭黑修长初级飞羽：沿车体后外下方 (-Z, -Y, ±X) 洒脱拖曳！
    const priGeo = this.createCurvedFeatherGeo(0.046, 0.245, 0.036);
    for (let i = 0; i < 5; i++) {
      const pf = new THREE.Mesh(priGeo, blackCardMat);
      pf.position.set(side * (0.016 + i * 0.004), -0.008 - i * 0.006, -0.018 - i * 0.010);
      // rotation.x ≈ -2.05 让原本沿 +Y 生长的羽毛精准指向“后下方 (-Z, -Y)”，优雅自然绝不朝天竖起！
      pf.rotation.set(-2.02 - i * 0.07, side * (0.18 + i * 0.05), -side * (0.28 + i * 0.05));
      pf.scale.setScalar(0.96 - i * 0.08);
      pf.castShadow = true;
      handGroup.add(pf);
      primaryQuills.push(pf);
    }

    this.group.add(upperGroup, forearmGroup, handGroup);

    return {
      side,
      shoulderLocal: new THREE.Vector3(side * 0.165, 0.265, 0.095),
      upperGroup,
      forearmGroup,
      handGroup,
      primaryQuills,
    };
  }

  /**
   * 雕塑级双腿：所有几何体严格从 y=0（起点关节）生长到 y=designLen（终点关节），
   * 绝无半骨偏移，大腿白羽自然融入躯干、橘色大脚蹼严丝合缝贴在水平踏板上！
   */
  private buildLegRig(
    side: 1 | -1,
    whitePlumageMat: THREE.Material,
    legScaleMat: THREE.Material
  ): LegRig {
    const upperGroup = new THREE.Group();

    // 圆润白羽髋球完美接缝躯干下侧
    const hipBall = new THREE.Mesh(new THREE.SphereGeometry(0.076, 16, 12), whitePlumageMat);
    hipBall.castShadow = true;
    upperGroup.add(hipBall);

    // 柔和流线锥形白羽大腿（y: 0 -> 0.28）彻底告别生硬平顶圆柱！
    const thighProfile = [
      new THREE.Vector2(0.074, 0.0),
      new THREE.Vector2(0.070, 0.08),
      new THREE.Vector2(0.058, 0.18),
      new THREE.Vector2(0.042, 0.25),
      new THREE.Vector2(0.028, 0.285),
    ];
    const thighFeather = new THREE.Mesh(new THREE.LatheGeometry(thighProfile, 16), whitePlumageMat);
    thighFeather.castShadow = true;
    thighFeather.receiveShadow = true;
    upperGroup.add(thighFeather);

    // 橘色下段大腿（y: 0.26 -> UPPER_LEG_LEN = 0.43）
    const lowerThigh = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.028, 0.17, 14), legScaleMat);
    lowerThigh.position.y = 0.345;
    lowerThigh.castShadow = true;
    upperGroup.add(lowerThigh);

    // 圆滑橘色膝关节球（精准位于 y = UPPER_LEG_LEN = 0.43）
    const kneeJoint = new THREE.Mesh(new THREE.SphereGeometry(0.025, 14, 10), legScaleMat);
    kneeJoint.position.y = UPPER_LEG_LEN;
    upperGroup.add(kneeJoint);

    // 细长结实的橘色鳞片跗跖小腿（严格从 y=0 膝关节 -> y=LOWER_LEG_LEN=0.42 脚踝！）
    const lowerGroup = new THREE.Group();
    const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.022, LOWER_LEG_LEN, 14), legScaleMat);
    shin.position.y = LOWER_LEG_LEN * 0.5;
    shin.castShadow = true;
    lowerGroup.add(shin);

    // 全蹼橘色大脚掌（原点精准钉在脚踝处，三趾向前平踏在水平踏板上！）
    const footGroup = new THREE.Group();
    const ankle = new THREE.Mesh(new THREE.SphereGeometry(0.020, 12, 10), legScaleMat);
    ankle.position.set(0, 0.012, 0.0);
    footGroup.add(ankle);

    const clawMat = new THREE.MeshStandardMaterial({ color: '#3b2c22', roughness: 0.36 });
    const webMat = new THREE.MeshPhysicalMaterial({
      color: '#eb7d28',
      roughness: 0.44,
      clearcoat: 0.28,
      side: THREE.DoubleSide,
    });

    const toeAngles = [-0.40, 0.0, 0.40];
    const toeLens = [0.112, 0.128, 0.112];
    const toeTips: THREE.Vector3[] = [];

    toeAngles.forEach((a, idx) => {
      const len = toeLens[idx];
      const toe = new THREE.Mesh(new THREE.CapsuleGeometry(0.010, len, 6, 8), legScaleMat);
      toe.rotation.x = Math.PI / 2;
      toe.rotation.z = -a;
      toe.position.set(Math.sin(a) * len * 0.50, 0.008, Math.cos(a) * len * 0.50);
      toe.castShadow = true;
      footGroup.add(toe);

      const tipPos = new THREE.Vector3(Math.sin(a) * (len + 0.010), 0.006, Math.cos(a) * (len + 0.010));
      toeTips.push(tipPos);

      const claw = new THREE.Mesh(new THREE.ConeGeometry(0.007, 0.024, 6), clawMat);
      claw.rotation.x = Math.PI * 0.62;
      claw.rotation.z = -a;
      claw.position.copy(tipPos).add(new THREE.Vector3(Math.sin(a) * 0.008, -0.002, Math.cos(a) * 0.008));
      footGroup.add(claw);
    });

    const backToe = new THREE.Mesh(new THREE.CapsuleGeometry(0.0085, 0.048, 6, 8), legScaleMat);
    backToe.rotation.x = Math.PI / 2;
    backToe.position.set(0, 0.008, -0.034);
    footGroup.add(backToe);

    // 双片连蹼扇膜
    const webGeo = new THREE.BufferGeometry();
    const wVerts = new Float32Array([
      0, 0.007, 0.0,
      toeTips[0].x * 0.92, 0.005, toeTips[0].z * 0.92,
      toeTips[1].x * 0.92, 0.005, toeTips[1].z * 0.92,
      0, 0.007, 0.0,
      toeTips[1].x * 0.92, 0.005, toeTips[1].z * 0.92,
      toeTips[2].x * 0.92, 0.005, toeTips[2].z * 0.92,
    ]);
    webGeo.setAttribute('position', new THREE.BufferAttribute(wVerts, 3));
    webGeo.computeVertexNormals();
    const webMesh = new THREE.Mesh(webGeo, webMat);
    webMesh.castShadow = true;
    footGroup.add(webMesh);

    this.group.add(upperGroup, lowerGroup, footGroup);

    return {
      side,
      hipLocal: new THREE.Vector3(side * 0.118, 0.022, 0.005),
      upperGroup,
      lowerGroup,
      footGroup,
    };
  }

  public triggerBellReaction(): void {
    this.happyBounce = 1.0;
    this.pouchSpring.impulse(-3.2);
    this.crestSpring.impulse(5.5);
  }

  public update(dt: number, elapsed: number, anchors: BikeAnchors): void {
    const safeDt = Math.min(dt, 0.04);

    // 1. 躯干律动（坐稳在鞍座 y=0.92，随蹬踏优雅呼吸与微倾）
    const pedalPhase = anchors.crankAngle;
    const isPedaling = !anchors.isCoasting && anchors.speed > 0.05;
    const breath = Math.sin(elapsed * 2.4) * 0.012;
    const hipRock = isPedaling ? Math.sin(pedalPhase) * 0.045 : 0;
    const bob = this.bodyBobSpring.step(
      anchors.roadBump * 1.3 + (isPedaling ? Math.abs(Math.sin(pedalPhase)) * 0.014 : 0),
      safeDt
    );

    if (this.happyBounce > 0) {
      this.happyBounce = Math.max(0, this.happyBounce - safeDt * 1.15);
    }
    const cheer = Math.sin(this.happyBounce * Math.PI) * 0.11;

    this.torsoPivot.position.set(
      hipRock * 0.16,
      0.922 + bob + breath * 0.35 + cheer * 0.22,
      -0.25
    );
    this.torsoPivot.rotation.set(
      0.15 - cheer * 0.45 + breath * 0.5,
      -anchors.steerAngle * 0.20 + hipRock * 0.38,
      hipRock * 0.65
    );

    this.tailPivot.rotation.x = 0.08 + Math.sin(elapsed * 3.8) * 0.04 + cheer * 1.6;
    this.tailPivot.rotation.y = -hipRock * 1.1;

    // 2. 优雅 S 型长颈平衡减震 + 转弯预视弯心
    const lookAheadYaw = THREE.MathUtils.clamp(anchors.steerAngle * 0.95, -0.45, 0.45);
    const neckCounterPitch = -bob * 2.8 - breath * 1.0;
    this.neck0.rotation.x = -0.26 + neckCounterPitch * 0.30 - cheer * 0.22;
    this.neck0.rotation.y = lookAheadYaw * 0.32;
    this.neck1.rotation.x = 0.50 - neckCounterPitch * 0.40 + cheer * 0.32;
    this.neck1.rotation.y = lookAheadYaw * 0.34;
    this.neck2.rotation.x = -0.22 + Math.sin(elapsed * 1.7) * 0.04;
    this.neck2.rotation.y = lookAheadYaw * 0.34;

    this.headPivot.rotation.set(
      0.04 - cheer * 0.38 + Math.sin(elapsed * 1.3) * 0.03,
      Math.sin(elapsed * 0.75) * 0.10 + lookAheadYaw * 0.30,
      -anchors.leanAngle * 0.58 + Math.sin(elapsed * 0.9) * 0.04
    );

    // 3. 喉囊果冻物理晃动 + 按铃欢快张喙
    const pouchForce =
      anchors.roadBump * 16.0 +
      (isPedaling ? Math.cos(pedalPhase * 2) * 0.12 : 0) +
      Math.abs(anchors.leanAngle) * 0.2;
    const pouchVal = this.pouchSpring.step(pouchForce, safeDt);
    if (this.pouchMesh) {
      const stretch = THREE.MathUtils.clamp(1 + pouchVal * 0.16, 0.88, 1.16);
      const squash = 1 / Math.sqrt(stretch);
      this.pouchMesh.scale.set(squash, stretch, 1);
      this.pouchMesh.rotation.z = THREE.MathUtils.clamp(anchors.leanAngle * 0.42 + pouchVal * 0.08, -0.22, 0.22);
    }

    const laughMouth =
      this.happyBounce > 0 ? Math.max(0, Math.sin(this.happyBounce * Math.PI * 3.0)) * 0.22 : 0;
    this.jawPivot.rotation.x = 0.018 + laughMouth + Math.max(0, Math.sin(elapsed * 0.6) - 0.88) * 0.22;

    const crestSwing = this.crestSpring.step(anchors.speed * 0.08 + Math.sin(elapsed * 6.5) * 0.06, safeDt);
    this.crestGroup.rotation.x = -crestSwing * 0.50;

    // 4. 自然眨眼 + 灵动眼球扫视
    this.blinkTimer -= safeDt;
    if (this.blinkTimer <= 0) {
      this.blinkPhase += safeDt * 7.5;
      if (this.blinkPhase >= Math.PI) {
        this.blinkPhase = 0;
        this.blinkTimer = 2.6 + Math.random() * 3.4;
      }
    }
    const blinkAmount = Math.sin(this.blinkPhase);
    for (const lid of this.upperEyelids) {
      lid.rotation.x = THREE.MathUtils.lerp(-0.88, 0.02, blinkAmount);
    }
    for (const lid of this.lowerEyelids) {
      lid.rotation.x = THREE.MathUtils.lerp(0.80, -0.02, blinkAmount);
    }
    const eyeGlance = Math.sin(elapsed * 1.15) * 0.14 + lookAheadYaw * 0.24;
    this.leftEyePivot.rotation.y = eyeGlance;
    this.rightEyePivot.rotation.y = eyeGlance;

    // 更新躯干与根组矩阵用于高精度 IK 定位
    this.torsoPivot.updateMatrixWorld(true);
    this.group.updateMatrixWorld(true);
    this.invGroupMat.copy(this.group.matrixWorld).invert();

    // 5. 精准起点对齐 2-Bone IK 驱动双腿 -> 大脚蹼 100% 锁死水平踏板顶面！
    for (const leg of this.legs) {
      this.tmpRoot.copy(leg.hipLocal).applyMatrix4(this.torsoPivot.matrixWorld).applyMatrix4(this.invGroupMat);
      const pedalTarget = leg.side === 1 ? anchors.leftPedal : anchors.rightPedal;
      this.tmpTarget.copy(pedalTarget);
      // 脚踝位于踏板正上方 +1.2cm、略后 4cm，使脚蹼掌心精准踩在踏板轴心上！
      this.tmpTarget.y += 0.012;
      this.tmpTarget.z -= 0.042;

      this.tmpPole.set(leg.side * 0.34, 0.26, 1.0).normalize();
      solveTwoBoneIK(
        this.tmpRoot,
        this.tmpTarget,
        UPPER_LEG_LEN,
        LOWER_LEG_LEN,
        this.tmpPole,
        this.tmpMid,
        this.tmpEnd
      );

      this.tmpSide.set(leg.side, 0, 0);
      placeBoneFromTo(leg.upperGroup, this.tmpRoot, this.tmpMid, UPPER_LEG_LEN, this.tmpSide);
      placeBoneFromTo(leg.lowerGroup, this.tmpMid, this.tmpEnd, LOWER_LEG_LEN, this.tmpSide);

      leg.footGroup.position.copy(this.tmpEnd);
      const ankleFlex = isPedaling ? Math.sin(pedalPhase + (leg.side === 1 ? Math.PI : 0)) * 0.12 : 0.02;
      leg.footGroup.rotation.set(ankleFlex, leg.side * 0.06, 0);
    }

    // 6. 精准起点对齐 2-Bone IK 驱动双翅 -> 流畅优雅贴合牛皮车把握把！
    for (const wing of this.wings) {
      this.tmpRoot.copy(wing.shoulderLocal).applyMatrix4(this.torsoPivot.matrixWorld).applyMatrix4(this.invGroupMat);
      const gripTarget = wing.side === 1 ? anchors.leftGrip : anchors.rightGrip;
      this.tmpTarget.copy(gripTarget);
      this.tmpTarget.y += 0.012;

      // 肘部向侧外略下方自然弯曲，呈现放松洒脱的骑行翼姿
      this.tmpPole.set(wing.side * 0.90, -0.22, -0.45).normalize();
      solveTwoBoneIK(
        this.tmpRoot,
        this.tmpTarget,
        UPPER_WING_LEN,
        FOREARM_WING_LEN,
        this.tmpPole,
        this.tmpMid,
        this.tmpEnd
      );

      // 关键叉乘对称锁定：统一用 (-1, 0, 0) 作为 sideHint，
      // 保证 (-1,0,0) × forward(+Z) = +Y（翼背朝上），于是左右两只翅膀的 -Z 羽缘 100% 对称朝后下方优雅垂展！
      this.tmpSide.set(-1, 0, 0);
      placeBoneFromTo(wing.upperGroup, this.tmpRoot, this.tmpMid, UPPER_WING_LEN, this.tmpSide);
      placeBoneFromTo(wing.forearmGroup, this.tmpMid, this.tmpEnd, FOREARM_WING_LEN, this.tmpSide);

      wing.handGroup.position.copy(this.tmpEnd);
      wing.handGroup.rotation.set(
        0.08 + cheer * 0.25,
        anchors.steerAngle * 0.85,
        -wing.side * (0.12 + cheer * 0.25)
      );

      wing.primaryQuills.forEach((quill, idx) => {
        const flutter = Math.sin(elapsed * 9.0 + idx * 0.85 + wing.side) * (0.022 + anchors.speed * 0.015);
        quill.rotation.x = -2.02 - idx * 0.07 + flutter;
      });
    }

    // 7. 实时 Verlet 物理红白条纹丝绸围巾飘带
    this.updateScarfPhysics(safeDt, elapsed, anchors);
  }

  private updateScarfPhysics(dt: number, elapsed: number, anchors: BikeAnchors): void {
    this.scarfAnchor.getWorldPosition(this.tmpWorldA);
    const anchorLocal = this.tmpWorldA.clone().applyMatrix4(this.invGroupMat);

    this.scarfRibbons.forEach((ribbon, rIdx) => {
      const { nodes, prevNodes, segLen, width, geometry } = ribbon;
      nodes[0].copy(anchorLocal);
      nodes[0].x += rIdx === 0 ? 0.016 : -0.016;
      prevNodes[0].copy(nodes[0]);

      const windSpeed = 1.9 + anchors.speed * 2.25;
      const sideForce = -anchors.leanAngle * 3.5 + (rIdx === 0 ? 0.36 : -0.32);

      for (let i = 1; i < nodes.length; i++) {
        const cur = nodes[i];
        const prev = prevNodes[i];
        const vx = (cur.x - prev.x) * 0.91;
        const vy = (cur.y - prev.y) * 0.91;
        const vz = (cur.z - prev.z) * 0.91;
        prev.copy(cur);

        const wavePhase = elapsed * (8.5 + rIdx * 1.4) - i * 0.62;
        const flutterX = Math.sin(wavePhase) * (0.62 + i * 0.14);
        const flutterY = Math.cos(wavePhase * 1.25 + rIdx * 2.1) * (0.45 + i * 0.08);

        const dt2 = dt * dt;
        cur.x += vx + (sideForce + flutterX) * dt2 * 6.5;
        cur.y += vy + (-2.3 + flutterY) * dt2 * 5.2;
        cur.z += vz + -windSpeed * dt2 * 9.5;
      }

      for (let iter = 0; iter < 5; iter++) {
        nodes[0].copy(anchorLocal);
        nodes[0].x += rIdx === 0 ? 0.016 : -0.016;

        for (let i = 1; i < nodes.length; i++) {
          const a = nodes[i - 1];
          const b = nodes[i];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dz = b.z - a.z;
          const d = Math.hypot(dx, dy, dz) || 1e-5;
          const err = (d - segLen) / d;
          if (i === 1) {
            b.x -= dx * err;
            b.y -= dy * err;
            b.z -= dz * err;
          } else {
            a.x += dx * err * 0.45;
            a.y += dy * err * 0.45;
            a.z += dz * err * 0.45;
            b.x -= dx * err * 0.55;
            b.y -= dy * err * 0.55;
            b.z -= dz * err * 0.55;
          }
          if (b.z > -0.36 && b.y < 1.28) {
            b.y = Math.max(b.y, 1.26);
          }
        }
      }

      const posAttr = geometry.attributes.position as THREE.BufferAttribute;
      const sideVec = new THREE.Vector3();
      const tangent = new THREE.Vector3();
      const upRef = new THREE.Vector3(0, 1, 0);

      for (let i = 0; i < nodes.length; i++) {
        if (i < nodes.length - 1) {
          tangent.subVectors(nodes[i + 1], nodes[i]).normalize();
        }
        sideVec.crossVectors(tangent, upRef);
        if (sideVec.lengthSq() < 1e-4) sideVec.set(1, 0, 0);
        sideVec.normalize();

        const twist = Math.sin(elapsed * 5.0 - i * 0.4 + rIdx) * 0.32;
        const halfW = width * 0.5 * (0.74 + 0.34 * (i / (nodes.length - 1)));
        const sx = sideVec.x * Math.cos(twist) * halfW;
        const sy = Math.sin(twist) * halfW * 0.52;
        const sz = sideVec.z * Math.cos(twist) * halfW;

        const p = nodes[i];
        posAttr.setXYZ(i * 2, p.x - sx, p.y - sy, p.z - sz);
        posAttr.setXYZ(i * 2 + 1, p.x + sx, p.y + sy, p.z + sz);
      }
      posAttr.needsUpdate = true;
      geometry.computeVertexNormals();
    });
  }
}
