/**
 * RUDRA.PORTFOLIO // 3D DIGITAL DEVELOPER LABORATORY
 * Math, Noise & Procedural Canvas Utilities (Kage Architecture)
 */

(function (global) {
  'use strict';

  const TAU = Math.PI * 2;

  function clamp(x, minVal, maxVal) {
    return Math.max(minVal, Math.min(maxVal, x));
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function smooth(edge0, edge1, x) {
    const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
    return t * t * (3 - 2 * t);
  }

  function smoothstep(minVal, maxVal, value) {
    const x = Math.max(0, Math.min(1, (value - minVal) / (maxVal - minVal)));
    return x * x * (3 - 2 * x);
  }

  /**
   * Mulberry32 Seeded Pseudo-Random Number Generator
   * Fast, reproducible 32-bit state generator
   */
  function mulberry32(seed) {
    let s = (seed | 0) + 0x6D2B79F5;
    return function () {
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      s = (s + 0x6D2B79F5) | 0;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /**
   * 2D Simplex Gradient Noise
   */
  const G2 = (3 - Math.sqrt(3)) / 6;
  const F2 = 0.5 * (Math.sqrt(3) - 1);
  const grad2 = [
    [1, 1], [-1, 1], [1, -1], [-1, -1],
    [1, 0], [-1, 0], [0, 1], [0, -1]
  ];
  const p = new Uint8Array(512);
  const rnd = mulberry32(42);
  for (let i = 0; i < 256; i++) p[i] = i;
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    const tmp = p[i];
    p[i] = p[j];
    p[j] = tmp;
  }
  for (let i = 0; i < 256; i++) p[256 + i] = p[i];

  function noise2D(xin, yin) {
    let n0, n1, n2;
    const s = (xin + yin) * F2;
    const i = Math.floor(xin + s);
    const j = Math.floor(yin + s);
    const t = (i + j) * G2;
    const X0 = i - t;
    const Y0 = j - t;
    const x0 = xin - X0;
    const y0 = yin - Y0;

    let i1, j1;
    if (x0 > y0) {
      i1 = 1;
      j1 = 0;
    } else {
      i1 = 0;
      j1 = 1;
    }

    const x1 = x0 - i1 + G2;
    const y1 = y0 - j1 + G2;
    const x2 = x0 - 1 + 2 * G2;
    const y2 = y0 - 1 + 2 * G2;

    const ii = i & 255;
    const jj = j & 255;

    let t0 = 0.5 - x0 * x0 - y0 * y0;
    if (t0 < 0) n0 = 0;
    else {
      t0 *= t0;
      const gi0 = p[ii + p[jj]] % 8;
      n0 = t0 * t0 * (grad2[gi0][0] * x0 + grad2[gi0][1] * y0);
    }

    let t1 = 0.5 - x1 * x1 - y1 * y1;
    if (t1 < 0) n1 = 0;
    else {
      t1 *= t1;
      const gi1 = p[ii + i1 + p[jj + j1]] % 8;
      n1 = t1 * t1 * (grad2[gi1][0] * x1 + grad2[gi1][1] * y1);
    }

    let t2 = 0.5 - x2 * x2 - y2 * y2;
    if (t2 < 0) n2 = 0;
    else {
      t2 *= t2;
      const gi2 = p[ii + 1 + p[jj + 1]] % 8;
      n2 = t2 * t2 * (grad2[gi2][0] * x2 + grad2[gi2][1] * y2);
    }

    return 70 * (n0 + n1 + n2);
  }

  function fbm(x, y, octaves = 4, lacunarity = 2.0, gain = 0.5) {
    let total = 0;
    let amplitude = 1.0;
    let frequency = 1.0;
    let maxValue = 0;
    for (let i = 0; i < octaves; i++) {
      total += noise2D(x * frequency, y * frequency) * amplitude;
      maxValue += amplitude;
      amplitude *= gain;
      frequency *= lacunarity;
    }
    return total / maxValue;
  }

  /**
   * Helper: create offscreen canvas
   */
  function cvs(w, h) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return c;
  }

  /**
   * Normal Map Generator from Canvas Heightmap (Sobel Filter)
   * Tangent-space normal map calculation
   */
  function normalFromHeight(hc, strength = 2.5) {
    const W = hc.width;
    const H = hc.height;
    const b = cvs(W, H);
    const bx = b.getContext('2d');
    bx.filter = 'blur(1.0px)';
    bx.drawImage(hc, 0, 0);
    bx.filter = 'none';

    const src = bx.getImageData(0, 0, W, H).data;
    const out = cvs(W, H);
    const ox = out.getContext('2d');
    const im = ox.createImageData(W, H);
    const d = im.data;

    const at = (x, y) => src[(((y + H) % H) * W + ((x + W) % W)) * 4] / 255;
    const s = strength;

    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const gx = (at(x + 1, y) - at(x - 1, y)) * s;
        const gy = (at(x, y + 1) - at(x, y - 1)) * s;
        let nx = -gx;
        let ny = gy;
        let nz = 1.0;
        const il = 1.0 / Math.hypot(nx, ny, nz);
        const i = (y * W + x) * 4;
        d[i] = (nx * il * 0.5 + 0.5) * 255;
        d[i + 1] = (ny * il * 0.5 + 0.5) * 255;
        d[i + 2] = (nz * il * 0.5 + 0.5) * 255;
        d[i + 3] = 255;
      }
    }
    ox.putImageData(im, 0, 0);
    return out;
  }

  global.LabMath = {
    TAU,
    clamp,
    lerp,
    smooth,
    smoothstep,
    mulberry32,
    noise2D,
    fbm,
    cvs,
    normalFromHeight
  };
})(window);
