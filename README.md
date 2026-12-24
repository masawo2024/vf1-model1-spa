# Virtua Fighter 1 (Sega Model 1) — Browser SPA

An experimental browser-based Single Page Application (SPA) that decodes and runs **Sega Model 1 Virtua Fighter 1 (1993)** ROM assets (3D polygons, RGB555 color tables, NEC V60 skeletal motion tables, 43-channel AM2 animations, 68k YM3438 BGM sequences, and Yamaha MultiPCM SFX/voices) **100% client-side in WebGL2 / Web Audio**.

> **Important Notice**: This repository contains **NO copyrighted ROM files or game assets**. You must supply your own legally owned arcade ROM `.zip` archive once via drag-and-drop or the file picker. It is cached locally in your browser's **IndexedDB** so subsequent visits launch automatically without re-dragging (nothing is ever uploaded to any server; you can clear the saved cache anytime from the `ROM` tab).

## Controls (1P)
- **Move / Jump / Crouch**: `W A S D` or Arrow keys (double-tap `←`/`→` to Dash / Backstep)
- **Punch (P)**: `J` / `Z`
- **Kick (K)**: `K` / `X`
- **Guard (G)**: `L` / `C` (`↓+G` Low Guard)
- **Throw (P+G)**: `J+L` / `Z+C` / `U` / `Space`
- **Specials**: `P+K` (`I`), `K+G` (`O`), `←+P`, `→+P`, `←+K`, `→+K`, `→→+P`
- **Down Attack**: `↑+P` (Pounce) / `↓+P` when opponent is knocked down

## Development
```bash
npm install
npm run dev
```
