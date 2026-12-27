import * as THREE from 'three';
import { fbm2D } from '../utils/math';

export interface PBRMapSet {
  map: THREE.CanvasTexture;
  normalMap: THREE.DataTexture;
  roughnessMap: THREE.CanvasTexture;
}

export interface FeatherCardMaps {
  map: THREE.CanvasTexture;
  alphaMap: THREE.CanvasTexture;
  normalMap: THREE.DataTexture;
}

export interface TextureLibrary {
  wood: PBRMapSet;
  cobble: PBRMapSet;
  leather: PBRMapSet;
  tire: PBRMapSet;
  wicker: PBRMapSet;
  featherBody: PBRMapSet;
  featherCard: FeatherCardMaps;
  birdScales: PBRMapSet;
  scarf: PBRMapSet;
  brushedMetal: PBRMapSet;
  sand: PBRMapSet;
  enamelNormal: THREE.DataTexture;
  pierSignMap: THREE.CanvasTexture;
  crateSignMap: THREE.CanvasTexture;
  chalkboardMap: THREE.CanvasTexture;
  eyeIrisMap: THREE.CanvasTexture;
  awiningStripeMap: THREE.CanvasTexture;
}

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  return [c, ctx];
}

function configureTexture(tex: THREE.Texture, repeatX = 1, repeatY = 1, srgb = true): THREE.Texture {
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 8;
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * 将高度浮点缓冲通过 Sobel 算子精确转换为无缝平铺切线空间法线贴图
 */
function heightToNormal(height: Float32Array, w: number, h: number, strength: number): THREE.DataTexture {
  const data = new Uint8Array(w * h * 4);
  const idx = (x: number, y: number) => ((y + h) % h) * w + ((x + w) % w);

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const tl = height[idx(x - 1, y - 1)];
      const t = height[idx(x, y - 1)];
      const tr = height[idx(x + 1, y - 1)];
      const l = height[idx(x - 1, y)];
      const r = height[idx(x + 1, y)];
      const bl = height[idx(x - 1, y + 1)];
      const b = height[idx(x, y + 1)];
      const br = height[idx(x + 1, y + 1)];

      const dX = (tr + 2 * r + br - (tl + 2 * l + bl)) * strength;
      const dY = (bl + 2 * b + br - (tl + 2 * t + tr)) * strength;
      const dZ = 1.0;
      const invLen = 1 / Math.sqrt(dX * dX + dY * dY + dZ * dZ);

      const o = (y * w + x) * 4;
      data[o] = Math.round((-dX * invLen * 0.5 + 0.5) * 255);
      data[o + 1] = Math.round((-dY * invLen * 0.5 + 0.5) * 255);
      data[o + 2] = Math.round((dZ * invLen * 0.5 + 0.5) * 255);
      data[o + 3] = 255;
    }
  }

  const tex = new THREE.DataTexture(data, w, h, THREE.RGBAFormat);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

function makeWoodPBR(): PBRMapSet {
  const w = 512, h = 512;
  const [cCol, ctxCol] = makeCanvas(w, h);
  const [cRough, ctxRough] = makeCanvas(w, h);
  const imgCol = ctxCol.createImageData(w, h);
  const imgRough = ctxRough.createImageData(w, h);
  const height = new Float32Array(w * h);

  const planks = 4;
  const plankH = h / planks;

  for (let y = 0; y < h; y++) {
    const plankIdx = Math.floor(y / plankH);
    const localY = (y % plankH) / plankH;
    const seam = Math.min(localY, 1 - localY);
    const seamMask = THREE.MathUtils.smoothstep(seam, 0.0, 0.045);
    const plankTint = ((plankIdx * 37) % 10) / 10 - 0.5;

    for (let x = 0; x < w; x++) {
      const u = x / w;
      const v = y / h;
      const grainWarp = fbm2D(u * 3.5 + plankIdx * 4.1, v * 16.0, 4);
      const ring = Math.sin((localY * 14.0 + grainWarp * 6.5) * Math.PI);
      const fineFiber = fbm2D(u * 48.0, v * 8.0 + plankIdx * 2.3, 3);
      const saltBleach = Math.max(0, fbm2D(u * 6.0 + 9.2, v * 6.0, 3) - 0.58) * 1.4;

      const grain = 0.5 + 0.35 * ring + 0.15 * (fineFiber - 0.5);
      const hVal = (0.35 + 0.55 * grain) * seamMask;
      height[y * w + x] = hVal;

      // 暖风化红杉木色：带海盐泛白和板间微色差
      const baseR = 148 + plankTint * 24 + grain * 34 + saltBleach * 42;
      const baseG = 104 + plankTint * 18 + grain * 26 + saltBleach * 40;
      const baseB = 72 + plankTint * 14 + grain * 18 + saltBleach * 38;

      const ao = 0.35 + 0.65 * seamMask;
      const o = (y * w + x) * 4;
      imgCol.data[o] = THREE.MathUtils.clamp(baseR * ao, 0, 255);
      imgCol.data[o + 1] = THREE.MathUtils.clamp(baseG * ao, 0, 255);
      imgCol.data[o + 2] = THREE.MathUtils.clamp(baseB * ao, 0, 255);
      imgCol.data[o + 3] = 255;

      const rough = THREE.MathUtils.clamp((0.64 + (1 - grain) * 0.24 + (1 - seamMask) * 0.15) * 255, 90, 250);
      imgRough.data[o] = rough;
      imgRough.data[o + 1] = rough;
      imgRough.data[o + 2] = rough;
      imgRough.data[o + 3] = 255;
    }
  }

  ctxCol.putImageData(imgCol, 0, 0);
  ctxRough.putImageData(imgRough, 0, 0);

  return {
    map: configureTexture(new THREE.CanvasTexture(cCol), 1, 1, true) as THREE.CanvasTexture,
    normalMap: heightToNormal(height, w, h, 2.6),
    roughnessMap: configureTexture(new THREE.CanvasTexture(cRough), 1, 1, false) as THREE.CanvasTexture,
  };
}

function makeCobblePBR(): PBRMapSet {
  const w = 512, h = 512;
  const [cCol, ctxCol] = makeCanvas(w, h);
  const [cRough, ctxRough] = makeCanvas(w, h);
  const imgCol = ctxCol.createImageData(w, h);
  const imgRough = ctxRough.createImageData(w, h);
  const height = new Float32Array(w * h);

  const rows = 8;
  const cols = 6;

  for (let y = 0; y < h; y++) {
    const fy = (y / h) * rows;
    const row = Math.floor(fy);
    const ly = fy - row;
    const offset = (row % 2) * 0.5;

    for (let x = 0; x < w; x++) {
      const fx = ((x / w) * cols + offset) % cols;
      const col = Math.floor(fx);
      const lx = fx - col;

      const u = x / w;
      const v = y / h;
      const edgeNoise = (fbm2D(u * 22, v * 22, 3) - 0.5) * 0.09;
      const dx = Math.min(lx, 1 - lx) + edgeNoise;
      const dy = Math.min(ly, 1 - ly) + edgeNoise;
      const edgeDist = Math.min(dx, dy);
      const stoneMask = THREE.MathUtils.smoothstep(edgeDist, 0.04, 0.13);

      const cellSeed = Math.sin(row * 73.1 + col * 191.7) * 43758.5453;
      const cellRand = cellSeed - Math.floor(cellSeed);
      const rockGrain = fbm2D(u * 18 + cellRand * 10, v * 18 - cellRand * 7, 4);
      const mossNoise = fbm2D(u * 12 + 3.4, v * 12 + 8.1, 3);
      const moss = (1 - stoneMask) * THREE.MathUtils.smoothstep(mossNoise, 0.54, 0.78);

      const dome = Math.sqrt(Math.max(0, 1 - Math.pow((lx - 0.5) * 1.65, 2) - Math.pow((ly - 0.5) * 1.65, 2)));
      height[y * w + x] = stoneMask * (0.45 + 0.35 * dome + 0.2 * rockGrain);

      // 暖地中海海港青灰花岗岩 + 缝隙干沙与零星苔藓
      const warmShift = (cellRand - 0.5) * 28;
      const stoneR = 152 + warmShift + rockGrain * 26;
      const stoneG = 145 + warmShift * 0.8 + rockGrain * 24;
      const stoneB = 134 + warmShift * 0.5 + rockGrain * 22;

      const groutR = 112 + moss * -35;
      const groutG = 104 + moss * 14;
      const groutB = 88 + moss * -36;

      const r = THREE.MathUtils.lerp(groutR, stoneR, stoneMask);
      const g = THREE.MathUtils.lerp(groutG, stoneG, stoneMask);
      const b = THREE.MathUtils.lerp(groutB, stoneB, stoneMask);

      const o = (y * w + x) * 4;
      imgCol.data[o] = THREE.MathUtils.clamp(r, 0, 255);
      imgCol.data[o + 1] = THREE.MathUtils.clamp(g, 0, 255);
      imgCol.data[o + 2] = THREE.MathUtils.clamp(b, 0, 255);
      imgCol.data[o + 3] = 255;

      const rough = THREE.MathUtils.lerp(0.95, 0.52 + rockGrain * 0.26, stoneMask) * 255;
      imgRough.data[o] = rough;
      imgRough.data[o + 1] = rough;
      imgRough.data[o + 2] = rough;
      imgRough.data[o + 3] = 255;
    }
  }

  ctxCol.putImageData(imgCol, 0, 0);
  ctxRough.putImageData(imgRough, 0, 0);

  return {
    map: configureTexture(new THREE.CanvasTexture(cCol), 7.0, 7.0, true) as THREE.CanvasTexture,
    normalMap: heightToNormal(height, w, h, 2.4),
    roughnessMap: configureTexture(new THREE.CanvasTexture(cRough), 7.0, 7.0, false) as THREE.CanvasTexture,
  };
}

function makeLeatherPBR(): PBRMapSet {
  const w = 256, h = 256;
  const [cCol, ctxCol] = makeCanvas(w, h);
  const [cRough, ctxRough] = makeCanvas(w, h);
  const imgCol = ctxCol.createImageData(w, h);
  const imgRough = ctxRough.createImageData(w, h);
  const height = new Float32Array(w * h);

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const v = y / h;
      const pebble = fbm2D(u * 26, v * 26, 4);
      const crease = fbm2D(u * 7 + 4.1, v * 7 - 2.3, 3);
      const hVal = 0.5 * pebble + 0.5 * crease;
      height[y * w + x] = hVal;

      const o = (y * w + x) * 4;
      // 焦糖琥珀手工鞍皮
      imgCol.data[o] = THREE.MathUtils.clamp(112 + hVal * 42, 0, 255);
      imgCol.data[o + 1] = THREE.MathUtils.clamp(56 + hVal * 26, 0, 255);
      imgCol.data[o + 2] = THREE.MathUtils.clamp(28 + hVal * 15, 0, 255);
      imgCol.data[o + 3] = 255;

      const rough = THREE.MathUtils.clamp((0.36 + (1 - hVal) * 0.34) * 255, 60, 220);
      imgRough.data[o] = rough;
      imgRough.data[o + 1] = rough;
      imgRough.data[o + 2] = rough;
      imgRough.data[o + 3] = 255;
    }
  }
  ctxCol.putImageData(imgCol, 0, 0);
  ctxRough.putImageData(imgRough, 0, 0);

  return {
    map: configureTexture(new THREE.CanvasTexture(cCol), 2, 2, true) as THREE.CanvasTexture,
    normalMap: heightToNormal(height, w, h, 2.2),
    roughnessMap: configureTexture(new THREE.CanvasTexture(cRough), 2, 2, false) as THREE.CanvasTexture,
  };
}

function makeTirePBR(): PBRMapSet {
  const w = 512, h = 256;
  const [cCol, ctxCol] = makeCanvas(w, h);
  const [cRough, ctxRough] = makeCanvas(w, h);
  const imgCol = ctxCol.createImageData(w, h);
  const imgRough = ctxRough.createImageData(w, h);
  const height = new Float32Array(w * h);

  for (let y = 0; y < h; y++) {
    const v = y / h; // 沿胎面横截面：0.5 为胎冠中心，0.0/1.0 为内圈胎壁
    const distFromCrown = Math.abs(v - 0.5) * 2; // 0 在中心胎面，1 在轮圈内侧
    const isSidewall = distFromCrown > 0.44 && distFromCrown < 0.78;
    const isTread = distFromCrown <= 0.44;

    for (let x = 0; x < w; x++) {
      const u = x / w;
      const microRubber = fbm2D(u * 40, v * 20, 3);
      let hVal = 0.4 + microRubber * 0.1;

      if (isTread) {
        // 复古人字斜向排水花纹 + 中央棱线
        const chevronPhase = (u * 36 + Math.abs(v - 0.5) * 10) % 1;
        const groove = chevronPhase > 0.24 && chevronPhase < 0.78 ? 1.0 : 0.15;
        const centerRib = Math.abs(v - 0.5) < 0.04 ? 0.95 : groove;
        hVal = centerRib * 0.85 + microRubber * 0.15;
      }

      height[y * w + x] = hVal;
      const o = (y * w + x) * 4;

      if (isSidewall) {
        // 复古奶油白胎壁（Vintage Cream-Wall Cruiser Tire）
        const tone = 216 + (microRubber - 0.5) * 20;
        imgCol.data[o] = tone;
        imgCol.data[o + 1] = tone - 12;
        imgCol.data[o + 2] = tone - 30;
        imgCol.data[o + 3] = 255;
        const r = 195;
        imgRough.data[o] = r;
        imgRough.data[o + 1] = r;
        imgRough.data[o + 2] = r;
        imgRough.data[o + 3] = 255;
      } else {
        // 深炭黑橡胶胎面带极轻海沙微尘
        const dust = isTread ? (1 - hVal) * 24 : 0;
        const base = 30 + hVal * 16 + dust;
        imgCol.data[o] = base + 3;
        imgCol.data[o + 1] = base + 2;
        imgCol.data[o + 2] = base;
        imgCol.data[o + 3] = 255;
        const r = THREE.MathUtils.clamp((0.72 + (1 - hVal) * 0.2) * 255, 130, 245);
        imgRough.data[o] = r;
        imgRough.data[o + 1] = r;
        imgRough.data[o + 2] = r;
        imgRough.data[o + 3] = 255;
      }
    }
  }

  ctxCol.putImageData(imgCol, 0, 0);
  ctxRough.putImageData(imgRough, 0, 0);

  return {
    map: configureTexture(new THREE.CanvasTexture(cCol), 1, 1, true) as THREE.CanvasTexture,
    normalMap: heightToNormal(height, w, h, 3.2),
    roughnessMap: configureTexture(new THREE.CanvasTexture(cRough), 1, 1, false) as THREE.CanvasTexture,
  };
}

function makeWickerPBR(): PBRMapSet {
  const w = 256, h = 256;
  const [cCol, ctxCol] = makeCanvas(w, h);
  const [cRough, ctxRough] = makeCanvas(w, h);
  const imgCol = ctxCol.createImageData(w, h);
  const imgRough = ctxRough.createImageData(w, h);
  const height = new Float32Array(w * h);

  const freqX = 12;
  const freqY = 12;

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const v = y / h;
      const gx = u * freqX;
      const gy = v * freqY;
      const cx = Math.floor(gx);
      const cy = Math.floor(gy);
      const fx = gx - cx;
      const fy = gy - cy;

      const overHorizontal = (cx + cy) % 2 === 0;
      const archH = Math.sin(fy * Math.PI) * Math.sin(fx * Math.PI * 0.9 + 0.15);
      const archV = Math.sin(fx * Math.PI) * Math.sin(fy * Math.PI * 0.9 + 0.15);
      const hVal = overHorizontal ? Math.max(archH, archV * 0.45) : Math.max(archV, archH * 0.45);
      const fiber = fbm2D(u * 40, v * 40, 2);
      height[y * w + x] = hVal * 0.85 + fiber * 0.15;

      const ao = 0.42 + 0.58 * hVal;
      const o = (y * w + x) * 4;
      imgCol.data[o] = THREE.MathUtils.clamp((188 + fiber * 24) * ao, 0, 255);
      imgCol.data[o + 1] = THREE.MathUtils.clamp((138 + fiber * 18) * ao, 0, 255);
      imgCol.data[o + 2] = THREE.MathUtils.clamp((82 + fiber * 12) * ao, 0, 255);
      imgCol.data[o + 3] = 255;

      const rough = THREE.MathUtils.clamp((0.72 + (1 - hVal) * 0.2) * 255, 140, 245);
      imgRough.data[o] = rough;
      imgRough.data[o + 1] = rough;
      imgRough.data[o + 2] = rough;
      imgRough.data[o + 3] = 255;
    }
  }
  ctxCol.putImageData(imgCol, 0, 0);
  ctxRough.putImageData(imgRough, 0, 0);

  return {
    map: configureTexture(new THREE.CanvasTexture(cCol), 2, 2, true) as THREE.CanvasTexture,
    normalMap: heightToNormal(height, w, h, 3.0),
    roughnessMap: configureTexture(new THREE.CanvasTexture(cRough), 2, 2, false) as THREE.CanvasTexture,
  };
}

/**
 * 鹈鹕躯干极致丝柔绒羽 PBR 贴图（皮克斯级柔顺暖象牙白绒感 + 极细腻羽支流动微光，零网兜硬边！）
 */
function makeFeatherBodyPBR(): PBRMapSet {
  const w = 512, h = 512;
  const [cCol, ctxCol] = makeCanvas(w, h);
  const [cRough, ctxRough] = makeCanvas(w, h);
  const imgCol = ctxCol.createImageData(w, h);
  const imgRough = ctxRough.createImageData(w, h);
  const height = new Float32Array(w * h);

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const v = y / h;
      // 柔和顺向丝绒羽丝（无硬网格边！极度细腻像动画电影毛绒羽毛）
      const macroSoft = fbm2D(u * 5.0, v * 5.0, 3);
      const barbFlow = fbm2D(u * 26.0 + macroSoft * 1.4, v * 7.5, 4);
      const downFluff = fbm2D(u * 14.0, v * 14.0, 3);
      // 极隐约柔和层叠覆羽弧影
      const scallop = 0.5 + 0.5 * Math.sin((v * 14.0 + Math.sin(u * Math.PI * 16.0) * 0.25) * Math.PI * 2);

      const hVal = 0.55 * barbFlow + 0.28 * downFluff + 0.17 * scallop;
      height[y * w + x] = hVal;

      const shade = 0.945 + 0.055 * hVal;
      const o = (y * w + x) * 4;
      imgCol.data[o] = THREE.MathUtils.clamp(253 * shade, 0, 255);
      imgCol.data[o + 1] = THREE.MathUtils.clamp(248 * shade, 0, 255);
      imgCol.data[o + 2] = THREE.MathUtils.clamp(237 * shade, 0, 255);
      imgCol.data[o + 3] = 255;

      const rough = THREE.MathUtils.clamp((0.68 + (1 - barbFlow) * 0.18) * 255, 130, 232);
      imgRough.data[o] = rough;
      imgRough.data[o + 1] = rough;
      imgRough.data[o + 2] = rough;
      imgRough.data[o + 3] = 255;
    }
  }
  ctxCol.putImageData(imgCol, 0, 0);
  ctxRough.putImageData(imgRough, 0, 0);

  return {
    map: configureTexture(new THREE.CanvasTexture(cCol), 2, 2, true) as THREE.CanvasTexture,
    normalMap: heightToNormal(height, w, h, 0.75),
    roughnessMap: configureTexture(new THREE.CanvasTexture(cRough), 2, 2, false) as THREE.CanvasTexture,
  };
}

/**
 * 单片实体羽片高精贴图（带清晰中央羽轴、斜向丝缕羽支、逼真自然裂口 Alpha 边缘）
 */
function makeFeatherCardMaps(): FeatherCardMaps {
  const w = 256, h = 512;
  const [cCol, ctxCol] = makeCanvas(w, h);
  const [cAlpha, ctxAlpha] = makeCanvas(w, h);
  const imgCol = ctxCol.createImageData(w, h);
  const imgAlpha = ctxAlpha.createImageData(w, h);
  const height = new Float32Array(w * h);

  for (let y = 0; y < h; y++) {
    const v = 1 - y / h; // 0 羽根, 1 羽尖
    // 羽毛宽窄包络：优雅水滴柳叶形
    const profile = Math.sin(Math.pow(v, 0.72) * Math.PI);
    const tipRound = v > 0.75 ? Math.sqrt(Math.max(0, 1 - Math.pow((v - 0.75) / 0.25, 2))) : 1.0;
    const halfWidth = 0.44 * profile * (0.4 + 0.6 * tipRound);

    for (let x = 0; x < w; x++) {
      const u = x / w;
      const dx = u - 0.5;
      const adx = Math.abs(dx);

      // 自然羽支斜向线条与微小裂口
      const barbCoord = v * 46 - adx * 28;
      const barbStrands = 0.5 + 0.5 * Math.sin(barbCoord * Math.PI * 2);
      const notch =
        (Math.abs(v - 0.42) < 0.018 && dx > 0.22) ||
        (Math.abs(v - 0.68) < 0.014 && dx < -0.24)
          ? 0.0
          : 1.0;

      const edgeFuzzy = (fbm2D(u * 18, v * 28, 3) - 0.5) * 0.05;
      const inside = halfWidth - adx + edgeFuzzy;
      const alpha = THREE.MathUtils.clamp(inside * 18, 0, 1) * notch;
      const quill = Math.exp(-Math.pow(dx * 22, 2)) * (1 - v * 0.45);

      const hVal = alpha * (0.35 + 0.45 * barbStrands + 0.35 * quill);
      height[y * w + x] = hVal;

      const shade = 0.88 + 0.12 * barbStrands + 0.08 * quill - (1 - v) * 0.06;
      const o = (y * w + x) * 4;
      imgCol.data[o] = THREE.MathUtils.clamp(252 * shade, 0, 255);
      imgCol.data[o + 1] = THREE.MathUtils.clamp(248 * shade, 0, 255);
      imgCol.data[o + 2] = THREE.MathUtils.clamp(240 * shade, 0, 255);
      imgCol.data[o + 3] = 255;

      const aByte = Math.round(alpha * 255);
      imgAlpha.data[o] = aByte;
      imgAlpha.data[o + 1] = aByte;
      imgAlpha.data[o + 2] = aByte;
      imgAlpha.data[o + 3] = 255;
    }
  }

  ctxCol.putImageData(imgCol, 0, 0);
  ctxAlpha.putImageData(imgAlpha, 0, 0);

  const map = new THREE.CanvasTexture(cCol);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  const alphaMap = new THREE.CanvasTexture(cAlpha);
  alphaMap.colorSpace = THREE.NoColorSpace;
  const normalMap = heightToNormal(height, w, h, 2.4);
  normalMap.wrapS = THREE.ClampToEdgeWrapping;
  normalMap.wrapT = THREE.ClampToEdgeWrapping;

  return { map, alphaMap, normalMap };
}

/**
 * 鹈鹕橘色鳞片腿与蹼足纹理
 */
function makeBirdScalesPBR(): PBRMapSet {
  const w = 256, h = 256;
  const [cCol, ctxCol] = makeCanvas(w, h);
  const [cRough, ctxRough] = makeCanvas(w, h);
  const imgCol = ctxCol.createImageData(w, h);
  const imgRough = ctxRough.createImageData(w, h);
  const height = new Float32Array(w * h);

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const v = y / h;
      const scX = (u * 12 + Math.floor(v * 20) * 0.5) % 1;
      const scY = (v * 20) % 1;
      const d = Math.hypot((scX - 0.5) * 1.4, (scY - 0.5) * 1.6);
      const scalePlate = THREE.MathUtils.smoothstep(0.68, 0.35, d);
      const n = fbm2D(u * 20, v * 20, 3);
      const hVal = scalePlate * 0.78 + n * 0.22;
      height[y * w + x] = hVal;

      const o = (y * w + x) * 4;
      imgCol.data[o] = THREE.MathUtils.clamp(228 + hVal * 22, 0, 255);
      imgCol.data[o + 1] = THREE.MathUtils.clamp(124 + hVal * 32, 0, 255);
      imgCol.data[o + 2] = THREE.MathUtils.clamp(42 + hVal * 18, 0, 255);
      imgCol.data[o + 3] = 255;

      const rough = THREE.MathUtils.clamp((0.46 + (1 - scalePlate) * 0.32) * 255, 90, 230);
      imgRough.data[o] = rough;
      imgRough.data[o + 1] = rough;
      imgRough.data[o + 2] = rough;
      imgRough.data[o + 3] = 255;
    }
  }
  ctxCol.putImageData(imgCol, 0, 0);
  ctxRough.putImageData(imgRough, 0, 0);

  return {
    map: configureTexture(new THREE.CanvasTexture(cCol), 2, 3, true) as THREE.CanvasTexture,
    normalMap: heightToNormal(height, w, h, 2.5),
    roughnessMap: configureTexture(new THREE.CanvasTexture(cRough), 2, 3, false) as THREE.CanvasTexture,
  };
}

/**
 * 红白条纹编织水手丝绸围巾纹理
 */
function makeScarfPBR(): PBRMapSet {
  const w = 256, h = 256;
  const [cCol, ctxCol] = makeCanvas(w, h);
  const [cRough, ctxRough] = makeCanvas(w, h);
  const imgCol = ctxCol.createImageData(w, h);
  const imgRough = ctxRough.createImageData(w, h);
  const height = new Float32Array(w * h);

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const v = y / h;
      const weave = 0.5 + 0.25 * Math.sin((u + v) * 140) + 0.25 * Math.sin((u - v) * 140);
      height[y * w + x] = weave;

      const stripe = Math.floor(v * 10) % 2 === 0;
      const goldTrim = u < 0.08 || u > 0.92;
      const o = (y * w + x) * 4;
      if (goldTrim) {
        imgCol.data[o] = 214;
        imgCol.data[o + 1] = 172;
        imgCol.data[o + 2] = 88;
      } else if (stripe) {
        // 复古电影珊瑚水手红
        imgCol.data[o] = 204 + weave * 18;
        imgCol.data[o + 1] = 52 + weave * 14;
        imgCol.data[o + 2] = 44 + weave * 12;
      } else {
        // 暖奶油白条纹
        imgCol.data[o] = 242 + weave * 10;
        imgCol.data[o + 1] = 234 + weave * 10;
        imgCol.data[o + 2] = 218 + weave * 10;
      }
      imgCol.data[o + 3] = 255;

      const rough = THREE.MathUtils.clamp((0.58 + (1 - weave) * 0.22) * 255, 110, 230);
      imgRough.data[o] = rough;
      imgRough.data[o + 1] = rough;
      imgRough.data[o + 2] = rough;
      imgRough.data[o + 3] = 255;
    }
  }
  ctxCol.putImageData(imgCol, 0, 0);
  ctxRough.putImageData(imgRough, 0, 0);

  return {
    map: configureTexture(new THREE.CanvasTexture(cCol), 1, 2.5, true) as THREE.CanvasTexture,
    normalMap: heightToNormal(height, w, h, 1.5),
    roughnessMap: configureTexture(new THREE.CanvasTexture(cRough), 1, 2.5, false) as THREE.CanvasTexture,
  };
}

function makeBrushedMetalPBR(): PBRMapSet {
  const w = 256, h = 256;
  const [cCol, ctxCol] = makeCanvas(w, h);
  const [cRough, ctxRough] = makeCanvas(w, h);
  const imgCol = ctxCol.createImageData(w, h);
  const imgRough = ctxRough.createImageData(w, h);
  const height = new Float32Array(w * h);

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const v = y / h;
      const streak = fbm2D(u * 4, v * 85, 3);
      height[y * w + x] = streak;
      const o = (y * w + x) * 4;
      const lum = 225 + (streak - 0.5) * 32;
      imgCol.data[o] = lum;
      imgCol.data[o + 1] = lum;
      imgCol.data[o + 2] = lum;
      imgCol.data[o + 3] = 255;

      const r = THREE.MathUtils.clamp((0.22 + streak * 0.24) * 255, 35, 130);
      imgRough.data[o] = r;
      imgRough.data[o + 1] = r;
      imgRough.data[o + 2] = r;
      imgRough.data[o + 3] = 255;
    }
  }
  ctxCol.putImageData(imgCol, 0, 0);
  ctxRough.putImageData(imgRough, 0, 0);

  return {
    map: configureTexture(new THREE.CanvasTexture(cCol), 2, 2, true) as THREE.CanvasTexture,
    normalMap: heightToNormal(height, w, h, 0.9),
    roughnessMap: configureTexture(new THREE.CanvasTexture(cRough), 2, 2, false) as THREE.CanvasTexture,
  };
}

function makeSandPBR(): PBRMapSet {
  const w = 512, h = 512;
  const [cCol, ctxCol] = makeCanvas(w, h);
  const [cRough, ctxRough] = makeCanvas(w, h);
  const imgCol = ctxCol.createImageData(w, h);
  const imgRough = ctxRough.createImageData(w, h);
  const height = new Float32Array(w * h);

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const v = y / h;
      const warp = fbm2D(u * 4, v * 4, 3);
      const ripple = 0.5 + 0.5 * Math.sin((u * 10 + v * 6 + warp * 2.2) * Math.PI * 2);
      const grains = fbm2D(u * 48, v * 48, 3);
      const hVal = ripple * 0.65 + grains * 0.35;
      height[y * w + x] = hVal;

      const o = (y * w + x) * 4;
      imgCol.data[o] = THREE.MathUtils.clamp(212 + hVal * 28, 0, 255);
      imgCol.data[o + 1] = THREE.MathUtils.clamp(192 + hVal * 24, 0, 255);
      imgCol.data[o + 2] = THREE.MathUtils.clamp(152 + hVal * 18, 0, 255);
      imgCol.data[o + 3] = 255;

      const r = THREE.MathUtils.clamp((0.78 + (1 - grains) * 0.16) * 255, 160, 245);
      imgRough.data[o] = r;
      imgRough.data[o + 1] = r;
      imgRough.data[o + 2] = r;
      imgRough.data[o + 3] = 255;
    }
  }
  ctxCol.putImageData(imgCol, 0, 0);
  ctxRough.putImageData(imgRough, 0, 0);

  return {
    map: configureTexture(new THREE.CanvasTexture(cCol), 3, 3, true) as THREE.CanvasTexture,
    normalMap: heightToNormal(height, w, h, 2.0),
    roughnessMap: configureTexture(new THREE.CanvasTexture(cRough), 3, 3, false) as THREE.CanvasTexture,
  };
}

function makeEnamelMicroNormal(): THREE.DataTexture {
  const w = 128, h = 128;
  const height = new Float32Array(w * h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      height[y * w + x] = fbm2D((x / w) * 16, (y / h) * 16, 3);
    }
  }
  return heightToNormal(height, w, h, 0.35);
}

/**
 * 电影级皮克斯大眼虹膜贴图（极高对比度深邃大瞳孔 + 闪耀琥珀金虹膜 + 明亮双眼神高光）
 */
function makeEyeIrisMap(): THREE.CanvasTexture {
  const s = 512;
  const [c, ctx] = makeCanvas(s, s);
  const cx = s / 2;
  const cy = s / 2;

  ctx.fillStyle = '#f8f4ec';
  ctx.fillRect(0, 0, s, s);

  // 温暖清澈琥珀金大虹膜
  const grad = ctx.createRadialGradient(cx, cy, s * 0.08, cx, cy, s * 0.29);
  grad.addColorStop(0.0, '#090707');
  grad.addColorStop(0.56, '#0b0807');
  grad.addColorStop(0.60, '#f2b144');
  grad.addColorStop(0.82, '#c46c1c');
  grad.addColorStop(0.95, '#3b210e');
  grad.addColorStop(1.0, '#1e120a');
  ctx.beginPath();
  ctx.arc(cx, cy, s * 0.29, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();

  for (let i = 0; i < 84; i++) {
    const a = (i / 84) * Math.PI * 2;
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(255, 232, 168, 0.36)' : 'rgba(72, 34, 10, 0.25)';
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * s * 0.16, cy + Math.sin(a) * s * 0.16);
    ctx.lineTo(cx + Math.cos(a) * s * 0.275, cy + Math.sin(a) * s * 0.275);
    ctx.stroke();
  }

  // 饱满乌黑瞳孔
  ctx.beginPath();
  ctx.arc(cx, cy, s * 0.165, 0, Math.PI * 2);
  ctx.fillStyle = '#070606';
  ctx.fill();

  // 皮克斯标志性晶莹双高光星点
  ctx.beginPath();
  ctx.arc(cx - s * 0.068, cy - s * 0.072, s * 0.052, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 254, 248, 0.98)';
  ctx.fill();

  ctx.beginPath();
  ctx.arc(cx + s * 0.065, cy + s * 0.058, s * 0.024, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 234, 195, 0.78)';
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function makeVintageSignMap(title: string, sub: string, bg: string, fg: string, border: string): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 256);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 256);

  // 做旧颗粒斑驳
  for (let i = 0; i < 650; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 256;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.045)' : 'rgba(0,0,0,0.07)';
    ctx.fillRect(x, y, 3 + Math.random() * 14, 1 + Math.random() * 2);
  }

  ctx.strokeStyle = border;
  ctx.lineWidth = 8;
  ctx.strokeRect(18, 18, 476, 220);
  ctx.lineWidth = 2;
  ctx.strokeRect(28, 28, 456, 200);

  ctx.fillStyle = fg;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '700 52px Georgia, "Times New Roman", serif';
  ctx.fillText(title, 256, 108);

  ctx.font = '600 24px -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.fillStyle = border;
  ctx.fillText(sub, 256, 174);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function makeAwningStripeMap(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 512);
  const stripes = 8;
  const sw = 512 / stripes;
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#235c75' : '#f4ead8';
    ctx.fillRect(i * sw, 0, sw, 512);
  }
  // 帆布织纹与太阳晒痕
  for (let y = 0; y < 512; y += 3) {
    ctx.fillStyle = 'rgba(0,0,0,0.035)';
    ctx.fillRect(0, y, 512, 1);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  return tex;
}

export function createTextureLibrary(): TextureLibrary {
  return {
    wood: makeWoodPBR(),
    cobble: makeCobblePBR(),
    leather: makeLeatherPBR(),
    tire: makeTirePBR(),
    wicker: makeWickerPBR(),
    featherBody: makeFeatherBodyPBR(),
    featherCard: makeFeatherCardMaps(),
    birdScales: makeBirdScalesPBR(),
    scarf: makeScarfPBR(),
    brushedMetal: makeBrushedMetalPBR(),
    sand: makeSandPBR(),
    enamelNormal: makeEnamelMicroNormal(),
    pierSignMap: makeVintageSignMap('PIER 8', 'HARBOR BOARDWALK · 8M', '#1e3545', '#f7eedf', '#d9a455'),
    crateSignMap: makeVintageSignMap('PELICAN', 'EXPRESS · FRESH FISH', '#c89e69', '#2b1c12', '#7a3320'),
    chalkboardMap: makeVintageSignMap('FRESH CATCH', 'SARDINES · 2 COINS', '#1f2529', '#f3efe4', '#e3b366'),
    eyeIrisMap: makeEyeIrisMap(),
    awiningStripeMap: makeAwningStripeMap(),
  };
}
