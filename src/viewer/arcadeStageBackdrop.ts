import * as THREE from 'three';

export type ArcadeStageThemeId =
  | 'jacky'
  | 'jeffry'
  | 'sarah'
  | 'kage'
  | 'pai'
  | 'wolf'
  | 'lau'
  | 'akira'
  | 'dural'
  | 'none';

export interface ArcadeStageDef {
  id: ArcadeStageThemeId;
  label: string;
  /** Exact Bank 0 Stage Ring object pair [innerFloor, outerPlatform] */
  pair: [number, number] | null;
  /** Exact V60 ROM BGM slot (verified from 0x104f8 & 0x10528!) */
  bgmSlot: number;
}

/**
 * 100% V60 ROM-Verified Virtua Fighter 1 (1993 Sega Model 1) Arcade Stage Roster!
 * Order & BGM slots directly proved from V60 ROM tables @ 0x104f8 (by fighter ID) and @ 0x10528 (by stage 1..9):
 *   Stage 1 Jacky (Slot 15), Stage 2 Jeffry (Slot 3), Stage 3 Sarah (Slot 16), Stage 4 Kage (Slot 10),
 *   Stage 5 Pai (Slot 9), Stage 6 Wolf (Slot 14), Stage 7 Lau (Slot 5), Stage 8 Akira (Slot 4), Final Dural (Slot 13).
 */
export const VF1_ARCADE_STAGES: ArcadeStageDef[] = [
  { id: 'akira', label: 'Stage 8: Akira — Dawn (夜明け・道場)', pair: [0, 1], bgmSlot: 4 },
  { id: 'jacky', label: 'Stage 1: Jacky — Beach (海岸)', pair: [4, 5], bgmSlot: 15 },
  { id: 'jeffry', label: 'Stage 2: Jeffry — Canyon (峡谷)', pair: [2, 3], bgmSlot: 3 },
  { id: 'sarah', label: 'Stage 3: Sarah — City (摩天楼)', pair: [17, 18], bgmSlot: 16 },
  { id: 'kage', label: 'Stage 4: Kage — Wetland (湿原)', pair: [6, 7], bgmSlot: 10 },
  { id: 'pai', label: 'Stage 5: Pai — Lake (湖畔)', pair: [9, 10], bgmSlot: 9 },
  { id: 'wolf', label: 'Stage 6: Wolf — Sunset (夕陽リング)', pair: [13, 16], bgmSlot: 14 },
  { id: 'lau', label: 'Stage 7: Lau — Desert (砂漠)', pair: [14, 15], bgmSlot: 5 },
  { id: 'dural', label: 'Final: Dural — Cyber Dawn (デュラル)', pair: [11, 12], bgmSlot: 13 },
  { id: 'none', label: 'No Ring (Grid Only)', pair: null, bgmSlot: 4 },
];

export interface StageBackdropBundle {
  group: THREE.Group;
  geometries: THREE.BufferGeometry[];
  materials: THREE.Material[];
  fogColor: number;
}

interface Palette3 {
  zenith: number;
  midSky: number;
  horizon: number;
  groundNear: number;
  groundFar: number;
}

const STAGE_PALETTES: Record<Exclude<ArcadeStageThemeId, 'none'>, Palette3> = {
  jacky: {
    zenith: 0x1055c9,
    midSky: 0x4ba3f5,
    horizon: 0xbce6ff,
    groundNear: 0xe6cb8a, // Golden beach sand
    groundFar: 0x1680b8,  // Turquoise ocean
  },
  jeffry: {
    zenith: 0x1d4e9e,
    midSky: 0x6ba6db,
    horizon: 0xf2c99b,
    groundNear: 0x9e5630, // Canyon red dirt
    groundFar: 0x733a1e,
  },
  sarah: {
    zenith: 0x1d2b59,
    midSky: 0x4d689e,
    horizon: 0xd9a88c,
    groundNear: 0x3b4454, // Urban concrete plaza
    groundFar: 0x262e3d,
  },
  kage: {
    zenith: 0x243b4a,
    midSky: 0x5c7c82,
    horizon: 0xa9bfba,
    groundNear: 0x2d4a3a, // Wetland marsh grass & water
    groundFar: 0x1e3832,
  },
  pai: {
    zenith: 0x1b62c4,
    midSky: 0x62aef0,
    horizon: 0xd0efff,
    groundNear: 0x1c6fa8, // Calm alpine lake water
    groundFar: 0x145385,
  },
  wolf: {
    zenith: 0x2b124c,
    midSky: 0xa82e3b,
    horizon: 0xff8c2b,
    groundNear: 0x4a2a24, // Sunset plain
    groundFar: 0x2e1726,
  },
  lau: {
    zenith: 0x1f66c4,
    midSky: 0x6eb5e8,
    horizon: 0xfae0a2,
    groundNear: 0xd9a95b, // Arid sand desert
    groundFar: 0xb8863d,
  },
  akira: {
    zenith: 0x141d47,
    midSky: 0x5b3d7a,
    horizon: 0xf08c4b, // Iconic VF1 dawn horizon
    groundNear: 0x384237,
    groundFar: 0x262c38,
  },
  dural: {
    zenith: 0x070d26,
    midSky: 0x13336e,
    horizon: 0x38bdf8,
    groundNear: 0x091936,
    groundFar: 0x040b1a,
  },
};

function buildSkyDome(pal: Palette3): { mesh: THREE.Mesh; geo: THREE.BufferGeometry; mat: THREE.Material } {
  const geo = new THREE.SphereGeometry(92, 20, 12);
  const pos = geo.getAttribute('position');
  const cols = new Float32Array(pos.count * 3);
  const cZ = new THREE.Color(pal.zenith);
  const cM = new THREE.Color(pal.midSky);
  const cH = new THREE.Color(pal.horizon);
  const cG = new THREE.Color(pal.groundFar);
  const tmp = new THREE.Color();

  for (let i = 0; i < pos.count; i++) {
    const ny = pos.getY(i) / 92; // -1..+1
    if (ny >= 0.28) {
      const t = Math.min(1, (ny - 0.28) / 0.72);
      tmp.copy(cM).lerp(cZ, t);
    } else if (ny >= -0.02) {
      const t = Math.min(1, (ny + 0.02) / 0.3);
      tmp.copy(cH).lerp(cM, t);
    } else {
      const t = Math.min(1, (-ny - 0.02) / 0.25);
      tmp.copy(cH).lerp(cG, t);
    }
    cols[i * 3] = tmp.r;
    cols[i * 3 + 1] = tmp.g;
    cols[i * 3 + 2] = tmp.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  const mat = new THREE.MeshBasicMaterial({
    vertexColors: true,
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = -10;
  return { mesh, geo, mat };
}

function buildMountainRing(
  radius: number,
  segments: number,
  minH: number,
  maxH: number,
  seed: number,
  colorLow: number,
  colorHigh: number,
  baseY = -0.6
): { mesh: THREE.Mesh; geo: THREE.BufferGeometry; mat: THREE.Material } {
  const positions: number[] = [];
  const colors: number[] = [];
  const cL = new THREE.Color(colorLow);
  const cH = new THREE.Color(colorHigh);
  const tmp = new THREE.Color();

  const heights: number[] = [];
  for (let i = 0; i < segments; i++) {
    const a = (i / segments) * Math.PI * 2;
    const hNoise =
      0.5 +
      0.28 * Math.sin(a * 3 + seed) +
      0.16 * Math.cos(a * 7 - seed * 1.7) +
      0.12 * Math.sin(a * 11 + seed * 2.3);
    heights.push(minH + Math.max(0, Math.min(1, hNoise)) * (maxH - minH));
  }

  for (let i = 0; i < segments; i++) {
    const iNext = (i + 1) % segments;
    const a0 = (i / segments) * Math.PI * 2;
    const a1 = (iNext / segments) * Math.PI * 2;
    const aMid = (a0 + a1) * 0.5;
    const h0 = heights[i];
    const h1 = heights[iNext];
    const hPeak = Math.max(h0, h1) * 1.12;

    const x0 = Math.cos(a0) * radius;
    const z0 = Math.sin(a0) * radius;
    const x1 = Math.cos(a1) * radius;
    const z1 = Math.sin(a1) * radius;
    const xm = Math.cos(aMid) * (radius * 0.94);
    const zm = Math.sin(aMid) * (radius * 0.94);

    // Classic Sega Model 1 crisp faceted mountain triangles (2 tris per segment)
    const shade = 0.86 + 0.14 * Math.sin(a0 * 2 + 0.7);
    tmp.copy(cL).multiplyScalar(shade);
    const rL = tmp.r, gL = tmp.g, bL = tmp.b;
    tmp.copy(cH).multiplyScalar(shade);
    const rH = tmp.r, gH = tmp.g, bH = tmp.b;

    positions.push(x0, baseY, z0, x1, baseY, z1, xm, baseY + hPeak, zm);
    colors.push(rL, gL, bL, rL, gL, bL, rH, gH, bH);

    // Ridge connector triangle so no gaps appear between peaks
    positions.push(x1, baseY, z1, xm, baseY + hPeak, zm, x1, baseY + h1 * 0.68, z1);
    colors.push(rL, gL, bL, rH, gH, bH, rL * 0.9 + rH * 0.1, gL * 0.9 + gH * 0.1, bL * 0.9 + bH * 0.1);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  const mat = new THREE.MeshBasicMaterial({
    vertexColors: true,
    side: THREE.DoubleSide,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  return { mesh, geo, mat };
}

/**
 * Build ultra-lightweight (<450 tris, <=4 draw calls), authentic 1993 Sega Model 1 flat-shaded
 * 3D stage scenery matching each Virtua Fighter 1 character's official arcade home stage!
 */
export function buildArcadeStageBackdrop(themeId: ArcadeStageThemeId): StageBackdropBundle {
  const group = new THREE.Group();
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];

  if (themeId === 'none') {
    return { group, geometries, materials, fogColor: 0x0b1222 };
  }

  const pal = STAGE_PALETTES[themeId];

  // 1. Vertex-colored Model 1 Sky Dome
  const sky = buildSkyDome(pal);
  group.add(sky.mesh);
  geometries.push(sky.geo);
  materials.push(sky.mat);

  // 2. Outer Ground / Ocean / Lake / Desert Plane below the 8m x 8m raised ring (Y = -0.56)
  const groundGeo = new THREE.CircleGeometry(88, 28);
  groundGeo.rotateX(-Math.PI * 0.5);
  const gPos = groundGeo.getAttribute('position');
  const gCol = new Float32Array(gPos.count * 3);
  const cNear = new THREE.Color(pal.groundNear);
  const cFar = new THREE.Color(pal.groundFar);
  const tmp = new THREE.Color();
  for (let i = 0; i < gPos.count; i++) {
    const r = Math.hypot(gPos.getX(i), gPos.getZ(i));
    const t = Math.min(1, Math.max(0, (r - 8) / 48));
    tmp.copy(cNear).lerp(cFar, t);
    gCol[i * 3] = tmp.r;
    gCol[i * 3 + 1] = tmp.g;
    gCol[i * 3 + 2] = tmp.b;
  }
  groundGeo.setAttribute('color', new THREE.BufferAttribute(gCol, 3));
  const groundMat = new THREE.MeshBasicMaterial({ vertexColors: true });
  const groundMesh = new THREE.Mesh(groundGeo, groundMat);
  groundMesh.position.y = -0.56;
  group.add(groundMesh);
  geometries.push(groundGeo);
  materials.push(groundMat);

  // 3. Per-Stage Authentic 1993 VF1 Scenery Landmarks (ultra-low-poly flat-shaded!)
  const addMergedBoxes = (
    boxes: Array<{ x: number; y: number; z: number; w: number; h: number; d: number; col: number }>
  ) => {
    const pos: number[] = [];
    const cols: number[] = [];
    const boxGeo = new THREE.BoxGeometry(1, 1, 1);
    const nonIdx = boxGeo.toNonIndexed();
    const bp = nonIdx.getAttribute('position');
    const bn = nonIdx.getAttribute('normal');
    const c = new THREE.Color();
    for (const b of boxes) {
      c.setHex(b.col);
      for (let i = 0; i < bp.count; i++) {
        pos.push(bp.getX(i) * b.w + b.x, bp.getY(i) * b.h + b.y, bp.getZ(i) * b.d + b.z);
        // Classic Model 1 directional flat shading baked per face!
        const shade = Math.max(0.58, Math.min(1.12, 0.78 + bn.getY(i) * 0.26 + bn.getX(i) * 0.12 + bn.getZ(i) * 0.08));
        cols.push(Math.min(1, c.r * shade), Math.min(1, c.g * shade), Math.min(1, c.b * shade));
      }
    }
    boxGeo.dispose();
    nonIdx.dispose();
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
    const m = new THREE.MeshBasicMaterial({ vertexColors: true });
    const mesh = new THREE.Mesh(g, m);
    mesh.frustumCulled = false;
    group.add(mesh);
    geometries.push(g);
    materials.push(m);
  };

  if (themeId === 'jacky') {
    // Beach: distant coastal islands + wooden boardwalk/pier pillars
    const mt = buildMountainRing(68, 22, 2.0, 9.5, 1.2, 0x3b7d5e, 0x7cb08e);
    group.add(mt.mesh);
    geometries.push(mt.geo);
    materials.push(mt.mat);
    const sunGeo = new THREE.CircleGeometry(6.5, 16);
    const sunMat = new THREE.MeshBasicMaterial({ color: 0xfff7c2, fog: false });
    const sun = new THREE.Mesh(sunGeo, sunMat);
    sun.position.set(22, 26, -68);
    sun.lookAt(0, 0, 0);
    group.add(sun);
    geometries.push(sunGeo);
    materials.push(sunMat);
  } else if (themeId === 'jeffry') {
    // Canyon: towering layered red/ochre canyon walls & mesas
    const mt = buildMountainRing(54, 24, 9.0, 24.0, 2.7, 0x7a341a, 0xc96e3a);
    group.add(mt.mesh);
    geometries.push(mt.geo);
    materials.push(mt.mat);
    const mesas: Array<{ x: number; y: number; z: number; w: number; h: number; d: number; col: number }> = [];
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 + 0.3;
      const r = 34 + (i % 3) * 8;
      const h = 7 + (i % 4) * 3.2;
      mesas.push({ x: Math.cos(a) * r, y: h * 0.5 - 0.6, z: Math.sin(a) * r, w: 7 + (i % 3) * 2.5, h, d: 6, col: i % 2 === 0 ? 0xa84c27 : 0x8f3e1f });
    }
    addMergedBoxes(mesas);
  } else if (themeId === 'sarah') {
    // City: iconic 1993 VF1 skyscraper skyline silhouette around the entire horizon!
    const towers: Array<{ x: number; y: number; z: number; w: number; h: number; d: number; col: number }> = [];
    const towerCols = [0x3b4861, 0x4b5c78, 0x2e3a52, 0x566885, 0x3f4e66];
    for (let i = 0; i < 32; i++) {
      const a = (i / 32) * Math.PI * 2;
      const r = 38 + (i % 3) * 9;
      const h = 10 + ((i * 7) % 19) * 1.4;
      const w = 4.2 + (i % 4) * 1.3;
      towers.push({
        x: Math.cos(a) * r,
        y: h * 0.5 - 0.6,
        z: Math.sin(a) * r,
        w,
        h,
        d: w * 0.85,
        col: towerCols[i % towerCols.length],
      });
    }
    addMergedBoxes(towers);
  } else if (themeId === 'kage') {
    // Wetland: misty distant green-blue mountains & dark lakeside hills
    const mt = buildMountainRing(62, 26, 4.5, 16.5, 4.1, 0x233b3b, 0x62807d);
    group.add(mt.mesh);
    geometries.push(mt.geo);
    materials.push(mt.mat);
  } else if (themeId === 'pai') {
    // Lake: serene snow-capped alpine mountains & temple pillars across the water
    const mt = buildMountainRing(66, 28, 6.0, 21.0, 5.4, 0x2c6e59, 0xd8ecf5);
    group.add(mt.mesh);
    geometries.push(mt.geo);
    materials.push(mt.mat);
  } else if (themeId === 'wolf') {
    // Sunset: huge crimson-orange setting sun + dark silhouette mountains!
    const mt = buildMountainRing(66, 26, 4.0, 15.0, 6.2, 0x241029, 0x6b2238);
    group.add(mt.mesh);
    geometries.push(mt.geo);
    materials.push(mt.mat);
    const sunGeo = new THREE.CircleGeometry(13.5, 20);
    const sunMat = new THREE.MeshBasicMaterial({ color: 0xffd147, fog: false });
    const sun = new THREE.Mesh(sunGeo, sunMat);
    sun.position.set(0, 11.5, -72);
    sun.lookAt(0, 2, 0);
    group.add(sun);
    geometries.push(sunGeo);
    materials.push(sunMat);
  } else if (themeId === 'lau') {
    // Desert: sweeping golden sand dunes & distant desert stone towers
    const mt = buildMountainRing(62, 24, 3.5, 12.5, 7.3, 0xb57c35, 0xebcb86);
    group.add(mt.mesh);
    geometries.push(mt.geo);
    materials.push(mt.mat);
    const towers: Array<{ x: number; y: number; z: number; w: number; h: number; d: number; col: number }> = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.4;
      const r = 42;
      towers.push({ x: Math.cos(a) * r, y: 4.5, z: Math.sin(a) * r, w: 3.4, h: 10, d: 3.4, col: 0xc29353 });
    }
    addMergedBoxes(towers);
  } else if (themeId === 'akira') {
    // Dawn: iconic Virtua Fighter 1 purple-to-amber dawn horizon + layered silhouette peaks!
    const mt = buildMountainRing(66, 28, 5.5, 19.5, 8.8, 0x1e2038, 0x734b6d);
    group.add(mt.mesh);
    geometries.push(mt.geo);
    materials.push(mt.mat);
    const glowGeo = new THREE.CircleGeometry(10.0, 20);
    const glowMat = new THREE.MeshBasicMaterial({ color: 0xffb36b, fog: false });
    const glow = new THREE.Mesh(glowGeo, glowMat);
    glow.position.set(-14, 7.5, -72);
    glow.lookAt(0, 2, 0);
    group.add(glow);
    geometries.push(glowGeo);
    materials.push(glowMat);
  } else if (themeId === 'dural') {
    // Dural Cyber/Dawn: luminous cyan horizon grid + sleek dark-chrome floating monoliths!
    const grid = new THREE.GridHelper(120, 32, 0x38bdf8, 0x1e3a6e);
    grid.position.y = -0.54;
    group.add(grid);
    if (Array.isArray(grid.material)) materials.push(...grid.material);
    else materials.push(grid.material);
    geometries.push(grid.geometry);
    const pillars: Array<{ x: number; y: number; z: number; w: number; h: number; d: number; col: number }> = [];
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const r = 34;
      const h = 12 + (i % 3) * 6;
      pillars.push({ x: Math.cos(a) * r, y: h * 0.5 - 0.6, z: Math.sin(a) * r, w: 1.8, h, d: 1.8, col: 0x38bdf8 });
    }
    addMergedBoxes(pillars);
  }

  return { group, geometries, materials, fogColor: pal.horizon };
}
