import * as THREE from 'three';
import { SCENE_BOUNDS } from '../types';
import { TextureLibrary } from '../textures/pbrFactory';
import {
  createSeededRandom,
  fbm2D,
  getCoastSignedDistance,
  getSeabedHeight,
  RidingTrack,
} from '../utils/math';
import { OceanWater } from './OceanWater';

/**
 * 精确 8.0m × 8.0m 海滨栈道与港湾微缩世界（Pier 8 Coastal Diorama）
 * - 精准外框：X ∈ [-4.0, +4.0], Z ∈ [-4.0, +4.0]，带胡桃木镶铜立体断面底座
 * - 青石海港路 + 110 块独立红杉木架空栈道 + 20 根泡水木桩 + 悬链粗麻绳护栏
 * - 中央圆广场复古铸铁路灯（带可发光灯笼、真实点光源、风向标与 PIER 8 招牌）+ 海滨木长椅 + 橡木酒桶 + 三角梅花盆
 * - 西北角复古海鲜市集帆布摊位 + 东北角系船桩与小灯桩 + 西南角灰泥石墙与 320 簇风动芒草 + 东南水域漂浮小木舟/浮标与海底海星
 */
export class CoastalDiorama {
  public readonly group = new THREE.Group();
  public readonly water: OceanWater;
  public readonly benchPerchPos = new THREE.Vector3(0.55, 0.535, -0.58); // 给互动小海鸥落脚的长椅靠背坐标

  private readonly lampLights: THREE.PointLight[] = [];
  private readonly lampGlassMats: THREE.MeshStandardMaterial[] = [];
  private readonly lampHaloMeshes: THREE.Mesh[] = [];
  private weatherVane!: THREE.Object3D;
  private floatingSkiff!: THREE.Group;
  private floatingBuoy!: THREE.Group;
  private awningMesh!: THREE.Mesh;
  private grassUniforms = { uTime: { value: 0 } };
  private readonly pilingCoords: THREE.Vector2[] = [];

  constructor(textures: TextureLibrary, track: RidingTrack) {
    const rand = createSeededRandom(20260416);

    // 1. 精致 8.0m × 8.0m 博物馆立体底座框架
    this.buildDioramaPlinth(textures);

    // 2. 8m × 8m 雕刻陆地青石广场与透明海底沙床
    this.buildTerrainAndSeabed(textures, track, rand);

    // 3. 海岸砌石护岸边缘石块（Seawall Coping Stones）
    this.buildSeawallBorder(textures);

    // 4. 架空红杉木栈道（严格沿骑行道跨水段铺设）+ 泡水木桩 + 麻绳护栏
    this.buildTimberBoardwalk(textures, track, rand);

    // 5. 中央滨海广场（石砖台 + 铸铁复古路灯 + 蓝白长椅 + 橡木桶 + 陶盆鲜花）
    this.buildCentralPlaza(textures, rand);

    // 6. 西北角海鲜市集小摊位（蓝白帆布棚 + 冰镇鲜鱼箱 + 黑板牌 + 暖风提灯）
    this.buildFishMarketStall(textures, rand);

    // 7. 东北角防波堤系船缆柱 + 螺旋麻绳 + 铜顶矮灯桩
    this.buildNorthEastDock(textures);

    // 8. 西南角地中海灰泥矮石墙 + 木栅栏 + 320 簇 GPU 风动海滨芒草
    this.buildSouthWestDunesAndGrass(textures, track, rand);

    // 9. 东南水域漂浮彩绘迷你木舢板 & 红白海港浮标 + 水底鹅卵石与五角海星
    this.buildMarineProps(textures, rand);

    // 10. 自定义 GLSL 浅海水体（传入木桩位置生成真实木桩浪花圈）
    this.water = new OceanWater(this.pilingCoords);
    this.group.add(this.water.group);
  }

  private buildDioramaPlinth(textures: TextureLibrary): void {
    const half = SCENE_BOUNDS.half;
    const baseBottom = SCENE_BOUNDS.baseBottom;

    const walnutMat = new THREE.MeshStandardMaterial({
      color: '#2b2019',
      map: textures.wood.map,
      normalMap: textures.wood.normalMap,
      roughness: 0.62,
      metalness: 0.08,
    });
    const brassTrimMat = new THREE.MeshStandardMaterial({
      color: '#cfa052',
      roughness: 0.28,
      metalness: 0.88,
      roughnessMap: textures.brushedMetal.roughnessMap,
    });

    // 底部实心托盘（精准 8.04m × 8.04m）
    const bottomSlab = new THREE.Mesh(
      new THREE.BoxGeometry(SCENE_BOUNDS.size + 0.06, 0.14, SCENE_BOUNDS.size + 0.06),
      walnutMat
    );
    bottomSlab.position.y = baseBottom + 0.07;
    bottomSlab.receiveShadow = true;
    this.group.add(bottomSlab);

    // 四周典雅黄铜镶边腰线，清晰凸显 8.0m × 8.0m 精准边界尺度
    const trimGeoX = new THREE.BoxGeometry(SCENE_BOUNDS.size + 0.09, 0.028, 0.025);
    const trimGeoZ = new THREE.BoxGeometry(0.025, 0.028, SCENE_BOUNDS.size + 0.09);
    const yTrim = baseBottom + 0.145;
    for (const s of [-1, 1]) {
      const tx = new THREE.Mesh(trimGeoX, brassTrimMat);
      tx.position.set(0, yTrim, s * (half + 0.03));
      this.group.add(tx);
      const tz = new THREE.Mesh(trimGeoZ, brassTrimMat);
      tz.position.set(s * (half + 0.03), yTrim, 0);
      this.group.add(tz);
    }

    // 陆地侧石基断面挡板（北、西、及东/南陆地部分）
    const cliffMat = new THREE.MeshStandardMaterial({
      color: '#5a5248',
      map: textures.cobble.map,
      normalMap: textures.cobble.normalMap,
      roughness: 0.88,
    });
    const wallH = -baseBottom - 0.14;
    const wallCenterY = baseBottom + 0.14 + wallH / 2;

    const northSkirt = new THREE.Mesh(new THREE.BoxGeometry(SCENE_BOUNDS.size, wallH, 0.08), cliffMat);
    northSkirt.position.set(0, wallCenterY, -half + 0.02);
    this.group.add(northSkirt);

    const westSkirt = new THREE.Mesh(new THREE.BoxGeometry(0.08, wallH, SCENE_BOUNDS.size), cliffMat);
    westSkirt.position.set(-half + 0.02, wallCenterY, 0);
    this.group.add(westSkirt);

    // 东侧北半陆地断面
    const eastLandSkirt = new THREE.Mesh(new THREE.BoxGeometry(0.08, wallH, 4.18), cliffMat);
    eastLandSkirt.position.set(half - 0.02, wallCenterY, -1.91);
    this.group.add(eastLandSkirt);

    // 南侧西半陆地断面
    const southLandSkirt = new THREE.Mesh(new THREE.BoxGeometry(4.48, wallH, 0.08), cliffMat);
    southLandSkirt.position.set(-1.76, wallCenterY, half - 0.02);
    this.group.add(southLandSkirt);

    // 四角垂直黄铜包角柱
    const cornerGeo = new THREE.BoxGeometry(0.06, -baseBottom + 0.02, 0.06);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const corner = new THREE.Mesh(cornerGeo, brassTrimMat);
        corner.position.set(sx * (half + 0.015), baseBottom / 2, sz * (half + 0.015));
        this.group.add(corner);
      }
    }
  }

  private buildTerrainAndSeabed(
    textures: TextureLibrary,
    track: RidingTrack,
    rand: () => number
  ): void {
    const seg = 112;
    const geo = new THREE.PlaneGeometry(SCENE_BOUNDS.size - 0.02, SCENE_BOUNDS.size - 0.02, seg, seg);
    geo.rotateX(-Math.PI / 2);

    const pos = geo.attributes.position as THREE.BufferAttribute;
    const colors = new Float32Array(pos.count * 3);

    const colStone = new THREE.Color('#cfc6b8');
    const colRoad = new THREE.Color('#b6b2aa');
    const colWetSand = new THREE.Color('#c8ae82');
    const colDeepSand = new THREE.Color('#668d84');
    const colGrassEdge = new THREE.Color('#8a986c');
    const tmp = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const sd = getCoastSignedDistance(x, z);
      const distTrack = track.distanceToTrack(x, z);
      const n = fbm2D(x * 0.9 + 5.2, z * 0.9 - 3.1, 3);

      let y = 0;
      if (sd >= 0.05) {
        // 陆地部分：路面平坦，外侧沙丘角落微微柔和隆起
        y = 0.0;
        if (distTrack > 0.85 && x < -1.5 && z > 1.5) {
          const hill = THREE.MathUtils.smoothstep(distTrack, 0.85, 2.2) * 0.16 * (0.6 + 0.4 * n);
          y += hill;
        }
        // 骑行石板道和广场呈现柔和颜色区分
        const onRoad = 1 - THREE.MathUtils.smoothstep(distTrack, 0.58, 0.82);
        tmp.copy(colStone).lerp(colRoad, onRoad * 0.72);
        if (distTrack > 0.95 && x < -1.2 && z > 1.2) {
          tmp.lerp(colGrassEdge, THREE.MathUtils.smoothstep(distTrack, 0.95, 1.9) * 0.55);
        }
      } else {
        // 东南港湾海底沙床
        y = getSeabedHeight(x, z);
        const depthT = THREE.MathUtils.clamp((-y - 0.08) / 0.56, 0, 1);
        tmp.copy(colWetSand).lerp(colDeepSand, depthT);
      }

      pos.setY(i, y);
      colors[i * 3] = tmp.r;
      colors[i * 3 + 1] = tmp.g;
      colors[i * 3 + 2] = tmp.b;
    }

    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();

    const terrainMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      map: textures.cobble.map,
      normalMap: textures.cobble.normalMap,
      normalScale: new THREE.Vector2(0.85, 0.85),
      roughnessMap: textures.cobble.roughnessMap,
      roughness: 0.86,
      metalness: 0.02,
    });

    const terrainMesh = new THREE.Mesh(geo, terrainMat);
    terrainMesh.receiveShadow = true;
    this.group.add(terrainMesh);

    // 陆地段骑行环道两侧点缀沉稳做旧花岗岩间断路缘石（自然错落，绝不生硬发白）
    const curbGeo = new THREE.BoxGeometry(0.11, 0.028, 0.20);
    const curbMat = new THREE.MeshStandardMaterial({
      color: '#8f8679',
      map: textures.cobble.map,
      normalMap: textures.cobble.normalMap,
      roughness: 0.86,
    });
    const curbMatrices: THREE.Matrix4[] = [];
    const curbColors: THREE.Color[] = [];
    const dummy = new THREE.Object3D();
    const steps = 96;
    for (let i = 0; i < steps; i++) {
      if (i % 2 === 1) continue; // 自然留缝，更有手工砌筑海港感
      const sample = track.sampleAtDistance((i / steps) * track.totalLength);
      if (getCoastSignedDistance(sample.position.x, sample.position.z) < 0.35) continue;
      const right = new THREE.Vector3(-sample.tangent.z, 0, sample.tangent.x).normalize();
      for (const side of [-0.74, 0.74]) {
        const px = sample.position.x + right.x * side;
        const pz = sample.position.z + right.z * side;
        if (Math.abs(px) > 3.85 || Math.abs(pz) > 3.85) continue;
        if (getCoastSignedDistance(px, pz) < 0.16) continue;
        dummy.position.set(px, 0.010 + (rand() - 0.5) * 0.004, pz);
        dummy.rotation.set(0, Math.atan2(sample.tangent.x, sample.tangent.z), (rand() - 0.5) * 0.04);
        dummy.scale.set(0.88 + rand() * 0.22, 1, 0.85 + rand() * 0.24);
        dummy.updateMatrix();
        curbMatrices.push(dummy.matrix.clone());
        const t = 0.84 + rand() * 0.24;
        curbColors.push(new THREE.Color(t, t * 0.97, t * 0.92));
      }
    }
    const curbInst = new THREE.InstancedMesh(curbGeo, curbMat, curbMatrices.length);
    curbMatrices.forEach((m, idx) => {
      curbInst.setMatrixAt(idx, m);
      curbInst.setColorAt(idx, curbColors[idx]);
    });
    curbInst.receiveShadow = true;
    curbInst.castShadow = true;
    this.group.add(curbInst);
  }

  private buildSeawallBorder(textures: TextureLibrary): void {
    // 沿海岸线 sd ≈ 0.14 摆放一排手工砌筑海港花岗岩压顶石块
    const stoneGeo = new THREE.BoxGeometry(0.28, 0.22, 0.22);
    const stoneMat = new THREE.MeshStandardMaterial({
      color: '#a89f92',
      map: textures.cobble.map,
      normalMap: textures.cobble.normalMap,
      roughness: 0.82,
    });
    const matrices: THREE.Matrix4[] = [];
    const dummy = new THREE.Object3D();

    for (let a = Math.PI * 0.94; a <= Math.PI * 1.56; a += 0.068) {
      const organicWave = 0.22 * Math.sin(a * 3.0 + 0.5) + 0.1 * Math.cos(a * 5.0 - 0.8);
      const r = 3.22 + organicWave + 0.12;
      const x = 3.65 + Math.cos(a) * r;
      const z = 3.35 + Math.sin(a) * r;
      if (Math.abs(x) > 3.92 || Math.abs(z) > 3.92) continue;
      dummy.position.set(x, -0.08, z);
      dummy.rotation.set(0, -a + Math.PI / 2, 0);
      dummy.scale.set(1.0, 1.0, 1.0);
      dummy.updateMatrix();
      matrices.push(dummy.matrix.clone());
    }

    const inst = new THREE.InstancedMesh(stoneGeo, stoneMat, matrices.length);
    matrices.forEach((m, i) => inst.setMatrixAt(i, m));
    inst.castShadow = true;
    inst.receiveShadow = true;
    this.group.add(inst);
  }

  private buildTimberBoardwalk(
    textures: TextureLibrary,
    track: RidingTrack,
    rand: () => number
  ): void {
    const plankMat = new THREE.MeshStandardMaterial({
      map: textures.wood.map,
      normalMap: textures.wood.normalMap,
      normalScale: new THREE.Vector2(1.1, 1.1),
      roughnessMap: textures.wood.roughnessMap,
      roughness: 0.82,
    });

    const pilingMat = new THREE.MeshStandardMaterial({
      color: '#6b503b',
      map: textures.wood.map,
      normalMap: textures.wood.normalMap,
      roughness: 0.9,
    });

    const nailMat = new THREE.MeshStandardMaterial({
      color: '#2c2b2a',
      roughness: 0.5,
      metalness: 0.82,
    });

    const plankGeo = new THREE.BoxGeometry(1.52, 0.048, 0.165);
    const nailGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.012, 6);

    const plankMatrices: THREE.Matrix4[] = [];
    const plankColors: THREE.Color[] = [];
    const nailMatrices: THREE.Matrix4[] = [];
    const outerPosts: THREE.Vector3[] = [];

    const dummy = new THREE.Object3D();
    const totalPlanks = 128;

    for (let i = 0; i < totalPlanks; i++) {
      const dist = (i / totalPlanks) * track.totalLength;
      const s = track.sampleAtDistance(dist);
      const sd = getCoastSignedDistance(s.position.x, s.position.z);
      if (sd > 0.42) continue;

      const yaw = Math.atan2(s.tangent.x, s.tangent.z);
      const right = new THREE.Vector3(-s.tangent.z, 0, s.tangent.x).normalize();

      // 独立木板微起伏与颜色差异
      dummy.position.set(s.position.x, s.position.y - 0.022 + (rand() - 0.5) * 0.004, s.position.z);
      dummy.rotation.set((rand() - 0.5) * 0.008, yaw, (rand() - 0.5) * 0.012);
      dummy.scale.set(0.97 + rand() * 0.06, 1, 0.94 + rand() * 0.08);
      dummy.updateMatrix();
      plankMatrices.push(dummy.matrix.clone());

      const tint = 0.86 + rand() * 0.24;
      plankColors.push(new THREE.Color(tint, tint * 0.97, tint * 0.93));

      // 每块木板两端铁铆钉
      for (const off of [-0.62, 0.62]) {
        dummy.position.set(
          s.position.x + right.x * off,
          s.position.y + 0.003,
          s.position.z + right.z * off
        );
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        nailMatrices.push(dummy.matrix.clone());
      }

      // 径向朝外方向严格区分「临海外侧」与「靠近广场内侧」（确保护栏木桩全部立在临海悬空边缘！）
      const radialOut = new THREE.Vector3(s.position.x, 0, s.position.z).normalize();
      const crossDot = right.dot(radialOut);
      const outward = crossDot >= 0 ? right.clone() : right.clone().negate();

      // 每隔 5 块木板在水下插两根粗壮圆木桩（仅临海外侧伸出桥面 0.62m 做海港系缆麻绳护栏！）
      if (i % 5 === 0 && sd < 0.14) {
        const innerP = new THREE.Vector3(
          s.position.x - outward.x * 0.68,
          0,
          s.position.z - outward.z * 0.68
        );
        const outerP = new THREE.Vector3(
          s.position.x + outward.x * 0.74,
          0,
          s.position.z + outward.z * 0.74
        );

        // 内侧支承桩（止于木板底面，彻底零遮挡！）
        const innerH = 0.72;
        const innerMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.084, innerH, 12), pilingMat);
        innerMesh.position.set(innerP.x, s.position.y - 0.04 - innerH / 2, innerP.z);
        innerMesh.castShadow = true;
        innerMesh.receiveShadow = true;
        this.group.add(innerMesh);
        this.pilingCoords.push(new THREE.Vector2(innerP.x, innerP.z));

        // 临海外侧系缆立柱（伸出栈道面 0.60m，顶戴铸铁防雨帽！）
        const outerAbove = 0.60;
        const outerBelow = 0.74;
        const outerTotal = outerAbove + outerBelow;
        const outerMesh = new THREE.Mesh(
          new THREE.CylinderGeometry(0.076, 0.088, outerTotal, 12),
          pilingMat
        );
        outerMesh.position.set(outerP.x, s.position.y + outerAbove - outerTotal / 2, outerP.z);
        outerMesh.castShadow = true;
        outerMesh.receiveShadow = true;
        this.group.add(outerMesh);
        this.pilingCoords.push(new THREE.Vector2(outerP.x, outerP.z));

        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.084, 0.032, 12), nailMat);
        cap.position.set(outerP.x, s.position.y + outerAbove + 0.014, outerP.z);
        this.group.add(cap);

        const beam = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.09, 0.11), pilingMat);
        beam.position.set(s.position.x, s.position.y - 0.09, s.position.z);
        beam.rotation.y = yaw;
        beam.castShadow = true;
        this.group.add(beam);

        outerPosts.push(new THREE.Vector3(outerP.x, s.position.y + outerAbove - 0.08, outerP.z));
      }
    }

    if (plankMatrices.length > 0) {
      const plankInst = new THREE.InstancedMesh(plankGeo, plankMat, plankMatrices.length);
      plankMatrices.forEach((m, idx) => {
        plankInst.setMatrixAt(idx, m);
        plankInst.setColorAt(idx, plankColors[idx]);
      });
      plankInst.castShadow = true;
      plankInst.receiveShadow = true;
      this.group.add(plankInst);
    }

    if (nailMatrices.length > 0) {
      const nailInst = new THREE.InstancedMesh(nailGeo, nailMat, nailMatrices.length);
      nailMatrices.forEach((m, idx) => nailInst.setMatrixAt(idx, m));
      this.group.add(nailInst);
    }

    // 在临海外侧立柱之间拉起真实悬链线粗麻绳护栏
    const ropeMat = new THREE.MeshStandardMaterial({
      color: '#c4a678',
      normalMap: textures.wicker.normalMap,
      roughness: 0.92,
    });
    for (let i = 0; i < outerPosts.length - 1; i++) {
      const p0 = outerPosts[i];
      const p1 = outerPosts[i + 1];
      if (p0.distanceTo(p1) > 1.8) continue;
      const mid = new THREE.Vector3().lerpVectors(p0, p1, 0.5);
      mid.y -= 0.17;
      const curve = new THREE.QuadraticBezierCurve3(p0, mid, p1);
      const ropeMesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 16, 0.022, 8, false), ropeMat);
      ropeMesh.castShadow = true;
      this.group.add(ropeMesh);
    }
  }

  private buildCentralPlaza(textures: TextureLibrary, rand: () => number): void {
    const plazaY = SCENE_BOUNDS.plazaY;

    // 圆形抬升石砖广场台（半径 1.48m，完美嵌于环形骑行道内圈）
    const plazaMat = new THREE.MeshStandardMaterial({
      color: '#ded3c1',
      map: textures.cobble.map,
      normalMap: textures.cobble.normalMap,
      roughnessMap: textures.cobble.roughnessMap,
      roughness: 0.8,
    });
    const plazaDisc = new THREE.Mesh(new THREE.CylinderGeometry(1.44, 1.50, plazaY + 0.02, 48), plazaMat);
    plazaDisc.position.set(0, (plazaY - 0.02) / 2, 0);
    plazaDisc.receiveShadow = true;
    plazaDisc.castShadow = true;
    this.group.add(plazaDisc);

    // 广场边缘一圈浅色花岗岩圆角压边石
    const ringEdge = new THREE.Mesh(
      new THREE.TorusGeometry(1.45, 0.042, 10, 48),
      new THREE.MeshStandardMaterial({ color: '#c4b8a5', roughness: 0.78 })
    );
    ringEdge.rotation.x = Math.PI / 2;
    ringEdge.position.y = plazaY - 0.01;
    ringEdge.receiveShadow = true;
    this.group.add(ringEdge);

    // ---- 核心地标：复古铸铁海港六角路灯 ----
    const lampGroup = new THREE.Group();
    lampGroup.position.set(-0.35, plazaY, -0.25);

    const ironMat = new THREE.MeshStandardMaterial({
      color: '#1f282e',
      roughness: 0.42,
      metalness: 0.82,
      roughnessMap: textures.brushedMetal.roughnessMap,
    });
    const brassMat = new THREE.MeshStandardMaterial({
      color: '#d4a353',
      roughness: 0.28,
      metalness: 0.88,
    });

    // 车削阶梯式铸铁底座与灯柱（LatheGeometry 电影质感剪影）
    const poleProfile = [
      new THREE.Vector2(0.18, 0.0),
      new THREE.Vector2(0.18, 0.08),
      new THREE.Vector2(0.13, 0.16),
      new THREE.Vector2(0.11, 0.42),
      new THREE.Vector2(0.08, 0.52),
      new THREE.Vector2(0.052, 0.62),
      new THREE.Vector2(0.044, 2.38),
      new THREE.Vector2(0.078, 2.44),
      new THREE.Vector2(0.055, 2.50),
    ];
    const poleMesh = new THREE.Mesh(new THREE.LatheGeometry(poleProfile, 16), ironMat);
    poleMesh.castShadow = true;
    poleMesh.receiveShadow = true;
    lampGroup.add(poleMesh);

    // 六角灯笼底座、发光暖黄磨砂玻璃罩与铸铁顶盖
    const lanternY = 2.66;
    const glassMat = new THREE.MeshStandardMaterial({
      color: '#fff2cf',
      emissive: new THREE.Color('#ffaa44'),
      emissiveIntensity: 0.65,
      roughness: 0.22,
      transparent: true,
      opacity: 0.92,
    });
    this.lampGlassMats.push(glassMat);

    const lanternGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.11, 0.30, 6), glassMat);
    lanternGlass.position.y = lanternY;
    lampGroup.add(lanternGlass);

    // 6 根精致六角铸铁窗棂骨架
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const rib = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.33, 6), ironMat);
      rib.position.set(Math.cos(a) * 0.135, lanternY, Math.sin(a) * 0.135);
      rib.rotation.z = -Math.cos(a) * 0.14;
      rib.rotation.x = Math.sin(a) * 0.14;
      lampGroup.add(rib);
    }

    const lanternCap = new THREE.Mesh(new THREE.ConeGeometry(0.21, 0.18, 6), ironMat);
    lanternCap.position.y = lanternY + 0.23;
    lanternCap.castShadow = true;
    lampGroup.add(lanternCap);

    // 顶部可旋转金属海港风向标
    this.weatherVane = new THREE.Group();
    this.weatherVane.position.y = lanternY + 0.38;
    const vaneRod = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.24, 8), brassMat);
    this.weatherVane.add(vaneRod);
    const arrowBar = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.44, 6), brassMat);
    arrowBar.rotation.z = Math.PI / 2;
    arrowBar.position.y = 0.08;
    this.weatherVane.add(arrowBar);
    const arrowTip = new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.08, 4), brassMat);
    arrowTip.rotation.z = -Math.PI / 2;
    arrowTip.position.set(0.24, 0.08, 0);
    this.weatherVane.add(arrowTip);
    const arrowTail = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.065, 0.008), brassMat);
    arrowTail.position.set(-0.20, 0.08, 0);
    this.weatherVane.add(arrowTail);
    lampGroup.add(this.weatherVane);

    // 挂牌挑臂与 "PIER 8" 复古木牌
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.56, 8), ironMat);
    arm.rotation.z = Math.PI / 2;
    arm.position.set(0.28, 2.02, 0);
    lampGroup.add(arm);

    const signBoard = new THREE.Mesh(
      new THREE.BoxGeometry(0.50, 0.24, 0.028),
      new THREE.MeshStandardMaterial({ map: textures.pierSignMap, roughness: 0.62 })
    );
    signBoard.position.set(0.32, 1.84, 0);
    signBoard.castShadow = true;
    lampGroup.add(signBoard);

    // 路灯真实暖黄点光源 + 柔和空气光晕球
    const mainLampLight = new THREE.PointLight('#ffaa4b', 0.8, 7.5, 1.6);
    mainLampLight.position.set(0, lanternY, 0);
    lampGroup.add(mainLampLight);
    this.lampLights.push(mainLampLight);

    const haloMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.45, 16, 12),
      new THREE.MeshBasicMaterial({
        color: '#ffb760',
        transparent: true,
        opacity: 0.14,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    haloMesh.position.y = lanternY;
    lampGroup.add(haloMesh);
    this.lampHaloMeshes.push(haloMesh);

    this.group.add(lampGroup);

    // ---- 蓝白做旧海滨木长椅（供互动小海鸥落座！） ----
    const bench = new THREE.Group();
    bench.position.set(0.55, plazaY, -0.45);
    bench.rotation.y = -0.35;

    const benchPaintMat = new THREE.MeshStandardMaterial({
      color: '#5a8fa6',
      map: textures.wood.map,
      normalMap: textures.wood.normalMap,
      roughness: 0.72,
    });
    // 椅座与椅背木条
    for (let i = 0; i < 4; i++) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.026, 0.075), benchPaintMat);
      slat.position.set(0, 0.34, -0.09 + i * 0.085);
      slat.castShadow = true;
      slat.receiveShadow = true;
      bench.add(slat);
    }
    for (let i = 0; i < 3; i++) {
      const back = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.072, 0.024), benchPaintMat);
      back.position.set(0, 0.48 + i * 0.092, -0.15 - i * 0.02);
      back.rotation.x = -0.2;
      back.castShadow = true;
      bench.add(back);
    }
    // 铸铁扶手与双脚
    for (const sx of [-0.39, 0.39]) {
      const legFront = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.35, 0.036), ironMat);
      legFront.position.set(sx, 0.175, 0.13);
      legFront.castShadow = true;
      bench.add(legFront);
      const legBack = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.72, 0.036), ironMat);
      legBack.position.set(sx, 0.35, -0.15);
      legBack.rotation.x = -0.12;
      legBack.castShadow = true;
      bench.add(legBack);
      const armrest = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.025, 0.32), ironMat);
      armrest.position.set(sx, 0.49, 0.0);
      bench.add(armrest);
    }
    this.group.add(bench);
    // 精确同步小海鸥站在长椅顶背上的世界坐标
    this.benchPerchPos.set(0.55 + Math.sin(-0.35) * -0.19, plazaY + 0.715, -0.45 + Math.cos(-0.35) * -0.19);

    // ---- 橡木海港酒桶 + 翡翠玻璃渔网浮球 ----
    const barrelMat = new THREE.MeshStandardMaterial({
      color: '#8f623d',
      map: textures.wood.map,
      normalMap: textures.wood.normalMap,
      roughness: 0.78,
    });
    const barrelProfile = [
      new THREE.Vector2(0.18, 0),
      new THREE.Vector2(0.22, 0.16),
      new THREE.Vector2(0.23, 0.30),
      new THREE.Vector2(0.215, 0.46),
      new THREE.Vector2(0.18, 0.60),
      new THREE.Vector2(0.0, 0.60),
    ];
    const barrelGeo = new THREE.LatheGeometry(barrelProfile, 18);

    const makeBarrel = (x: number, z: number, scale = 1.0) => {
      const b = new THREE.Group();
      const mesh = new THREE.Mesh(barrelGeo, barrelMat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      b.add(mesh);
      for (const y of [0.11, 0.49]) {
        const hoop = new THREE.Mesh(new THREE.TorusGeometry(0.214, 0.011, 8, 22), ironMat);
        hoop.rotation.x = Math.PI / 2;
        hoop.position.y = y;
        b.add(hoop);
      }
      b.position.set(x, plazaY, z);
      b.scale.setScalar(scale);
      this.group.add(b);
    };
    makeBarrel(-0.68, 0.42, 1.0);
    makeBarrel(-0.26, 0.68, 0.84);

    // 绿宝石渔网玻璃浮球放在酒桶顶
    const glassFloat = new THREE.Mesh(
      new THREE.SphereGeometry(0.10, 18, 14),
      new THREE.MeshPhysicalMaterial({
        color: '#4eb89a',
        roughness: 0.1,
        metalness: 0.05,
        clearcoat: 1.0,
        transparent: true,
        opacity: 0.82,
      })
    );
    glassFloat.position.set(-0.66, plazaY + 0.69, 0.41);
    glassFloat.castShadow = true;
    this.group.add(glassFloat);

    // ---- 陶土花盆与精致错落叶片+地中海三角梅花簇（告别塑料圆球！） ----
    const potMat = new THREE.MeshStandardMaterial({ color: '#b55e3c', roughness: 0.78 });
    const soilMat = new THREE.MeshStandardMaterial({ color: '#423023', roughness: 0.95 });
    const leafMat = new THREE.MeshStandardMaterial({
      color: '#3f7342',
      roughness: 0.72,
      side: THREE.DoubleSide,
    });
    const leafDarkMat = new THREE.MeshStandardMaterial({
      color: '#2d5732',
      roughness: 0.78,
      side: THREE.DoubleSide,
    });
    const flowerColors = ['#e04f6b', '#f2a23f', '#f7efe0'];
    const leafGeo = new THREE.ConeGeometry(0.048, 0.13, 4);
    leafGeo.scale(1.0, 1.0, 0.25);

    const potPositions = [
      [0.62, 0.46],
      [-0.84, -0.34],
      [0.12, 0.88],
    ];
    for (const [px, pz] of potPositions) {
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.12, 0.28, 16), potMat);
      pot.position.set(px, plazaY + 0.14, pz);
      pot.castShadow = true;
      pot.receiveShadow = true;
      this.group.add(pot);

      const soil = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.165, 0.02, 14), soilMat);
      soil.position.set(px, plazaY + 0.265, pz);
      this.group.add(soil);

      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.185, 0.022, 8, 18), potMat);
      rim.rotation.x = Math.PI / 2;
      rim.position.set(px, plazaY + 0.27, pz);
      this.group.add(rim);

      // 30 片精细多角度舒展植物叶片，自然饱满层次感
      for (let k = 0; k < 32; k++) {
        const a = (k / 32) * Math.PI * 2 + rand() * 0.4;
        const ring = k < 14 ? 0.12 : k < 24 ? 0.075 : 0.03;
        const hOff = k < 14 ? 0.31 : k < 24 ? 0.38 : 0.44;
        const leaf = new THREE.Mesh(leafGeo, k % 2 === 0 ? leafMat : leafDarkMat);
        leaf.position.set(
          px + Math.cos(a) * (ring + rand() * 0.04),
          plazaY + hOff + rand() * 0.06,
          pz + Math.sin(a) * (ring + rand() * 0.04)
        );
        leaf.rotation.set(0.55 + rand() * 0.5, -a + Math.PI / 2, (rand() - 0.5) * 0.35);
        const sc = 0.78 + rand() * 0.55;
        leaf.scale.setScalar(sc);
        leaf.castShadow = true;
        this.group.add(leaf);
      }

      const fMat = new THREE.MeshStandardMaterial({
        color: flowerColors[Math.floor(rand() * flowerColors.length)],
        roughness: 0.6,
        side: THREE.DoubleSide,
      });
      for (let k = 0; k < 12; k++) {
        const a = rand() * Math.PI * 2;
        const r = 0.03 + rand() * 0.16;
        const cluster = new THREE.Group();
        cluster.position.set(px + Math.cos(a) * r, plazaY + 0.39 + rand() * 0.14, pz + Math.sin(a) * r);
        for (let p = 0; p < 3; p++) {
          const petal = new THREE.Mesh(new THREE.CircleGeometry(0.022, 6), fMat);
          petal.rotation.set(-0.6 + rand() * 0.5, (p / 3) * Math.PI * 2, 0);
          petal.position.set(Math.cos(p * 2.1) * 0.012, 0, Math.sin(p * 2.1) * 0.012);
          cluster.add(petal);
        }
        this.group.add(cluster);
      }
    }
  }

  private buildFishMarketStall(textures: TextureLibrary, rand: () => number): void {
    // 精确布置于西北角 (-2.95, 0, -2.95)，朝向中心广场，绝不侵入骑行道
    const stall = new THREE.Group();
    stall.position.set(-2.98, 0, -2.92);
    stall.rotation.y = Math.PI * 0.24;

    const woodMat = new THREE.MeshStandardMaterial({
      color: '#b6895b',
      map: textures.wood.map,
      normalMap: textures.wood.normalMap,
      roughness: 0.82,
    });
    const darkWoodMat = new THREE.MeshStandardMaterial({
      color: '#5a3d27',
      map: textures.wood.map,
      normalMap: textures.wood.normalMap,
      roughness: 0.84,
    });

    // 摊位柜台与四根立柱
    const counter = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.78, 0.68), woodMat);
    counter.position.set(0, 0.39, 0);
    counter.castShadow = true;
    counter.receiveShadow = true;
    stall.add(counter);

    const counterTop = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.06, 0.78), darkWoodMat);
    counterTop.position.set(0, 0.80, 0.02);
    counterTop.castShadow = true;
    counterTop.receiveShadow = true;
    stall.add(counterTop);

    for (const sx of [-0.72, 0.72]) {
      const frontPost = new THREE.Mesh(new THREE.BoxGeometry(0.07, 1.88, 0.07), darkWoodMat);
      frontPost.position.set(sx, 0.94, 0.30);
      frontPost.castShadow = true;
      stall.add(frontPost);

      const backPost = new THREE.Mesh(new THREE.BoxGeometry(0.07, 2.15, 0.07), darkWoodMat);
      backPost.position.set(sx, 1.075, -0.32);
      backPost.castShadow = true;
      stall.add(backPost);
    }

    // 蓝白条纹斜坡帆布遮阳棚（细分子网格用于微风呼吸起伏）
    const awningGeo = new THREE.PlaneGeometry(1.82, 1.18, 16, 10);
    awningGeo.rotateX(-Math.PI / 2 + 0.34);
    this.awningMesh = new THREE.Mesh(
      awningGeo,
      new THREE.MeshStandardMaterial({
        map: textures.awiningStripeMap,
        roughness: 0.85,
        side: THREE.DoubleSide,
      })
    );
    this.awningMesh.position.set(0, 1.98, 0.08);
    this.awningMesh.castShadow = true;
    stall.add(this.awningMesh);

    // 柜台上的两只斜放鲜鱼木箱 + 银闪闪的沙丁鱼！
    const iceMat = new THREE.MeshPhysicalMaterial({
      color: '#e5f5ff',
      roughness: 0.18,
      transmission: 0.3,
      clearcoat: 0.8,
    });
    const fishMat = new THREE.MeshStandardMaterial({
      color: '#a8c2d6',
      roughness: 0.2,
      metalness: 0.72,
    });
    for (const cx of [-0.36, 0.28]) {
      const crate = new THREE.Group();
      crate.position.set(cx, 0.90, 0.04);
      crate.rotation.x = 0.22;
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.14, 0.38), woodMat);
      box.castShadow = true;
      crate.add(box);
      const ice = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.06, 0.32), iceMat);
      ice.position.y = 0.05;
      crate.add(ice);
      for (let f = 0; f < 5; f++) {
        const fish = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 8), fishMat);
        fish.scale.set(0.7, 0.55, 2.8);
        fish.position.set(-0.15 + f * 0.075, 0.095, (rand() - 0.5) * 0.06);
        fish.rotation.y = (rand() - 0.5) * 0.35;
        crate.add(fish);
      }
      stall.add(crate);
    }

    // 手绘黑板菜单牌 "FRESH CATCH"
    const board = new THREE.Mesh(
      new THREE.BoxGeometry(0.54, 0.76, 0.035),
      new THREE.MeshStandardMaterial({ map: textures.chalkboardMap, roughness: 0.85 })
    );
    board.position.set(1.06, 0.42, 0.28);
    board.rotation.set(-0.18, -0.35, 0);
    board.castShadow = true;
    stall.add(board);

    // 檐下暖橘防风小提灯
    const miniGlassMat = new THREE.MeshStandardMaterial({
      color: '#ffe8ba',
      emissive: new THREE.Color('#ff9d3b'),
      emissiveIntensity: 0.7,
      roughness: 0.25,
    });
    this.lampGlassMats.push(miniGlassMat);
    const lantern = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.052, 0.15, 8), miniGlassMat);
    lantern.position.set(0.65, 1.72, 0.36);
    stall.add(lantern);

    const stallLight = new THREE.PointLight('#ff9f43', 0.45, 4.8, 1.7);
    stallLight.position.set(0.65, 1.68, 0.38);
    stall.add(stallLight);
    this.lampLights.push(stallLight);

    this.group.add(stall);
  }

  private buildNorthEastDock(textures: TextureLibrary): void {
    const dock = new THREE.Group();
    dock.position.set(2.96, 0, -2.92);

    const ironMat = new THREE.MeshStandardMaterial({
      color: '#252c31',
      roughness: 0.46,
      metalness: 0.82,
    });
    const brassMat = new THREE.MeshStandardMaterial({
      color: '#cc974b',
      roughness: 0.3,
      metalness: 0.86,
    });

    // 粗壮海港铸铁双耳系船缆柱
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.09, 16), ironMat);
    base.position.y = 0.045;
    base.castShadow = true;
    dock.add(base);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.15, 0.42, 16), ironMat);
    stem.position.y = 0.27;
    stem.castShadow = true;
    dock.add(stem);
    const topCap = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.14, 0.09, 16), ironMat);
    topCap.position.y = 0.50;
    dock.add(topCap);
    const crossPin = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.42, 10), ironMat);
    crossPin.rotation.z = Math.PI / 2;
    crossPin.position.y = 0.36;
    dock.add(crossPin);

    // 地上盘绕的一卷 3D 螺旋粗麻绳
    const coilPts: THREE.Vector3[] = [];
    for (let i = 0; i <= 60; i++) {
      const t = i / 60;
      const a = t * Math.PI * 2 * 3.4;
      const r = 0.16 + t * 0.22;
      coilPts.push(new THREE.Vector3(-0.55 + Math.cos(a) * r, 0.025 + Math.floor(t * 2) * 0.01, 0.35 + Math.sin(a) * r));
    }
    const coilMesh = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(coilPts), 72, 0.022, 7, false),
      new THREE.MeshStandardMaterial({
        color: '#c7a97b',
        normalMap: textures.wicker.normalMap,
        roughness: 0.92,
      })
    );
    coilMesh.castShadow = true;
    dock.add(coilMesh);

    // 复古铜顶码头矮灯桩（夜景发暖光映照东北弯道）
    const bollard = new THREE.Group();
    bollard.position.set(0.32, 0, 0.65);
    const bBody = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.13, 0.72, 12), ironMat);
    bBody.position.y = 0.36;
    bBody.castShadow = true;
    bollard.add(bBody);

    const bGlassMat = new THREE.MeshStandardMaterial({
      color: '#ffefcc',
      emissive: new THREE.Color('#ffaa42'),
      emissiveIntensity: 0.6,
      roughness: 0.2,
    });
    this.lampGlassMats.push(bGlassMat);
    const bGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.16, 12), bGlassMat);
    bGlass.position.y = 0.78;
    bollard.add(bGlass);

    const bCap = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.10, 12), brassMat);
    bCap.position.y = 0.91;
    bollard.add(bCap);

    const bLight = new THREE.PointLight('#ffaa44', 0.5, 4.6, 1.7);
    bLight.position.set(0, 0.80, 0);
    bollard.add(bLight);
    this.lampLights.push(bLight);

    dock.add(bollard);
    this.group.add(dock);
  }

  private buildSouthWestDunesAndGrass(
    textures: TextureLibrary,
    track: RidingTrack,
    rand: () => number
  ): void {
    // 地中海暖白灰泥矮石墙（西南角 L 型，极具动画电影立体构图纵深）
    const plasterMat = new THREE.MeshStandardMaterial({
      color: '#e3d5bf',
      normalMap: textures.cobble.normalMap,
      normalScale: new THREE.Vector2(0.45, 0.45),
      roughness: 0.88,
    });
    const capMat = new THREE.MeshStandardMaterial({ color: '#c0714d', roughness: 0.76 });

    const wallA = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.56, 0.24), plasterMat);
    wallA.position.set(-2.95, 0.28, 3.62);
    wallA.castShadow = true;
    wallA.receiveShadow = true;
    this.group.add(wallA);

    const capA = new THREE.Mesh(new THREE.BoxGeometry(1.82, 0.07, 0.30), capMat);
    capA.position.set(-2.95, 0.59, 3.62);
    capA.castShadow = true;
    this.group.add(capA);

    const wallB = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.56, 1.65), plasterMat);
    wallB.position.set(-3.70, 0.28, 2.88);
    wallB.castShadow = true;
    wallB.receiveShadow = true;
    this.group.add(wallB);

    const capB = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.07, 1.72), capMat);
    capB.position.set(-3.70, 0.59, 2.88);
    capB.castShadow = true;
    this.group.add(capB);

    // 320 簇自定义 GPU 海风摇曳海岸芒草（InstancedMesh + onBeforeCompile 顶点风动着色器）
    const bladeGeo = new THREE.PlaneGeometry(0.055, 0.42, 1, 5);
    bladeGeo.translate(0, 0.21, 0);
    // 让草尖轻微自然弯曲且收尖
    const bPos = bladeGeo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < bPos.count; i++) {
      const y = bPos.getY(i);
      const t = y / 0.42;
      bPos.setX(i, bPos.getX(i) * (1 - t * 0.88));
      bPos.setZ(i, t * t * 0.08);
    }
    bladeGeo.computeVertexNormals();

    const grassMat = new THREE.MeshStandardMaterial({
      color: '#7da158',
      roughness: 0.78,
      side: THREE.DoubleSide,
    });
    grassMat.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = this.grassUniforms.uTime;
      shader.vertexShader = `uniform float uTime;\n` + shader.vertexShader;
      shader.vertexShader = shader.vertexShader.replace(
        '#include <begin_vertex>',
        /* glsl */ `
        #include <begin_vertex>
        float hFactor = clamp(position.y / 0.42, 0.0, 1.0);
        vec3 instOrigin = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
        float sway = sin(uTime * 2.1 + instOrigin.x * 1.7 + instOrigin.z * 1.4) * 0.095
                   + cos(uTime * 3.6 + instOrigin.z * 2.5) * 0.032;
        transformed.x += sway * hFactor * hFactor;
        transformed.z += sway * 0.55 * hFactor * hFactor;
        `
      );
    };

    const grassMatrices: THREE.Matrix4[] = [];
    const grassColors: THREE.Color[] = [];
    const dummy = new THREE.Object3D();

    const clumpCenters: [number, number][] = [
      [-3.15, 2.95],
      [-2.55, 3.25],
      [-3.32, 2.15],
      [-1.78, 3.45],
      [-3.45, 0.65],
      [-3.42, -1.25],
      [1.35, -3.55],
      [2.15, -3.45],
      [-1.15, -3.52],
    ];

    for (const [cx, cz] of clumpCenters) {
      for (let k = 0; k < 36; k++) {
        const px = cx + (rand() - 0.5) * 0.82;
        const pz = cz + (rand() - 0.5) * 0.82;
        if (Math.abs(px) > 3.55 || Math.abs(pz) > 3.50) continue;
        if (getCoastSignedDistance(px, pz) < 0.25) continue;
        if (track.distanceToTrack(px, pz) < 0.94) continue;

        dummy.position.set(px, 0.01, pz);
        dummy.rotation.set((rand() - 0.5) * 0.2, rand() * Math.PI * 2, (rand() - 0.5) * 0.2);
        const sc = 0.65 + rand() * 0.78;
        dummy.scale.set(sc, sc * (0.8 + rand() * 0.5), sc);
        dummy.updateMatrix();
        grassMatrices.push(dummy.matrix.clone());

        // 自然海滨干金到青绿草色变化
        const goldMix = rand() * 0.45;
        grassColors.push(new THREE.Color('#6f964e').lerp(new THREE.Color('#bfa962'), goldMix));
      }
    }

    const grassInst = new THREE.InstancedMesh(bladeGeo, grassMat, grassMatrices.length);
    grassMatrices.forEach((m, i) => {
      grassInst.setMatrixAt(i, m);
      grassInst.setColorAt(i, grassColors[i]);
    });
    grassInst.castShadow = true;
    grassInst.receiveShadow = true;
    this.group.add(grassInst);
  }

  private buildMarineProps(textures: TextureLibrary, rand: () => number): void {
    // 1. 海底圆润鹅卵石与珊瑚橙五角海星（透过 GLSL 浅海水清澈可见！）
    const pebbleGeo = new THREE.DodecahedronGeometry(0.08, 1);
    const pebbleMat = new THREE.MeshStandardMaterial({ color: '#8d877c', roughness: 0.75 });
    const pebbleMatrices: THREE.Matrix4[] = [];
    const dummy = new THREE.Object3D();

    for (let i = 0; i < 42; i++) {
      const x = 0.5 + rand() * 3.2;
      const z = 0.5 + rand() * 3.2;
      if (getCoastSignedDistance(x, z) > -0.18) continue;
      const y = getSeabedHeight(x, z) + 0.02;
      dummy.position.set(x, y, z);
      dummy.rotation.set(rand() * 3, rand() * 3, rand() * 3);
      dummy.scale.set(0.6 + rand() * 1.2, 0.35 + rand() * 0.45, 0.6 + rand() * 1.1);
      dummy.updateMatrix();
      pebbleMatrices.push(dummy.matrix.clone());
    }
    const pebbleInst = new THREE.InstancedMesh(pebbleGeo, pebbleMat, pebbleMatrices.length);
    pebbleMatrices.forEach((m, i) => pebbleInst.setMatrixAt(i, m));
    this.group.add(pebbleInst);

    // 3 只温暖珊瑚橙五角海星
    const starMat = new THREE.MeshStandardMaterial({ color: '#e26a3d', roughness: 0.65 });
    const starPositions: [number, number][] = [
      [1.75, 2.35],
      [2.65, 1.55],
      [3.15, 2.75],
    ];
    for (const [sx, sz] of starPositions) {
      const star = new THREE.Group();
      for (let arm = 0; arm < 5; arm++) {
        const a = (arm / 5) * Math.PI * 2;
        const cone = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.14, 6), starMat);
        cone.rotation.z = -Math.PI / 2;
        cone.rotation.y = a;
        cone.position.set(Math.cos(a) * 0.05, 0, -Math.sin(a) * 0.05);
        star.add(cone);
      }
      star.position.set(sx, getSeabedHeight(sx, sz) + 0.03, sz);
      star.rotation.y = rand() * Math.PI * 2;
      this.group.add(star);
    }

    // 2. 东南水域漂浮的彩绘海港迷你木舢板（在 8m 边界内优雅系泊摇曳）
    this.floatingSkiff = new THREE.Group();
    const hullMat = new THREE.MeshStandardMaterial({
      color: '#ece4d5',
      map: textures.wood.map,
      roughness: 0.68,
    });
    const hullTrimMat = new THREE.MeshStandardMaterial({ color: '#c44637', roughness: 0.6 });
    const seatWoodMat = new THREE.MeshStandardMaterial({
      color: '#9b6c43',
      map: textures.wood.map,
      roughness: 0.78,
    });

    // 雕刻小船船壳（双拱流线船体）
    const hullShape = new THREE.Shape();
    hullShape.moveTo(0, -0.62);
    hullShape.quadraticCurveTo(0.32, -0.25, 0.28, 0.45);
    hullShape.lineTo(-0.28, 0.45);
    hullShape.quadraticCurveTo(-0.32, -0.25, 0, -0.62);

    const hullGeo = new THREE.ExtrudeGeometry(hullShape, {
      depth: 0.22,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.025,
      bevelSegments: 3,
    });
    hullGeo.rotateX(Math.PI / 2);
    const hullMesh = new THREE.Mesh(hullGeo, hullMat);
    hullMesh.position.y = 0.14;
    hullMesh.castShadow = true;
    hullMesh.receiveShadow = true;
    this.floatingSkiff.add(hullMesh);

    // 船舷珊瑚红彩带与两条座板 + 一支木桨
    const trim = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.045, 0.05), hullTrimMat);
    trim.position.set(0, 0.14, 0.45);
    this.floatingSkiff.add(trim);

    for (const tz of [-0.08, 0.24]) {
      const thwart = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.028, 0.13), seatWoodMat);
      thwart.position.set(0, 0.16, tz);
      thwart.castShadow = true;
      this.floatingSkiff.add(thwart);
    }

    const oarShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.014, 0.85, 8), seatWoodMat);
    oarShaft.rotation.x = Math.PI / 2;
    oarShaft.rotation.z = 0.18;
    oarShaft.position.set(0.11, 0.19, 0.05);
    this.floatingSkiff.add(oarShaft);

    this.floatingSkiff.position.set(3.05, SCENE_BOUNDS.waterLevel, 2.95);
    this.floatingSkiff.rotation.y = -0.68;
    this.group.add(this.floatingSkiff);

    // 3. 漂浮红白海港导航浮标
    this.floatingBuoy = new THREE.Group();
    const buoyRed = new THREE.MeshStandardMaterial({ color: '#cf4234', roughness: 0.45 });
    const buoyWhite = new THREE.MeshStandardMaterial({ color: '#f3ece0', roughness: 0.48 });
    const bLow = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.16, 14), buoyRed);
    bLow.position.y = 0.03;
    const bMid = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 0.14, 14), buoyWhite);
    bMid.position.y = 0.18;
    const bTop = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.16, 14), buoyRed);
    bTop.position.y = 0.33;
    this.floatingBuoy.add(bLow, bMid, bTop);
    this.floatingBuoy.position.set(1.68, SCENE_BOUNDS.waterLevel, 3.25);
    this.floatingBuoy.castShadow = true;
    this.group.add(this.floatingBuoy);
  }

  public setLampFactor(factor: number): void {
    const f = THREE.MathUtils.clamp(factor, 0, 1);
    for (const light of this.lampLights) {
      light.intensity = THREE.MathUtils.lerp(0.15, 3.4, f);
    }
    for (const mat of this.lampGlassMats) {
      mat.emissiveIntensity = THREE.MathUtils.lerp(0.18, 2.8, f);
    }
    for (const halo of this.lampHaloMeshes) {
      const m = halo.material as THREE.MeshBasicMaterial;
      m.opacity = THREE.MathUtils.lerp(0.03, 0.24, f);
    }
  }

  public update(elapsed: number): void {
    this.water.update(elapsed);
    this.grassUniforms.uTime.value = elapsed;

    // 顶部风向标随海风轻摆
    if (this.weatherVane) {
      this.weatherVane.rotation.y = Math.sin(elapsed * 0.7) * 0.45 + Math.cos(elapsed * 1.4) * 0.15;
    }

    // 漂浮小木舢板与导航浮标严格同步 GLSL 水波摇摆起伏
    if (this.floatingSkiff) {
      const sx = this.floatingSkiff.position.x;
      const sz = this.floatingSkiff.position.z;
      const h = this.water.sampleWaveHeight(sx, sz, elapsed);
      const hx = this.water.sampleWaveHeight(sx + 0.3, sz, elapsed);
      const hz = this.water.sampleWaveHeight(sx, sz + 0.3, elapsed);
      this.floatingSkiff.position.y = h - 0.03;
      this.floatingSkiff.rotation.z = -(hx - h) * 1.4;
      this.floatingSkiff.rotation.x = (hz - h) * 1.4;
    }

    if (this.floatingBuoy) {
      const bx = this.floatingBuoy.position.x;
      const bz = this.floatingBuoy.position.z;
      const h = this.water.sampleWaveHeight(bx, bz, elapsed);
      this.floatingBuoy.position.y = h - 0.02;
      this.floatingBuoy.rotation.z = Math.sin(elapsed * 1.9 + 1.1) * 0.12;
      this.floatingBuoy.rotation.x = Math.cos(elapsed * 1.6) * 0.10;
    }

    // 鱼市帆布遮阳棚在海风中微微呼吸波动
    if (this.awningMesh) {
      this.awningMesh.rotation.x = Math.sin(elapsed * 2.2) * 0.015;
    }
  }
}
