/* ==========================================================================
   RUDRA.OS // 3D WEBGL ENVIRONMENT (THREE.JS)
   Interactive 3D Digital Core & Cybernetic Developer Avatar
   ========================================================================== */

(function init3DEnvironment() {
  const canvas = document.getElementById('webgl-canvas');
  if (!canvas || typeof THREE === 'undefined') return;

  // Scene setup
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x050505, 0.025);

  const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  );
  camera.position.set(0, 1.2, 7.5);

  const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance'
  });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Lighting
  const ambientLight = new THREE.AmbientLight(0x0a101d, 1.5);
  scene.add(ambientLight);

  const dirLight = new THREE.DirectionalLight(0x00f0ff, 2.2);
  dirLight.position.set(5, 8, 5);
  scene.add(dirLight);

  const violetLight = new THREE.PointLight(0x8a2be2, 3.5, 25);
  violetLight.position.set(-6, 2, -2);
  scene.add(violetLight);

  const cyanLight = new THREE.PointLight(0x00f0ff, 3.0, 20);
  cyanLight.position.set(4, -2, 3);
  scene.add(cyanLight);

  // Perspective Floor Grid
  const gridHelper = new THREE.GridHelper(80, 80, 0x00f0ff, 0x112233);
  gridHelper.position.y = -3.5;
  gridHelper.material.opacity = 0.25;
  gridHelper.material.transparent = true;
  scene.add(gridHelper);

  // Floating Stardust Particles
  const particleCount = window.innerWidth < 768 ? 200 : 500;
  const particleGeo = new THREE.BufferGeometry();
  const particlePositions = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount * 3; i += 3) {
    particlePositions[i] = (Math.random() - 0.5) * 35;
    particlePositions[i + 1] = (Math.random() - 0.5) * 25;
    particlePositions[i + 2] = (Math.random() - 0.5) * 35;
  }

  particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
  const particleMat = new THREE.PointsMaterial({
    color: 0x00f0ff,
    size: 0.08,
    transparent: true,
    opacity: 0.6,
    blending: THREE.AdditiveBlending
  });
  const particleSystem = new THREE.Points(particleGeo, particleMat);
  scene.add(particleSystem);

  // ==========================================================================
  // 1. 3D DIGITAL CORE (Nucleus + Rotating Orbital Rings + Satellites)
  // ==========================================================================
  const coreGroup = new THREE.Group();
  coreGroup.position.set(0, 0.5, -4);
  scene.add(coreGroup);

  // Inner computational nucleus (Icosahedron)
  const nucleusGeo = new THREE.IcosahedronGeometry(1.2, 1);
  const nucleusMat = new THREE.MeshStandardMaterial({
    color: 0x061525,
    roughness: 0.2,
    metalness: 0.9,
    emissive: 0x00f0ff,
    emissiveIntensity: 0.35,
    wireframe: false
  });
  const nucleus = new THREE.Mesh(nucleusGeo, nucleusMat);
  coreGroup.add(nucleus);

  // Nucleus wireframe shell
  const wireGeo = new THREE.IcosahedronGeometry(1.28, 1);
  const wireMat = new THREE.MeshBasicMaterial({
    color: 0x00f0ff,
    wireframe: true,
    transparent: true,
    opacity: 0.4
  });
  const wireShell = new THREE.Mesh(wireGeo, wireMat);
  coreGroup.add(wireShell);

  // Concentric Orbital Rings (3 axes)
  const ring1Geo = new THREE.TorusGeometry(2.4, 0.025, 16, 100);
  const ring1Mat = new THREE.MeshBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.7 });
  const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
  ring1.rotation.x = Math.PI / 3;
  coreGroup.add(ring1);

  const ring2Geo = new THREE.TorusGeometry(3.1, 0.02, 16, 100);
  const ring2Mat = new THREE.MeshBasicMaterial({ color: 0x8a2be2, transparent: true, opacity: 0.6 });
  const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
  ring2.rotation.y = Math.PI / 4;
  coreGroup.add(ring2);

  const ring3Geo = new THREE.TorusGeometry(3.8, 0.015, 16, 100);
  const ring3Mat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.5 });
  const ring3 = new THREE.Mesh(ring3Geo, ring3Mat);
  ring3.rotation.z = Math.PI / 5;
  coreGroup.add(ring3);

  // Orbiting Satellites (representing CODE, BUILD, LEARN, CREATE, SOLVE)
  const satellites = [];
  const satelliteColors = [0x00f0ff, 0x8a2be2, 0x10b981, 0x38bdf8, 0xf59e0b];
  for (let i = 0; i < 5; i++) {
    const satGeo = new THREE.OctahedronGeometry(0.18, 0);
    const satMat = new THREE.MeshStandardMaterial({
      color: satelliteColors[i],
      emissive: satelliteColors[i],
      emissiveIntensity: 0.8
    });
    const satMesh = new THREE.Mesh(satGeo, satMat);
    satellites.push({
      mesh: satMesh,
      radius: 2.6 + (i * 0.35),
      speed: 0.4 + (i * 0.15),
      offset: (i * (Math.PI * 2 / 5))
    });
    coreGroup.add(satMesh);
  }

  // ==========================================================================
  // 2. CYBERNETIC 3D DEVELOPER AVATAR (Interactive Hologram)
  // ==========================================================================
  const avatarGroup = new THREE.Group();
  avatarGroup.position.set(2.4, 0.3, 0); // Positioned to center-right on desktop
  if (window.innerWidth < 1024) {
    avatarGroup.position.set(0, -0.2, 0);
  }
  scene.add(avatarGroup);

  // Head container for smooth gaze tracking
  const headGroup = new THREE.Group();
  avatarGroup.add(headGroup);

  // Cyber Head geometry
  const headGeo = new THREE.DodecahedronGeometry(0.85, 1);
  const headMat = new THREE.MeshStandardMaterial({
    color: 0x09131f,
    roughness: 0.3,
    metalness: 0.85,
    wireframe: false
  });
  const headMesh = new THREE.Mesh(headGeo, headMat);
  headGroup.add(headMesh);

  // Head wireframe accents
  const headWireGeo = new THREE.DodecahedronGeometry(0.88, 1);
  const headWireMat = new THREE.MeshBasicMaterial({
    color: 0x00f0ff,
    wireframe: true,
    transparent: true,
    opacity: 0.3
  });
  const headWire = new THREE.Mesh(headWireGeo, headWireMat);
  headGroup.add(headWire);

  // Glowing Cyber Visor
  const visorGeo = new THREE.CylinderGeometry(0.5, 0.5, 0.22, 32, 1, false, -Math.PI / 2.8, Math.PI / 1.4);
  const visorMat = new THREE.MeshBasicMaterial({
    color: 0x00f0ff,
    side: THREE.DoubleSide
  });
  const visorMesh = new THREE.Mesh(visorGeo, visorMat);
  visorMesh.position.set(0, 0.08, 0.48);
  visorMesh.rotation.x = Math.PI / 2;
  headGroup.add(visorMesh);

  // Visor high-intensity glow strip
  const visorLight = new THREE.PointLight(0x00f0ff, 2.5, 4);
  visorLight.position.set(0, 0.1, 0.8);
  headGroup.add(visorLight);

  // Headset / Comm Nodes
  const earGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.12, 16);
  const earMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.9, roughness: 0.2 });

  const leftEar = new THREE.Mesh(earGeo, earMat);
  leftEar.rotation.z = Math.PI / 2;
  leftEar.position.set(-0.85, 0, 0);
  headGroup.add(leftEar);

  const rightEar = new THREE.Mesh(earGeo, earMat);
  rightEar.rotation.z = Math.PI / 2;
  rightEar.position.set(0.85, 0, 0);
  headGroup.add(rightEar);

  // Cybernetic Torso / Neck / Shoulders
  const neckGeo = new THREE.CylinderGeometry(0.3, 0.4, 0.5, 16);
  const neckMat = new THREE.MeshStandardMaterial({ color: 0x09131f, metalness: 0.8 });
  const neck = new THREE.Mesh(neckGeo, neckMat);
  neck.position.set(0, -0.9, 0);
  avatarGroup.add(neck);

  const chestGeo = new THREE.BoxGeometry(1.6, 1.1, 0.9);
  const chestMat = new THREE.MeshStandardMaterial({
    color: 0x080e18,
    roughness: 0.4,
    metalness: 0.9
  });
  const chest = new THREE.Mesh(chestGeo, chestMat);
  chest.position.set(0, -1.65, -0.05);
  avatarGroup.add(chest);

  // Chest Core Reactor (Pulsing glowing disc)
  const reactorGeo = new THREE.CylinderGeometry(0.2, 0.2, 0.05, 32);
  const reactorMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff });
  const reactor = new THREE.Mesh(reactorGeo, reactorMat);
  reactor.rotation.x = Math.PI / 2;
  reactor.position.set(0, -1.5, 0.42);
  avatarGroup.add(reactor);

  // Floating Halo / Scan Ring above avatar
  const haloGeo = new THREE.TorusGeometry(1.1, 0.015, 16, 64);
  const haloMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.6 });
  const halo = new THREE.Mesh(haloGeo, haloMat);
  halo.rotation.x = Math.PI / 2;
  halo.position.set(0, 1.35, 0);
  avatarGroup.add(halo);

  // ==========================================================================
  // INTERACTIVITY & ANIMATION LOOP
  // ==========================================================================
  let mouseNormX = 0;
  let mouseNormY = 0;
  let targetHeadRotY = 0;
  let targetHeadRotX = 0;
  let scrollProgress = 0;

  window.addEventListener('mousemove', (e) => {
    mouseNormX = (e.clientX / window.innerWidth) * 2 - 1;
    mouseNormY = -(e.clientY / window.innerHeight) * 2 + 1;

    // Subtly turn head toward mouse pointer
    targetHeadRotY = mouseNormX * 0.45;
    targetHeadRotX = -mouseNormY * 0.3;
  });

  window.addEventListener('scroll', () => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    scrollProgress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
  }, { passive: true });

  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const time = clock.getElapsedTime();

    // 1. Digital Core Rotation
    nucleus.rotation.y = time * 0.25;
    nucleus.rotation.x = time * 0.15;
    wireShell.rotation.y = -time * 0.2;
    wireShell.rotation.z = time * 0.1;

    ring1.rotation.z = time * 0.3;
    ring2.rotation.x = time * 0.25;
    ring3.rotation.y = time * 0.2;

    // Orbital Satellites
    satellites.forEach(sat => {
      const angle = time * sat.speed + sat.offset;
      sat.mesh.position.x = Math.cos(angle) * sat.radius;
      sat.mesh.position.z = Math.sin(angle) * sat.radius;
      sat.mesh.position.y = Math.sin(time * 2 + sat.offset) * 0.4;
      sat.mesh.rotation.x += 0.02;
      sat.mesh.rotation.y += 0.03;
    });

    // 2. Avatar Gaze and Idle Breathing
    headGroup.rotation.y += (targetHeadRotY - headGroup.rotation.y) * 0.06;
    headGroup.rotation.x += (targetHeadRotX - headGroup.rotation.x) * 0.06;

    // Idle breathing vertical oscillation
    const breathOffset = Math.sin(time * 1.8) * 0.04;
    avatarGroup.position.y = (window.innerWidth < 1024 ? -0.2 : 0.3) + breathOffset;

    // Pulse chest core reactor
    const pulse = 0.75 + Math.sin(time * 4) * 0.25;
    reactorMat.color.setRGB(0, 0.94 * pulse, pulse);

    // Halo wobble
    halo.rotation.z = time * 0.5;

    // 3. Stardust particle slow drift
    particleSystem.rotation.y = time * 0.02;

    // 4. Scroll reaction - camera & core choreography
    // Shift camera slightly and elevate perspective floor as user navigates down
    camera.position.y = 1.2 - (scrollProgress * 2.5);
    camera.position.z = 7.5 + (Math.sin(scrollProgress * Math.PI) * 1.5);
    coreGroup.position.y = 0.5 + (scrollProgress * 3.5);
    coreGroup.position.z = -4 + (scrollProgress * 2.0);

    // Render frame
    renderer.render(scene, camera);
  }

  animate();

  // Responsive resize
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    if (window.innerWidth < 1024) {
      avatarGroup.position.x = 0;
      avatarGroup.scale.set(0.85, 0.85, 0.85);
    } else {
      avatarGroup.position.x = 2.4;
      avatarGroup.scale.set(1, 1, 1);
    }
  });

  // Export scene controller for easter egg warp speed
  window.rudra3d = {
    triggerWarp() {
      if (window.soundEngine) window.soundEngine.playWarp();
      particleMat.size = 0.25;
      particleMat.color.setHex(0xff007f);
      setTimeout(() => {
        particleMat.size = 0.08;
        particleMat.color.setHex(0x00f0ff);
      }, 3000);
    }
  };
})();
