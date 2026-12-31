/**
 * Sega Model 1 per-polygon material slot palettes (15 slots: (link >> 17) & 0x0f).
 * In Model 1 hardware, the polygon ROM stores material/color slot indices while the
 * V60/TGP display list binds the active RGB555 Color RAM palette (allowing 1P/2P color
 * swaps and Dural metallic chrome without duplicating geometry).
 */

export interface Model1PalettePreset {
  id: string;
  name: string;
  description: string;
  /** 16 RGB hex colors for material slots 0..15 */
  colors: number[];
  ambient: number;
  diffuse: number;
  specularBoost: number;
}

export const MODEL1_PALETTES: Model1PalettePreset[] = [
  {
    id: 'vf1-arcade',
    name: 'VF1 Classic Arcade',
    description: 'Model 1 風クラシック配色（肌・道着・帯・リング識別）',
    colors: [
      0xd8c39e, // 0: Stage / sand / wood floor
      0xe8b896, // 1: Primary skin / main body
      0xf2f2f5, // 2: White gi / cloth
      0x2f68c4, // 3: Arcade blue accent
      0x242834, // 4: Hair / dark belt / boots
      0xc93832, // 5: Red headband / sash / gloves
      0xd8a63a, // 6: Gold / brass trim
      0x3c8b58, // 7: Green ring / foliage
      0x7c8ca0, // 8: Steel / denim / slate
      0xb8a07a, // 9: Ring platform stone
      0x6e8599, // 10: Stage border
      0xc7b89c, // 11: Stage ring deck
      0xa3b7c9, // 12: Arena outer edge
      0x8f7a62, // 13: Wood / floor detail
      0x4e6b8a, // 14: Stage accent
      0xffffff, // 15: Highlight
    ],
    ambient: 0.28,
    diffuse: 0.82,
    specularBoost: 0.25,
  },
  {
    id: 'akira-1p',
    name: 'Akira 1P (白道着)',
    description: '結城晶 1P カラー（白道着・黒帯・赤鉢巻）',
    colors: [
      0xd6c7a8,
      0xefbe96,
      0xf4f5f8,
      0x2b55a8,
      0x1d1e24,
      0xd42c2c,
      0xe5b942,
      0x3a6499,
      0xf0f0f2,
      0xc5b293,
      0x8a95a6,
      0xdccbb0,
      0xa4b5c8,
      0x88745c,
      0x34495e,
      0xffffff,
    ],
    ambient: 0.30,
    diffuse: 0.80,
    specularBoost: 0.2,
  },
  {
    id: 'akira-2p',
    name: 'Akira 2P (青道着)',
    description: '2P ミラー対戦カラー（青道着・白帯）',
    colors: [
      0xc6cdd6,
      0xefbe96,
      0x2a58b8,
      0x1a397a,
      0x1f222a,
      0xe5a52a,
      0xf2f2f5,
      0x3d7a5c,
      0x3063c8,
      0x99a8b8,
      0x6c7c90,
      0xb8c4d2,
      0x8a9bb0,
      0x687686,
      0x264478,
      0xffffff,
    ],
    ambient: 0.30,
    diffuse: 0.80,
    specularBoost: 0.2,
  },
  {
    id: 'dural-chrome',
    name: 'Dural (金属鏡面)',
    description: 'デュラル風シルバー・高コントラスト金属シェーディング',
    colors: [
      0x6c7a8a,
      0x7c8c9e,
      0x90a0b2,
      0x586678,
      0x404c5c,
      0xa4b4c6,
      0x647486,
      0x4c5a6c,
      0x8494a6,
      0x546274,
      0x3c4858,
      0x6a788a,
      0x5c6a7c,
      0x465262,
      0x323d4c,
      0xdce6f2,
    ],
    ambient: 0.16,
    diffuse: 0.88,
    specularBoost: 0.72,
  },
  {
    id: 'dural-2p-chrome',
    name: 'Dural 2P (ライトクローム)',
    description: 'デュラル 2P ミラー対戦カラー（明るいライトシルバー金属シェーディング）',
    colors: [
      0xd8e4f2,
      0xe8f0fa,
      0xf4f8ff,
      0xc2d4e8,
      0x9cb2c8,
      0xffffff,
      0xd2e0ee,
      0xaec2d8,
      0xe0eaf5,
      0xb8cadc,
      0x8da4ba,
      0xd4e2f0,
      0xc6d6e8,
      0xa4b8ce,
      0x7e94aa,
      0xffffff,
    ],
    ambient: 0.30,
    diffuse: 0.78,
    specularBoost: 0.58,
  },
  {
    id: 'material-debug',
    name: 'Material Slot ID Debug',
    description: 'link[20:17] マテリアルスロット番号をビビッド色で可視化',
    colors: [
      0x94a3b8, // 0
      0x38bdf8, // 1
      0xf472b6, // 2
      0x4ade80, // 3
      0xfbbf24, // 4
      0xf87171, // 5
      0xa78bfa, // 6
      0x2dd4bf, // 7
      0xfb923c, // 8
      0xe879f9, // 9
      0x818cf8, // 10
      0x34d399, // 11
      0xfacc15, // 12
      0xfb7185, // 13
      0x60a5fa, // 14
      0xffffff, // 15
    ],
    ambient: 0.32,
    diffuse: 0.78,
    specularBoost: 0.15,
  },
];
