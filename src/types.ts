import * as THREE from 'three';

/**
 * 整个 8m × 8m 场景的物理尺寸与核心硬点单源定义（单位：米）
 */
export const SCENE_BOUNDS = {
  size: 8.0,
  half: 4.0,
  waterLevel: -0.22,
  baseBottom: -0.76,
  deckY: 0.0,
  plazaY: 0.045,
} as const;

/**
 * 复古滨海巡航自行车的真实 1:1 机械硬点参数
 */
export const BIKE_SPECS = {
  wheelRadius: 0.34,
  tireTubeRadius: 0.036,
  wheelbase: 1.14,
  rearAxleZ: -0.57,
  frontAxleZ: 0.57,
  bbY: 0.31,
  bbZ: -0.10,
  crankLength: 0.165,
  pedalLateralX: 0.168,
  saddlePos: new THREE.Vector3(0, 0.87, -0.27),
  headTubeBottom: new THREE.Vector3(0, 0.65, 0.455),
  headTubeTop: new THREE.Vector3(0, 0.84, 0.39),
  stemTop: new THREE.Vector3(0, 1.05, 0.325),
  // 车把局部（相对于 steerPivot 原点）握把位置在 Bicycle 类内实时计算到车架坐标系
  chainringRadius: 0.098, // 44T 牙盘
  cogRadius: 0.042, // 18T 飞轮
  gearRatio: 44 / 18,
} as const;

export type CameraMode = 'follow' | 'overview' | 'portrait' | 'drivetrain' | 'orbit';
export type LightingMood = 'golden' | 'morning' | 'twilight';

export interface BikeAnchors {
  /** 车架局部坐标系下的左右踏板顶面中心（给鹈鹕 2-Bone 腿部 IK） */
  leftPedal: THREE.Vector3;
  rightPedal: THREE.Vector3;
  /** 车架局部坐标系下的左右车把握把中心（给鹈鹕翅膀 IK） */
  leftGrip: THREE.Vector3;
  rightGrip: THREE.Vector3;
  /** 鞍座中心 */
  saddle: THREE.Vector3;
  /** 当前运动学状态 */
  crankAngle: number;
  steerAngle: number;
  leanAngle: number;
  speed: number;
  pedalCadence: number;
  isCoasting: boolean;
  roadBump: number;
  onBoardwalk: boolean;
  /** 车铃激发脉冲 0..1 */
  bellExcite: number;
}
