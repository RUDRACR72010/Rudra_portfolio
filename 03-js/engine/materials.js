/**
 * RUDRA.PORTFOLIO // 3D DIGITAL DEVELOPER LABORATORY
 * Materials & Texture Binding Engine
 */

(function (global) {
  'use strict';

  function tx(canvasEl, o = {}) {
    const t = new THREE.CanvasTexture(canvasEl);
    t.wrapS = t.wrapT = o.wrap || THREE.ClampToEdgeWrapping;
    if (o.repeat) t.repeat.set(o.repeat[0], o.repeat[1]);
    if (o.aniso) t.anisotropy = Math.min(o.aniso, 8);
    t.generateMipmaps = o.mipmaps !== undefined ? o.mipmaps : true;
    t.minFilter = o.minFilter || THREE.LinearMipmapLinearFilter;
    t.magFilter = o.magFilter || THREE.LinearFilter;
    t.needsUpdate = true;
    return t;
  }

  function surface(t, rep = [1, 1], o = {}) {
    const wrap = THREE.RepeatWrapping;
    const aniso = o.aniso || 8;
    const m = new THREE.MeshStandardMaterial({
      map: tx(t.map, { wrap, repeat: rep, aniso }),
      normalMap: tx(t.normal, { wrap, repeat: rep, aniso }),
      normalScale: new THREE.Vector2(o.normal !== undefined ? o.normal : 0.8, o.normal !== undefined ? o.normal : 0.8),
      color: o.color !== undefined ? o.color : 0xffffff,
      roughness: o.roughness !== undefined ? o.roughness : (t.roughness || 0.4),
      metalness: o.metalness !== undefined ? o.metalness : (t.metalness || 0.8)
    });
    return m;
  }

  function createWireframeMat(color = 0x00f0ff, opacity = 0.4) {
    return new THREE.MeshBasicMaterial({
      color: color,
      wireframe: true,
      transparent: true,
      opacity: opacity,
      blending: THREE.AdditiveBlending
    });
  }

  function createGlowMat(texture, color = 0x00f0ff, opacity = 0.8) {
    return new THREE.MeshBasicMaterial({
      map: texture,
      color: color,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      opacity: opacity
    });
  }

  global.LabMaterials = {
    tx,
    surface,
    createWireframeMat,
    createGlowMat
  };
})(window);
