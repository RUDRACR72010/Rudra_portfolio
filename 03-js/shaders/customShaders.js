/**
 * RUDRA.PORTFOLIO // 3D DIGITAL DEVELOPER LABORATORY
 * Custom Shaders (Post-Processing & Volumetric Hologram Effects)
 */

(function (global) {
  'use strict';

  const QUAD_VS = `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = vec4(position.xy, 0.0, 1.0);
    }
  `;

  /**
   * Energy Reactor Plasma Core Shader
   * Custom volumetric noise pulsation with cyan/violet chromatic fringe
   */
  const ENERGY_CORE_VS = `
    varying vec3 vNormal;
    varying vec3 vViewPosition;
    varying vec2 vUv;
    void main() {
      vUv = uv;
      vNormal = normalize(normalMatrix * normal);
      vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
      vViewPosition = -mvPosition.xyz;
      gl_Position = projectionMatrix * mvPosition;
    }
  `;

  const ENERGY_CORE_FS = `
    uniform float uTime;
    uniform vec3 uColorCore;
    uniform vec3 uColorRim;
    varying vec3 vNormal;
    varying vec3 vViewPosition;
    varying vec2 vUv;

    void main() {
      vec3 normal = normalize(vNormal);
      vec3 viewDir = normalize(vViewPosition);

      // Fresnel rim lighting
      float fresnel = pow(1.0 - abs(dot(normal, viewDir)), 2.6);

      // Plasma pulsation
      float pulse = sin(uTime * 3.5 + vUv.y * 12.0) * 0.15 + 0.85;
      float rings = sin(vUv.x * 24.0 + uTime * 2.0) * 0.5 + 0.5;

      vec3 color = mix(uColorCore, uColorRim, fresnel * 0.8 + rings * 0.2);
      color *= pulse;

      float alpha = clamp(fresnel * 1.4 + 0.35, 0.0, 1.0);
      gl_FragColor = vec4(color, alpha);
    }
  `;

  /**
   * Biometric Laser Scan Plane Shader
   */
  const SCAN_LASER_VS = `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `;

  const SCAN_LASER_FS = `
    uniform float uTime;
    varying vec2 vUv;

    void main() {
      // Moving laser beam
      float scanPos = mod(uTime * 0.65, 1.0);
      float dist = abs(vUv.y - scanPos);
      float beam = smoothstep(0.08, 0.0, dist) * 1.5;
      beam += smoothstep(0.015, 0.0, dist) * 2.5;

      // Scanline grid
      float grid = step(0.92, fract(vUv.x * 30.0)) * 0.35;

      vec3 cyan = vec3(0.0, 0.94, 1.0);
      vec3 col = cyan * (beam + grid);

      float alpha = clamp(beam * 0.85 + grid * 0.2, 0.0, 0.9);
      gl_FragColor = vec4(col, alpha);
    }
  `;

  /**
   * Post-Processing High-Luminance Extraction Shader
   */
  const POST_BRIGHT_FS = `
    uniform sampler2D tS;
    uniform float uThr;
    uniform float uKnee;
    varying vec2 vUv;

    void main() {
      vec3 c = texture2D(tS, vUv).rgb;
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      float k = smoothstep(uThr, uThr + uKnee, l);
      gl_FragColor = vec4(c * k, 1.0);
    }
  `;

  /**
   * Post-Processing Separable Gaussian Blur
   */
  const POST_BLUR_FS = `
    uniform sampler2D tS;
    uniform vec2 uDir;
    varying vec2 vUv;

    void main() {
      vec3 c = texture2D(tS, vUv).rgb * 0.2270270270;
      c += texture2D(tS, vUv + uDir * 1.3846153846).rgb * 0.3162162162;
      c += texture2D(tS, vUv - uDir * 1.3846153846).rgb * 0.3162162162;
      c += texture2D(tS, vUv + uDir * 3.2307692308).rgb * 0.0702702703;
      c += texture2D(tS, vUv - uDir * 3.2307692308).rgb * 0.0702702703;
      gl_FragColor = vec4(c, 1.0);
    }
  `;

  /**
   * Post-Processing HDR Composite Shader (Kage Tone Mapping & Grain)
   */
  const POST_COMP_FS = `
    uniform sampler2D tS;
    uniform sampler2D tB;
    uniform vec2 uRes;
    uniform float uT, uBloom, uCA, uGrain, uVig, uExp, uFade, uSat;
    varying vec2 vUv;

    vec3 aces(vec3 x) {
      return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
    }

    void main() {
      vec2 d = vUv - 0.5;
      float r2 = dot(d, d);
      float ca = uCA * (0.30 + r2 * 2.6) * 0.0012;

      // Chromatic aberration
      vec3 c;
      c.r = texture2D(tS, vUv + d * ca).r;
      c.g = texture2D(tS, vUv).g;
      c.b = texture2D(tS, vUv - d * ca).b;

      // Additive bloom pyramid
      c += texture2D(tB, vUv).rgb * uBloom;
      c *= uExp;
      c = aces(c);

      // Saturation tuning
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c = mix(vec3(l), c, uSat);

      // Cyber grade: deep cyan in shadows, crisp white highlights
      c = mix(c, c * vec3(0.85, 1.05, 1.15), smoothstep(0.55, 0.0, l) * 0.65);
      c = mix(c, c * vec3(1.02, 1.0, 0.98), smoothstep(0.50, 1.0, l) * 0.2);

      // Vignette
      float v = smoothstep(1.22, 0.26, length(d * vec2(1.0, 0.94)) * 1.35);
      c *= mix(1.0, v, uVig);

      // Subtle dynamic film grain
      float g = fract(sin(dot(vUv * uRes + uT * 137.0, vec2(12.9898, 78.233))) * 43758.5453);
      c += (g - 0.5) * uGrain;

      c *= uFade;
      gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
    }
  `;

  global.LabShaders = {
    QUAD_VS,
    ENERGY_CORE_VS,
    ENERGY_CORE_FS,
    SCAN_LASER_VS,
    SCAN_LASER_FS,
    POST_BRIGHT_FS,
    POST_BLUR_FS,
    POST_COMP_FS
  };
})(window);
