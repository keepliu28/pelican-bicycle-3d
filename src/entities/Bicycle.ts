import * as THREE from 'three';
import { BIKE_SPECS, BikeAnchors } from '../types';
import { TextureLibrary } from '../textures/pbrFactory';
import { alignMeshBetween } from '../utils/math';

interface ChainPoint {
  z: number;
  y: number;
  angle: number;
}

/**
 * 博物馆级复古海滨巡航自行车（Vintage Lugged Coastal Cruiser）
 * - 精准 1:1 机械几何与全联动传动（36 根 3-cross 真编织辐条、44T 逐齿牙盘、72 节实时滑动滚子链条、后拨导轮、自平衡踏板）
 * - 完整海鸥车把、黄铜摇铃、双刹车手把与软管、子弹头黄铜前照灯（含夜景真实聚光与体积光锥）、红宝石尾灯
 * - 车头手工藤篮（装两条会轻微摆尾的鲜银鱼+小花）与后货架 "PELICAN EXPRESS" 复古木箱
 * - 实时对外暴露车架局部坐标系下的 4 大 IK 锚点（leftPedal / rightPedal / leftGrip / rightGrip）
 */
export class VintageBicycle {
  /** 置于世界中的根节点（控制位置与航向角） */
  public readonly root = new THREE.Group();
  /** 倾侧压弯节点（绕前进 Z 轴随离心力倾斜 + 轻微路面颠簸） */
  public readonly leanPivot = new THREE.Group();

  private readonly steerPivot = new THREE.Group();
  private readonly frontWheelPivot = new THREE.Group();
  private readonly rearWheelPivot = new THREE.Group();
  private readonly crankPivot = new THREE.Group();
  private readonly leftPedalPivot = new THREE.Group();
  private readonly rightPedalPivot = new THREE.Group();
  private readonly rearCogPivot = new THREE.Group();
  private readonly jockeyUpper = new THREE.Group();
  private readonly jockeyLower = new THREE.Group();

  private readonly leftGripAnchor = new THREE.Object3D();
  private readonly rightGripAnchor = new THREE.Object3D();
  private readonly bellHammer = new THREE.Group();
  private readonly basketFishTails: THREE.Object3D[] = [];

  private readonly chainInst: THREE.InstancedMesh;
  private readonly chainLut: ChainPoint[] = [];
  private readonly chainTotalLength: number;
  private readonly chainLinkCount = 74;

  // 车灯夜景组件
  private readonly headSpotLight: THREE.SpotLight;
  private readonly headLampBulbMat: THREE.MeshStandardMaterial;
  private readonly tailLampMat: THREE.MeshStandardMaterial;
  private readonly headBeamMat: THREE.ShaderMaterial;

  // 运动学状态
  private wheelAngle = 0;
  private crankAngle = 0.4;
  private steerAngle = 0;
  private leanAngle = 0;
  private bellTimer = 0;
  private coastPhase = 0;

  // 复用临时对象
  private readonly anchors: BikeAnchors = {
    leftPedal: new THREE.Vector3(),
    rightPedal: new THREE.Vector3(),
    leftGrip: new THREE.Vector3(),
    rightGrip: new THREE.Vector3(),
    saddle: BIKE_SPECS.saddlePos.clone(),
    crankAngle: 0,
    steerAngle: 0,
    leanAngle: 0,
    speed: 0,
    pedalCadence: 0,
    isCoasting: false,
    roadBump: 0,
    onBoardwalk: false,
    bellExcite: 0,
  };
  private readonly dummy = new THREE.Object3D();
  private readonly invLeanMat = new THREE.Matrix4();

  constructor(textures: TextureLibrary) {
    this.root.add(this.leanPivot);

    // ---- 高级物理材质集 ----
    const paintMat = new THREE.MeshPhysicalMaterial({
      color: '#1b6d78', // 经典电影海盐松石青（与鹈鹕橘红喉囊、奶油白羽毛形成绝妙互补色）
      roughness: 0.22,
      metalness: 0.28,
      clearcoat: 1.0,
      clearcoatRoughness: 0.07,
      normalMap: textures.enamelNormal,
      normalScale: new THREE.Vector2(0.18, 0.18),
    });

    const brassMat = new THREE.MeshStandardMaterial({
      color: '#d8a653',
      roughness: 0.25,
      metalness: 0.92,
      roughnessMap: textures.brushedMetal.roughnessMap,
    });

    const chromeMat = new THREE.MeshStandardMaterial({
      color: '#e8eef2',
      roughness: 0.16,
      metalness: 0.95,
      roughnessMap: textures.brushedMetal.roughnessMap,
    });

    const darkSteelMat = new THREE.MeshStandardMaterial({
      color: '#343b40',
      roughness: 0.42,
      metalness: 0.85,
    });

    const leatherMat = new THREE.MeshStandardMaterial({
      map: textures.leather.map,
      normalMap: textures.leather.normalMap,
      normalScale: new THREE.Vector2(1.0, 1.0),
      roughnessMap: textures.leather.roughnessMap,
      roughness: 0.56,
      metalness: 0.04,
    });

    const tireMat = new THREE.MeshStandardMaterial({
      map: textures.tire.map,
      normalMap: textures.tire.normalMap,
      normalScale: new THREE.Vector2(1.15, 1.15),
      roughnessMap: textures.tire.roughnessMap,
      roughness: 0.84,
      metalness: 0.02,
    });

    // 1. 复古双弯弧车架 + 黄铜套管 + 前后挡泥板 + 后货架
    this.buildFrame(paintMat, brassMat, chromeMat, darkSteelMat, textures);

    // 2. 手工双弹簧牛皮鞍座
    this.buildSaddle(leatherMat, chromeMat, brassMat);

    // 3. 后轮（36 辐条真编织 + 18T 塔轮飞轮 + 后拨链器）
    this.rearWheelPivot.position.set(0, BIKE_SPECS.wheelRadius, BIKE_SPECS.rearAxleZ);
    this.buildWheel(this.rearWheelPivot, tireMat, chromeMat, brassMat, darkSteelMat, true);
    this.leanPivot.add(this.rearWheelPivot);

    // 后拨链器（挂在车架右侧后叉下端 x = -0.064）
    this.buildRearDerailleur(darkSteelMat, chromeMat, brassMat);

    // 4. 五通曲柄、精雕 44T 镂空牙盘与自水平复古踏板
    this.crankPivot.position.set(0, BIKE_SPECS.bbY, BIKE_SPECS.bbZ);
    this.buildCranksetAndPedals(chromeMat, brassMat, darkSteelMat);
    this.leanPivot.add(this.crankPivot);

    // 5. 真正逐节实时运动的 74 节滚子链条
    const { inst, totalLength } = this.buildAnimatedChain(darkSteelMat, brassMat);
    this.chainInst = inst;
    this.chainTotalLength = totalLength;
    this.leanPivot.add(this.chainInst);

    // 6. 转向总成（前叉 + 前轮 + 前挡泥板 + 海鸥车把 + 摇铃 + 刹车手把 + 子弹大灯 + 藤编鱼篮）
    const { spotLight, bulbMat, beamMat } = this.buildSteeringAssembly(
      paintMat,
      brassMat,
      chromeMat,
      darkSteelMat,
      leatherMat,
      tireMat,
      textures
    );
    this.headSpotLight = spotLight;
    this.headLampBulbMat = bulbMat;
    this.headBeamMat = beamMat;

    // 7. 后挡泥板红宝石尾灯
    this.tailLampMat = new THREE.MeshStandardMaterial({
      color: '#c92626',
      emissive: new THREE.Color('#ff2218'),
      emissiveIntensity: 0.4,
      roughness: 0.18,
    });
    const tailHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.019, 0.022, 0.036, 12), brassMat);
    tailHousing.rotation.x = Math.PI / 2 - 0.35;
    tailHousing.position.set(0, 0.50, -0.895);
    this.leanPivot.add(tailHousing);
    const tailLens = new THREE.Mesh(new THREE.SphereGeometry(0.017, 12, 10), this.tailLampMat);
    tailLens.position.set(0, 0.495, -0.914);
    this.leanPivot.add(tailLens);

    this.updateAnchors(0, false, false, 0);
  }

  private addTube(
    parent: THREE.Object3D,
    points: THREE.Vector3[],
    radius: number,
    mat: THREE.Material,
    tubularSegments = 24
  ): THREE.Mesh {
    const curve = new THREE.CatmullRomCurve3(points);
    const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, tubularSegments, radius, 12, false), mat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }

  private addStraightTube(
    parent: THREE.Object3D,
    a: THREE.Vector3,
    b: THREE.Vector3,
    radius: number,
    mat: THREE.Material
  ): THREE.Mesh {
    const geo = new THREE.CylinderGeometry(radius, radius, 1, 14);
    const mesh = new THREE.Mesh(geo, mat);
    alignMeshBetween(mesh, a, b, true);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }

  private buildFrame(
    paintMat: THREE.Material,
    brassMat: THREE.Material,
    chromeMat: THREE.Material,
    darkSteelMat: THREE.Material,
    textures: TextureLibrary
  ): void {
    const bb = new THREE.Vector3(0, BIKE_SPECS.bbY, BIKE_SPECS.bbZ);
    const seatCluster = new THREE.Vector3(0, 0.77, -0.255);
    const htBot = BIKE_SPECS.headTubeBottom.clone();
    const htTop = BIKE_SPECS.headTubeTop.clone();

    // 头管（带上下黄铜套管头碗与复古铭牌）
    this.addStraightTube(this.leanPivot, htBot, htTop, 0.022, paintMat);
    const lugTop = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.028, 16), brassMat);
    alignMeshBetween(
      lugTop,
      htTop.clone().lerp(htBot, 0.14),
      htTop.clone().add(new THREE.Vector3(0, 0.01, -0.003)),
      false
    );
    this.leanPivot.add(lugTop);

    const lugBot = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.028, 16), brassMat);
    alignMeshBetween(
      lugBot,
      htBot.clone().add(new THREE.Vector3(0, -0.008, 0.003)),
      htBot.clone().lerp(htTop, 0.14),
      false
    );
    this.leanPivot.add(lugBot);

    // 头管正前方精致黄铜徽章
    const badge = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.006, 14), brassMat);
    badge.rotation.x = Math.PI / 2 - 0.32;
    badge.position.copy(htBot).lerp(htTop, 0.5).add(new THREE.Vector3(0, 0.004, 0.022));
    this.leanPivot.add(badge);

    // 立管 + 座杆 + 黄铜座管套环
    this.addStraightTube(this.leanPivot, bb, seatCluster, 0.019, paintMat);
    const seatClamp = new THREE.Mesh(new THREE.CylinderGeometry(0.023, 0.023, 0.028, 14), brassMat);
    seatClamp.position.copy(seatCluster);
    seatClamp.rotation.x = -0.31;
    this.leanPivot.add(seatClamp);
    this.addStraightTube(
      this.leanPivot,
      seatCluster,
      BIKE_SPECS.saddlePos.clone().add(new THREE.Vector3(0, -0.055, 0)),
      0.013,
      chromeMat
    );

    // 五通壳（宽 72mm 带双铜边）
    const bbShell = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.074, 18), paintMat);
    bbShell.rotation.z = Math.PI / 2;
    bbShell.position.copy(bb);
    bbShell.castShadow = true;
    this.leanPivot.add(bbShell);

    // 优雅复古双弯弧上管（Step-through Cruiser Twin Arcs —— 优雅且完全避免与鹈鹕腹腿穿模）
    this.addTube(
      this.leanPivot,
      [
        htTop.clone().lerp(htBot, 0.18),
        new THREE.Vector3(0, 0.72, 0.16),
        new THREE.Vector3(0, 0.67, -0.05),
        seatCluster.clone().add(new THREE.Vector3(0, -0.03, 0.01)),
      ],
      0.0155,
      paintMat
    );
    this.addTube(
      this.leanPivot,
      [
        htTop.clone().lerp(htBot, 0.44),
        new THREE.Vector3(0, 0.64, 0.15),
        new THREE.Vector3(0, 0.58, -0.06),
        bb.clone().lerp(seatCluster, 0.62),
      ],
      0.0125,
      paintMat
    );

    // 下管（微微下弯增强海滨复古流畅线条）
    this.addTube(
      this.leanPivot,
      [
        htBot.clone().lerp(htTop, 0.14),
        new THREE.Vector3(0, 0.46, 0.21),
        bb.clone(),
      ],
      0.0195,
      paintMat
    );

    // 左右双后上叉 + 双后下叉 + 金属勾爪片
    const rearL = new THREE.Vector3(0.068, BIKE_SPECS.wheelRadius, BIKE_SPECS.rearAxleZ);
    const rearR = new THREE.Vector3(-0.068, BIKE_SPECS.wheelRadius, BIKE_SPECS.rearAxleZ);
    for (const [side, rearPt] of [
      [1, rearL],
      [-1, rearR],
    ] as const) {
      this.addTube(
        this.leanPivot,
        [
          new THREE.Vector3(side * 0.025, bb.y, bb.z - 0.02),
          new THREE.Vector3(side * 0.064, 0.315, -0.34),
          rearPt,
        ],
        0.0105,
        paintMat,
        16
      );
      this.addTube(
        this.leanPivot,
        [
          new THREE.Vector3(side * 0.016, seatCluster.y - 0.025, seatCluster.z),
          new THREE.Vector3(side * 0.056, 0.59, -0.44),
          rearPt,
        ],
        0.0095,
        paintMat,
        16
      );
      const dropout = new THREE.Mesh(new THREE.BoxGeometry(0.010, 0.044, 0.046), brassMat);
      dropout.position.copy(rearPt);
      this.leanPivot.add(dropout);
    }

    // 后弧形烤漆挡泥板（沿后轮同心圆弧 + 复古拉金线 + 不锈钢 V 支杆）
    const fenderR = BIKE_SPECS.wheelRadius + 0.028;
    const fenderArc = new THREE.TorusGeometry(fenderR, 0.036, 10, 36, Math.PI * 0.96);
    fenderArc.scale(1, 1, 0.55); // 压扁成流畅U形弧面感
    const rearFender = new THREE.Mesh(fenderArc, paintMat);
    rearFender.rotation.y = Math.PI / 2;
    rearFender.rotation.z = Math.PI * 0.06;
    rearFender.position.set(0, BIKE_SPECS.wheelRadius, BIKE_SPECS.rearAxleZ);
    rearFender.castShadow = true;
    this.leanPivot.add(rearFender);

    // 挡泥板细支杆
    for (const side of [-1, 1]) {
      const axle = new THREE.Vector3(side * 0.072, BIKE_SPECS.wheelRadius, BIKE_SPECS.rearAxleZ);
      this.addStraightTube(
        this.leanPivot,
        axle,
        new THREE.Vector3(side * 0.035, 0.45, BIKE_SPECS.rearAxleZ - 0.35),
        0.0032,
        chromeMat
      );
      this.addStraightTube(
        this.leanPivot,
        axle,
        new THREE.Vector3(side * 0.035, 0.69, BIKE_SPECS.rearAxleZ - 0.12),
        0.0032,
        chromeMat
      );
    }

    // ---- 复古原木条后货架 + "PELICAN EXPRESS" 渔夫木箱 ----
    const rackGroup = new THREE.Group();
    const rackY = 0.745;
    for (const side of [-1, 1]) {
      // 货架纵梁与前/后斜撑
      this.addStraightTube(
        rackGroup,
        new THREE.Vector3(side * 0.095, rackY, -0.34),
        new THREE.Vector3(side * 0.095, rackY, -0.84),
        0.007,
        chromeMat
      );
      this.addStraightTube(
        rackGroup,
        new THREE.Vector3(side * 0.072, BIKE_SPECS.wheelRadius, BIKE_SPECS.rearAxleZ),
        new THREE.Vector3(side * 0.095, rackY, -0.78),
        0.006,
        chromeMat
      );
      this.addStraightTube(
        rackGroup,
        new THREE.Vector3(side * 0.025, 0.73, -0.26),
        new THREE.Vector3(side * 0.095, rackY, -0.35),
        0.006,
        chromeMat
      );
    }
    const slatMat = new THREE.MeshStandardMaterial({
      color: '#b8834d',
      map: textures.wood.map,
      normalMap: textures.wood.normalMap,
      roughness: 0.72,
    });
    for (let i = 0; i < 4; i++) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.012, 0.46), slatMat);
      slat.position.set(-0.072 + i * 0.048, rackY + 0.008, -0.59);
      slat.castShadow = true;
      rackGroup.add(slat);
    }

    // 绑在后货架上的复古木质渔夫鲜鱼快递箱 "PELICAN EXPRESS"
    const crateBox = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.19, 0.34),
      [
        new THREE.MeshStandardMaterial({ map: textures.crateSignMap, roughness: 0.72 }),
        new THREE.MeshStandardMaterial({ map: textures.crateSignMap, roughness: 0.72 }),
        slatMat,
        slatMat,
        slatMat,
        slatMat,
      ]
    );
    crateBox.position.set(0, rackY + 0.11, -0.60);
    crateBox.castShadow = true;
    crateBox.receiveShadow = true;
    rackGroup.add(crateBox);

    // 箱角复古铸铁包角与麻绳绑带
    const strapMat = new THREE.MeshStandardMaterial({ color: '#c4a26f', roughness: 0.9 });
    for (const sz of [-0.50, -0.70]) {
      const strap = new THREE.Mesh(new THREE.BoxGeometry(0.254, 0.21, 0.018), strapMat);
      strap.position.set(0, rackY + 0.105, sz);
      rackGroup.add(strap);
    }
    this.leanPivot.add(rackGroup);

    // 后刹 C 夹与刹车线
    const rearCaliper = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.008, 8, 16, Math.PI), darkSteelMat);
    rearCaliper.position.set(0, 0.65, -0.45);
    rearCaliper.rotation.x = 0.5;
    this.leanPivot.add(rearCaliper);
  }

  private buildSaddle(leatherMat: THREE.Material, chromeMat: THREE.Material, brassMat: THREE.Material): void {
    const saddle = new THREE.Group();
    saddle.position.copy(BIKE_SPECS.saddlePos);

    // 经典 Brooks 宽幅牛皮马鞍造型（雕刻流线型皮壳）
    const saddleGeo = new THREE.SphereGeometry(0.145, 22, 16);
    saddleGeo.scale(0.95, 0.34, 1.32);
    const pos = saddleGeo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      // 前端收窄变尖为鞍鼻，后端宽阔微翘包覆
      if (z > 0) {
        const taper = THREE.MathUtils.clamp(1 - z * 3.1, 0.28, 1);
        pos.setX(i, x * taper);
      }
      if (y < 0) pos.setY(i, y * 0.45);
    }
    saddleGeo.computeVertexNormals();
    const saddleTop = new THREE.Mesh(saddleGeo, leatherMat);
    saddleTop.castShadow = true;
    saddleTop.receiveShadow = true;
    saddle.add(saddleTop);

    // 鞍尾 5 颗经典手工黄铜铆钉
    for (let i = -2; i <= 2; i++) {
      const a = i * 0.34;
      const rivet = new THREE.Mesh(new THREE.SphereGeometry(0.0075, 8, 6), brassMat);
      rivet.position.set(Math.sin(a) * 0.105, 0.022, -Math.cos(a) * 0.14 - 0.02);
      saddle.add(rivet);
    }

    // 底部两根镀铬螺旋避震弹簧（真正螺旋线 TubeGeometry！）
    for (const sx of [-0.068, 0.068]) {
      const springPts: THREE.Vector3[] = [];
      for (let i = 0; i <= 36; i++) {
        const t = i / 36;
        const a = t * Math.PI * 2 * 4.5;
        const r = 0.022 * (0.75 + 0.25 * Math.sin(t * Math.PI));
        springPts.push(new THREE.Vector3(sx + Math.cos(a) * r, -0.018 - t * 0.068, -0.09 + Math.sin(a) * r));
      }
      const spring = new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(springPts), 42, 0.0042, 6, false),
        chromeMat
      );
      spring.castShadow = true;
      saddle.add(spring);
    }

    // 双轨镀铬鞍弓
    for (const sx of [-0.026, 0.026]) {
      this.addStraightTube(
        saddle,
        new THREE.Vector3(sx, -0.075, -0.11),
        new THREE.Vector3(sx, -0.045, 0.09),
        0.005,
        chromeMat
      );
    }

    this.leanPivot.add(saddle);
  }

  /**
   * 博物馆级 36 辐条交叉编织复古胖胎轮组
   */
  private buildWheel(
    parent: THREE.Object3D,
    tireMat: THREE.Material,
    chromeMat: THREE.Material,
    brassMat: THREE.Material,
    darkSteelMat: THREE.Material,
    isRear: boolean
  ): void {
    const rimRadius = BIKE_SPECS.wheelRadius - BIKE_SPECS.tireTubeRadius; // 0.304m

    // 胖胎主轮胎（外径精确 0.340m）
    const tireGeo = new THREE.TorusGeometry(rimRadius, BIKE_SPECS.tireTubeRadius, 24, 64);
    tireGeo.rotateY(Math.PI / 2);
    const tireMesh = new THREE.Mesh(tireGeo, tireMat);
    tireMesh.castShadow = true;
    tireMesh.receiveShadow = true;
    parent.add(tireMesh);

    // 抛光铝合金复古双层轮圈
    const rimGeo = new THREE.TorusGeometry(rimRadius - 0.024, 0.015, 14, 56);
    rimGeo.rotateY(Math.PI / 2);
    const rimMesh = new THREE.Mesh(rimGeo, chromeMat);
    rimMesh.castShadow = true;
    parent.add(rimMesh);

    // 精密花鼓与左右高法兰盘
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.019, 0.019, 0.115, 16), chromeMat);
    hub.rotation.z = Math.PI / 2;
    parent.add(hub);

    const flangeGeo = new THREE.CylinderGeometry(0.036, 0.036, 0.005, 20);
    flangeGeo.rotateZ(Math.PI / 2);
    for (const fx of [-0.034, 0.034]) {
      const fl = new THREE.Mesh(flangeGeo, chromeMat);
      fl.position.x = fx;
      parent.add(fl);
    }

    // 轴心与复古快拆黄铜翼形螺母（Wing Nuts！）
    const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.165, 10), darkSteelMat);
    axle.rotation.z = Math.PI / 2;
    parent.add(axle);
    for (const side of [-0.082, 0.082]) {
      const nut = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.032, 0.012), brassMat);
      nut.position.x = side;
      parent.add(nut);
    }

    // 36 根真 3-Cross 切向交叉编织不锈钢辐条 + 36 颗亮黄铜辐条帽（InstancedMesh 高效零开销！）
    const spokeCount = 36;
    const spokeGeo = new THREE.CylinderGeometry(0.0018, 0.0018, 1.0, 5);
    const spokeInst = new THREE.InstancedMesh(spokeGeo, chromeMat, spokeCount);
    const nippleGeo = new THREE.CylinderGeometry(0.0032, 0.0026, 0.012, 6);
    const nippleInst = new THREE.InstancedMesh(nippleGeo, brassMat, spokeCount);

    const a = new THREE.Vector3();
    const b = new THREE.Vector3();
    const spokeDummy = new THREE.Object3D();
    const innerRimR = rimRadius - 0.034;

    for (let i = 0; i < spokeCount; i++) {
      const side = i % 2 === 0 ? 1 : -1;
      const crossDir = Math.floor(i / 2) % 2 === 0 ? 1 : -1;
      const rimAngle = (i / spokeCount) * Math.PI * 2;
      const hubAngle = rimAngle + crossDir * 0.92; // 真实 3-cross 切向交错角

      a.set(side * 0.034, Math.sin(hubAngle) * 0.032, Math.cos(hubAngle) * 0.032);
      b.set(side * 0.004, Math.sin(rimAngle) * innerRimR, Math.cos(rimAngle) * innerRimR);

      alignMeshBetween(spokeDummy, a, b, true);
      spokeDummy.updateMatrix();
      spokeInst.setMatrixAt(i, spokeDummy.matrix);

      // 铜辐条帽紧贴轮圈内侧
      const nipA = b.clone().lerp(a, 0.03);
      alignMeshBetween(spokeDummy, b, nipA, false);
      spokeDummy.scale.set(1, 1, 1);
      spokeDummy.updateMatrix();
      nippleInst.setMatrixAt(i, spokeDummy.matrix);
    }
    spokeInst.castShadow = true;
    parent.add(spokeInst);
    parent.add(nippleInst);

    // 气门嘴 + 琥珀色经典反光片
    const valve = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.036, 8), brassMat);
    valve.position.set(0, -(innerRimR - 0.015), 0);
    parent.add(valve);

    const reflector = new THREE.Mesh(
      new THREE.BoxGeometry(0.008, 0.022, 0.055),
      new THREE.MeshStandardMaterial({
        color: '#f29a2e',
        emissive: new THREE.Color('#b05208'),
        emissiveIntensity: 0.25,
        roughness: 0.18,
      })
    );
    reflector.position.set(0, innerRimR - 0.042, 0);
    parent.add(reflector);

    // 后轮右侧安装 5 速镀铬飞轮塔轮组（x = -0.056，链条咬合在 18T 主片上）
    if (isRear) {
      this.rearCogPivot.position.set(-0.056, 0, 0);
      const cogs = [
        { r: 0.054, x: 0.012, teeth: 24 },
        { r: 0.048, x: 0.006, teeth: 21 },
        { r: BIKE_SPECS.cogRadius, x: 0.0, teeth: 18 },
        { r: 0.035, x: -0.006, teeth: 15 },
        { r: 0.029, x: -0.012, teeth: 13 },
      ];
      for (const c of cogs) {
        const gearMesh = new THREE.Mesh(this.createGearGeometry(c.r, c.teeth, 0.0045, 0.012), chromeMat);
        gearMesh.rotation.y = Math.PI / 2;
        gearMesh.position.x = c.x;
        this.rearCogPivot.add(gearMesh);
      }
      parent.add(this.rearCogPivot);
    }
  }

  /**
   * 精雕逐齿齿轮几何体生成器（用于 44T 前大牙盘、后飞轮组与导轮）
   */
  private createGearGeometry(
    outerRadius: number,
    teeth: number,
    thickness: number,
    innerHoleRadius: number,
    spokes = 0
  ): THREE.ExtrudeGeometry {
    const shape = new THREE.Shape();
    const toothDepth = Math.min(0.0085, outerRadius * 0.14);
    const rootR = outerRadius - toothDepth;
    const step = (Math.PI * 2) / teeth;

    for (let i = 0; i < teeth; i++) {
      const a0 = i * step;
      const a1 = a0 + step * 0.22;
      const a2 = a0 + step * 0.42;
      const a3 = a0 + step * 0.62;
      const a4 = a0 + step * 0.84;

      const x0 = Math.cos(a0) * rootR;
      const y0 = Math.sin(a0) * rootR;
      if (i === 0) shape.moveTo(x0, y0);
      else shape.lineTo(x0, y0);

      shape.lineTo(Math.cos(a1) * rootR, Math.sin(a1) * rootR);
      shape.lineTo(Math.cos(a2) * outerRadius, Math.sin(a2) * outerRadius);
      shape.lineTo(Math.cos(a3) * outerRadius, Math.sin(a3) * outerRadius);
      shape.lineTo(Math.cos(a4) * rootR, Math.sin(a4) * rootR);
    }
    shape.closePath();

    // 中心孔
    const centerHole = new THREE.Path();
    centerHole.absarc(0, 0, innerHoleRadius, 0, Math.PI * 2, true);
    shape.holes.push(centerHole);

    // 复古五爪花盘减重镂空扇窗
    if (spokes > 0) {
      const rIn = innerHoleRadius + 0.015;
      const rOut = rootR - 0.016;
      const sector = (Math.PI * 2) / spokes;
      for (let s = 0; s < spokes; s++) {
        const aStart = s * sector + 0.18;
        const aEnd = (s + 1) * sector - 0.18;
        const hole = new THREE.Path();
        hole.moveTo(Math.cos(aStart) * rIn, Math.sin(aStart) * rIn);
        hole.absarc(0, 0, rOut, aStart, aEnd, false);
        hole.lineTo(Math.cos(aEnd) * rIn, Math.sin(aEnd) * rIn);
        hole.absarc(0, 0, rIn, aEnd, aStart, true);
        shape.holes.push(hole);
      }
    }

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: thickness,
      bevelEnabled: true,
      bevelThickness: 0.0012,
      bevelSize: 0.001,
      bevelSegments: 1,
    });
    geo.translate(0, 0, -thickness / 2);
    return geo;
  }

  private buildRearDerailleur(
    darkSteelMat: THREE.Material,
    chromeMat: THREE.Material,
    brassMat: THREE.Material
  ): void {
    const der = new THREE.Group();
    der.position.set(-0.064, BIKE_SPECS.wheelRadius - 0.025, BIKE_SPECS.rearAxleZ);

    const body = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.052, 0.036), chromeMat);
    body.position.set(-0.006, -0.025, 0.01);
    der.add(body);

    const cage = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.088, 0.022), darkSteelMat);
    cage.position.set(0.006, -0.068, 0.022);
    cage.rotation.x = 0.25;
    der.add(cage);

    const pulleyGeo = this.createGearGeometry(0.019, 11, 0.005, 0.005);
    const pUp = new THREE.Mesh(pulleyGeo, darkSteelMat);
    pUp.rotation.y = Math.PI / 2;
    this.jockeyUpper.add(pUp);
    this.jockeyUpper.position.set(0.008, -0.044, 0.016);
    der.add(this.jockeyUpper);

    const pLow = new THREE.Mesh(pulleyGeo, brassMat);
    pLow.rotation.y = Math.PI / 2;
    this.jockeyLower.add(pLow);
    this.jockeyLower.position.set(0.008, -0.094, 0.028);
    der.add(this.jockeyLower);

    this.leanPivot.add(der);
  }

  private buildCranksetAndPedals(
    chromeMat: THREE.Material,
    brassMat: THREE.Material,
    darkSteelMat: THREE.Material
  ): void {
    // 五通主轴
    const spindle = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.145, 12), darkSteelMat);
    spindle.rotation.z = Math.PI / 2;
    this.crankPivot.add(spindle);

    // 精雕 44T 镂空五爪复古黄铜大牙盘（右侧 x = -0.056）
    const chainringGeo = this.createGearGeometry(BIKE_SPECS.chainringRadius, 44, 0.0055, 0.018, 5);
    const chainring = new THREE.Mesh(chainringGeo, brassMat);
    chainring.rotation.y = Math.PI / 2;
    chainring.position.x = -0.056;
    chainring.castShadow = true;
    this.crankPivot.add(chainring);

    // 5 颗曲柄锁紧亮银螺栓
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.010, 8), chromeMat);
      bolt.rotation.z = Math.PI / 2;
      bolt.position.set(-0.059, Math.sin(a) * 0.042, Math.cos(a) * 0.042);
      this.crankPivot.add(bolt);
    }

    // 复古铝链条护罩弧板（优雅遮住牙盘上沿一角，质感极佳）
    const guard = new THREE.Mesh(
      new THREE.TorusGeometry(BIKE_SPECS.chainringRadius + 0.010, 0.006, 8, 28, Math.PI * 0.72),
      chromeMat
    );
    guard.rotation.y = Math.PI / 2;
    guard.rotation.z = 0.25;
    guard.position.x = -0.065;
    this.crankPivot.add(guard);

    // 构造左右互差 180° 的锻造曲柄臂与水平自平衡复古防滑踏板
    const buildSideCrank = (side: 1 | -1, pedalPivot: THREE.Group) => {
      // side = +1 为左侧(+X)，曲柄初始朝 -Z；side = -1 为右侧(-X)，曲柄初始朝 +Z
      const dirZ = side === -1 ? 1 : -1;
      const armX = side * 0.088;
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.026, BIKE_SPECS.crankLength + 0.02), chromeMat);
      arm.position.set(armX, 0, dirZ * (BIKE_SPECS.crankLength * 0.5));
      arm.castShadow = true;
      this.crankPivot.add(arm);

      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.018, 12), brassMat);
      cap.rotation.z = Math.PI / 2;
      cap.position.set(armX, 0, 0);
      this.crankPivot.add(cap);

      // 踏板轴（外扩到 pedalLateralX = 0.168m，给大脚蹼留出完美净空）
      const pedalX = side * BIKE_SPECS.pedalLateralX;
      const pAxle = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, Math.abs(pedalX - armX) + 0.02, 10), darkSteelMat);
      pAxle.rotation.z = Math.PI / 2;
      pAxle.position.set((armX + pedalX) * 0.5, 0, dirZ * BIKE_SPECS.crankLength);
      this.crankPivot.add(pAxle);

      // 自水平复古双橡胶块+铜铆钉踏板框架
      pedalPivot.position.set(pedalX, 0, dirZ * BIKE_SPECS.crankLength);
      const plate = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.018, 0.095), darkSteelMat);
      plate.castShadow = true;
      pedalPivot.add(plate);

      const cageL = new THREE.Mesh(new THREE.BoxGeometry(0.104, 0.022, 0.016), brassMat);
      cageL.position.z = 0.044;
      const cageR = cageL.clone();
      cageR.position.z = -0.044;
      pedalPivot.add(cageL, cageR);

      // 踏板两侧橙色安全反光条
      const refMat = new THREE.MeshStandardMaterial({ color: '#eb8d28', roughness: 0.25 });
      const refF = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.011, 0.005), refMat);
      refF.position.z = 0.052;
      const refB = refF.clone();
      refB.position.z = -0.052;
      pedalPivot.add(refF, refB);

      this.crankPivot.add(pedalPivot);
    };

    buildSideCrank(1, this.leftPedalPivot);
    buildSideCrank(-1, this.rightPedalPivot);
  }

  /**
   * 精确外公切线解析构建 74 节闭合滚子链条（实时随曲柄旋转丝滑行进！）
   */
  private buildAnimatedChain(
    darkSteelMat: THREE.Material,
    brassMat: THREE.Material
  ): { inst: THREE.InstancedMesh; totalLength: number } {
    const z1 = BIKE_SPECS.bbZ;
    const y1 = BIKE_SPECS.bbY;
    const r1 = BIKE_SPECS.chainringRadius - 0.003;

    const z2 = BIKE_SPECS.rearAxleZ;
    const y2 = BIKE_SPECS.wheelRadius;
    const r2 = BIKE_SPECS.cogRadius - 0.002;

    const dz = z2 - z1;
    const dy = y2 - y1;
    const dist = Math.hypot(dz, dy);
    const baseAngle = Math.atan2(dy, dz);
    const phi = Math.acos(THREE.MathUtils.clamp((r1 - r2) / dist, -1, 1));

    // 生成闭合采样点（前大牙盘前缘弧 -> 上切线 -> 后飞轮后缘弧 -> 下切线回大牙盘）
    const rawPts: { z: number; y: number }[] = [];
    const topStart = baseAngle - phi; // 牙盘顶部切点角
    const botStart = baseAngle + phi; // 牙盘底部切点角

    // 1. 前牙盘顺时针前包角（从 botStart 经 +Z 到 topStart + 2π）
    const frontArcSteps = 44;
    const frontStartA = botStart - Math.PI * 2;
    const frontEndA = topStart;
    for (let i = 0; i <= frontArcSteps; i++) {
      const a = THREE.MathUtils.lerp(frontStartA, frontEndA, i / frontArcSteps);
      rawPts.push({ z: z1 + Math.cos(a) * r1, y: y1 + Math.sin(a) * r1 });
    }
    // 2. 上切线（牙盘顶 -> 后飞轮顶）
    const pTop1 = { z: z1 + Math.cos(topStart) * r1, y: y1 + Math.sin(topStart) * r1 };
    const pTop2 = { z: z2 + Math.cos(topStart) * r2, y: y2 + Math.sin(topStart) * r2 };
    for (let i = 1; i < 24; i++) {
      const t = i / 24;
      rawPts.push({ z: THREE.MathUtils.lerp(pTop1.z, pTop2.z, t), y: THREE.MathUtils.lerp(pTop1.y, pTop2.y, t) });
    }
    // 3. 后飞轮后包角（从 topStart 到 botStart）
    const rearArcSteps = 24;
    for (let i = 0; i <= rearArcSteps; i++) {
      const a = THREE.MathUtils.lerp(topStart, botStart, i / rearArcSteps);
      rawPts.push({ z: z2 + Math.cos(a) * r2, y: y2 + Math.sin(a) * r2 });
    }
    // 4. 下切线（后飞轮底 -> 牙盘底，微过导轮）
    const pBot2 = { z: z2 + Math.cos(botStart) * r2, y: y2 + Math.sin(botStart) * r2 };
    const pBot1 = { z: z1 + Math.cos(botStart) * r1, y: y1 + Math.sin(botStart) * r1 };
    for (let i = 1; i < 24; i++) {
      const t = i / 24;
      rawPts.push({ z: THREE.MathUtils.lerp(pBot2.z, pBot1.z, t), y: THREE.MathUtils.lerp(pBot2.y, pBot1.y, t) });
    }

    // 重采样为等弧长 LUT 查表
    const cumLen: number[] = [0];
    for (let i = 1; i < rawPts.length; i++) {
      const d = Math.hypot(rawPts[i].z - rawPts[i - 1].z, rawPts[i].y - rawPts[i - 1].y);
      cumLen.push(cumLen[i - 1] + d);
    }
    const closeD = Math.hypot(rawPts[0].z - rawPts[rawPts.length - 1].z, rawPts[0].y - rawPts[rawPts.length - 1].y);
    const totalLength = cumLen[cumLen.length - 1] + closeD;

    const lutCount = 240;
    for (let i = 0; i < lutCount; i++) {
      const s = (i / lutCount) * totalLength;
      let seg = 0;
      while (seg < cumLen.length - 1 && cumLen[seg + 1] < s) seg++;
      const s0 = cumLen[seg];
      const nextIdx = (seg + 1) % rawPts.length;
      const s1 = seg < cumLen.length - 1 ? cumLen[seg + 1] : totalLength;
      const t = (s - s0) / Math.max(s1 - s0, 1e-6);
      const z = THREE.MathUtils.lerp(rawPts[seg].z, rawPts[nextIdx].z, t);
      const y = THREE.MathUtils.lerp(rawPts[seg].y, rawPts[nextIdx].y, t);
      const angle = Math.atan2(rawPts[nextIdx].y - rawPts[seg].y, rawPts[nextIdx].z - rawPts[seg].z);
      this.chainLut.push({ z, y, angle });
    }

    // 链节精致倒角块（带铜滚子色差）
    const linkGeo = new THREE.BoxGeometry(0.011, 0.011, 0.016);
    const inst = new THREE.InstancedMesh(linkGeo, darkSteelMat, this.chainLinkCount);
    const cDark = new THREE.Color('#3b4045');
    const cBrass = new THREE.Color('#b68944');
    for (let i = 0; i < this.chainLinkCount; i++) {
      inst.setColorAt(i, i % 2 === 0 ? cDark : cBrass);
    }
    inst.castShadow = true;
    void brassMat;
    return { inst, totalLength };
  }

  private buildSteeringAssembly(
    paintMat: THREE.Material,
    brassMat: THREE.Material,
    chromeMat: THREE.Material,
    darkSteelMat: THREE.Material,
    leatherMat: THREE.Material,
    tireMat: THREE.Material,
    textures: TextureLibrary
  ): {
    spotLight: THREE.SpotLight;
    bulbMat: THREE.MeshStandardMaterial;
    beamMat: THREE.ShaderMaterial;
  } {
    // 转向轴枢轴精确沿头管轴线建立！
    const htBot = BIKE_SPECS.headTubeBottom;
    const htTop = BIKE_SPECS.headTubeTop;
    const steerAxis = new THREE.Vector3().subVectors(htTop, htBot).normalize();

    const steerAxisFrame = new THREE.Group();
    steerAxisFrame.position.copy(htBot);
    // 让 steerAxisFrame 的局部 +Y 轴精准对齐真实 71° 头管轴！
    steerAxisFrame.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), steerAxis);
    this.leanPivot.add(steerAxisFrame);

    // steerPivot 绕局部 Y 轴转向，天然严格沿真实自行车头管倾斜角偏转！
    steerAxisFrame.add(this.steerPivot);

    // 为了建模方便，在 steerPivot 内再放一个把坐标还原回“正立方向”的节点 steerContent
    const steerContent = new THREE.Group();
    steerContent.quaternion.copy(steerAxisFrame.quaternion).invert();
    steerContent.position.set(0, 0, 0);
    this.steerPivot.add(steerContent);

    // 辅助函数：把车架坐标点转成相对于 htBot 的 steerContent 坐标
    const rel = (v: THREE.Vector3) => v.clone().sub(htBot);

    // ---- 复古优雅弯曲双腿前叉（Curved Lugged Fork） ----
    const forkCrown = new THREE.Vector3(0, -0.015, 0.005);
    const crownMesh = new THREE.Mesh(new THREE.BoxGeometry(0.115, 0.028, 0.036), brassMat);
    crownMesh.position.copy(forkCrown);
    steerContent.add(crownMesh);

    const frontAxleRel = rel(new THREE.Vector3(0, BIKE_SPECS.wheelRadius, BIKE_SPECS.frontAxleZ));
    for (const side of [-1, 1]) {
      this.addTube(
        steerContent,
        [
          new THREE.Vector3(side * 0.044, -0.02, 0.006),
          new THREE.Vector3(side * 0.056, -0.17, 0.048),
          new THREE.Vector3(side * 0.062, frontAxleRel.y, frontAxleRel.z),
        ],
        0.0125,
        paintMat,
        18
      );
    }

    // ---- 前轮总成 ----
    this.frontWheelPivot.position.copy(frontAxleRel);
    this.buildWheel(this.frontWheelPivot, tireMat, chromeMat, brassMat, darkSteelMat, false);
    steerContent.add(this.frontWheelPivot);

    // 前烤漆弧形挡泥板 + 细不锈钢支杆
    const frontFenderR = BIKE_SPECS.wheelRadius + 0.028;
    const ffGeo = new THREE.TorusGeometry(frontFenderR, 0.035, 10, 32, Math.PI * 0.78);
    ffGeo.scale(1, 1, 0.55);
    const frontFender = new THREE.Mesh(ffGeo, paintMat);
    frontFender.rotation.y = Math.PI / 2;
    frontFender.rotation.z = -Math.PI * 0.18;
    frontFender.position.copy(frontAxleRel);
    frontFender.castShadow = true;
    steerContent.add(frontFender);

    for (const side of [-1, 1]) {
      this.addStraightTube(
        steerContent,
        new THREE.Vector3(side * 0.066, frontAxleRel.y, frontAxleRel.z),
        new THREE.Vector3(side * 0.034, frontAxleRel.y - 0.14, frontAxleRel.z - 0.34),
        0.0032,
        chromeMat
      );
    }

    // ---- 鹅颈镀铬把立（Quill Stem） + 宽幅海鸥式复古车把（Cruiser Handlebars） ----
    const stemBase = rel(htTop);
    const stemTop = rel(BIKE_SPECS.stemTop);
    const stemForward = stemTop.clone().add(new THREE.Vector3(0, 0.01, 0.075));
    this.addStraightTube(steerContent, stemBase, stemTop, 0.013, chromeMat);
    this.addStraightTube(steerContent, stemTop, stemForward, 0.014, chromeMat);
    const stemClamp = new THREE.Mesh(new THREE.CylinderGeometry(0.019, 0.019, 0.038, 14), brassMat);
    stemClamp.rotation.z = Math.PI / 2;
    stemClamp.position.copy(stemForward);
    steerContent.add(stemClamp);

    // 左右对称优雅后弯海鸥车把（给鹈鹕翅膀极其舒展的握姿！）
    for (const side of [-1, 1]) {
      const barPts = [
        stemForward.clone(),
        stemForward.clone().add(new THREE.Vector3(side * 0.14, 0.035, 0.015)),
        stemForward.clone().add(new THREE.Vector3(side * 0.28, 0.015, -0.085)),
        stemForward.clone().add(new THREE.Vector3(side * 0.345, -0.012, -0.225)),
      ];
      this.addTube(steerContent, barPts, 0.012, chromeMat, 22);

      // 手工焦糖牛皮缠把套 + 末端亮黄铜堵头
      const gripStart = barPts[2].clone().lerp(barPts[3], 0.18);
      const gripEnd = barPts[3].clone();
      this.addStraightTube(steerContent, gripStart, gripEnd, 0.0175, leatherMat);
      const endPlug = new THREE.Mesh(new THREE.SphereGeometry(0.0185, 10, 8), brassMat);
      endPlug.position.copy(gripEnd);
      steerContent.add(endPlug);

      // 复古抛光铝合金刹车手把
      const leverBase = barPts[2].clone().lerp(barPts[3], 0.12);
      this.addStraightTube(
        steerContent,
        leverBase,
        leverBase.clone().add(new THREE.Vector3(side * 0.035, -0.035, 0.065)),
        0.0055,
        chromeMat
      );

      // 编织银灰刹车软管从车把优雅绕向前叉/下管
      this.addTube(
        steerContent,
        [
          leverBase.clone().add(new THREE.Vector3(0, -0.01, 0.02)),
          stemForward.clone().add(new THREE.Vector3(side * 0.09, -0.14, 0.06)),
          new THREE.Vector3(side * 0.04, 0.02, 0.02),
        ],
        0.0038,
        darkSteelMat,
        14
      );

      // 记录精确握把中心锚点给鹈鹕双翅 IK 锁定！
      const gripCenter = gripStart.clone().lerp(gripEnd, 0.52);
      if (side === 1) {
        this.leftGripAnchor.position.copy(gripCenter);
        steerContent.add(this.leftGripAnchor);
      } else {
        this.rightGripAnchor.position.copy(gripCenter);
        steerContent.add(this.rightGripAnchor);
      }
    }

    // ---- 复古黄铜双片摇铃（装在右内侧车把上，按铃时摇锤高频振动！） ----
    const bellGroup = new THREE.Group();
    bellGroup.position.copy(stemForward).add(new THREE.Vector3(-0.145, 0.055, 0.005));
    const bellDome = new THREE.Mesh(
      new THREE.SphereGeometry(0.028, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55),
      brassMat
    );
    bellDome.castShadow = true;
    bellGroup.add(bellDome);
    const bellBase = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.012, 14), darkSteelMat);
    bellBase.position.y = -0.005;
    bellGroup.add(bellBase);
    const hammerRod = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.006, 0.008), chromeMat);
    hammerRod.position.set(0.024, 0.004, 0.014);
    this.bellHammer.add(hammerRod);
    bellGroup.add(this.bellHammer);
    steerContent.add(bellGroup);

    // ---- 复古子弹头黄铜磨电大灯（置于前挡泥板前上方，避开前轮，带柔焦渐隐体积光束 Shader！） ----
    const lampPos = new THREE.Vector3(0, 0.095, 0.21);
    const lampBracket = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.075, 0.14), chromeMat);
    lampBracket.position.set(0, 0.055, 0.12);
    steerContent.add(lampBracket);

    const lampShell = new THREE.Mesh(
      new THREE.LatheGeometry(
        [
          new THREE.Vector2(0.001, -0.06),
          new THREE.Vector2(0.025, -0.045),
          new THREE.Vector2(0.039, 0.0),
          new THREE.Vector2(0.042, 0.045),
          new THREE.Vector2(0.036, 0.05),
        ],
        18
      ),
      brassMat
    );
    lampShell.rotation.x = Math.PI / 2;
    lampShell.position.copy(lampPos);
    lampShell.castShadow = true;
    steerContent.add(lampShell);

    const bulbMat = new THREE.MeshStandardMaterial({
      color: '#fff6db',
      emissive: new THREE.Color('#ffbd59'),
      emissiveIntensity: 0.7,
      roughness: 0.12,
    });
    const lens = new THREE.Mesh(new THREE.SphereGeometry(0.036, 16, 12), bulbMat);
    lens.scale.set(1, 1, 0.45);
    lens.position.copy(lampPos).add(new THREE.Vector3(0, 0, 0.048));
    steerContent.add(lens);

    // 真实前照 SpotLight（柔和聚光聚焦车前 1.5m 栈道与石板路，边缘极其顺滑）
    const spotLight = new THREE.SpotLight('#ffcb77', 0.4, 3.8, Math.PI * 0.24, 0.92, 1.8);
    spotLight.position.copy(lampPos).add(new THREE.Vector3(0, 0, 0.06));
    const spotTarget = new THREE.Object3D();
    spotTarget.position.set(0, -0.68, 1.65);
    steerContent.add(spotLight);
    steerContent.add(spotTarget);
    spotLight.target = spotTarget;

    // 电影级菲涅尔柔边 + 距离平滑渐隐体积光束 Shader（彻底无硬直切边！）
    const beamMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uColor: { value: new THREE.Color('#ffd38a') },
        uOpacity: { value: 0.0 },
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          vUv = uv;
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vViewDir = normalize(-mvPos.xyz);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uColor;
        uniform float uOpacity;
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          // vUv.y = 1 在灯口, 0 在远端：纵向柔滑淡出 + 侧面菲涅尔边缘柔化
          float lenFade = pow(smoothstep(0.0, 0.92, vUv.y), 2.1) * smoothstep(1.0, 0.92, vUv.y);
          float edgeSoft = pow(abs(dot(normalize(vNormal), normalize(vViewDir))), 2.6);
          float alpha = lenFade * edgeSoft * uOpacity;
          if (alpha < 0.002) discard;
          gl_FragColor = vec4(uColor, alpha);
        }
      `,
    });
    const beamGeo = new THREE.ConeGeometry(0.32, 1.38, 24, 1, true);
    beamGeo.translate(0, -0.69, 0);
    beamGeo.rotateX(-Math.PI / 2 + 0.14);
    const beamMesh = new THREE.Mesh(beamGeo, beamMat);
    beamMesh.position.copy(lampPos).add(new THREE.Vector3(0, 0, 0.055));
    steerContent.add(beamMesh);

    // ---- 车头手工编织藤篮 + 活蹦乱跳的鲜银鱼 + 海边小花！ ----
    const basketGroup = new THREE.Group();
    basketGroup.position.copy(stemForward).add(new THREE.Vector3(0, -0.145, 0.175));

    const wickerMat = new THREE.MeshStandardMaterial({
      map: textures.wicker.map,
      normalMap: textures.wicker.normalMap,
      normalScale: new THREE.Vector2(1.2, 1.2),
      roughnessMap: textures.wicker.roughnessMap,
      roughness: 0.86,
      side: THREE.DoubleSide,
    });

    // 梯形收口复古藤编车篮（上宽下窄）
    const bGeo = new THREE.CylinderGeometry(0.18, 0.135, 0.21, 4, 1, true);
    bGeo.rotateY(Math.PI / 4);
    bGeo.scale(1.18, 1, 0.86);
    const basketWall = new THREE.Mesh(bGeo, wickerMat);
    basketWall.castShadow = true;
    basketWall.receiveShadow = true;
    basketGroup.add(basketWall);

    const basketBottom = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.018, 0.165), wickerMat);
    basketBottom.position.y = -0.10;
    basketGroup.add(basketBottom);

    // 上沿粗藤编卷边与两条真皮挂扣带
    const rimGeo = new THREE.BoxGeometry(0.32, 0.028, 0.24);
    const rimMesh = new THREE.Mesh(rimGeo, wickerMat);
    rimMesh.position.y = 0.105;
    // 用四条粗边围出中空篮口
    const rimF = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.026, 0.024), wickerMat);
    rimF.position.set(0, 0.105, 0.11);
    const rimB = rimF.clone();
    rimB.position.z = -0.11;
    const rimL = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.026, 0.22), wickerMat);
    rimL.position.set(0.15, 0.105, 0);
    const rimR = rimL.clone();
    rimR.position.x = -0.15;
    basketGroup.add(rimF, rimB, rimL, rimR);
    void rimMesh;

    for (const sx of [-0.085, 0.085]) {
      const strap = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.085, 0.015), leatherMat);
      strap.position.set(sx, 0.13, -0.11);
      basketGroup.add(strap);
      const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.030, 0.022, 0.020), brassMat);
      buckle.position.set(sx, 0.11, -0.115);
      basketGroup.add(buckle);
    }

    // 车篮里裹着复古海港牛皮纸 + 两条探出头的银光鲜鱼（尾巴会偶尔调皮甩动！）
    const paperMat = new THREE.MeshStandardMaterial({ color: '#e5d3b0', roughness: 0.9 });
    const wrapCone = new THREE.Mesh(new THREE.ConeGeometry(0.10, 0.17, 7), paperMat);
    wrapCone.rotation.x = Math.PI + 0.25;
    wrapCone.position.set(0.02, 0.02, 0.0);
    basketGroup.add(wrapCone);

    const fishBodyMat = new THREE.MeshPhysicalMaterial({
      color: '#88b2cb',
      roughness: 0.16,
      metalness: 0.72,
      clearcoat: 1.0,
    });
    const fishBellyMat = new THREE.MeshStandardMaterial({ color: '#e6eff5', roughness: 0.22, metalness: 0.45 });

    for (let f = 0; f < 2; f++) {
      const fish = new THREE.Group();
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.036, 12, 10), fishBodyMat);
      body.scale.set(0.55, 0.92, 2.5);
      fish.add(body);
      const belly = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 8), fishBellyMat);
      belly.scale.set(0.45, 0.65, 2.2);
      belly.position.y = -0.01;
      fish.add(belly);

      // 可独立甩动的分叉银鱼尾鳍
      const tailPivot = new THREE.Group();
      tailPivot.position.set(0, 0, -0.082);
      const finUp = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.055, 4), fishBodyMat);
      finUp.rotation.set(-Math.PI / 2 - 0.35, 0, 0);
      finUp.position.set(0, 0.015, -0.022);
      const finDn = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.055, 4), fishBodyMat);
      finDn.rotation.set(-Math.PI / 2 + 0.35, 0, 0);
      finDn.position.set(0, -0.015, -0.022);
      tailPivot.add(finUp, finDn);
      fish.add(tailPivot);
      this.basketFishTails.push(tailPivot);

      // 小黑眼睛
      const fEye = new THREE.Mesh(new THREE.SphereGeometry(0.006, 8, 6), darkSteelMat);
      fEye.position.set(0.016, 0.01, 0.062);
      const fEye2 = fEye.clone();
      fEye2.position.x = -0.016;
      fish.add(fEye, fEye2);

      fish.position.set(f === 0 ? -0.05 : 0.04, 0.095 + f * 0.02, f === 0 ? 0.02 : -0.01);
      fish.rotation.set(-0.92 + f * 0.16, f === 0 ? 0.45 : -0.35, f === 0 ? 0.2 : -0.25);
      basketGroup.add(fish);
    }

    // 篮边斜插一小束温暖鹅黄海边雏菊点缀故事感
    const stemMat = new THREE.MeshStandardMaterial({ color: '#4d7c3f', roughness: 0.8 });
    const petalMat = new THREE.MeshStandardMaterial({ color: '#ffdf6b', roughness: 0.6 });
    for (let k = 0; k < 3; k++) {
      const fl = new THREE.Group();
      const st = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.15, 6), stemMat);
      st.position.y = 0.07;
      fl.add(st);
      const bud = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 6), petalMat);
      bud.scale.set(1, 0.55, 1);
      bud.position.y = 0.15;
      fl.add(bud);
      fl.position.set(0.09 + k * 0.018, 0.05, 0.04 - k * 0.02);
      fl.rotation.set(0.25, k * 0.9, -0.35 - k * 0.12);
      basketGroup.add(fl);
    }

    steerContent.add(basketGroup);

    return { spotLight, bulbMat, beamMat };
  }

  public triggerBell(): void {
    this.bellTimer = 1.1;
  }

  public setLampFactor(factor: number): void {
    const f = THREE.MathUtils.clamp(factor, 0, 1);
    this.headSpotLight.intensity = THREE.MathUtils.lerp(0.08, 4.2, f);
    this.headLampBulbMat.emissiveIntensity = THREE.MathUtils.lerp(0.25, 3.0, f);
    this.tailLampMat.emissiveIntensity = THREE.MathUtils.lerp(0.2, 2.6, f);
    this.headBeamMat.uniforms.uOpacity.value = THREE.MathUtils.lerp(0.0, 0.26, f);
  }

  public update(
    dt: number,
    elapsed: number,
    position: THREE.Vector3,
    tangent: THREE.Vector3,
    curvature: number,
    speed: number,
    onBoardwalk: boolean
  ): BikeAnchors {
    // 1. 放置根节点与平滑朝向
    this.root.position.copy(position);
    const yaw = Math.atan2(tangent.x, tangent.z);
    this.root.rotation.y = yaw;

    // 2. 真实阿克曼几何转向角 δ = atan(L * κ) + 真实离心力向内压弯倾角
    const targetSteer = THREE.MathUtils.clamp(Math.atan(BIKE_SPECS.wheelbase * curvature) * 1.15, -0.52, 0.52);
    this.steerAngle = THREE.MathUtils.lerp(this.steerAngle, targetSteer, Math.min(1, dt * 8));
    this.steerPivot.rotation.y = this.steerAngle;

    // 物理离心倾角 φ = atan(v^2 * κ / g)（适度放大呈现动画电影优雅压弯韵律）
    const targetLean = THREE.MathUtils.clamp(Math.atan((speed * speed * curvature) / 9.81) * 1.85, -0.26, 0.26);
    this.leanAngle = THREE.MathUtils.lerp(this.leanAngle, targetLean, Math.min(1, dt * 6));

    // 路面细微高频震动（木栈道木板缝隙的轻柔节律感）
    const roadBump = onBoardwalk
      ? Math.sin(this.wheelAngle * 11.0) * 0.0045
      : Math.sin(this.wheelAngle * 7.0) * 0.0022;

    // 蹬踏重心左右极轻微摇曳
    const pedalSway = Math.sin(this.crankAngle) * 0.022;
    this.leanPivot.rotation.z = -this.leanAngle + pedalSway;
    this.leanPivot.position.y = Math.abs(roadBump);

    // 3. 车轮严格无打滑滚转 Δθ = v * dt / R
    const dWheel = (speed * dt) / BIKE_SPECS.wheelRadius;
    this.wheelAngle += dWheel;
    this.frontWheelPivot.rotation.x = this.wheelAngle;
    this.rearWheelPivot.rotation.x = this.wheelAngle;

    // 4. 真实自行车棘轮（Freewheel）：大部分时间匀速优雅蹬踏，偶有短暂 1.6s 悠闲溜车滑行！
    this.coastPhase += dt;
    const cycleMod = this.coastPhase % 10.5;
    const isCoasting = cycleMod > 8.6 && cycleMod < 10.1;

    let pedalCadence = 0;
    if (!isCoasting && speed > 0.05) {
      const dCrank = dWheel / BIKE_SPECS.gearRatio;
      this.crankAngle += dCrank;
      pedalCadence = dCrank / Math.max(dt, 1e-4);
      this.jockeyUpper.rotation.x = -this.crankAngle * 4.5;
      this.jockeyLower.rotation.x = this.crankAngle * 4.5;
    }

    this.crankPivot.rotation.x = this.crankAngle;
    // 左右踏板保持水平供鹈鹕脚蹼自然稳踩
    this.leftPedalPivot.rotation.x = -this.crankAngle;
    this.rightPedalPivot.rotation.x = -this.crankAngle;

    // 5. 逐节更新 74 节滚子链条沿外公切线闭合路径精确滑移！
    const chainAdvance = ((this.crankAngle * BIKE_SPECS.chainringRadius) % this.chainTotalLength + this.chainTotalLength) % this.chainTotalLength;
    const lutLen = this.chainLut.length;
    for (let i = 0; i < this.chainLinkCount; i++) {
      const s = (chainAdvance + (i / this.chainLinkCount) * this.chainTotalLength) % this.chainTotalLength;
      const fIdx = (s / this.chainTotalLength) * lutLen;
      const i0 = Math.floor(fIdx) % lutLen;
      const i1 = (i0 + 1) % lutLen;
      const frac = fIdx - Math.floor(fIdx);

      const p0 = this.chainLut[i0];
      const p1 = this.chainLut[i1];
      const z = THREE.MathUtils.lerp(p0.z, p1.z, frac);
      const y = THREE.MathUtils.lerp(p0.y, p1.y, frac);

      this.dummy.position.set(-0.056, y, z);
      this.dummy.rotation.set(-p0.angle, 0, 0);
      this.dummy.scale.set(1, 1, 1);
      this.dummy.updateMatrix();
      this.chainInst.setMatrixAt(i, this.dummy.matrix);
    }
    this.chainInst.instanceMatrix.needsUpdate = true;

    // 6. 车铃敲击震动与车篮鲜鱼调皮摆尾
    if (this.bellTimer > 0) {
      this.bellTimer = Math.max(0, this.bellTimer - dt);
      this.bellHammer.rotation.y = Math.sin(this.bellTimer * 48) * 0.42 * this.bellTimer;
    } else {
      this.bellHammer.rotation.y = 0;
    }

    this.basketFishTails.forEach((tail, idx) => {
      const burst = Math.pow(Math.max(0, Math.sin(elapsed * 0.9 + idx * 2.1)), 12);
      tail.rotation.y = Math.sin(elapsed * 22 + idx * 3.0) * (0.12 + burst * 0.48);
    });

    // 7. 精确输出车架局部坐标系下的 4 大 IK 锚点给鹈鹕角色
    this.updateAnchors(speed, isCoasting, onBoardwalk, roadBump, pedalCadence);
    return this.anchors;
  }

  private updateAnchors(
    speed: number,
    isCoasting: boolean,
    onBoardwalk: boolean,
    roadBump: number,
    pedalCadence = 0
  ): void {
    this.root.updateMatrixWorld(true);
    this.invLeanMat.copy(this.leanPivot.matrixWorld).invert();

    // 获取左右踏板顶面中心在 leanPivot 局部空间内的精确坐标
    this.leftPedalPivot.getWorldPosition(this.anchors.leftPedal);
    this.anchors.leftPedal.applyMatrix4(this.invLeanMat);
    this.anchors.leftPedal.y += 0.016;

    this.rightPedalPivot.getWorldPosition(this.anchors.rightPedal);
    this.anchors.rightPedal.applyMatrix4(this.invLeanMat);
    this.anchors.rightPedal.y += 0.016;

    // 获取左右车把握把中心在 leanPivot 局部空间内的精确坐标
    this.leftGripAnchor.getWorldPosition(this.anchors.leftGrip);
    this.anchors.leftGrip.applyMatrix4(this.invLeanMat);

    this.rightGripAnchor.getWorldPosition(this.anchors.rightGrip);
    this.anchors.rightGrip.applyMatrix4(this.invLeanMat);

    this.anchors.crankAngle = this.crankAngle;
    this.anchors.steerAngle = this.steerAngle;
    this.anchors.leanAngle = this.leanAngle;
    this.anchors.speed = speed;
    this.anchors.pedalCadence = pedalCadence;
    this.anchors.isCoasting = isCoasting;
    this.anchors.roadBump = roadBump;
    this.anchors.onBoardwalk = onBoardwalk;
    this.anchors.bellExcite = this.bellTimer;
  }
}
