/**
 * RUDRA.PORTFOLIO // 3D DIGITAL DEVELOPER LABORATORY
 * Procedural Texture Synthesizer (Runtime Canvas Generation)
 */

(function (global) {
  'use strict';

  const { cvs, normalFromHeight, mulberry32, fbm } = global.LabMath;

  /**
   * Radial soft glow disc
   */
  function texGlow(inner = 'rgba(0, 240, 255, 1)', outer = 'rgba(0, 110, 255, 0)') {
    const W = 256;
    const c = cvs(W, W);
    const ctx = c.getContext('2d');
    const rad = W * 0.5;
    const g = ctx.createRadialGradient(rad, rad, 0, rad, rad, rad);
    g.addColorStop(0.0, inner);
    g.addColorStop(0.25, inner);
    g.addColorStop(0.7, outer.replace(/,\s*0\s*\)$/, ', 0.15)'));
    g.addColorStop(1.0, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, W);
    return c;
  }

  /**
   * Particle wisp sprite
   */
  function texWisp() {
    const W = 64;
    const c = cvs(W, W);
    const ctx = c.getContext('2d');
    const rad = W * 0.5;
    const g = ctx.createRadialGradient(rad, rad, 0, rad, rad, rad);
    g.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
    g.addColorStop(0.18, 'rgba(0, 240, 255, 0.95)');
    g.addColorStop(0.55, 'rgba(34, 211, 238, 0.35)');
    g.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, W);
    return c;
  }

  /**
   * Cyber Circuit Grid Platform (Diffuse, Normal & Roughness)
   */
  function texCircuitGrid() {
    const W = 1024;
    const c = cvs(W, W);
    const ctx = c.getContext('2d');

    // Base dark cyber plate
    ctx.fillStyle = '#060a0f';
    ctx.fillRect(0, 0, W, W);

    // Subtle noise grain
    const rnd = mulberry32(101);
    const id = ctx.getImageData(0, 0, W, W);
    const d = id.data;
    for (let i = 0; i < d.length; i += 4) {
      const n = (rnd() - 0.5) * 8;
      d[i] = Math.max(0, Math.min(255, d[i] + n));
      d[i + 1] = Math.max(0, Math.min(255, d[i + 1] + n + 1));
      d[i + 2] = Math.max(0, Math.min(255, d[i + 2] + n + 2));
    }
    ctx.putImageData(id, 0, 0);

    // Circuit grid lines & conduits
    const gridSize = 64;
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(0, 240, 255, 0.12)';
    for (let x = 0; x <= W; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, W);
      ctx.stroke();
    }
    for (let y = 0; y <= W; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }

    // Bus lines & micro-chips
    ctx.strokeStyle = 'rgba(0, 240, 255, 0.28)';
    ctx.fillStyle = 'rgba(0, 240, 255, 0.45)';
    for (let i = 0; i < 24; i++) {
      const gx = Math.floor(rnd() * (W / gridSize)) * gridSize;
      const gy = Math.floor(rnd() * (W / gridSize)) * gridSize;
      ctx.beginPath();
      ctx.arc(gx, gy, 2.5, 0, Math.PI * 2);
      ctx.fill();

      // Trace line
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      const dir = rnd() > 0.5;
      const len = (Math.floor(rnd() * 3) + 1) * gridSize;
      if (dir) {
        ctx.lineTo(gx + len, gy);
        ctx.lineTo(gx + len, gy + gridSize);
      } else {
        ctx.lineTo(gx, gy + len);
        ctx.lineTo(gx + gridSize, gy + len);
      }
      ctx.stroke();
    }

    // Secondary violet circuit pathways
    ctx.strokeStyle = 'rgba(168, 85, 247, 0.22)';
    ctx.fillStyle = 'rgba(168, 85, 247, 0.38)';
    for (let i = 0; i < 16; i++) {
      const gx = Math.floor(rnd() * (W / gridSize)) * gridSize;
      const gy = Math.floor(rnd() * (W / gridSize)) * gridSize;
      ctx.fillRect(gx - 3, gy - 3, 6, 6);
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.lineTo(gx + gridSize, gy);
      ctx.lineTo(gx + gridSize * 1.5, gy + gridSize * 0.5);
      ctx.stroke();
    }

    // Heightmap for normal map
    const hc = cvs(W, W);
    const hx = hc.getContext('2d');
    hx.fillStyle = '#808080';
    hx.fillRect(0, 0, W, W);
    hx.drawImage(c, 0, 0);

    const normal = normalFromHeight(hc, 2.0);

    return {
      map: c,
      normal: normal,
      roughness: 0.25,
      metalness: 0.85
    };
  }

  /**
   * Biometric Face Scanner HUD Reticle
   */
  function texScanlineHUD() {
    const W = 512;
    const c = cvs(W, W);
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, W, W);

    const cx = W / 2;
    const cy = W / 2;

    // Outer bracket ring
    ctx.strokeStyle = 'rgba(0, 240, 255, 0.4)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(cx, cy, 210, 0.1, Math.PI * 0.45);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, 210, Math.PI * 0.55, Math.PI * 0.95);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, 210, Math.PI * 1.05, Math.PI * 1.45);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, 210, Math.PI * 1.55, Math.PI * 1.95);
    ctx.stroke();

    // Corner brackets
    const bSize = 40;
    const pad = 30;
    ctx.strokeStyle = '#00f0ff';
    ctx.lineWidth = 2.5;

    // Top Left
    ctx.beginPath();
    ctx.moveTo(pad, pad + bSize);
    ctx.lineTo(pad, pad);
    ctx.lineTo(pad + bSize, pad);
    ctx.stroke();

    // Top Right
    ctx.beginPath();
    ctx.moveTo(W - pad - bSize, pad);
    ctx.lineTo(W - pad, pad);
    ctx.lineTo(W - pad, pad + bSize);
    ctx.stroke();

    // Bottom Left
    ctx.beginPath();
    ctx.moveTo(pad, W - pad - bSize);
    ctx.lineTo(pad, W - pad);
    ctx.lineTo(pad + bSize, W - pad);
    ctx.stroke();

    // Bottom Right
    ctx.beginPath();
    ctx.moveTo(W - pad - bSize, W - pad);
    ctx.lineTo(W - pad, W - pad);
    ctx.lineTo(W - pad, W - pad - bSize);
    ctx.stroke();

    // Crosshairs
    ctx.strokeStyle = 'rgba(0, 240, 255, 0.35)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx - 30, cy);
    ctx.lineTo(cx + 30, cy);
    ctx.moveTo(cx, cy - 30);
    ctx.lineTo(cx, cy + 30);
    ctx.stroke();

    // Micro telemetry text
    ctx.fillStyle = 'rgba(0, 240, 255, 0.8)';
    ctx.font = '10px "JetBrains Mono", monospace';
    ctx.fillText('BIOMETRIC_SYS.ENGAGED', pad + 5, pad + 20);
    ctx.fillText('TARGET_CONF: 99.4%', pad + 5, W - pad - 12);
    ctx.fillText('CV2.HAAR_FACE', W - pad - 120, pad + 20);

    return c;
  }

  /**
   * Holographic Reactor Gyro Ring Texture
   */
  function texReactorRing() {
    const W = 512;
    const c = cvs(W, W);
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, W, W);

    const cx = W / 2;
    const cy = W / 2;

    // Concentric glyph ticks
    ctx.strokeStyle = 'rgba(0, 240, 255, 0.65)';
    ctx.lineWidth = 2;

    for (let r = 160; r <= 230; r += 24) {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Radial notches
    const numTicks = 48;
    for (let i = 0; i < numTicks; i++) {
      const angle = (i / numTicks) * Math.PI * 2;
      const isMajor = i % 4 === 0;
      const r1 = isMajor ? 150 : 165;
      const r2 = 230;
      ctx.strokeStyle = isMajor ? '#00f0ff' : 'rgba(0, 240, 255, 0.3)';
      ctx.lineWidth = isMajor ? 2.5 : 1;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(angle) * r1, cy + Math.sin(angle) * r1);
      ctx.lineTo(cx + Math.cos(angle) * r2, cy + Math.sin(angle) * r2);
      ctx.stroke();
    }

    return c;
  }

  global.LabTextures = {
    texGlow,
    texWisp,
    texCircuitGrid,
    texScanlineHUD,
    texReactorRing
  };
})(window);
