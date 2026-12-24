import * as THREE from 'three';

export type Model1ShadingMode = 'model1-rgb555' | 'flat-24bit' | 'normals';

/**
 * Sega Model 1 Hardware-Authentic Flat Shading Material:
 * - Evaluates directional lighting from the ROM's precomputed per-polygon face normal
 * - In 'model1-rgb555' mode: quantizes shading intensity to 32 steps (5-bit LUT)
 *   and quantizes final RGB channels to 5-bit RGB555, reproducing the unmistakable
 *   1993 Sega Model 1 hardware palette-band aesthetic.
 */
export function createModel1ShaderMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uLightDir: { value: new THREE.Vector3(0.45, 0.78, 0.43).normalize() },
      uAmbient: { value: 0.28 },
      uDiffuse: { value: 0.82 },
      uSpecularBoost: { value: 0.25 },
      uMode: { value: 0 }, // 0 = model1-rgb555, 1 = flat-24bit, 2 = normals
    },
    vertexShader: /* glsl */ `
      attribute vec3 color;
      attribute vec2 aM1Flags;

      varying vec3 vWorldNormal;
      varying vec3 vViewDir;
      varying vec3 vColor;
      varying vec2 vFlags;

      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        vViewDir = normalize(cameraPosition - worldPos.xyz);
        vColor = color;
        vFlags = aM1Flags;
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uLightDir;
      uniform float uAmbient;
      uniform float uDiffuse;
      uniform float uSpecularBoost;
      uniform int uMode;

      varying vec3 vWorldNormal;
      varying vec3 vViewDir;
      varying vec3 vColor;
      varying vec2 vFlags;

      void main() {
        vec3 n = normalize(vWorldNormal);
        // Flip normal for backfaces when double-sided rendering is enabled
        if (!gl_FrontFacing) {
          n = -n;
        }

        if (uMode == 2) {
          gl_FragColor = vec4(n * 0.5 + 0.5, 1.0);
          return;
        }

        vec3 l = normalize(uLightDir);
        vec3 v = normalize(vViewDir);
        float ndotl = max(dot(n, l), 0.0);

        // Model 1 Metallic Chrome path (hardware bit 18 / attr 0x105 — Dural!)
        // Reproduces faceted liquid-silver reflection without blowing out to flat white.
        if (vFlags.y > 0.5) {
          vec3 ref = reflect(-v, n);
          float h = clamp(ref.y, -1.0, 1.0);
          // Multi-band arcade chrome environment reflection: cool sky, crisp dark horizon, warm ring bounce
          vec3 skyCol = vec3(0.76, 0.86, 0.98);
          vec3 horizonCol = vec3(0.24, 0.29, 0.38);
          vec3 groundCol = vec3(0.56, 0.52, 0.48);
          vec3 envCol = h >= 0.0
            ? mix(horizonCol, skyCol, pow(h, 0.55))
            : mix(horizonCol, groundCol, pow(-h, 0.65));

          float keyDiff = 0.30 + ndotl * 0.42 + max(dot(n, normalize(vec3(-l.x, 0.35, -l.z))), 0.0) * 0.20;
          vec3 halfVec = normalize(l + v);
          float spec = pow(max(dot(n, halfVec), 0.0), 30.0) * 0.52;
          float fresnel = pow(1.0 - max(dot(n, v), 0.0), 2.5) * 0.22;

          vec3 chromeRgb = clamp(vColor * (envCol * 0.72 + vec3(keyDiff * 0.38)) + vec3(spec + fresnel), 0.0, 0.98);
          if (uMode == 0) {
            chromeRgb = floor(chromeRgb * 31.0 + 0.5) / 31.0;
          }
          gl_FragColor = vec4(chromeRgb, 1.0);
          return;
        }

        // Standard Sega Model 1 flat shading + subtle opposite fill light
        float backFill = max(dot(n, normalize(vec3(-l.x, 0.25, -l.z))), 0.0) * 0.16;
        float intensity = clamp(uAmbient + ndotl * uDiffuse + backFill, 0.0, 1.08);

        vec3 halfVec = normalize(l + v);
        float specPow = mix(16.0, 28.0, vFlags.x);
        float specAmt = pow(max(dot(n, halfVec), 0.0), specPow) * (uSpecularBoost * 0.55 + vFlags.x * 0.30);

        if (uMode == 0) {
          // Sega Model 1 5-bit shading LUT quantization (32 intensity bands)
          intensity = floor(intensity * 31.0 + 0.5) / 31.0;
          specAmt = floor(specAmt * 15.0 + 0.5) / 15.0;
        }

        vec3 rgb = clamp(vColor * intensity + vec3(specAmt), 0.0, 1.0);

        if (uMode == 0) {
          // Sega Model 1 RGB555 output quantization (5 bits per channel = 32 levels)
          rgb = floor(rgb * 31.0 + 0.5) / 31.0;
        }

        gl_FragColor = vec4(rgb, 1.0);
      }
    `,
    side: THREE.FrontSide,
  });
}

/**
 * Authentic Sega Model 1 Projected Planar Shadow Material:
 * Projects every vertex onto the ground plane Y = uPlaneY along uLightDir
 * in a single ultra-cheap pass (no shadow-map FBO overhead on mobile GPUs).
 */
export function createPlanarShadowMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uLightDir: { value: new THREE.Vector3(0.45, 0.78, 0.43).normalize() },
      uPlaneY: { value: 0.0 },
      uShadowAlpha: { value: 0.38 },
    },
    vertexShader: /* glsl */ `
      uniform vec3 uLightDir;
      uniform float uPlaneY;

      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vec3 l = normalize(uLightDir);
        float denom = max(l.y, 0.22);
        float t = (worldPos.y - uPlaneY) / denom;
        vec3 projected = vec3(
          worldPos.x - l.x * t,
          uPlaneY + 0.0005,
          worldPos.z - l.z * t
        );
        gl_Position = projectionMatrix * viewMatrix * vec4(projected, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uShadowAlpha;
      void main() {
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
