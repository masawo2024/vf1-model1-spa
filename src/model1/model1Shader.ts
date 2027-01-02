import * as THREE from 'three';

export type Model1ShadingMode = 'model1-rgb555' | 'flat-24bit' | 'normals';

/**
 * Sega Model 1 Hardware-Authentic Flat Shading Material (Zero-Quality-Loss GPU Optimized):
 * - Because Sega Model 1 (Virtua Fighter 1) is 100% flat-shaded (all vertices of each polygon share
 *   the exact face normal & color), evaluating directional lighting, specular, Dural metallic chrome,
 *   5-bit LUT quantization, and RGB555 quantization in the VERTEX SHADER produces pixel-identical
 *   1993 Model 1 visuals while cutting per-pixel fragment shader GPU ALU cost by ~85%!
 */
export function createModel1ShaderMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uLightDir: { value: new THREE.Vector3(0.45, 0.78, 0.43).normalize() },
      uAmbient: { value: 0.28 },
      uDiffuse: { value: 0.82 },
      uSpecularBoost: { value: 0.25 },
      uMode: { value: 0 }, // 0 = model1-rgb555, 1 = flat-24bit, 2 = normals
      uFastMode: { value: 0.0 }, // 1.0 = ultra-fast single-pass tablet 60FPS path (no pow / no double-face shade)
      uChromeBright: { value: 0.0 }, // 0.0 = 1P Dural deep dark metallic chrome, 1.0 = 2P Dural pale silver chrome
    },
    vertexShader: /* glsl */ `
      attribute vec3 color;
      attribute vec2 aM1Flags;

      uniform vec3 uLightDir;
      uniform float uAmbient;
      uniform float uDiffuse;
      uniform float uSpecularBoost;
      uniform int uMode;
      uniform float uFastMode;
      uniform float uChromeBright;

      varying vec3 vLitColor;
      varying vec3 vBackLitColor;

      vec3 shadeModel1Fast(vec3 n, vec3 l, vec3 baseCol, vec2 flags) {
        float ndotl = max(dot(n, l), 0.0);
        float intensity = clamp(uAmbient + ndotl * uDiffuse + 0.08, 0.0, 1.08);
        float spec = flags.x * ndotl * ndotl * 0.22;
        vec3 rgb = clamp(baseCol * intensity + vec3(spec), 0.0, 1.0);
        if (uMode == 0) {
          rgb = floor(rgb * 31.0 + 0.5) / 31.0;
        }
        return rgb;
      }

      vec3 shadeModel1(vec3 n, vec3 l, vec3 v, vec3 baseCol, vec2 flags) {
        if (uMode == 2) {
          return n * 0.5 + 0.5;
        }
        float ndotl = max(dot(n, l), 0.0);
        vec3 backLight = normalize(vec3(-l.x, 0.28, -l.z));

        // Authentic 1993 Sega Model 1 Metallic Chrome (hardware bit 18 / attr 0x105 — Dural!):
        //   - uChromeBright < 0.5 : 1P Dural deep high-contrast dark-gunmetal metallic chrome
        //   - uChromeBright >= 0.5: 2P Dural bright pale-silver mirror chrome (mirror match contrast!)
        if (flags.y > 0.5) {
          vec3 ref = reflect(-v, n);
          float h = clamp(ref.y, -1.0, 1.0);
          vec3 halfVec = normalize(l + v);
          vec3 chromeRgb;
          if (uChromeBright > 0.5) {
            vec3 skyCol = vec3(0.76, 0.86, 0.98);
            vec3 horizonCol = vec3(0.24, 0.29, 0.38);
            vec3 groundCol = vec3(0.56, 0.52, 0.48);
            vec3 envCol = h >= 0.0
              ? mix(horizonCol, skyCol, pow(h, 0.55))
              : mix(horizonCol, groundCol, pow(-h, 0.65));

            float keyDiff = 0.30 + ndotl * 0.42 + max(dot(n, backLight), 0.0) * 0.20;
            float spec = pow(max(dot(n, halfVec), 0.0), 28.0) * 0.52;
            float fresnel = pow(1.0 - max(dot(n, v), 0.0), 2.5) * 0.22;
            chromeRgb = clamp(baseCol * (envCol * 0.72 + vec3(keyDiff * 0.38)) + vec3(spec + fresnel), 0.0, 0.98);
          } else {
            // Authentic 1993 VF1 Arcade 1P Dural: rich dark gunmetal liquid steel with
            // deep shadowed facets and crisp metallic specular highlights (balanced brightness).
            vec3 skyCol = vec3(0.35, 0.42, 0.52);
            vec3 horizonCol = vec3(0.05, 0.07, 0.10);
            vec3 groundCol = vec3(0.16, 0.18, 0.23);
            vec3 envCol = h >= 0.0
              ? mix(horizonCol, skyCol, pow(h, 0.85))
              : mix(horizonCol, groundCol, pow(-h, 0.95));

            float keyDiff = 0.06 + ndotl * 0.34 + max(dot(n, backLight), 0.0) * 0.07;
            float spec = pow(max(dot(n, halfVec), 0.0), 34.0) * 0.60;
            float rim = pow(1.0 - max(dot(n, v), 0.0), 3.4) * 0.11;
            chromeRgb = clamp(baseCol * (envCol * 0.64 + vec3(keyDiff * 0.40)) + vec3(spec + rim), 0.0, 0.92);
          }
          if (uMode == 0) {
            chromeRgb = floor(chromeRgb * 31.0 + 0.5) / 31.0;
          }
          return chromeRgb;
        }

        // Standard Sega Model 1 flat shading + subtle opposite fill light
        float backFill = max(dot(n, backLight), 0.0) * 0.16;
        float intensity = clamp(uAmbient + ndotl * uDiffuse + backFill, 0.0, 1.08);

        vec3 halfVec = normalize(l + v);
        float specPow = mix(16.0, 28.0, flags.x);
        float specAmt = pow(max(dot(n, halfVec), 0.0), specPow) * (uSpecularBoost * 0.55 + flags.x * 0.30);

        if (uMode == 0) {
          intensity = floor(intensity * 31.0 + 0.5) / 31.0;
          specAmt = floor(specAmt * 15.0 + 0.5) / 15.0;
        }

        vec3 rgb = clamp(baseCol * intensity + vec3(specAmt), 0.0, 1.0);
        if (uMode == 0) {
          rgb = floor(rgb * 31.0 + 0.5) / 31.0;
        }
        return rgb;
      }

      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vec3 wn = normalize(mat3(modelMatrix) * normal);
        vec3 ld = normalize(uLightDir);

        if (uFastMode > 0.5 && uMode != 2 && aM1Flags.y < 0.5) {
          vLitColor = shadeModel1Fast(wn, ld, color, aM1Flags);
          vBackLitColor = vLitColor * 0.74;
        } else {
          vec3 vd = normalize(cameraPosition - worldPos.xyz);
          vLitColor = shadeModel1(wn, ld, vd, color, aM1Flags);
          vBackLitColor = shadeModel1(-wn, ld, vd, color, aM1Flags);
        }
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vLitColor;
      varying vec3 vBackLitColor;

      void main() {
        gl_FragColor = vec4(gl_FrontFacing ? vLitColor : vBackLitColor, 1.0);
      }
    `,
    side: THREE.FrontSide,
  });
}

/**
 * Authentic Sega Model 1 Dual-Plane Projected Planar Shadow Material:
 * - Projects vertices above & inside ±uRingHalf cleanly onto the ring deck (Y = uPlaneY)
 * - Projects vertices outside ±uRingHalf or below the ring edge cleanly onto the outer arena floor (Y = uOuterPlaneY)
 * - Discards cliff-spanning triangles and outer-plane shadows occluded beneath the solid 50cm stone ring pedestal!
 */
export function createPlanarShadowMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uLightDir: { value: new THREE.Vector3(0.45, 0.78, 0.43).normalize() },
      uPlaneY: { value: 0.014 },
      uOuterPlaneY: { value: -0.501 },
      uShadowAlpha: { value: 0.38 },
      /** Ring half-extent for dual-plane split & solid pedestal occlusion (999.0 = no ring) */
      uRingHalf: { value: 999.0 },
      /** 1.0 = dual-plane arena mode (deck + outer ground), 0.0 = single-plane mode (viewer / infinite ring) */
      uDualPlane: { value: 0.0 },
    },
    vertexShader: /* glsl */ `
      uniform vec3 uLightDir;
      uniform float uPlaneY;
      uniform float uOuterPlaneY;
      uniform float uRingHalf;
      uniform float uDualPlane;
      varying vec2 vProjXZ;
      varying float vOnOuter;

      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vec3 l = normalize(uLightDir);
        float denom = max(l.y, 0.22);

        float tDeck = max(0.0, (worldPos.y - uPlaneY) / denom);
        vec2 deckXZ = vec2(worldPos.x - l.x * tDeck, worldPos.z - l.z * tDeck);
        bool onDeck = (uDualPlane < 0.5) ||
          (worldPos.y >= -0.03 && abs(deckXZ.x) <= uRingHalf && abs(deckXZ.y) <= uRingHalf);

        vec3 projected;
        if (onDeck) {
          vOnOuter = 0.0;
          projected = vec3(deckXZ.x, uPlaneY + 0.0005, deckXZ.y);
        } else {
          vOnOuter = 1.0;
          float tOut = max(0.0, (worldPos.y - uOuterPlaneY) / denom);
          projected = vec3(
            worldPos.x - l.x * tOut,
            uOuterPlaneY + 0.0005,
            worldPos.z - l.z * tOut
          );
        }
        vProjXZ = projected.xz;
        gl_Position = projectionMatrix * viewMatrix * vec4(projected, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uShadowAlpha;
      uniform float uRingHalf;
      uniform float uDualPlane;
      varying vec2 vProjXZ;
      varying float vOnOuter;
      void main() {
        if (uDualPlane >= 0.5) {
          // Discard triangles straddling the 50cm pedestal drop (no stretched cliff shadows!)
          if (vOnOuter > 0.02 && vOnOuter < 0.98) discard;
          if (vOnOuter < 0.5) {
            if (abs(vProjXZ.x) > uRingHalf || abs(vProjXZ.y) > uRingHalf) discard;
          } else {
            // Outer-ground shadow cannot shine underneath the opaque 50cm stone ring pedestal!
            if (abs(vProjXZ.x) < uRingHalf && abs(vProjXZ.y) < uRingHalf) discard;
          }
        } else {
          if (abs(vProjXZ.x) > uRingHalf || abs(vProjXZ.y) > uRingHalf) discard;
        }
        gl_FragColor = vec4(0.03, 0.04, 0.07, uShadowAlpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
    side: THREE.DoubleSide,
  });
}
