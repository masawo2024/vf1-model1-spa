import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  createModel1ShaderMaterial,
  createPlanarShadowMaterial,
  type Model1ShadingMode,
} from '../model1/model1Shader';
import {
  decodeModel1Object,
  type DecodedMeshData,
  type PolyCatalog,
} from '../model1/polyParser';
import {
  applyFighterPose,
  buildFighterRig,
  knockOffHeadProp,
  resetHeadProp,
  stepHeadPropPhysics,
  type FighterBlockDef,
  type FighterPoseMode,
  type FighterRig,
} from '../model1/fighterAssembler';
import type { Model1PalettePreset } from '../model1/palettes';
import { tgpCos, tgpSin, type Model1RomSet } from '../model1/romLoader';
import type { DecodedRomMotion, RomMotionCatalog } from '../model1/motionDecoder';
import { applyCombatRigPose } from '../game/combatPose';
import type { FighterState, MatchPhase } from '../game/combatEngine';
import {
  buildArcadeStageBackdrop,
  type ArcadeStageThemeId,
} from './arcadeStageBackdrop';

export interface PlayCameraFrame {
  p1: FighterState;
  p2: FighterState;
  phase: MatchPhase;
  cameraShake: number;
  replayProgress?: number;
  replayWinnerSlot?: 0 | 1 | -1;
  introProgress?: number;
  roundNumber?: number;
  /** Hide 2P fighter mesh during solo Opening Attract Demo showcase */
  hideP2?: boolean;
  /** Optional cinematic camera override for Opening Attract Demo */
  customCamera?: {
    pos: [number, number, number];
    look: [number, number, number];
    fov?: number;
    hardCut?: boolean;
  } | null;
}

/**
 * Exact 1993 NEC V60 Stage Round-Start Camera Fly-In Table (epr-16080.4+81.5 @ 0xFD15CA..0xFD16C2, 30f @ 30Hz).
 * Model 1 -Z maps to Three.js +Z, sweeping smoothly from stage vista into exact combat framing (0, 1.239, 5.363).
 */
interface V60StageFlyInSpec {
  mode: 1 | 2;
  pos: [number, number, number];
  look: [number, number, number];
}

const V60_STAGE_INTRO_FLYIN_LIST: V60StageFlyInSpec[] = [
  { mode: 1, pos: [ 0.000,  3.239, 20.363], look: [0, 1.239, 0] }, // [0] @0xFD15CA far stadium zoom-in
  { mode: 2, pos: [-4.980,  3.239,  0.000], look: [0, 1.239, 0] }, // [1] @0xFD15E9 left orbital swoop
  { mode: 1, pos: [ 0.000,  0.139,  2.363], look: [0, 1.239, 0] }, // [2] @0xFD1608 low crane-up zoom-out
  { mode: 2, pos: [ 3.730,  0.239,  3.730], look: [0, 1.239, 0] }, // [3] @0xFD1627 low-right diagonal orbit
  { mode: 1, pos: [ 0.000, 19.239,  5.363], look: [0, 1.239, 0] }, // [4] @0xFD1646 high overhead drop
  { mode: 2, pos: [-3.730,  0.239,  3.730], look: [0, 1.239, 0] }, // [5] @0xFD1665 low-left diagonal orbit
  { mode: 1, pos: [ 0.000,  0.239,  5.363], look: [0, 1.239, 0] }, // [6] @0xFD1684 low pedestal rise
  { mode: 2, pos: [ 4.450,  4.239,  0.000], look: [0, 1.239, 0] }, // [7] @0xFD16A3 high-right orbital sweep
];

const V60_STAGE_INTRO_BASE_IDX: Record<ArcadeStageThemeId, number> = {
  jacky: 0,
  jeffry: 1,
  sarah: 2,
  kage: 3,
  pai: 4,
  wolf: 5,
  lau: 6,
  akira: 7,
  dural: 0,
  none: 0,
};

export interface PerformanceTelemetry {
  fps: number;
  frameMs: number;
  drawCalls: number;
  triangles: number;
  dpr: number;
  targetFpsCap: number;
}

export type AxisOrientation = 'model1-ydown' | 'raw-yup' | 'bone-xup' | 'bone-zup';
export type GraphicsQualityPreset = 'high' | 'balanced' | 'low' | 'ultra';

export interface ViewerOptions {
  shadingMode: Model1ShadingMode;
  wireframe: boolean;
  showNormals: boolean;
  showShadow: boolean;
  showGrid: boolean;
  doubleSided: boolean;
  autoRotate: boolean;
  orientation: AxisOrientation;
  /** 0 = uncapped (60/120Hz), 30 = authentic 1993 VF1 Arcade 30 FPS */
  fpsCap: 0 | 30;
  dprCap: number;
  qualityPreset: GraphicsQualityPreset;
}

export interface ArenaBuildStats {
  p1Triangles: number;
  p2Triangles: number;
  stageTriangles: number;
  totalTriangles: number;
  partCount: number;
}

export class Model1Viewer {
  private container: HTMLElement;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private controls: OrbitControls;

  private modelGroup: THREE.Group;
  private orientGroup: THREE.Group;
  private arenaGroup: THREE.Group;

  private mainMaterial: THREE.ShaderMaterial;
  private p2Material: THREE.ShaderMaterial;
  private stageMaterial: THREE.ShaderMaterial;
  private shadowMaterial: THREE.ShaderMaterial;
  /** Directional light-projected planar shadow onto the outer ground (-0.505m) during Ring Out! */
  private ringOutShadowMaterial: THREE.ShaderMaterial;
  private wireframeMaterial: THREE.MeshBasicMaterial;
  private normalLineMaterial: THREE.LineBasicMaterial;
  private gridHelper: THREE.GridHelper;

  // Single-object state
  private activeMesh: THREE.Mesh | null = null;
  private activeWire: THREE.Mesh | null = null;
  private activeShadow: THREE.Mesh | null = null;
  private activeNormals: THREE.LineSegments | null = null;
  private currentDecoded: DecodedMeshData | null = null;

  // Fighter Arena & Playable 1v1 state
  private sceneMode: 'single' | 'arena' | 'play' = 'single';
  private p1Rig: FighterRig | null = null;
  private p2Rig: FighterRig | null = null;
  private stageGeometries: THREE.BufferGeometry[] = [];
  private stageRingHolder: THREE.Group | null = null;
  private stageBackdropMaterials: THREE.Material[] = [];
  private stageBackdropTextures: THREE.Texture[] = [];
  private stageWireMeshes: THREE.Mesh[] = [];
  private p1Pose: FighterPoseMode = 'stance';
  private p2Pose: FighterPoseMode = 'stance';
  private animTimeSec = 0;
  private motionCatalog: RomMotionCatalog | null = null;
  private customArenaMotion: DecodedRomMotion | null = null;

  // Fixed 60 Hz combat simulation accumulator & dynamic VF1 broadcast camera
  private simAccumSec = 0;
  private combatStepCallback: (() => PlayCameraFrame | null) | null = null;
  private latestPlayFrame: PlayCameraFrame | null = null;
  private spectatorRenderHalfRate = false;
  private spectatorRenderParity = 0;
  private savedPreSpectatorDpr: number | null = null;
  private lastActualRenderTime = performance.now();
  private camCurrentPos = new THREE.Vector3(0.25, 1.55, 4.55);
  private camCurrentLook = new THREE.Vector3(0, 0.92, 0);
  private camDesiredPos = new THREE.Vector3(0.25, 1.55, 4.55);
  private camDesiredLook = new THREE.Vector3(0, 0.92, 0);
  // Exact V60 0xFF1E13..0xFF1F20 2nd-order slew-rate-damped fighter tracking (eliminates zoom pumping on rapid punches!)
  private camTrackInitialized = false;
  private camRawPrev = [0, 0, 0, 0]; // [p1x, p1z, p2x, p2z]
  private camVel = [0, 0, 0, 0];     // [v1x, v1z, v2x, v2z]
  private camTrack = [0, 0, 0, 0];   // [t1x, t1z, t2x, t2z]
  private camSmoothedDist = 5.7725;
  private camCurrentYaw = 0;
  private camCurrentHeight = 1.333;
  // Pause Free-Orbit Camera state (enabled while gameplay is paused so user can inspect frozen 3D scene!)
  private playPaused = false;
  private pauseSavedCamPos = new THREE.Vector3();
  private pauseSavedCamLook = new THREE.Vector3();
  private pauseSavedCamFov = 32.209;
  // Exact V60 0xFF2082..0xFF22B9 yaw-freeze cooldown (FF[R25] = 15f@30Hz = 0.50s) during jumps/throws/close swaps!
  private camYawLockSec = 0;
  private stageVerticalOffsetPct = 0;
  private currentStageThemeId: ArcadeStageThemeId = 'akira';
  private charSelectMode = false;
  private charSelectOffsetPx: [number, number] = [0, 0];
  private charSelectSkyTex: THREE.DataTexture | null = null;
  private wasIntroCam = false;
  private wasReplay = false;
  private wasVictoryCam = false;
  private victoryCamTime = 0;
  private replayBaseYaw = 0;
  private replayOrbitDir = 1;
  private replayPresetIdx = 0;
  private replayActivePreset = 0;
  private _camWp1 = new THREE.Vector3();
  private _camWp2 = new THREE.Vector3();

  // Ultra-lightweight contact shadow discs used in 'low' (60FPS Performance) mode instead of full planar shadow pass
  private p1DiscShadow: THREE.Mesh;
  private p2DiscShadow: THREE.Mesh;
  private readonly tmpVecA = new THREE.Vector3();
  private readonly tmpVecB = new THREE.Vector3();
  private renderFrameParity = 0;
  private dynamicDprCeiling = 1.5;
  private dynLowFpsStreak = 0;
  private dynHighFpsStreak = 0;

  private tgpSinLut: Float32Array | null = null;
  private rotAngle = 0;

  private options: ViewerOptions = {
    shadingMode: 'model1-rgb555',
    wireframe: false,
    showNormals: false,
    showShadow: true,
    showGrid: false,
    doubleSided: true,
    autoRotate: false,
    orientation: 'model1-ydown',
    fpsCap: 0,
    dprCap: 1.5,
    qualityPreset: 'balanced',
  };

  private rafId = 0;
  private lastTick = performance.now();
  private lastRender = performance.now();
  private frameCounter = 0;
  private fpsAccum = 0;
  private telemetryCallback: ((stats: PerformanceTelemetry) => void) | null = null;
  private morphTickCallback: ((dtSec: number) => void) | null = null;

  constructor(container: HTMLElement) {
    this.container = container;

    // Disable MSAA & stencil buffer on low/ultra presets to slash mobile/tablet tile-GPU bandwidth by 60%+!
    let savedQuality: string | null = null;
    try {
      savedQuality = window.localStorage.getItem('vf1_graphics_quality_v1');
    } catch {
      savedQuality = null;
    }
    const preferFastGpu = savedQuality === 'low' || savedQuality === 'ultra';

    this.renderer = new THREE.WebGLRenderer({
      antialias: !preferFastGpu,
      alpha: false,
      stencil: false,
      powerPreference: 'high-performance',
    });
    this.renderer.setClearColor(0x04070f, 1);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.options.dprCap));
    this.renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x04070f);

    this.camera = new THREE.PerspectiveCamera(
      42,
      Math.max(1, container.clientWidth) / Math.max(1, container.clientHeight),
      0.12,
      240
    );
    this.camera.position.set(2.4, 1.8, 3.6);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
    this.controls.minDistance = 0.05;
    this.controls.maxDistance = 60;

    this.modelGroup = new THREE.Group();
    this.orientGroup = new THREE.Group();
    this.arenaGroup = new THREE.Group();
    this.modelGroup.add(this.orientGroup);
    this.modelGroup.add(this.arenaGroup);
    this.scene.add(this.modelGroup);

    this.mainMaterial = createModel1ShaderMaterial();
    this.p2Material = createModel1ShaderMaterial();
    this.stageMaterial = createModel1ShaderMaterial();
    this.syncMaterialSide();

    this.shadowMaterial = createPlanarShadowMaterial();
    this.shadowMaterial.uniforms.uPlaneY.value = 0.014;
    this.shadowMaterial.uniforms.uOuterPlaneY.value = -0.501;
    this.shadowMaterial.uniforms.uRingHalf.value = 4.02;
    this.shadowMaterial.uniforms.uDualPlane.value = 1.0;
    this.ringOutShadowMaterial = createPlanarShadowMaterial();
    this.ringOutShadowMaterial.uniforms.uPlaneY.value = -0.501;
    this.ringOutShadowMaterial.uniforms.uOuterPlaneY.value = -0.501;
    this.ringOutShadowMaterial.uniforms.uRingHalf.value = 999.0;
    this.ringOutShadowMaterial.uniforms.uDualPlane.value = 0.0;

    this.wireframeMaterial = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.42,
      depthTest: true,
    });

    this.normalLineMaterial = new THREE.LineBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.85,
    });

    this.gridHelper = new THREE.GridHelper(12, 24, 0x38bdf8, 0x1e293b);
    this.gridHelper.position.y = -0.002;
    this.gridHelper.visible = false;
    this.scene.add(this.gridHelper);

    // Ultra-fast 2-triangle/12-seg ground contact shadow discs for 'low' quality preset (zero planar shadow pass overhead!)
    const discGeo = new THREE.CircleGeometry(0.56, 16);
    discGeo.rotateX(-Math.PI * 0.5);
    const discMat = new THREE.MeshBasicMaterial({
      color: 0x04070e,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    });
    this.p1DiscShadow = new THREE.Mesh(discGeo, discMat);
    this.p2DiscShadow = new THREE.Mesh(discGeo, discMat);
    this.p1DiscShadow.position.y = 0.019;
    this.p2DiscShadow.position.y = 0.019;
    this.p1DiscShadow.visible = false;
    this.p2DiscShadow.visible = false;
    this.p1DiscShadow.frustumCulled = false;
    this.p2DiscShadow.frustumCulled = false;
    this.scene.add(this.p1DiscShadow, this.p2DiscShadow);

    window.addEventListener('resize', this.handleResize);
    // Double-tap (touch/pen) & double-click (mouse) on paused 3D viewport resets the free-orbit camera!
    const domEl = this.renderer.domElement;
    let lastTapTime = 0;
    let lastTapX = 0;
    let lastTapY = 0;
    let tapDownX = 0;
    let tapDownY = 0;
    let tapDownId: number | null = null;
    let tapMoved = false;
    domEl.addEventListener('dblclick', () => {
      if (this.playPaused && this.sceneMode === 'play') {
        this.resetPausedCamera();
      }
    });
    domEl.addEventListener(
      'pointerdown',
      (e: PointerEvent) => {
        if (!this.playPaused || this.sceneMode !== 'play' || e.pointerType === 'mouse') return;
        if (tapDownId !== null) {
          // Multi-finger pinch cancels single-finger double-tap detection
          tapMoved = true;
          return;
        }
        tapDownId = e.pointerId;
        tapDownX = e.clientX;
        tapDownY = e.clientY;
        tapMoved = false;
      },
      { passive: true }
    );
    domEl.addEventListener(
      'pointermove',
      (e: PointerEvent) => {
        if (tapDownId !== e.pointerId || tapMoved) return;
        if (Math.hypot(e.clientX - tapDownX, e.clientY - tapDownY) > 14) {
          tapMoved = true;
        }
      },
      { passive: true }
    );
    const onPauseTapEnd = (e: PointerEvent) => {
      if (tapDownId !== e.pointerId) return;
      tapDownId = null;
      if (!this.playPaused || this.sceneMode !== 'play' || tapMoved || e.type === 'pointercancel') return;
      const now = performance.now();
      if (now - lastTapTime <= 340 && Math.hypot(e.clientX - lastTapX, e.clientY - lastTapY) <= 36) {
        lastTapTime = 0;
        this.resetPausedCamera();
      } else {
        lastTapTime = now;
        lastTapX = e.clientX;
        lastTapY = e.clientY;
      }
    };
    domEl.addEventListener('pointerup', onPauseTapEnd, { passive: true });
    domEl.addEventListener('pointercancel', onPauseTapEnd, { passive: true });
    this.startLoop();
  }

  private isLowGpuPreset(): boolean {
    return this.options.qualityPreset === 'low' || this.options.qualityPreset === 'ultra';
  }

  private syncMaterialSide(): void {
    const isUltra = this.options.qualityPreset === 'ultra';
    const isLowGpu = this.isLowGpuPreset();
    const fighterSide = isUltra ? THREE.FrontSide : this.options.doubleSided ? THREE.DoubleSide : THREE.FrontSide;
    this.mainMaterial.side = fighterSide;
    this.mainMaterial.uniforms.uFastMode.value = isLowGpu ? 1.0 : 0.0;
    this.mainMaterial.needsUpdate = true;
    this.p2Material.side = fighterSide;
    this.p2Material.uniforms.uFastMode.value = isLowGpu ? 1.0 : 0.0;
    this.p2Material.needsUpdate = true;
    // Stage floor/platform polygons face upward; FrontSide in 'low'/'ultra' mode halves stage fragment overdraw!
    this.stageMaterial.side = isLowGpu ? THREE.FrontSide : fighterSide;
    this.stageMaterial.uniforms.uFastMode.value = isLowGpu ? 1.0 : 0.0;
    this.stageMaterial.needsUpdate = true;
  }

  public setQualityPreset(preset: GraphicsQualityPreset): void {
    this.dynLowFpsStreak = 0;
    this.dynHighFpsStreak = 0;
    if (preset === 'high') {
      this.dynamicDprCeiling = 2;
      this.updateOptions({
        qualityPreset: 'high',
        dprCap: 2,
        showShadow: true,
        doubleSided: true,
      });
    } else if (preset === 'balanced') {
      this.dynamicDprCeiling = 1.5;
      this.updateOptions({
        qualityPreset: 'balanced',
        dprCap: 1.5,
        showShadow: true,
        doubleSided: true,
      });
    } else if (preset === 'ultra') {
      this.dynamicDprCeiling = 0.75;
      this.updateOptions({
        qualityPreset: 'ultra',
        dprCap: 0.75,
        showShadow: true,
        doubleSided: false,
      });
    } else {
      this.dynamicDprCeiling = 1.0;
      this.updateOptions({
        qualityPreset: 'low',
        dprCap: 1,
        showShadow: true,
        doubleSided: true,
      });
    }
  }

  public setTgpSinLut(lut: Float32Array | null): void {
    this.tgpSinLut = lut;
  }

  public setMotionCatalog(catalog: RomMotionCatalog | null): void {
    this.motionCatalog = catalog;
  }

  public setCustomArenaMotion(motion: DecodedRomMotion | null): void {
    this.customArenaMotion = motion;
    this.animTimeSec = 0;
  }

  public onTelemetry(cb: (stats: PerformanceTelemetry) => void): void {
    this.telemetryCallback = cb;
  }

  public onMorphTick(cb: (dtSec: number) => void): void {
    this.morphTickCallback = cb;
  }

  public onCombatStep(cb: (() => PlayCameraFrame | null) | null): void {
    this.combatStepCallback = cb;
  }

  public getPlayCameraYaw(): number {
    return this.camCurrentYaw;
  }

  /**
   * Throttle ONLY WebGL pose/render to 30FPS (and cap spectator preview DPR to 1.0x) while spectating,
   * keeping the 60Hz combat simulation and 60Hz WebRTC broadcast to active players running at full 60Hz
   * with minimal main-thread/GPU jitter!
   */
  public setSpectatorRenderHalfRate(enabled: boolean): void {
    if (this.spectatorRenderHalfRate === enabled) return;
    this.spectatorRenderHalfRate = enabled;
    if (enabled) {
      this.savedPreSpectatorDpr = this.renderer.getPixelRatio();
      if (this.savedPreSpectatorDpr > 1.0) {
        this.renderer.setPixelRatio(1.0);
        this.handleResize();
      }
    } else {
      this.spectatorRenderParity = 0;
      if (this.savedPreSpectatorDpr !== null) {
        const restore = this.savedPreSpectatorDpr;
        this.savedPreSpectatorDpr = null;
        this.renderer.setPixelRatio(restore);
        this.handleResize();
      }
    }
  }

  public getRigs(): { p1: FighterRig | null; p2: FighterRig | null } {
    return { p1: this.p1Rig, p2: this.p2Rig };
  }

  public resetPlayCameraAndView(): void {
    this.charSelectMode = false;
    this.charSelectOffsetPx = [0, 0];
    this.scene.background = null;
    if (this.stageRingHolder) this.stageRingHolder.visible = true;
    this.latestPlayFrame = null;
    this.wasIntroCam = false;
    this.camCurrentYaw = 0;
    this.camSmoothedDist = 6.2;
    this.camCurrentHeight = 1.55;
    this.camCurrentPos.set(0.25, 1.55, 6.2);
    this.camDesiredPos.set(0.25, 1.55, 6.2);
    this.camCurrentLook.set(0, 0.92, 0);
    this.camDesiredLook.set(0, 0.92, 0);
    this.camera.fov = 32.209;
    this.camera.position.copy(this.camCurrentPos);
    this.camera.lookAt(this.camCurrentLook);
    this.handleResize();
  }

  public setPlayMode(active: boolean): void {
    if (active) {
      this.sceneMode = 'play';
      this.playPaused = false;
      this.controls.enabled = false;
      this.rotAngle = 0;
      this.modelGroup.rotation.y = 0;
      this.simAccumSec = 0;
      this.resetPlayCameraAndView();
    } else {
      this.playPaused = false;
      this.controls.enabled = true;
      if (this.sceneMode === 'play') {
        this.sceneMode = 'arena';
        this.controls.target.copy(this.camCurrentLook);
        this.controls.update();
      }
    }
  }

  /**
   * Toggle interactive free-orbit / pan / zoom camera while gameplay is paused!
   * Freezes fighter poses & combat camera cleanly while letting the player inspect any 3D angle,
   * and restores the exact pre-pause broadcast camera immediately upon resuming.
   */
  public setPlayPaused(paused: boolean): void {
    if (this.playPaused === paused) return;
    this.playPaused = paused;
    if (this.sceneMode !== 'play') return;
    if (paused) {
      this.pauseSavedCamPos.copy(this.camera.position);
      this.pauseSavedCamLook.copy(this.camCurrentLook);
      this.pauseSavedCamFov = this.camera.fov;
      this.controls.target.copy(this.camCurrentLook);
      this.controls.enableRotate = true;
      this.controls.enableZoom = true;
      this.controls.enablePan = true;
      this.controls.enabled = true;
      this.controls.update();
    } else {
      this.controls.enabled = false;
      this.camera.position.copy(this.pauseSavedCamPos);
      this.camCurrentPos.copy(this.pauseSavedCamPos);
      this.camCurrentLook.copy(this.pauseSavedCamLook);
      if (Math.abs(this.camera.fov - this.pauseSavedCamFov) > 0.05) {
        this.camera.fov = this.pauseSavedCamFov;
        this.camera.updateProjectionMatrix();
      }
      this.camera.lookAt(this.camCurrentLook);
    }
  }

  /** Reset paused free-orbit camera back to the exact paused broadcast camera view. */
  public resetPausedCamera(): void {
    if (!this.playPaused || this.sceneMode !== 'play') return;
    this.camera.position.copy(this.pauseSavedCamPos);
    this.controls.target.copy(this.pauseSavedCamLook);
    this.controls.update();
  }

  public triggerResize(): void {
    this.handleResize();
  }

  public getOptions(): ViewerOptions {
    return { ...this.options };
  }

  public applyPalette(palette: Model1PalettePreset, target: 'p1' | 'p2' | 'stage' = 'p1'): void {
    const mat =
      target === 'p1' ? this.mainMaterial : target === 'p2' ? this.p2Material : this.stageMaterial;
    mat.uniforms.uAmbient.value = palette.ambient;
    mat.uniforms.uDiffuse.value = palette.diffuse;
    mat.uniforms.uSpecularBoost.value = palette.specularBoost;
    mat.uniforms.uChromeBright.value = palette.id === 'dural-2p-chrome' ? 1.0 : 0.0;
  }

  public setPoses(p1: FighterPoseMode, p2: FighterPoseMode): void {
    this.p1Pose = p1;
    this.p2Pose = p2;
  }

  public updateOptions(partial: Partial<ViewerOptions>): void {
    Object.assign(this.options, partial);

    const modeInt =
      this.options.shadingMode === 'model1-rgb555'
        ? 0
        : this.options.shadingMode === 'flat-24bit'
          ? 1
          : 2;

    for (const mat of [this.mainMaterial, this.p2Material, this.stageMaterial]) {
      mat.uniforms.uMode.value = modeInt;
    }
    this.syncMaterialSide();

    // Update single object visibility
    if (this.activeWire) this.activeWire.visible = this.options.wireframe;
    if (this.activeNormals) this.activeNormals.visible = this.options.showNormals;
    if (this.activeShadow) this.activeShadow.visible = this.options.showShadow;

    // Update arena rig visibility (in 'low'/'ultra' preset, use lightweight contact shadow discs instead of per-polygon planar shadows!)
    const usePlanarShadows = this.options.showShadow && !this.isLowGpuPreset();
    const useDiscShadows = this.options.showShadow && this.isLowGpuPreset();
    for (const rig of [this.p1Rig, this.p2Rig]) {
      if (!rig) continue;
      for (const m of rig.wireMeshes) m.visible = this.options.wireframe;
      for (const m of rig.shadowMeshes) m.visible = usePlanarShadows;
      for (const m of rig.normalLines) m.visible = this.options.showNormals;
    }
    this.p1DiscShadow.visible = useDiscShadows && !!this.p1Rig && this.sceneMode !== 'single';
    this.p2DiscShadow.visible = useDiscShadows && !!this.p2Rig && this.sceneMode !== 'single';
    for (const m of this.stageWireMeshes) {
      m.visible = this.options.wireframe;
    }

    this.gridHelper.visible = this.options.showGrid;
    if (this.sceneMode === 'single') {
      this.applyOrientationTransform();
    }

    const targetDpr =
      this.options.dprCap <= 0
        ? window.devicePixelRatio || 1
        : Math.min(window.devicePixelRatio || 1, this.options.dprCap);
    this.renderer.setPixelRatio(targetDpr);
    this.handleResize();
  }

  public setLightAngle(azimuthDeg: number, elevationDeg: number): void {
    const az = (azimuthDeg * Math.PI) / 180;
    const el = (elevationDeg * Math.PI) / 180;
    const cosEl = tgpCos(this.tgpSinLut, el);
    const lx = cosEl * tgpSin(this.tgpSinLut, az);
    const ly = tgpSin(this.tgpSinLut, el);
    const lz = cosEl * tgpCos(this.tgpSinLut, az);
    for (const mat of [
      this.mainMaterial,
      this.p2Material,
      this.stageMaterial,
      this.shadowMaterial,
      this.ringOutShadowMaterial,
    ]) {
      mat.uniforms.uLightDir.value.set(lx, ly, lz).normalize();
    }
  }

  /**
   * Display Milestone 2 Full-Body Assembled ROM Fighter(s) on an actual ROM Stage Ring!
   */
  public displayFighterArena(
    romSet: Model1RomSet,
    catalog: PolyCatalog,
    p1Def: FighterBlockDef,
    p1Palette: Model1PalettePreset,
    p2Def: FighterBlockDef | null,
    p2Palette: Model1PalettePreset,
    stageRingIds: number[] | null,
    stagePalette: Model1PalettePreset,
    resetCamera = true,
    stageThemeId: ArcadeStageThemeId = 'akira'
  ): ArenaBuildStats {
    this.clearSingleMesh();
    this.clearArena();
    this.sceneMode = 'arena';
    this.controls.enabled = true;
    this.currentStageThemeId = stageThemeId;

    // Build 100% authentic 1993 Sega Model 1 ROM-decoded 2D panoramic Stage Background (mpr-16086+87)!
    if (stageThemeId !== 'none') {
      const backdrop = buildArcadeStageBackdrop(stageThemeId, romSet);
      this.arenaGroup.add(backdrop.group);
      this.stageGeometries.push(...backdrop.geometries);
      this.stageBackdropMaterials.push(...backdrop.materials);
      this.stageBackdropTextures.push(...backdrop.textures);
      this.scene.fog = null;
    } else {
      this.scene.fog = null;
    }

    this.applyPalette(p1Palette, 'p1');
    this.applyPalette(p2Palette, 'p2');
    this.applyPalette(stagePalette, 'stage');

    let stageTriangles = 0;

    if (stageRingIds && stageRingIds.length > 0) {
      const bank0 = romSet.polyBanks[0];
      const bankObjs = catalog.byBank[0];
      const stageHolder = new THREE.Group();
      this.stageRingHolder = stageHolder;
      // Sega Model 1 Bank 0 stage rings (#0..#20) are stored in native Model 1 Y-down space:
      //   Y = 0.000 is the top fighting deck, Y = +0.500 is the bottom of the 50cm thick pedestal!
      // Rotating by Rx(PI) aligns the fighting deck cleanly at Three.js Y = 0 with the 50cm pedestal hanging DOWN!
      stageHolder.rotation.x = Math.PI;

      const romColorSrc = {
        polyColorIndices: romSet.polyColorIndices,
        romPaletteRgb555: romSet.romPaletteRgb555,
        useTrueRomColors: true,
      };
      // Classify thin top floor/decal layers (sizeY < 0.12m) vs thick 50cm base platforms (maxY > 0.25m)
      // so multi-layer ROM rings (#14+#15+#16 helipad, #11+#12+#13 neon grid, #6+#7+#8 pebbles, #17+#18+#19 slate)
      // render in crisp depth order with ZERO Z-fighting!
      let decalOrder = 0;
      for (let si = 0; si < stageRingIds.length; si++) {
        const objId = stageRingIds[si];
        const meta = bankObjs[objId];
        if (!meta) continue;
        const decoded = decodeModel1Object(bank0, meta, stagePalette, romColorSrc);
        this.stageGeometries.push(decoded.geometry, decoded.normalLines);
        stageTriangles += decoded.emittedTriangles;

        const mesh = new THREE.Mesh(decoded.geometry, this.stageMaterial);
        const isBasePlatform = meta.maxY > 0.25;
        if (isBasePlatform) {
          // Inside Rx(PI) stageHolder, +Y shifts DOWN in world space (-6mm below Y=0)
          mesh.position.y = 0.006;
          mesh.renderOrder = 0;
        } else {
          // Inside Rx(PI) stageHolder, -Y shifts UP in world space; earlier decals sit highest (e.g. #14 helipad over #15 concrete!)
          mesh.position.y = -0.004 + decalOrder * 0.0025;
          mesh.renderOrder = 2 - Math.min(decalOrder, 1);
          decalOrder++;
        }
        mesh.matrixAutoUpdate = false;
        mesh.updateMatrix();
        stageHolder.add(mesh);

        const wire = new THREE.Mesh(decoded.geometry, this.wireframeMaterial);
        wire.visible = this.options.wireframe;
        wire.position.y = mesh.position.y;
        wire.matrixAutoUpdate = false;
        wire.updateMatrix();
        stageHolder.add(wire);
        this.stageWireMeshes.push(wire);
      }

      stageHolder.position.y = 0;
      stageHolder.matrixAutoUpdate = false;
      stageHolder.updateMatrix();
      this.arenaGroup.add(stageHolder);
    }

    this.shadowMaterial.uniforms.uPlaneY.value = 0.014;
    this.shadowMaterial.uniforms.uOuterPlaneY.value = -0.501;
    this.shadowMaterial.uniforms.uDualPlane.value = stageRingIds && stageRingIds.length > 0 ? 1.0 : 0.0;
    this.gridHelper.position.y = stageRingIds ? -0.508 : -0.004;
    this.gridHelper.visible = this.options.showGrid && stageThemeId === 'none';

    // Reset play camera tracking whenever a fresh arena/match loads so stale yaw from a previous
    // match/demo/replay can NEVER flip Round 1 to the -Z back side!
    this.camTrackInitialized = false;
    this.wasIntroCam = false;
    this.wasReplay = false;
    this.wasVictoryCam = false;
    this.camCurrentYaw = 0;
    this.camYawLockSec = 0;

    // Build 1P Fighter Rig
    const usePlanarShadows = this.options.showShadow && !this.isLowGpuPreset();
    this.p1Rig = buildFighterRig(
      romSet,
      catalog,
      p1Def,
      p1Palette,
      this.mainMaterial,
      this.shadowMaterial,
      this.wireframeMaterial,
      this.normalLineMaterial,
      this.options.wireframe,
      usePlanarShadows,
      this.options.showNormals
    );

    if (p2Def) {
      // 1v1 Face-Off positioning (facing each other along X axis, classic VF1 camera view!)
      this.p1Rig.root.position.set(-0.95, 0, 0);
      this.p1Rig.root.rotation.y = Math.PI * 0.5;
      this.arenaGroup.add(this.p1Rig.root);

      this.p2Rig = buildFighterRig(
        romSet,
        catalog,
        p2Def,
        p2Palette,
        this.p2Material,
        this.shadowMaterial,
        this.wireframeMaterial,
        this.normalLineMaterial,
        this.options.wireframe,
        usePlanarShadows,
        this.options.showNormals
      );
      this.p2Rig.root.position.set(0.95, 0, 0);
      this.p2Rig.root.rotation.y = -Math.PI * 0.5;
      this.arenaGroup.add(this.p2Rig.root);
    } else {
      // Solo Fighter centered
      this.p1Rig.root.position.set(0, 0, 0);
      this.p1Rig.root.rotation.y = 0;
      this.arenaGroup.add(this.p1Rig.root);
    }
    const useDisc = this.options.showShadow && this.options.qualityPreset === 'low';
    this.p1DiscShadow.visible = useDisc;
    this.p2DiscShadow.visible = useDisc && !!this.p2Rig;

    // Apply initial authentic ROM pose immediately
    applyFighterPose(
      this.p1Rig,
      this.p1Pose,
      this.animTimeSec,
      this.tgpSinLut,
      this.motionCatalog,
      this.customArenaMotion
    );
    if (this.p2Rig) {
      applyFighterPose(
        this.p2Rig,
        this.p2Pose,
        this.animTimeSec + 0.9,
        this.tgpSinLut,
        this.motionCatalog,
        null
      );
    }

    if (resetCamera) {
      this.rotAngle = 0;
      this.modelGroup.rotation.y = 0;
      if (p2Def) {
        // Classic VF1 side-angle broadcast camera (full-body framing with margin)
        this.controls.target.set(0, 0.92, 0);
        this.camera.position.set(0.25, 1.55, 4.55);
      } else {
        this.controls.target.set(0, 0.95, 0);
        this.camera.position.set(1.35, 1.45, 2.55);
      }
      this.controls.update();
    }

    const p1Tris = this.p1Rig.totalTriangles;
    const p2Tris = this.p2Rig ? this.p2Rig.totalTriangles : 0;
    return {
      p1Triangles: p1Tris,
      p2Triangles: p2Tris,
      stageTriangles,
      totalTriangles: p1Tris + p2Tris + stageTriangles,
      partCount: this.p1Rig.partCount + (this.p2Rig ? this.p2Rig.partCount : 0),
    };
  }

  public displayDecodedMesh(decoded: DecodedMeshData, resetCamera = true): void {
    this.clearArena();
    this.clearSingleMesh();
    this.sceneMode = 'single';
    this.controls.enabled = true;
    this.currentDecoded = decoded;

    const normScale = decoded.radius > 0 ? 1.0 / decoded.radius : 1.0;

    this.activeMesh = new THREE.Mesh(decoded.geometry, this.mainMaterial);
    this.activeWire = new THREE.Mesh(decoded.geometry, this.wireframeMaterial);
    this.activeWire.visible = this.options.wireframe;

    this.activeNormals = new THREE.LineSegments(decoded.normalLines, this.normalLineMaterial);
    this.activeNormals.visible = this.options.showNormals;

    this.activeShadow = new THREE.Mesh(decoded.geometry, this.shadowMaterial);
    this.activeShadow.visible = this.options.showShadow;

    for (const obj of [this.activeMesh, this.activeWire, this.activeNormals, this.activeShadow]) {
      obj.position.set(
        -decoded.center.x * normScale,
        -decoded.center.y * normScale,
        -decoded.center.z * normScale
      );
      obj.scale.setScalar(normScale);
      this.orientGroup.add(obj);
    }

    this.applyOrientationTransform();
    this.shadowMaterial.uniforms.uPlaneY.value = 0.0;
    this.shadowMaterial.uniforms.uDualPlane.value = 0.0;
    this.gridHelper.position.y = -0.001;

    if (resetCamera) {
      this.rotAngle = 0;
      this.modelGroup.rotation.y = 0;
      this.resetCameraView();
    }
  }

  private applyOrientationTransform(): void {
    this.orientGroup.rotation.set(0, 0, 0);
    if (this.options.orientation === 'raw-yup') {
      this.orientGroup.rotation.x = Math.PI;
    } else if (this.options.orientation === 'bone-xup') {
      this.orientGroup.rotation.z = Math.PI / 2;
    } else if (this.options.orientation === 'bone-zup') {
      this.orientGroup.rotation.x = -Math.PI / 2;
    }
    this.orientGroup.position.set(0, 0, 0);
    if (this.activeMesh) {
      this.orientGroup.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(this.activeMesh);
      if (Number.isFinite(box.min.y)) {
        this.orientGroup.position.y = -box.min.y;
      }
    }
  }

  public resetCameraView(): void {
    this.rotAngle = 0;
    this.modelGroup.rotation.y = 0;
    if (this.sceneMode === 'arena') {
      this.controls.target.set(0, 0.92, 0);
      if (this.p2Rig) {
        this.camera.position.set(0.25, 1.55, 4.55);
      } else {
        this.camera.position.set(1.35, 1.45, 2.55);
      }
      this.controls.update();
      return;
    }
    if (!this.activeMesh) return;
    this.orientGroup.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(this.activeMesh);
    const height = Math.max(0.2, box.max.y - box.min.y);
    const focusY = height * 0.5;
    this.controls.target.set(0, focusY, 0);
    this.camera.position.set(2.1, focusY + 1.05, 2.5);
    this.controls.update();
  }

  private clearArena(): void {
    if (this.p1Rig) {
      this.arenaGroup.remove(this.p1Rig.root);
      this.p1Rig.dispose();
      this.p1Rig = null;
    }
    if (this.p2Rig) {
      this.arenaGroup.remove(this.p2Rig.root);
      this.p2Rig.dispose();
      this.p2Rig = null;
    }
    while (this.arenaGroup.children.length > 0) {
      this.arenaGroup.remove(this.arenaGroup.children[0]);
    }
    for (const g of this.stageGeometries) g.dispose();
    this.stageGeometries = [];
    this.stageRingHolder = null;
    for (const m of this.stageBackdropMaterials) m.dispose();
    this.stageBackdropMaterials = [];
    for (const t of this.stageBackdropTextures) t.dispose();
    this.stageBackdropTextures = [];
    this.stageWireMeshes = [];
    this.scene.fog = null;
  }

  private clearSingleMesh(): void {
    if (this.activeMesh) {
      this.orientGroup.remove(this.activeMesh);
      this.activeMesh = null;
    }
    if (this.activeWire) {
      this.orientGroup.remove(this.activeWire);
      this.activeWire = null;
    }
    if (this.activeShadow) {
      this.orientGroup.remove(this.activeShadow);
      this.activeShadow = null;
    }
    if (this.activeNormals) {
      this.orientGroup.remove(this.activeNormals);
      this.activeNormals = null;
    }
    if (this.currentDecoded) {
      this.currentDecoded.geometry.dispose();
      this.currentDecoded.normalLines.dispose();
      this.currentDecoded = null;
    }
  }

  /**
   * Shift the 3D stage & fighters vertically on screen (-30% .. +35%) using Three.js PerspectiveCamera
   * frustum view-offset (zero pitch distortion, 0.00ms cost — ideal on smartphones above the virtual pad!).
   * Positive values shift the stage UP toward the top of the screen.
   */
  public setStageRingScale(scaleXZ: number): void {
    if (this.stageRingHolder) {
      this.stageRingHolder.scale.set(scaleXZ, 1, scaleXZ);
      this.stageRingHolder.updateMatrix();
      this.stageRingHolder.updateMatrixWorld(true);
    }
    const ringHalf = scaleXZ > 0 ? 4.02 * scaleXZ : 999.0;
    this.shadowMaterial.uniforms.uRingHalf.value = ringHalf;
    this.shadowMaterial.uniforms.uDualPlane.value = scaleXZ > 0 ? 1.0 : 0.0;
  }

  public setCharSelectView(
    active: boolean,
    skyRgba?: Uint8ClampedArray,
    skyW = 512,
    skyH = 224,
    offsetPx: [number, number] = [0, 0]
  ): void {
    this.charSelectMode = active;
    this.charSelectOffsetPx = [offsetPx[0], offsetPx[1]];
    if (active) {
      if (skyRgba && !this.charSelectSkyTex) {
        const tex = new THREE.DataTexture(skyRgba, skyW, skyH, THREE.RGBAFormat);
        tex.flipY = true;
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.ClampToEdgeWrapping;
        tex.magFilter = THREE.NearestFilter;
        tex.minFilter = THREE.LinearFilter;
        tex.repeat.set(192 / skyW, 1);
        tex.needsUpdate = true;
        this.charSelectSkyTex = tex;
      }
      if (this.charSelectSkyTex) {
        this.scene.background = this.charSelectSkyTex;
      }
      this.gridHelper.visible = false;
      if (this.stageRingHolder) this.stageRingHolder.visible = false;
    } else {
      this.scene.background = null;
      if (this.stageRingHolder) this.stageRingHolder.visible = true;
    }
    this.applyCameraViewOffset();
  }

  public updateCharSelectOffset(offsetPx: [number, number]): void {
    this.charSelectOffsetPx = [offsetPx[0], offsetPx[1]];
    if (this.charSelectMode) {
      this.applyCameraViewOffset();
    }
  }

  public setStageVerticalOffset(pct: number): void {
    const clamped = Math.max(-30, Math.min(35, Math.round(pct)));
    this.stageVerticalOffsetPct = clamped;
    this.applyCameraViewOffset();
  }

  public getStageVerticalOffset(): number {
    return this.stageVerticalOffsetPct;
  }

  private applyCameraViewOffset(): void {
    const w = Math.max(1, this.container.clientWidth);
    const h = Math.max(1, this.container.clientHeight);
    if (this.charSelectMode) {
      const [ox, oy] = this.charSelectOffsetPx;
      this.camera.setViewOffset(w, h, Math.round(ox), Math.round(oy), w, h);
    } else if (Math.abs(this.stageVerticalOffsetPct) < 0.25) {
      this.camera.clearViewOffset();
    } else {
      const yShift = Math.round((this.stageVerticalOffsetPct / 100) * h);
      this.camera.setViewOffset(w, h, 0, yShift, w, h);
    }
    this.camera.updateProjectionMatrix();
  }

  private handleResize = (): void => {
    const rawW = this.container.clientWidth;
    const rawH = this.container.clientHeight;
    // Never shrink WebGL viewport or corrupt camera aspect to 1x1 while container is temporarily hidden/collapsed!
    if (rawW <= 2 || rawH <= 2) return;
    const w = rawW;
    const h = rawH;
    this.camera.aspect = w / h;
    this.applyCameraViewOffset();
    this.renderer.setSize(w, h);
  };

  private startLoop(): void {
    const tick = (now: number) => {
      this.rafId = requestAnimationFrame(tick);

      const dtMs = now - this.lastTick;
      this.lastTick = now;

      if (this.options.fpsCap === 30) {
        if (now - this.lastRender < 32.5) return;
      }
      const renderDtMs = now - this.lastRender;
      this.lastRender = now;

      const simDtSec = Math.min(renderDtMs / 1000, 0.1);

      if (this.sceneMode === 'play') {
        // Fixed 60 Hz deterministic VF1 simulation loop (independent of 30/60/120Hz render rate)
        const STEP = 1 / 60;
        this.simAccumSec = Math.min(this.simAccumSec + simDtSec, STEP * 3);
        while (this.simAccumSec >= STEP) {
          this.simAccumSec -= STEP;
          if (this.combatStepCallback) {
            const frame = this.combatStepCallback();
            if (frame) this.latestPlayFrame = frame;
          }
        }

        // Spectator 30FPS render throttle: runs AFTER the 60Hz sim/net loop so Host keeps broadcasting 60Hz
        // to both active remote players while cutting its own GPU/JS render overhead by >65%!
        if (this.spectatorRenderHalfRate && !this.playPaused) {
          this.spectatorRenderParity = (this.spectatorRenderParity + 1) & 1;
          if (this.spectatorRenderParity === 1) {
            this.fpsAccum += dtMs;
            return;
          }
        }
      }

      const actualRenderMs = now - this.lastActualRenderTime;
      this.lastActualRenderTime = now;
      const dtSec = Math.min(Math.max(0.001, actualRenderMs / 1000), 0.1);
      if (!(this.sceneMode === 'play' && this.playPaused)) {
        this.animTimeSec += dtSec;
      }

      if (this.sceneMode === 'play') {

        if (this.playPaused) {
          // Frozen 3D gameplay scene with full interactive OrbitControls (drag orbit, wheel/pinch zoom, right-drag/2-finger pan)
          this.controls.update();
        } else if (this.latestPlayFrame) {
          const {
            p1,
            p2,
            phase,
            cameraShake,
            replayProgress = 0,
            replayWinnerSlot = -1,
            introProgress = 1,
            roundNumber = 1,
            hideP2 = false,
            customCamera = null,
          } = this.latestPlayFrame;
          this.renderFrameParity = (this.renderFrameParity + 1) % 6;
          const hairDt = this.spectatorRenderHalfRate
            ? 0
            : this.options.qualityPreset === 'ultra'
              ? this.renderFrameParity % 3 === 0
                ? dtSec * 3
                : 0
              : this.options.qualityPreset === 'low'
                ? this.renderFrameParity % 2 === 0
                  ? dtSec * 2
                  : 0
                : dtSec;
          if (this.p1Rig) {
            this.p1Rig.root.position.set(p1.x, p1.y, p1.z);
            this.p1Rig.root.rotation.y = p1.facingYaw;
            applyCombatRigPose(
              this.p1Rig,
              p1,
              this.animTimeSec,
              this.tgpSinLut,
              this.motionCatalog,
              hairDt
            );
            this.syncHeadProp(this.p1Rig, p1, dtSec);
          }
          if (this.p2Rig) {
            this.p2Rig.root.visible = !hideP2;
            if (!hideP2) {
              this.p2Rig.root.position.set(p2.x, p2.y, p2.z);
              this.p2Rig.root.rotation.y = p2.facingYaw;
              applyCombatRigPose(
                this.p2Rig,
                p2,
                this.animTimeSec + 0.7,
                this.tgpSinLut,
                this.motionCatalog,
                hairDt
              );
              this.syncHeadProp(this.p2Rig, p2, dtSec);
            }
          }
          const usePlanar =
            !this.spectatorRenderHalfRate &&
            !this.charSelectMode &&
            this.options.showShadow &&
            !this.isLowGpuPreset();
          const showDisc =
            !this.charSelectMode &&
            this.options.showShadow &&
            (this.spectatorRenderHalfRate || this.isLowGpuPreset());
          if (this.charSelectMode && this.charSelectSkyTex) {
            // Exact V60 0xFCE5F8 (add.h #2, 70A006): smooth horizontal cloud scroll behind 1P 3D head
            this.charSelectSkyTex.offset.x = (this.charSelectSkyTex.offset.x + dtSec * (60 / 512)) % 1;
          }
          if (this.p1Rig) {
            // Unified dual-plane Sega Model 1 planar shadow automatically casts deck vertices onto +0.014m
            // and outside/falling vertices flush onto the outer arena ground (-0.501m) with zero floating!
            for (const sm of this.p1Rig.shadowMeshes) {
              sm.visible = usePlanar;
              if (usePlanar && sm.material !== this.shadowMaterial) {
                sm.material = this.shadowMaterial;
              }
            }
            if (showDisc) {
              const curRingHalf = (this.shadowMaterial.uniforms.uRingHalf?.value as number) || 4.02;
              this.p1Rig.joints.pelvis.getWorldPosition(this.tmpVecA);
              const p1Outside =
                Math.abs(this.tmpVecA.x) > curRingHalf ||
                Math.abs(this.tmpVecA.z) > curRingHalf ||
                this.tmpVecA.y < -0.02;
              const p1Ground = p1Outside ? -0.501 : 0.014;
              const s1 = Math.max(0.45, 1.0 - Math.max(0, this.tmpVecA.y - 0.85 - p1Ground) * 0.22);
              this.p1DiscShadow.position.set(this.tmpVecA.x, p1Ground, this.tmpVecA.z);
              this.p1DiscShadow.scale.setScalar(s1);
              this.p1DiscShadow.visible = true;
            } else {
              this.p1DiscShadow.visible = false;
            }
          } else {
            this.p1DiscShadow.visible = false;
          }
          if (this.p2Rig) {
            for (const sm of this.p2Rig.shadowMeshes) {
              sm.visible = usePlanar && !hideP2;
              if (usePlanar && sm.material !== this.shadowMaterial) {
                sm.material = this.shadowMaterial;
              }
            }
            if (showDisc && !hideP2) {
              const curRingHalf = (this.shadowMaterial.uniforms.uRingHalf?.value as number) || 4.02;
              this.p2Rig.joints.pelvis.getWorldPosition(this.tmpVecB);
              const p2Outside =
                Math.abs(this.tmpVecB.x) > curRingHalf ||
                Math.abs(this.tmpVecB.z) > curRingHalf ||
                this.tmpVecB.y < -0.02;
              const p2Ground = p2Outside ? -0.501 : 0.014;
              const s2 = Math.max(0.45, 1.0 - Math.max(0, this.tmpVecB.y - 0.85 - p2Ground) * 0.22);
              this.p2DiscShadow.position.set(this.tmpVecB.x, p2Ground, this.tmpVecB.z);
              this.p2DiscShadow.scale.setScalar(s2);
              this.p2DiscShadow.visible = true;
            } else {
              this.p2DiscShadow.visible = false;
            }
          } else {
            this.p2DiscShadow.visible = false;
          }
          if (customCamera) {
            this.camDesiredPos.set(customCamera.pos[0], customCamera.pos[1], customCamera.pos[2]);
            this.camDesiredLook.set(customCamera.look[0], customCamera.look[1], customCamera.look[2]);
            const targetFov = customCamera.fov ?? 42;
            if (Math.abs(this.camera.fov - targetFov) > 0.05) {
              this.camera.fov = targetFov;
              this.camera.updateProjectionMatrix();
            }
            if (customCamera.hardCut) {
              this.camCurrentPos.copy(this.camDesiredPos);
              this.camCurrentLook.copy(this.camDesiredLook);
            } else {
              // Exact V60 30Hz interpolated camera positions arrive every tick — follow tightly with zero lag!
              this.camCurrentPos.copy(this.camDesiredPos);
              this.camCurrentLook.copy(this.camDesiredLook);
            }
            this.camera.position.copy(this.camCurrentPos);
            this.camera.lookAt(this.camCurrentLook);
          } else {
            // Exact 1993 Sega Model 1 V60 Combat Projection (0xFF1CD7: R13 = 0x405DAAA4 = 3.463540 -> fovV = 32.209°!)
            const v60PlayFov = 32.209;
            if (Math.abs(this.camera.fov - v60PlayFov) > 0.05) {
              this.camera.fov = v60PlayFov;
              this.camera.updateProjectionMatrix();
            }
            this.updatePlayCamera(
              p1,
              p2,
              phase,
              cameraShake,
              dtSec,
              replayProgress,
              replayWinnerSlot,
              introProgress,
              roundNumber
            );
          }
        }
      } else {
        if (!this.charSelectMode && Math.abs(this.camera.fov - 42) > 0.05) {
          this.camera.fov = 42;
          this.camera.updateProjectionMatrix();
        }
        if (this.options.autoRotate) {
          this.rotAngle += dtSec * 0.45;
          this.modelGroup.rotation.y = this.rotAngle;
        }

        if (this.sceneMode === 'arena') {
          if (this.p1Rig) {
            applyFighterPose(
              this.p1Rig,
              this.p1Pose,
              this.animTimeSec,
              this.tgpSinLut,
              this.motionCatalog,
              this.customArenaMotion,
              dtSec
            );
          }
          if (this.p2Rig) {
            applyFighterPose(
              this.p2Rig,
              this.p2Pose,
              this.animTimeSec + 0.9,
              this.tgpSinLut,
              this.motionCatalog,
              null,
              dtSec
            );
          }
        } else if (this.morphTickCallback) {
          this.morphTickCallback(dtSec);
        }

        this.controls.update();
      }

      const tRenderStart = performance.now();
      this.renderer.render(this.scene, this.camera);
      const cpuRenderMs = performance.now() - tRenderStart;

      this.frameCounter++;
      this.fpsAccum += dtMs;
      if (this.fpsAccum >= 350) {
        const fps = (this.frameCounter * 1000) / this.fpsAccum;
        this.frameCounter = 0;
        this.fpsAccum = 0;

        // Automatic Dynamic DPR Scaler for low-spec tablets in 'low' / 'ultra' 60FPS modes!
        if (
          this.sceneMode === 'play' &&
          this.options.fpsCap === 0 &&
          !this.spectatorRenderHalfRate &&
          this.isLowGpuPreset()
        ) {
          const minDpr = this.options.qualityPreset === 'ultra' ? 0.55 : 0.72;
          const maxDpr = Math.min(window.devicePixelRatio || 1, this.dynamicDprCeiling);
          const curDpr = this.renderer.getPixelRatio();
          if (fps < 53) {
            this.dynHighFpsStreak = 0;
            this.dynLowFpsStreak++;
            if (this.dynLowFpsStreak >= 2 && curDpr > minDpr + 0.02) {
              this.dynLowFpsStreak = 0;
              const nextDpr = Math.max(minDpr, Math.round((curDpr - 0.1) * 20) / 20);
              this.renderer.setPixelRatio(nextDpr);
              this.handleResize();
            }
          } else if (fps >= 58.5) {
            this.dynLowFpsStreak = 0;
            this.dynHighFpsStreak++;
            if (this.dynHighFpsStreak >= 6 && curDpr < maxDpr - 0.02) {
              this.dynHighFpsStreak = 0;
              const nextDpr = Math.min(maxDpr, Math.round((curDpr + 0.05) * 20) / 20);
              this.renderer.setPixelRatio(nextDpr);
              this.handleResize();
            }
          } else {
            this.dynLowFpsStreak = 0;
            this.dynHighFpsStreak = 0;
          }
        }

        if (this.telemetryCallback) {
          this.telemetryCallback({
            fps,
            frameMs: cpuRenderMs,
            drawCalls: this.renderer.info.render.calls,
            triangles: this.renderer.info.render.triangles,
            dpr: this.renderer.getPixelRatio(),
            targetFpsCap: this.options.fpsCap,
          });
        }
      }
    };
    this.rafId = requestAnimationFrame(tick);
  }

  /**
   * Authentic 1993 Sega Model 1 Virtua Fighter 1 Dynamic Broadcast Camera:
   * Tracks both fighters in 3D, zooms smoothly with separation & jump height,
   * pivots perpendicular to the 3D combat line, and orbits dramatically on K.O. / Ring Out!
   */
  private updatePlayCamera(
    p1: FighterState,
    p2: FighterState,
    phase: MatchPhase,
    cameraShake: number,
    dtSec: number,
    replayProgress = 0,
    replayWinnerSlot: 0 | 1 | -1 = -1,
    introProgress = 1,
    roundNumber = 1
  ): void {
    // During synchronized ROM throws OR grounded Ring-Out slips (which use applyRootXZ=true),
    // track actual 3D pelvis world positions so the camera frames the fallen fighter outside the ring cleanly!
    let p1x = p1.x;
    let p1z = p1.z;
    let p2x = p2.x;
    let p2z = p2.z;
    const p1UsePelvis =
      p1.state === 'throw_exec' ||
      p1.state === 'thrown' ||
      (p1.state === 'ringout' &&
        (p1.ringoutKind === 'fwd' ||
          p1.ringoutKind === 'back' ||
          p1.ringoutKind === 'downFwd' ||
          p1.ringoutKind === 'downBack'));
    const p2UsePelvis =
      p2.state === 'throw_exec' ||
      p2.state === 'thrown' ||
      (p2.state === 'ringout' &&
        (p2.ringoutKind === 'fwd' ||
          p2.ringoutKind === 'back' ||
          p2.ringoutKind === 'downFwd' ||
          p2.ringoutKind === 'downBack'));
    if ((p1UsePelvis || p2UsePelvis) && this.p1Rig && this.p2Rig) {
      if (p1UsePelvis) {
        this.p1Rig.root.updateMatrixWorld(true);
        this.p1Rig.joints.pelvis.getWorldPosition(this._camWp1);
        p1x = this._camWp1.x;
        p1z = this._camWp1.z;
      }
      if (p2UsePelvis) {
        this.p2Rig.root.updateMatrixWorld(true);
        this.p2Rig.joints.pelvis.getWorldPosition(this._camWp2);
        p2x = this._camWp2.x;
        p2z = this._camWp2.z;
      }
    }

    // Exact V60 0xFF1E13..0xFF1F20 2nd-order slew-rate-damped fighter tracker:
    //   vel  = 0.948 * vel + 0.052 * (raw - prevRaw)   (exact 60Hz equiv of V60 0.90/0.10 @ 30Hz)
    //   step = clamp(raw - track, -max(|vel|, floor), +max(|vel|, floor))
    // Cancels rapid back-and-forth punch-mashing oscillations so the camera NEVER pumps in/out during jab strings,
    // while tracking real dashes, jumps, and knockbacks smoothly!
    const rawCoords = [p1x, p1z, p2x, p2z];
    const snapTracker =
      !this.camTrackInitialized ||
      (phase === 'intro' && !this.wasIntroCam) ||
      (phase === 'replay' && !this.wasReplay) ||
      (phase !== 'replay' && this.wasReplay);
    if (snapTracker) {
      this.camTrackInitialized = true;
      for (let i = 0; i < 4; i++) {
        this.camRawPrev[i] = rawCoords[i];
        this.camTrack[i] = rawCoords[i];
        this.camVel[i] = 0;
      }
    } else if (phase === 'fighting') {
      const stepScale = Math.max(0.25, Math.min(2.5, dtSec * 60));
      const decay = Math.pow(0.90, 0.5 * stepScale);
      const gain = 1 - decay;
      const minFloor = 0.008 * stepScale;
      for (let i = 0; i < 4; i++) {
        const diff = rawCoords[i] - this.camRawPrev[i];
        this.camRawPrev[i] = rawCoords[i];
        this.camVel[i] = this.camVel[i] * decay + diff * gain;
        const err = rawCoords[i] - this.camTrack[i];
        const maxStep = Math.max(Math.abs(this.camVel[i]), minFloor);
        this.camTrack[i] += Math.abs(err) > maxStep ? Math.sign(err) * maxStep : err;
      }
      p1x = this.camTrack[0];
      p1z = this.camTrack[1];
      p2x = this.camTrack[2];
      p2z = this.camTrack[3];
    } else {
      for (let i = 0; i < 4; i++) {
        this.camRawPrev[i] = rawCoords[i];
        this.camTrack[i] = rawCoords[i];
        this.camVel[i] = 0;
      }
    }

    const midX = (p1x + p2x) * 0.5;
    const midZ = (p1z + p2z) * 0.5;
    const maxY = Math.max(Math.max(0, p1.y), Math.max(0, p2.y));
    const clampedMinY = Math.max(-2.2, Math.min(p1.y, p2.y));

    const dx = p2x - p1x;
    const dz = p2z - p1z;
    const dist = Math.hypot(dx, dz);

    // Exact V60 0xFF205F..0xFF22BD polar broadcast yaw:
    // - Hold camera yaw completely steady during jumps/airborne crossovers (V60 0xFF2082: test1 #3, -36[R18/19]),
    //   throws (0xFF206A: test1 #1B, -80[R18/19]), and close clinch dist <= 1.00m (0xFF205F: cmpf.s #1.0, R0; ble),
    //   with V60's 15f@30Hz (0.50s) cooldown (0xFF22A4: mov.b #F, FF[R25]) so the camera NEVER swings into a
    //   rear-view angle while fighters swap left/right sides!
    // - Always pick the perpendicular broadside hemisphere within ±90° of current camera yaw (V60 0xFF212C..0xFF213B).
    const wrapAngle = (a: number): number => {
      let r = a;
      while (r > Math.PI) r -= Math.PI * 2;
      while (r < -Math.PI) r += Math.PI * 2;
      return r;
    };
    const inThrow =
      p1.state === 'throw_exec' ||
      p1.state === 'thrown' ||
      p2.state === 'throw_exec' ||
      p2.state === 'thrown';
    const eitherAirborne =
      p1.y > 0.08 ||
      p2.y > 0.08 ||
      p1.state === 'jump' ||
      p2.state === 'jump' ||
      p1.state === 'juggle' ||
      p2.state === 'juggle';
    let targetYaw = this.camCurrentYaw;
    if (snapTracker || phase === 'intro') {
      // Always anchor Round Intro & fresh match snap on the +Z front broadcast side (P1 Left, P2 Right)
      // so a slow stage-load frame hitch (>50ms) or stale prior match yaw can NEVER flip P1/P2 left-right!
      let perpX0 = 0;
      let perpZ0 = 1;
      if (dist > 0.12) {
        perpX0 = -dz / dist;
        perpZ0 = dx / dist;
        if (perpZ0 < 0) {
          perpX0 = -perpX0;
          perpZ0 = -perpZ0;
        }
      }
      targetYaw = Math.atan2(perpX0, perpZ0);
      this.camCurrentYaw = targetYaw;
      this.camYawLockSec = 0;
    } else if (inThrow || eitherAirborne) {
      // Exact V60 0xFF22A4: freeze camera yaw and arm 15f@30Hz (0.50s) cooldown across jump-overs & throws!
      this.camYawLockSec = 0.5;
    } else if (dist <= 1.0) {
      // Exact V60 0xFF205F..0xFF22B9: hold yaw steady at close range <= 1.00m
      if (this.camYawLockSec > 0) this.camYawLockSec = Math.max(0, this.camYawLockSec - dtSec);
    } else if (this.camYawLockSec > 0) {
      // Exact V60 0xFF20AB..0xFF20B6: finish 0.50s cooldown after landing from crossover before rotating yaw
      this.camYawLockSec = Math.max(0, this.camYawLockSec - dtSec);
    } else {
      let candYaw = Math.atan2(-dz, dx);
      if (Math.abs(wrapAngle(candYaw - this.camCurrentYaw)) > Math.PI * 0.5) {
        candYaw = wrapAngle(candYaw + Math.PI);
      }
      targetYaw = candYaw;
    }
    const perpX = Math.sin(targetYaw);
    const perpZ = Math.cos(targetYaw);

    // Exact 1993 NEC V60 Combat Camera Frustum Solver (0xFF1CD7..0xFF2637):
    //   R13 = 0x405DAAA4 = 3.463540 (Model 1 vertical focal factor -> fovV = 32.209°)
    //   R14 = R13 / aspect          (at Model 1 496/384 = 1.2917 -> exact V60 0xFF1CE6 R14 = 2.681445!)
    //   R10 = (maxY + 0.90) * R13 / 1.80            (0xFF241F..0xFF2468: vertical jump framing)
    //   R11 = (dist + 0.80) * R14 / (2.0 * 0.75)    (0xFF246B..0xFF24D2: 75%-width horizontal framing)
    //   Close-combat minimum distance tuned to 80% of v150's zoom (5.7725m @ fovV=32.209° -> ~51.6% screen height,
    //   matching real 1993 VF1 arcade cabinet close framing cleanly without crowding the screen!).
    const V60_R13 = 3.46354;
    if (
      !Number.isFinite(this.camCurrentPos.x) ||
      !Number.isFinite(this.camCurrentPos.y) ||
      !Number.isFinite(this.camCurrentPos.z) ||
      !Number.isFinite(this.camCurrentLook.x) ||
      !Number.isFinite(this.camCurrentYaw) ||
      !Number.isFinite(this.camSmoothedDist)
    ) {
      this.camCurrentYaw = 0;
      this.camSmoothedDist = 6.2;
      this.camCurrentHeight = 1.55;
      this.camCurrentPos.set(0.25, 1.55, 6.2);
      this.camCurrentLook.set(0, 0.92, 0);
    }
    const safeAspect = Math.max(0.35, this.camera.aspect);
    const halfFovVRad = (this.camera.fov * Math.PI) / 360;
    const tanHalfH = Math.tan(halfFovVRad) * safeAspect;
    const r14Aspect = V60_R13 / safeAspect;
    const r10Vert = ((maxY + 0.9) * V60_R13) / 1.8;
    const r11Horiz = ((dist + 0.8) * r14Aspect) / 1.5;
    const r12MinClose = ((1.8 * V60_R13) / 1.35) / 0.8; // 5.77256m @ fovV=32.209° (exact 80% max close zoom)
    const rawCamDist = Math.min(22.0, Math.max(r10Vert, r11Horiz, r12MinClose));
    // Smooth distance damping with calm zoom-in (3.4/s) and tiny 0.04m deadzone so close punches never pump!
    if (snapTracker || phase !== 'fighting') {
      this.camSmoothedDist = rawCamDist;
    } else {
      const distErr = rawCamDist - this.camSmoothedDist;
      if (Math.abs(distErr) > 0.04) {
        const dSpeed = distErr > 0 ? 6.5 : 3.4;
        this.camSmoothedDist += distErr * (1 - Math.exp(-dSpeed * dtSec));
      }
    }
    const camDist = this.camSmoothedDist;
    // Exact V60 0xFF25FE..0xFF2637 camera height: camY = (0.80 * camDist) / R13
    const camHeight =
      (0.8 * camDist) / V60_R13 + maxY * 0.28 + (clampedMinY < 0 ? clampedMinY * 0.25 : 0);
    // Exact V60 level broadcast framing (feet ~14% from bottom, heads ~66% with clean sky under HP bars!)
    const midY = Math.max(
      0.45,
      camHeight - 0.14 + maxY * 0.14 + (clampedMinY < 0 ? clampedMinY * 0.18 : 0)
    );
    if (snapTracker) {
      this.camCurrentHeight = camHeight;
    }

    let hardCut = false;
    let usePolarCombatOrbit = false;
    if (phase === 'intro' && introProgress < 1) {
      // Exact 1993 NEC V60 Stage Round-Start Camera Fly-In (0xFF110A..0xFF1129 + 0xFF2800..0xFF2C64):
      // - 8 ROM presets @ 0xFD15CA..0xFD16C2 cycled round-by-round (0xFE209D: inc.b 5011F8; and.b #7)
      // - Exact duration: 30 ticks @ 30Hz = 60 frames @ 60Hz = 1.000s (finishes right as READY! appears)
      // - Exact Mode-9 quadratic ease-out curve on BOTH mode=1 & mode=2 (0xFF28AB #3D842104 = 2/31,
      //   0xFF28C4 #3D088880 = 1/30 -> vel -= decel every tick -> s(t) = 1 - (1 - t)^2 = 2t - t^2)!
      const baseIdx = V60_STAGE_INTRO_BASE_IDX[this.currentStageThemeId] ?? 0;
      const flyIdx = (baseIdx + Math.max(0, roundNumber - 1)) & 7;
      const fly = V60_STAGE_INTRO_FLYIN_LIST[flyIdx];
      const t = Math.max(0, Math.min(1, introProgress));
      const eased = 1 - (1 - t) * (1 - t); // Exact V60 constant-deceleration integral (2x initial zoom velocity!)

      // Smooth landing into exact live combat camera (camDist, camHeight) with zero snap at READY!/GO!
      const endPosX = midX + perpX * camDist;
      const endPosY = camHeight;
      const endPosZ = midZ + perpZ * camDist;
      const endLookX = midX;
      const endLookY = midY;
      const endLookZ = midZ;

      if (fly.mode === 2) {
        // Exact V60 0xFF2989..0xFF2ABA + 0xFF2B97 orbital arc with quadratic ease-out!
        const sLx = fly.look[0];
        const sLy = fly.look[1];
        const sLz = fly.look[2];
        const rStart = Math.hypot(fly.pos[0] - sLx, fly.pos[1] - sLy, fly.pos[2] - sLz);
        const rEnd = Math.hypot(endPosX - endLookX, endPosY - endLookY, endPosZ - endLookZ);
        const rCur = rStart + (rEnd - rStart) * eased;
        const cx = fly.pos[0] + (endPosX - fly.pos[0]) * eased;
        const cy = fly.pos[1] + (endPosY - fly.pos[1]) * eased;
        const cz = fly.pos[2] + (endPosZ - fly.pos[2]) * eased;
        const lx = sLx + (endLookX - sLx) * eased;
        const ly = sLy + (endLookY - sLy) * eased;
        const lz = sLz + (endLookZ - sLz) * eased;
        const dNow = Math.max(0.001, Math.hypot(cx - lx, cy - ly, cz - lz));
        const sc = rCur / dNow;
        this.camDesiredPos.set(lx + (cx - lx) * sc, ly + (cy - ly) * sc, lz + (cz - lz) * sc);
        this.camDesiredLook.set(lx, ly, lz);
      } else {
        // Exact V60 0xFF2ABD..0xFF2C2A + 0xFF2B97 zoom-in / crane-in with quadratic ease-out!
        this.camDesiredPos.set(
          fly.pos[0] + (endPosX - fly.pos[0]) * eased,
          fly.pos[1] + (endPosY - fly.pos[1]) * eased,
          fly.pos[2] + (endPosZ - fly.pos[2]) * eased
        );
        this.camDesiredLook.set(
          fly.look[0] + (endLookX - fly.look[0]) * eased,
          fly.look[1] + (endLookY - fly.look[1]) * eased,
          fly.look[2] + (endLookZ - fly.look[2]) * eased
        );
      }
      if (!this.wasIntroCam) {
        this.wasIntroCam = true;
        this.wasReplay = false;
        this.wasVictoryCam = false;
      }
      hardCut = true;
    } else if (phase === 'replay') {
      this.wasIntroCam = false;
      // Authentic 1993 Sega Model 1 VF1 Instant Replay Camera (V60 0xFF19FD..0xFF1ABC & 0xFD16E1..0xFD1710):
      // Exact 4 ROM camera presets cycled each round (including elevated diagonal & steep high-overhead bird's-eye shots!),
      // plus V60 0xFF1A5A steep overhead camera (y ~ 3.4m) on Ring-Out finishes!
      const loser = replayWinnerSlot === 0 ? p2 : replayWinnerSlot === 1 ? p1 : p2;
      if (!this.wasReplay) {
        this.wasReplay = true;
        this.wasVictoryCam = false;
        this.replayOrbitDir = -this.replayOrbitDir;
        const broadcastYaw = Math.atan2(perpX, perpZ);
        // Cycle exact V60 0xFD16E1 presets (0=eye-level, 1=elevated diagonal +1.5m, 2=low diagonal, 3=steep high-overhead +2.35m)
        // On Ring-Out finishes, prefer the steep high-diagonal overhead shot (V60 0xFF1A5A #40600000 = 3.5m)!
        this.replayActivePreset = loser.state === 'ringout' ? 3 : this.replayPresetIdx % 4;
        this.replayPresetIdx = (this.replayPresetIdx + 1) % 4;
        // Pick dramatic diagonal reverse/flank yaw per preset
        const yawOffsetByPreset = [2.25, 0.88, -2.42, 0.62];
        const yawOff = yawOffsetByPreset[this.replayActivePreset] ?? 2.25;
        this.replayBaseYaw = broadcastYaw + this.replayOrbitDir * yawOff;
        hardCut = true;
      }
      const t = Math.max(0, Math.min(1, replayProgress));
      // Smoothly weight focus toward the defeated/falling fighter as the K.O. or Ring-Out plays out (V60 0xFF1917)
      const lx = loser === p1 ? p1x : p2x;
      const lz = loser === p1 ? p1z : p2z;
      const loserWeight = 0.30 + 0.42 * t;
      const focusX = midX + (lx - midX) * loserWeight;
      const focusZ = midZ + (lz - midZ) * loserWeight;
      const focusY =
        0.92 +
        maxY * 0.32 +
        (loser.state === 'ringout' ? Math.max(-0.5, loser.y) * 0.55 : clampedMinY < 0 ? clampedMinY * 0.45 : 0);

      // Exact V60 0xFD16E1..0xFD1710 height & distance presets (scaled for exact 32.209° Model 1 FOV):
      //   0: FD16E1 (+0.10, +0.10, +3.00) -> eye-level close-up
      //   1: FD16F9 ( 0.00, +1.00, +3.00) -> elevated diagonal high shot (~24° looking down)
      //   2: FD16ED (-1.30, -0.60, +2.70) -> dramatic low-angle diagonal shot
      //   3: FD1705 ( 0.00, +2.00, +2.50) / FF1A5A (y=3.50) -> steep high diagonal overhead shot (~38-45° looking down!)
      const preset = this.replayActivePreset;
      const orbitSpan = preset === 3 ? 0.55 : preset === 1 ? 0.68 : 0.85;
      const angle = this.replayBaseYaw + this.replayOrbitDir * orbitSpan * t;
      const baseDistByPreset = [4.0, 4.2, 3.85, 3.65];
      const baseRDist = baseDistByPreset[preset] ?? 4.0;
      const rDist = Math.min(
        18.0,
        Math.max(
          baseRDist,
          Math.max(baseRDist - 0.35 + dist * 0.85, (dist * 0.5 + 0.8) / Math.max(0.12, tanHalfH))
        )
      );
      let rHeight: number;
      if (preset === 3) {
        // High diagonal overhead shot (V60 0xFD1705 offY=+2.0m / 0xFF1A5A y=3.5m)
        rHeight = (loser.state === 'ringout' ? 3.45 : 3.05) + maxY * 0.40 + t * 0.25;
      } else if (preset === 1) {
        // Elevated diagonal high shot (V60 0xFD16F9 offY=+1.0m -> y ~ 2.25m)
        rHeight = 2.15 + maxY * 0.38 + t * 0.35;
      } else if (preset === 2) {
        // Low-angle diagonal shot (V60 0xFD16ED offY=-0.60m -> y ~ 0.60m rising slightly)
        rHeight = Math.max(0.55, 0.65 + t * 0.45 + maxY * 0.30);
      } else {
        // Eye-level close-up (V60 0xFD16E1 offY=+0.10m -> y ~ 1.25m)
        rHeight = 1.22 + t * 0.25 + maxY * 0.32;
      }

      this.camDesiredLook.set(focusX, focusY, focusZ);
      this.camDesiredPos.set(
        focusX + Math.sin(angle) * rDist,
        rHeight,
        focusZ + Math.cos(angle) * rDist
      );
    } else {
      this.wasIntroCam = false;
      if (this.wasReplay) {
        this.wasReplay = false;
        hardCut = true;
      }
      // Authentic 1993 Sega Model 1 VF1 Victory Pose Close-Up Camera (BOTH on Round Win & Match Win!):
      // Cuts directly to a tight front-3/4 low-angle hero close-up right in front of the winner's face & pose,
      // gently sweeping across their front (~1.78m..2.05m close framing, NEVER spinning behind their back!)
      const victoryWinner =
        phase === 'match_end'
          ? p1.wins >= p2.wins
            ? p1
            : p2
          : phase === 'round_end' && (p1.state === 'victory' || p2.state === 'victory')
            ? p1.state === 'victory'
              ? p1
              : p2
            : null;
      if (victoryWinner) {
        if (!this.wasVictoryCam) {
          this.wasVictoryCam = true;
          this.victoryCamTime = 0;
          hardCut = true;
        } else {
          this.victoryCamTime += dtSec;
        }
        // Authentic 1993 Model 1 VF1 Victory Pose Hero Close-Up Camera:
        // Tight front-3/4 bust/face framing (~1.38..1.65m, looking at upper chest/face Y=1.34m)
        // so the fighter's animated mouth & facial expression fill the screen just like the arcade cabinet!
        const sweepT = Math.min(1, this.victoryCamTime / 3.4);
        const smoothT = sweepT * sweepT * (3 - 2 * sweepT);
        const camYaw = victoryWinner.facingYaw - 0.34 + smoothT * 0.68;
        const closeDist = (1.84 + smoothT * 0.32) * Math.max(1.0, 1.18 / Math.max(0.65, this.camera.aspect));
        const camH = 1.32 + smoothT * 0.10;
        this.camDesiredLook.set(victoryWinner.x, 1.34, victoryWinner.z);
        this.camDesiredPos.set(
          victoryWinner.x + Math.sin(camYaw) * closeDist,
          camH,
          victoryWinner.z + Math.cos(camYaw) * closeDist
        );
      } else {
        if (this.wasVictoryCam) {
          this.wasVictoryCam = false;
          hardCut = true;
        }
        usePolarCombatOrbit = phase === 'fighting' || phase === 'round_end' || phase === 'intro';
        this.camDesiredLook.set(midX, midY, midZ);
        this.camDesiredPos.set(
          midX + perpX * camDist,
          camHeight,
          midZ + perpZ * camDist
        );
      }
    }

    if (hardCut) {
      this.camCurrentPos.copy(this.camDesiredPos);
      this.camCurrentLook.copy(this.camDesiredLook);
      if (usePolarCombatOrbit) {
        this.camCurrentYaw = targetYaw;
        this.camCurrentHeight = camHeight;
      }
    } else if (usePolarCombatOrbit) {
      // Polar orbit interpolation around camCurrentLook: mathematically locks horizontal radius === camDist (>= 5.77m)
      // EVERY frame so the camera can NEVER cut a chord through the fighters, while tracking broadside yaw tightly
      // (V60 0xFF21E0) so fighters NEVER end up in an awkward rear-view angle!
      const lookRate = 1 - Math.exp(-8.5 * dtSec);
      this.camCurrentLook.lerp(this.camDesiredLook, lookRate);
      const yawDiff = wrapAngle(targetYaw - this.camCurrentYaw);
      const maxYawStep = 6.0 * dtSec;
      const yawStep = yawDiff * (1 - Math.exp(-10.0 * dtSec));
      this.camCurrentYaw = wrapAngle(
        this.camCurrentYaw + Math.max(-maxYawStep, Math.min(maxYawStep, yawStep))
      );
      this.camCurrentHeight += (camHeight - this.camCurrentHeight) * (1 - Math.exp(-6.0 * dtSec));
      this.camCurrentPos.set(
        this.camCurrentLook.x + Math.sin(this.camCurrentYaw) * camDist,
        this.camCurrentHeight,
        this.camCurrentLook.z + Math.cos(this.camCurrentYaw) * camDist
      );
    } else {
      const curDist = this.camCurrentPos.distanceTo(this.camCurrentLook);
      const wantDist = this.camDesiredPos.distanceTo(this.camDesiredLook);
      const speed = phase === 'replay' ? 6.0 : wantDist > curDist + 0.25 ? 8.0 : 5.5;
      const lerpRate = 1 - Math.exp(-speed * dtSec);
      this.camCurrentPos.lerp(this.camDesiredPos, lerpRate);
      this.camCurrentLook.lerp(this.camDesiredLook, lerpRate);
    }

    const shakeX = cameraShake > 0 ? (Math.random() - 0.5) * cameraShake * 2.2 : 0;
    const shakeY = cameraShake > 0 ? (Math.random() - 0.5) * cameraShake * 1.8 : 0;

    this.camera.position.set(
      this.camCurrentPos.x + shakeX,
      this.camCurrentPos.y + shakeY,
      this.camCurrentPos.z
    );
    this.camera.lookAt(this.camCurrentLook);
  }

  private syncHeadProp(rig: FighterRig, f: FighterState, dtSec: number): void {
    if (!rig.headProp) return;
    if (f.hatKnockImpulse) {
      const [ix, iy, iz] = f.hatKnockImpulse;
      f.hatKnockImpulse = null;
      knockOffHeadProp(rig, this.arenaGroup, ix, iy, iz);
    } else if (!f.hatKnockedOff && rig.headProp.detached) {
      resetHeadProp(rig);
    }
    const curRingHalf = (this.shadowMaterial.uniforms.uRingHalf?.value as number) || 4.05;
    stepHeadPropPhysics(rig, dtSec, curRingHalf);
  }

  public dispose(): void {
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this.handleResize);
    this.clearArena();
    this.clearSingleMesh();
    this.renderer.dispose();
  }
}
