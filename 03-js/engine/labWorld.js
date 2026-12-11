/**
 * RUDRA.PORTFOLIO // 3D DIGITAL DEVELOPER LABORATORY
 * 3D Scene Architecture, Procedural Geometries & Interactive Objects
 */

(function (global) {
  'use strict';

  const { cvs, mulberry32, fbm, normalFromHeight } = global.LabMath;
  const { texCircuitGrid, texScanlineHUD, texReactorRing, texGlow, texWisp } = global.LabTextures;
  const { tx, surface, createWireframeMat, createGlowMat } = global.LabMaterials;
  const { ENERGY_CORE_VS, ENERGY_CORE_FS, SCAN_LASER_VS, SCAN_LASER_FS } = global.LabShaders;

  class LabWorld {
    constructor(scene, camera, renderer) {
      this.scene = scene;
      this.camera = camera;
      this.renderer = renderer;

      this.objects = {
        platform: null,
        conduits: [],
        jarvisReactor: null,
        attendanceScanner: null,
        kisanNetwork: null,
        skillNodes: [],
        pipelineGates: [],
        systemMonitor: null,
        hazePlanes: [],
        wisps: { mesh: null, list: [], seen: false, lx: 0, ly: 0, ex: 0, ey: 0 },
        streamParticles: null
      };

      this.time = 0;
      this.init();
    }

    init() {
      this.buildPlatform();
      this.buildAtmospherics();
      this.buildWisps();
      this.buildHeroLab();
      this.buildJarvisReactor();
      this.buildAttendanceScanner();
      this.buildKisanNetwork();
      this.buildSkillNodes();
      this.buildPipeline();
      this.buildSystemMonitor();
      this.buildLights();
    }

    buildLights() {
      // Ambient cyber glow
      const ambLight = new THREE.AmbientLight(0x0a1520, 1.2);
      this.scene.add(ambLight);

      // Primary directional key light (electric cyan from top-right)
      const dirLight = new THREE.DirectionalLight(0x00e5ff, 2.2);
      dirLight.position.set(12, 24, 18);
      this.scene.add(dirLight);

      // Secondary subtle rim light (violet from low-left)
      const rimLight = new THREE.DirectionalLight(0x8b5cf6, 1.6);
      rimLight.position.set(-15, 8, -12);
      this.scene.add(rimLight);

      // Atmospheric point lights for depth
      const p1 = new THREE.PointLight(0x00f0ff, 2.5, 35);
      p1.position.set(0, 4, 0);
      this.scene.add(p1);

      const p2 = new THREE.PointLight(0xa855f7, 2.0, 45);
      p2.position.set(0, 10, -25);
      this.scene.add(p2);
    }

    buildPlatform() {
      const circuitTex = texCircuitGrid();
      const floorMat = surface(circuitTex, [12, 12], {
        roughness: 0.28,
        metalness: 0.88,
        normal: 1.1
      });

      // Main lab floor
      const floorGeo = new THREE.PlaneGeometry(160, 160);
      const floor = new THREE.Mesh(floorGeo, floorMat);
      floor.rotation.x = -Math.PI / 2;
      floor.position.y = -1.2;
      floor.receiveShadow = true;
      this.scene.add(floor);
      this.objects.platform = floor;

      // Hexagonal central dais
      const daisGeo = new THREE.CylinderGeometry(8.5, 9.2, 0.45, 6);
      const daisMat = new THREE.MeshStandardMaterial({
        color: 0x071118,
        roughness: 0.2,
        metalness: 0.95
      });
      const dais = new THREE.Mesh(daisGeo, daisMat);
      dais.position.set(0, -1.0, 0);
      this.scene.add(dais);

      // Dais perimeter glow line
      const wire = new THREE.LineSegments(
        new THREE.EdgesGeometry(daisGeo),
        new THREE.LineBasicMaterial({ color: 0x00f0ff, linewidth: 2, transparent: true, opacity: 0.75 })
      );
      dais.add(wire);

      // Vertical server pillars / conduits at corners
      const conduitPos = [
        [-18, 0, -12], [18, 0, -12],
        [-18, 0, 16],  [18, 0, 16]
      ];
      conduitPos.forEach(([x, y, z]) => {
        const pillarGeo = new THREE.BoxGeometry(1.6, 18, 1.6);
        const pillarMat = new THREE.MeshStandardMaterial({
          color: 0x080f16,
          metalness: 0.9,
          roughness: 0.25
        });
        const pillar = new THREE.Mesh(pillarGeo, pillarMat);
        pillar.position.set(x, 7.8, z);

        // Neon vertical indicator strips
        const stripGeo = new THREE.PlaneGeometry(0.2, 16);
        const stripMat = new THREE.MeshBasicMaterial({
          color: 0x00f0ff,
          transparent: true,
          opacity: 0.85
        });
        const strip = new THREE.Mesh(stripGeo, stripMat);
        strip.position.set(0, 0, 0.82);
        pillar.add(strip);

        this.scene.add(pillar);
        this.objects.conduits.push(pillar);
      });
    }

    buildHeroLab() {
      const heroGroup = new THREE.Group();
      heroGroup.position.set(0, 1.8, 0);

      // Floating Developer Terminal Screen (curved hologram)
      const termGeo = new THREE.CylinderGeometry(5.2, 5.2, 2.6, 32, 1, true, -Math.PI * 0.35, Math.PI * 0.7);
      const termMat = new THREE.MeshBasicMaterial({
        color: 0x00f0ff,
        wireframe: true,
        transparent: true,
        opacity: 0.22,
        side: THREE.DoubleSide
      });
      const term = new THREE.Mesh(termGeo, termMat);
      term.position.set(0, 1.2, -1.8);
      heroGroup.add(term);

      // Floating Code Monoliths / Crystals
      for (let i = 0; i < 3; i++) {
        const angle = (i / 3) * Math.PI * 2 + 0.4;
        const dist = 3.6;
        const monoGeo = new THREE.OctahedronGeometry(0.55, 0);
        const monoMat = new THREE.MeshStandardMaterial({
          color: i === 0 ? 0x00f0ff : (i === 1 ? 0xa855f7 : 0x38bdf8),
          roughness: 0.15,
          metalness: 0.92,
          wireframe: false
        });
        const mono = new THREE.Mesh(monoGeo, monoMat);
        mono.position.set(Math.cos(angle) * dist, 1.0 + i * 0.35, Math.sin(angle) * dist);
        mono.userData = { angle, dist, speed: 0.4 + i * 0.15, y0: mono.position.y };

        const monoEdge = new THREE.LineSegments(
          new THREE.EdgesGeometry(monoGeo),
          new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 })
        );
        mono.add(monoEdge);

        heroGroup.add(mono);
      }

      this.scene.add(heroGroup);
      this.heroGroup = heroGroup;
    }

    buildJarvisReactor() {
      // Scene 4 - Project 1: JARVIS AI Voice Assistant
      // Futuristic gyroscopic reactor core
      const reactorGroup = new THREE.Group();
      reactorGroup.position.set(-6.5, 3.8, -16.0);

      // Pulsing plasma core sphere
      const coreGeo = new THREE.SphereGeometry(1.25, 32, 32);
      const coreMat = new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uColorCore: { value: new THREE.Color(0x00f0ff) },
          uColorRim: { value: new THREE.Color(0x8b5cf6) }
        },
        vertexShader: ENERGY_CORE_VS,
        fragmentShader: ENERGY_CORE_FS,
        transparent: true,
        blending: THREE.AdditiveBlending
      });
      const core = new THREE.Mesh(coreGeo, coreMat);
      reactorGroup.add(core);

      // Concentric rotating gyro rings
      const ringTex = tx(texReactorRing());
      const ringMat = new THREE.MeshBasicMaterial({
        map: ringTex,
        transparent: true,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        opacity: 0.85
      });

      const ring1 = new THREE.Mesh(new THREE.RingGeometry(1.6, 2.3, 48), ringMat);
      const ring2 = new THREE.Mesh(new THREE.RingGeometry(2.5, 3.2, 48), ringMat);
      const ring3 = new THREE.Mesh(new THREE.RingGeometry(3.4, 4.1, 48), ringMat);

      reactorGroup.add(ring1);
      reactorGroup.add(ring2);
      reactorGroup.add(ring3);

      // Floating telemetry soundwave particles
      const waveCount = 90;
      const waveGeo = new THREE.BufferGeometry();
      const wavePos = new Float32Array(waveCount * 3);
      for (let i = 0; i < waveCount; i++) {
        const theta = (i / waveCount) * Math.PI * 2;
        wavePos[i * 3] = Math.cos(theta) * 2.8;
        wavePos[i * 3 + 1] = 0;
        wavePos[i * 3 + 2] = Math.sin(theta) * 2.8;
      }
      waveGeo.setAttribute('position', new THREE.BufferAttribute(wavePos, 3));
      const waveMat = new THREE.PointsMaterial({
        color: 0x00f0ff,
        size: 0.16,
        transparent: true,
        blending: THREE.AdditiveBlending
      });
      const wavePts = new THREE.Points(waveGeo, waveMat);
      reactorGroup.add(wavePts);

      this.scene.add(reactorGroup);
      this.objects.jarvisReactor = {
        group: reactorGroup,
        core,
        ring1,
        ring2,
        ring3,
        wavePts
      };
    }

    buildAttendanceScanner() {
      // Scene 4 - Project 2: Smart Attendance System
      // Biometric face scanning mesh + sweeping laser plane + HUD
      const scanGroup = new THREE.Group();
      scanGroup.position.set(0.0, 3.8, -26.0);

      // 3D Polygonal Face Mask Wireframe (constructed from parametric head geometry)
      const faceGeo = new THREE.IcosahedronGeometry(1.4, 3);
      // Deform slightly to mimic human facial proportions
      const pos = faceGeo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        let x = pos.getX(i);
        let y = pos.getY(i);
        let z = pos.getZ(i);
        // Elongate along y, flatten back, project nose forward
        if (z > 0) z *= 1.35;
        if (y < 0) x *= 0.85;
        pos.setXYZ(i, x, y * 1.25, z);
      }
      faceGeo.computeVertexNormals();

      const faceMat = new THREE.MeshBasicMaterial({
        color: 0x00e5ff,
        wireframe: true,
        transparent: true,
        opacity: 0.45,
        blending: THREE.AdditiveBlending
      });
      const faceMesh = new THREE.Mesh(faceGeo, faceMat);
      scanGroup.add(faceMesh);

      // Sweeping Laser Plane
      const laserGeo = new THREE.PlaneGeometry(3.8, 3.8);
      const laserMat = new THREE.ShaderMaterial({
        uniforms: { uTime: { value: 0 } },
        vertexShader: SCAN_LASER_VS,
        fragmentShader: SCAN_LASER_FS,
        transparent: true,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending
      });
      const laser = new THREE.Mesh(laserGeo, laserMat);
      laser.rotation.x = Math.PI / 2;
      scanGroup.add(laser);

      // HUD Bounding Box Reticle
      const hudTex = tx(texScanlineHUD());
      const hudGeo = new THREE.PlaneGeometry(3.6, 3.6);
      const hudMat = new THREE.MeshBasicMaterial({
        map: hudTex,
        transparent: true,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        opacity: 0.9
      });
      const hud = new THREE.Mesh(hudGeo, hudMat);
      hud.position.set(0, 0, 1.8);
      scanGroup.add(hud);

      this.scene.add(scanGroup);
      this.objects.attendanceScanner = {
        group: scanGroup,
        faceMesh,
        laser,
        hud
      };
    }

    buildKisanNetwork() {
      // Scene 4 - Project 3: Kisan-Setu
      // Geodesic digital network cluster with pulsing route conduits
      const netGroup = new THREE.Group();
      netGroup.position.set(6.5, 3.8, -16.0);

      // Central Geodesic Node
      const globeGeo = new THREE.IcosahedronGeometry(1.5, 2);
      const globeMat = new THREE.MeshBasicMaterial({
        color: 0x22c55e, // Agri-tech green-emerald accent
        wireframe: true,
        transparent: true,
        opacity: 0.35,
        blending: THREE.AdditiveBlending
      });
      const globe = new THREE.Mesh(globeGeo, globeMat);
      netGroup.add(globe);

      // Satellite service node beacons
      const nodeCount = 8;
      const nodes = [];
      const linesGeo = new THREE.BufferGeometry();
      const linePositions = [];

      for (let i = 0; i < nodeCount; i++) {
        const phi = Math.acos(-1 + (2 * i) / nodeCount);
        const theta = Math.sqrt(nodeCount * Math.PI) * phi;
        const rad = 2.4;
        const nx = Math.cos(theta) * Math.sin(phi) * rad;
        const ny = Math.sin(theta) * Math.sin(phi) * rad;
        const nz = Math.cos(phi) * rad;

        const sGeo = new THREE.SphereGeometry(0.14, 12, 12);
        const sMat = new THREE.MeshBasicMaterial({
          color: 0x00f0ff,
          blending: THREE.AdditiveBlending
        });
        const sMesh = new THREE.Mesh(sGeo, sMat);
        sMesh.position.set(nx, ny, nz);
        netGroup.add(sMesh);
        nodes.push(sMesh);

        // Lines connecting to center
        linePositions.push(0, 0, 0);
        linePositions.push(nx, ny, nz);
      }

      linesGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
      const linesMat = new THREE.LineBasicMaterial({
        color: 0x00f0ff,
        transparent: true,
        opacity: 0.5,
        blending: THREE.AdditiveBlending
      });
      const linesMesh = new THREE.LineSegments(linesGeo, linesMat);
      netGroup.add(linesMesh);

      this.scene.add(netGroup);
      this.objects.kisanNetwork = {
        group: netGroup,
        globe,
        nodes
      };
    }

    buildSkillNodes() {
      // Scene 3: Interactive Skills Holographic Environment
      // Python (dominant), Java, HTML/CSS, JS, MySQL, C, Git, VS Code
      const skillsGroup = new THREE.Group();
      skillsGroup.position.set(0, 3.2, -8.0);

      const skillDefs = [
        { name: 'Python', color: 0x38bdf8, size: 0.85, x: 0, y: 0.6, z: 0 },
        { name: 'Java', color: 0xf97316, size: 0.65, x: -3.2, y: 1.2, z: -1.2 },
        { name: 'JavaScript', color: 0xfacc15, size: 0.7, x: 3.2, y: 1.2, z: -1.2 },
        { name: 'HTML5/CSS3', color: 0xec4899, size: 0.6, x: -4.5, y: -0.4, z: 0.8 },
        { name: 'MySQL', color: 0x06b6d4, size: 0.62, x: 4.5, y: -0.4, z: 0.8 },
        { name: 'C Language', color: 0x64748b, size: 0.55, x: -2.0, y: -1.2, z: -0.5 },
        { name: 'Git & GitHub', color: 0xef4444, size: 0.6, x: 2.0, y: -1.2, z: -0.5 },
        { name: 'VS Code & Tools', color: 0x8b5cf6, size: 0.58, x: 0, y: -1.8, z: 1.2 }
      ];

      this.objects.skillNodes = [];

      skillDefs.forEach((sk, idx) => {
        const polyGeo = idx === 0 ? new THREE.DodecahedronGeometry(sk.size, 0) : new THREE.OctahedronGeometry(sk.size, 0);
        const polyMat = new THREE.MeshStandardMaterial({
          color: sk.color,
          roughness: 0.2,
          metalness: 0.85,
          wireframe: false
        });
        const mesh = new THREE.Mesh(polyGeo, polyMat);
        mesh.position.set(sk.x, sk.y, sk.z);

        const edge = new THREE.LineSegments(
          new THREE.EdgesGeometry(polyGeo),
          new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.75 })
        );
        mesh.add(edge);

        mesh.userData = {
          name: sk.name,
          baseY: sk.y,
          speed: 0.8 + idx * 0.12,
          rotX: 0.008 + idx * 0.002,
          rotY: 0.012 + idx * 0.002
        };

        skillsGroup.add(mesh);
        this.objects.skillNodes.push(mesh);
      });

      this.scene.add(skillsGroup);
      this.skillsGroup = skillsGroup;
    }

    buildPipeline() {
      // Scene 6: Visual Pipeline: IDEA -> DESIGN -> CODE -> TEST -> IMPROVE -> DEPLOY
      const pipeGroup = new THREE.Group();
      pipeGroup.position.set(0, 4.2, -34.0);

      const stages = ['IDEA', 'DESIGN', 'CODE', 'TEST', 'IMPROVE', 'DEPLOY'];
      const stageCount = stages.length;
      const spacing = 2.4;

      this.objects.pipelineGates = [];

      stages.forEach((stage, idx) => {
        const x = (idx - (stageCount - 1) / 2) * spacing;
        const gateGeo = new THREE.TorusGeometry(0.85, 0.06, 16, 32);
        const gateMat = new THREE.MeshStandardMaterial({
          color: idx === 2 ? 0x00f0ff : 0x8b5cf6,
          metalness: 0.9,
          roughness: 0.2
        });
        const gate = new THREE.Mesh(gateGeo, gateMat);
        gate.position.set(x, 0, 0);
        pipeGroup.add(gate);

        // Core data light inside each gate
        const nodeGeo = new THREE.SphereGeometry(0.18, 16, 16);
        const nodeMat = new THREE.MeshBasicMaterial({
          color: 0x00f0ff,
          blending: THREE.AdditiveBlending
        });
        const node = new THREE.Mesh(nodeGeo, nodeMat);
        gate.add(node);

        this.objects.pipelineGates.push(gate);
      });

      // Connecting conduit beam
      const beamGeo = new THREE.CylinderGeometry(0.04, 0.04, spacing * (stageCount - 1), 16);
      const beamMat = new THREE.MeshBasicMaterial({
        color: 0x00f0ff,
        transparent: true,
        opacity: 0.75,
        blending: THREE.AdditiveBlending
      });
      const beam = new THREE.Mesh(beamGeo, beamMat);
      beam.rotation.z = Math.PI / 2;
      pipeGroup.add(beam);

      this.scene.add(pipeGroup);
      this.pipeGroup = pipeGroup;
    }

    buildSystemMonitor() {
      // Scene 7: Current Focus - Futuristic System Monitor
      const monGroup = new THREE.Group();
      monGroup.position.set(0, 5.0, -42.0);

      const gridGeo = new THREE.PlaneGeometry(12, 6, 24, 12);
      const gridMat = new THREE.MeshBasicMaterial({
        color: 0x00f0ff,
        wireframe: true,
        transparent: true,
        opacity: 0.18
      });
      const grid = new THREE.Mesh(gridGeo, gridMat);
      monGroup.add(grid);

      this.scene.add(monGroup);
      this.objects.systemMonitor = monGroup;
    }

    buildAtmospherics() {
      // Volumetric drifting cyan/violet haze planes (Kage technique)
      const hazeTex = tx(texGlow('rgba(0, 240, 255, 0.45)', 'rgba(139, 92, 246, 0.12)'));
      const rnd = mulberry32(88);
      for (let i = 0; i < 6; i++) {
        const s = 14 + rnd() * 16;
        const h = new THREE.Mesh(
          new THREE.PlaneGeometry(s, s * 0.5),
          new THREE.MeshBasicMaterial({
            map: hazeTex,
            transparent: true,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            opacity: 0.08 + rnd() * 0.08
          })
        );
        h.position.set((rnd() - 0.5) * 40, 1.8 + rnd() * 9, -40 + rnd() * 45);
        h.userData = { sp: 0.06 + rnd() * 0.08, ph: rnd() * Math.PI * 2, x0: h.position.x };
        this.scene.add(h);
        this.objects.hazePlanes.push(h);
      }

      // Upward drifting data streams / binary motes
      const N = 380;
      const pos = new Float32Array(N * 3);
      const seed = new Float32Array(N);
      for (let i = 0; i < N; i++) {
        pos[i * 3] = (rnd() - 0.5) * 44;
        pos[i * 3 + 1] = rnd() * 14;
        pos[i * 3 + 2] = -50 + rnd() * 60;
        seed[i] = rnd();
      }
      const streamGeo = new THREE.BufferGeometry();
      streamGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      streamGeo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));

      const streamMat = new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uTex: { value: tx(texGlow('rgba(0, 240, 255, 1)', 'rgba(139, 92, 246, 0.3)')) },
          uSize: { value: window.innerHeight * 0.5 }
        },
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        vertexShader: `
          attribute float aSeed;
          uniform float uTime;
          uniform float uSize;
          varying float vAlpha;
          void main() {
            vec3 p = position;
            p.y = mod(p.y + uTime * (0.2 + aSeed * 0.35), 14.0);
            p.x += sin(uTime * 0.4 + aSeed * 20.0) * 0.6;
            p.z += cos(uTime * 0.3 + aSeed * 15.0) * 0.5;
            vec4 mv = modelViewMatrix * vec4(p, 1.0);
            vAlpha = (0.2 + aSeed * 0.8) * smoothstep(14.0, 10.0, p.y) * smoothstep(0.0, 1.5, p.y);
            gl_PointSize = uSize * (0.012 + aSeed * 0.022) / max(-mv.z, 0.5);
            gl_Position = projectionMatrix * mv;
          }
        `,
        fragmentShader: `
          uniform sampler2D uTex;
          varying float vAlpha;
          void main() {
            vec4 t = texture2D(uTex, gl_PointCoord);
            gl_FragColor = vec4(t.rgb, t.a * vAlpha);
          }
        `
      });

      const streamPts = new THREE.Points(streamGeo, streamMat);
      this.scene.add(streamPts);
      this.objects.streamParticles = streamPts;
    }

    buildWisps() {
      // Pointer-following cold motes in camera space (Kage architecture)
      const N = 160;
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3));
      g.setAttribute('aA', new THREE.BufferAttribute(new Float32Array(N), 1));
      g.setAttribute('aS', new THREE.BufferAttribute(new Float32Array(N), 1));

      const pts = new THREE.Points(g, new THREE.ShaderMaterial({
        uniforms: {
          uTex: { value: tx(texWisp()) },
          uPx: { value: window.innerHeight }
        },
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        depthTest: false,
        vertexShader: `
          attribute float aA;
          attribute float aS;
          uniform float uPx;
          varying float vA;
          void main() {
            vA = aA;
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            gl_PointSize = uPx * aS / max(-mv.z, 0.4);
            gl_Position = projectionMatrix * mv;
          }
        `,
        fragmentShader: `
          uniform sampler2D uTex;
          varying float vA;
          void main() {
            if (vA <= 0.0) discard;
            vec4 t = texture2D(uTex, gl_PointCoord);
            gl_FragColor = vec4(t.rgb, t.a * vA);
          }
        `
      }));

      pts.frustumCulled = false;
      pts.renderOrder = 9;
      this.camera.add(pts);

      this.objects.wisps.mesh = pts;
      for (let i = 0; i < N; i++) {
        this.objects.wisps.list.push({ life: 0, max: 1, vx: 0, vy: 0, sz: 0 });
      }
    }

    updateWisps(mx, my, dt) {
      const WISP = this.objects.wisps;
      if (!WISP.mesh) return;

      const g = WISP.mesh.geometry;
      const P = g.attributes.position.array;
      const A = g.attributes.aA.array;
      const S = g.attributes.aS.array;
      const L = WISP.list;
      const N = L.length;

      // Project pointer into camera space at fixed distance
      const wispDist = 2.4;
      const hh = Math.tan((this.camera.fov * Math.PI) / 360) * wispDist;
      const curX = mx * hh * this.camera.aspect;
      const curY = my * hh;

      if (!WISP.seen) {
        WISP.ex = WISP.lx = curX;
        WISP.ey = WISP.ly = curY;
        WISP.seen = true;
      }

      // Smooth pointer velocity
      const pvx = (curX - WISP.lx) / Math.max(dt, 0.001);
      const pvy = (curY - WISP.ly) / Math.max(dt, 0.001);
      WISP.lx = curX;
      WISP.ly = curY;

      // Spawn motes on mouse motion
      const speed = Math.hypot(pvx, pvy);
      const spawnCount = Math.min(6, Math.floor(speed * 0.4) + 1);

      for (let k = 0; k < spawnCount; k++) {
        for (let i = 0; i < N; i++) {
          if (L[i].life <= 0) {
            L[i].max = 0.55 + Math.random() * 0.85;
            L[i].life = L[i].max;
            L[i].sz = 0.02 + Math.random() * 0.035;
            L[i].vx = (Math.random() - 0.5) * 0.15;
            L[i].vy = (Math.random() - 0.5) * 0.15 + 0.05;

            P[i * 3] = curX + (Math.random() - 0.5) * 0.08;
            P[i * 3 + 1] = curY + (Math.random() - 0.5) * 0.08;
            P[i * 3 + 2] = -wispDist;
            break;
          }
        }
      }

      // Update existing motes
      for (let i = 0; i < N; i++) {
        if (L[i].life > 0) {
          L[i].life -= dt;
          P[i * 3] += L[i].vx * dt;
          P[i * 3 + 1] += L[i].vy * dt;
          const u = Math.max(0, L[i].life / L[i].max);
          A[i] = Math.sin(u * Math.PI) * 0.9;
          S[i] = L[i].sz * (0.4 + u * 0.6);
        } else {
          A[i] = 0;
        }
      }

      g.attributes.position.needsUpdate = true;
      g.attributes.aA.needsUpdate = true;
      g.attributes.aS.needsUpdate = true;
    }

    update(time, dt, mx, my) {
      this.time = time;

      // 1. Update Wisps (Pointer Trail)
      this.updateWisps(mx, my, dt);

      // 2. Update Stream Particles
      if (this.objects.streamParticles) {
        this.objects.streamParticles.material.uniforms.uTime.value = time;
      }

      // 3. Update Haze Planes
      this.objects.hazePlanes.forEach((h) => {
        h.position.x = h.userData.x0 + Math.sin(time * h.userData.sp + h.userData.ph) * 1.8;
      });

      // 4. Update Hero Monoliths
      if (this.heroGroup) {
        this.heroGroup.children.forEach((c) => {
          if (c.userData && c.userData.speed) {
            c.rotation.y += c.userData.speed * dt;
            c.rotation.x += c.userData.speed * 0.5 * dt;
            c.position.y = c.userData.y0 + Math.sin(time * 1.5 + c.userData.angle) * 0.15;
          }
        });
      }

      // 5. Update JARVIS AI Reactor
      const reactor = this.objects.jarvisReactor;
      if (reactor) {
        reactor.core.material.uniforms.uTime.value = time;
        reactor.ring1.rotation.z += 0.8 * dt;
        reactor.ring2.rotation.z -= 0.6 * dt;
        reactor.ring3.rotation.z += 0.4 * dt;
        reactor.ring2.rotation.x = Math.sin(time * 0.8) * 0.35;
        reactor.ring3.rotation.y = Math.cos(time * 0.7) * 0.35;

        // Waveform particles pulse
        const wave = reactor.wavePts.geometry.attributes.position;
        for (let i = 0; i < wave.count; i++) {
          const theta = (i / wave.count) * Math.PI * 2;
          const amp = Math.sin(theta * 6.0 + time * 5.0) * 0.22 + 2.8;
          wave.setXYZ(i, Math.cos(theta) * amp, Math.sin(time * 4.0 + theta * 4.0) * 0.2, Math.sin(theta) * amp);
        }
        wave.needsUpdate = true;
      }

      // 6. Update Smart Attendance Biometric Scanner
      const scanner = this.objects.attendanceScanner;
      if (scanner) {
        scanner.laser.material.uniforms.uTime.value = time;
        scanner.faceMesh.rotation.y = Math.sin(time * 0.7) * 0.25;
        scanner.hud.rotation.z = Math.sin(time * 0.3) * 0.05;
      }

      // 7. Update Kisan-Setu Network
      const kisan = this.objects.kisanNetwork;
      if (kisan) {
        kisan.globe.rotation.y += 0.25 * dt;
        kisan.nodes.forEach((n, idx) => {
          n.scale.setScalar(1.0 + Math.sin(time * 3.0 + idx) * 0.3);
        });
      }

      // 8. Update Skill Nodes
      this.objects.skillNodes.forEach((node) => {
        node.rotation.x += node.userData.rotX;
        node.rotation.y += node.userData.rotY;
        node.position.y = node.userData.baseY + Math.sin(time * node.userData.speed) * 0.12;
      });

      // 9. Update Pipeline Gates
      this.objects.pipelineGates.forEach((gate, idx) => {
        gate.rotation.y = Math.sin(time * 1.2 + idx * 0.8) * 0.2;
      });
    }
  }

  global.LabWorld = LabWorld;
})(window);
