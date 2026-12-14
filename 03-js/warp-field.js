/* ==========================================================================
   THREEUI // WARP FIELD BACKGROUND (LETTER STORM VARIANT)
   Exact source port from @designcodeio/threeui warpFieldRenderer.ts (r128)
   ========================================================================== */

(function initWarpFieldBackground() {
  const host = document.getElementById("warp-field-bg");
  const canvas = document.getElementById("warp-field-canvas");
  if (!host || !canvas || typeof THREE === "undefined") return;

  const WARP_FIELD_VARIANTS = ["streaks", "letters", "keycaps", "hyperspace"];
  const WARP_FIELD_DEFAULTS = {
    variant: "streaks",
    speed: 15,
    streakOpacity: 0.6,
    tileOpacity: 0.9,
    fov: 75,
    brightness: 1,
    hue: 0,
    saturation: 1,
  };

  const OPTIONS = {
    variant: "letters",
    speed: 13.0,
    streakOpacity: 0.34,
    tileOpacity: 0.38,
    fov: 75,
    hue: 0,
    saturation: 0.90,
    brightness: 0.85,
  };

  const RECYCLE_Z = 200;
  const CAP_RECYCLE_Z = 110;
  const CAP_RESET_Z = -1200;
  const LETTER_RECYCLE_Z = 140;
  const LETTER_RESET_Z = -1300;
  const RESET_Z = -1800;
  const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  const SPEED_SCALE = { streaks: 1, letters: 0.5, keycaps: 0.7, hyperspace: 2.4 };
  const BACKGROUND = { streaks: 0x02040a, letters: 0x02040a, keycaps: 0x03070c, hyperspace: 0x01020a };

  function createStreakLayer(group, settings, opacity) {
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(settings.count * 6);
    const colors = new Float32Array(settings.count * 6);
    const palette = settings.palette.map((hex) => new THREE.Color(hex));
    for (let index = 0; index < settings.count; index += 1) {
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.random() * settings.radiusSpread + settings.radiusMin;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      const z = (Math.random() - 0.5) * 2000;
      const length = Math.random() * settings.lengthSpread + settings.lengthMin;
      positions[index * 6] = x;
      positions[index * 6 + 1] = y;
      positions[index * 6 + 2] = z;
      positions[index * 6 + 3] = x;
      positions[index * 6 + 4] = y;
      positions[index * 6 + 5] = z + length;
      const color = palette[Math.floor(Math.random() * palette.length)];
      colors[index * 6] = color.r; colors[index * 6 + 1] = color.g; colors[index * 6 + 2] = color.b;
      colors[index * 6 + 3] = color.r; colors[index * 6 + 4] = color.g; colors[index * 6 + 5] = color.b;
    }
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const material = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: opacity * settings.opacityScale,
      blending: THREE.AdditiveBlending,
    });
    const streaks = new THREE.LineSegments(geometry, material);
    group.add(streaks);
    const attribute = geometry.attributes.position;
    return {
      update(step) {
        for (let index = 0; index < settings.count; index += 1) {
          positions[index * 6 + 2] += step;
          positions[index * 6 + 5] += step;
          if (positions[index * 6 + 2] > RECYCLE_Z) {
            const length = positions[index * 6 + 5] - positions[index * 6 + 2];
            positions[index * 6 + 2] = RESET_Z;
            positions[index * 6 + 5] = RESET_Z + length;
          }
        }
        attribute.needsUpdate = true;
      },
      setOpacity(streakOpacity) {
        const scaled = streakOpacity * settings.opacityScale;
        if (material.opacity !== scaled) material.opacity = scaled;
      },
      dispose() {
        geometry.dispose();
        material.dispose();
      },
    };
  }

  function createTileLayer(group, opacity) {
    const geometry = new THREE.PlaneGeometry(8, 20);
    const template = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity, side: THREE.DoubleSide });
    const tiles = [];
    let lastOpacity = opacity;
    for (let index = 0; index < 40; index += 1) {
      const material = template.clone();
      material.color.setHex(Math.random() > 0.6 ? 0xa7f3d0 : Math.random() > 0.5 ? 0xd1fae5 : 0xffffff);
      const mesh = new THREE.Mesh(geometry, material);
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.random() * 400 + 100;
      mesh.position.x = Math.cos(angle) * radius;
      mesh.position.y = Math.sin(angle) * radius;
      mesh.position.z = (Math.random() - 0.5) * 2000;
      mesh.lookAt(0, 0, mesh.position.z + 100);
      const scale = Math.random() * 1.5 + 0.5;
      mesh.scale.set(scale, scale, scale);
      group.add(mesh);
      tiles.push(mesh);
    }
    return {
      update(step) {
        tiles.forEach((tile) => {
          tile.position.z += step;
          if (tile.position.z > RECYCLE_Z) tile.position.z = RESET_Z;
        });
      },
      setOpacity(_streakOpacity, tileOpacity) {
        if (lastOpacity === tileOpacity) return;
        tiles.forEach((tile) => { tile.material.opacity = tileOpacity; });
        lastOpacity = tileOpacity;
      },
      dispose() {
        geometry.dispose();
        template.dispose();
        tiles.forEach((tile) => tile.material.dispose());
      },
    };
  }

  function createGlyphAtlas(color) {
    const columns = 6;
    const rows = 6;
    const cell = 128;
    const atlasCanvas = document.createElement("canvas");
    atlasCanvas.width = columns * cell;
    atlasCanvas.height = rows * cell;
    const context = atlasCanvas.getContext("2d");
    if (context) {
      context.fillStyle = color;
      context.font = `700 ${Math.round(cell * 0.68)}px ui-monospace, "SF Mono", Menlo, Consolas, monospace`;
      context.textAlign = "center";
      context.textBaseline = "middle";
      GLYPHS.split("").forEach((glyph, index) => {
        const column = index % columns;
        const row = Math.floor(index / columns);
        context.fillText(glyph, column * cell + cell / 2, row * cell + cell * 0.54);
      });
    }
    const texture = new THREE.CanvasTexture(atlasCanvas);
    texture.minFilter = THREE.LinearFilter;
    return { texture, columns, rows };
  }

  function createGlyphGeometries(atlas) {
    return GLYPHS.split("").map((_, index) => {
      const geometry = new THREE.PlaneGeometry(1, 1);
      const column = index % atlas.columns;
      const row = Math.floor(index / atlas.columns);
      const originU = column / atlas.columns;
      const originV = 1 - (row + 1) / atlas.rows;
      const uv = geometry.attributes.uv;
      for (let vertex = 0; vertex < uv.count; vertex += 1) {
        uv.setXY(vertex, originU + uv.getX(vertex) / atlas.columns, originV + uv.getY(vertex) / atlas.rows);
      }
      uv.needsUpdate = true;
      return geometry;
    });
  }

  function createLetterLayer(group, opacity) {
    const atlas = createGlyphAtlas("#ffffff");
    const geometries = createGlyphGeometries(atlas);
    const tints = [0xffffff, 0xa7f3d0, 0x34d399].map((color) => new THREE.MeshBasicMaterial({
      map: atlas.texture,
      color,
      transparent: true,
      opacity,
      depthWrite: false,
      side: THREE.DoubleSide,
    }));
    const letters = [];
    let lastOpacity = opacity;
    for (let index = 0; index < 260; index += 1) {
      const mesh = new THREE.Mesh(
        geometries[Math.floor(Math.random() * geometries.length)],
        tints[Math.floor(Math.random() * tints.length)]
      );
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.random() * 430 + 60;
      mesh.position.set(
        Math.cos(angle) * radius,
        Math.sin(angle) * radius,
        LETTER_RESET_Z + Math.random() * (LETTER_RECYCLE_Z - LETTER_RESET_Z)
      );
      const scale = Math.random() * 30 + 24;
      mesh.scale.set(scale, scale, scale);
      group.add(mesh);
      letters.push({
        mesh,
        spin: (Math.random() - 0.5) * 0.02,
        swayX: Math.random() * 0.5 + 0.2,
        swayY: Math.random() * 0.6 + 0.2,
        phase: Math.random() * Math.PI * 2,
        drift: Math.random() * 0.9 + 0.2,
        radius,
      });
    }
    return {
      update(step, time) {
        letters.forEach((letter) => {
          const { mesh } = letter;
          mesh.position.z += step;
          const wander = time * letter.drift + letter.phase;
          mesh.position.x += Math.cos(wander) * letter.drift * 0.9;
          mesh.position.y += Math.sin(wander * 0.8) * letter.drift * 0.9;
          mesh.rotation.z += letter.spin;
          mesh.rotation.x = Math.sin(wander * 0.6) * letter.swayX;
          mesh.rotation.y = Math.cos(wander * 0.5) * letter.swayY;
          if (mesh.position.z > LETTER_RECYCLE_Z) {
            const angle = Math.random() * Math.PI * 2;
            const radius = Math.random() * 430 + 60;
            mesh.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, LETTER_RESET_Z);
          }
        });
      },
      setOpacity(_streakOpacity, tileOpacity) {
        if (lastOpacity === tileOpacity) return;
        tints.forEach((tint) => { tint.opacity = tileOpacity; });
        lastOpacity = tileOpacity;
      },
      dispose() {
        geometries.forEach((geometry) => geometry.dispose());
        tints.forEach((tint) => tint.dispose());
        atlas.texture.dispose();
      },
    };
  }

  const STREAK_SETTINGS = {
    streaks: { count: 400, radiusMin: 20, radiusSpread: 800, lengthMin: 50, lengthSpread: 150, palette: [0x10b981, 0x059669, 0x34d399, 0xffffff], opacityScale: 1 },
    letters: { count: 260, radiusMin: 20, radiusSpread: 800, lengthMin: 40, lengthSpread: 120, palette: [0x10b981, 0x059669, 0x34d399, 0xffffff], opacityScale: 1 },
    keycaps: { count: 220, radiusMin: 20, radiusSpread: 800, lengthMin: 40, lengthSpread: 140, palette: [0x10b981, 0x34d399, 0xa7f3d0, 0xffffff], opacityScale: 1 },
    hyperspace: { count: 1200, radiusMin: 6, radiusSpread: 760, lengthMin: 170, lengthSpread: 420, palette: [0xffffff, 0xdbeafe, 0x93c5fd, 0x60a5fa, 0xc7d2fe], opacityScale: 1.45 },
  };

  function createWarpFieldRenderer(targetCanvas, getOptions) {
    const startOptions = getOptions();
    const variant = WARP_FIELD_VARIANTS.includes(startOptions.variant) ? startOptions.variant : WARP_FIELD_DEFAULTS.variant;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(BACKGROUND[variant]);
    scene.fog = new THREE.FogExp2(BACKGROUND[variant], 0.001);
    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 2000);
    camera.position.z = 0;
    const renderer = new THREE.WebGLRenderer({ canvas: targetCanvas, alpha: true, antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    const group = new THREE.Group();
    scene.add(group);

    const layers = [createStreakLayer(group, STREAK_SETTINGS[variant], startOptions.streakOpacity)];
    if (variant === "streaks") layers.push(createTileLayer(group, startOptions.tileOpacity));
    if (variant === "letters") layers.push(createLetterLayer(group, startOptions.tileOpacity));

    let elapsed = 0;
    return {
      resize(width, height) {
        camera.aspect = width / Math.max(1, height);
        camera.updateProjectionMatrix();
        renderer.setSize(width, height, false);
      },
      render() {
        const options = getOptions();
        if (camera.fov !== options.fov) {
          camera.fov = options.fov;
          camera.updateProjectionMatrix();
        }
        elapsed += 1 / 60;
        const step = options.speed * SPEED_SCALE[variant];
        layers.forEach((layer) => {
          if (layer.setOpacity) layer.setOpacity(options.streakOpacity, options.tileOpacity);
          if (layer.update) layer.update(step, elapsed);
        });
        renderer.render(scene, camera);
      },
      dispose() {
        layers.forEach((layer) => layer.dispose());
        renderer.dispose();
      },
    };
  }

  canvas.style.filter = `hue-rotate(${OPTIONS.hue}deg) saturate(${OPTIONS.saturation}) brightness(${OPTIONS.brightness})`;
  const renderer = createWarpFieldRenderer(canvas, () => OPTIONS);
  let frame = 0;
  let visible = true;

  const resize = () => {
    const bounds = host.getBoundingClientRect();
    renderer.resize(bounds.width, bounds.height);
    renderer.render();
  };

  const tick = () => {
    renderer.render();
    frame = visible && !document.hidden ? requestAnimationFrame(tick) : 0;
  };

  const resizeObserver = new ResizeObserver(resize);
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry ? entry.isIntersecting : true;
    if (visible && !frame) frame = requestAnimationFrame(tick);
    if (!visible && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  });

  resizeObserver.observe(host);
  intersection.observe(host);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && visible && !frame) frame = requestAnimationFrame(tick);
  });

  resize();
  frame = requestAnimationFrame(tick);

  window.addEventListener("pagehide", () => {
    if (frame) cancelAnimationFrame(frame);
    resizeObserver.disconnect();
    intersection.disconnect();
    renderer.dispose();
  }, { once: true });
})();
