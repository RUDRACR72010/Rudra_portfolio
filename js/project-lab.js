/* ==========================================================================
   RUDRA.OS // PROJECT LAB DEEP-DIVE & 3D CARD TILT
   Architectural breakdown modal and dynamic specular card tilt
   ========================================================================== */

(function initProjectLab() {
  const overlay = document.getElementById('project-lab-overlay');
  const closeBtn = document.getElementById('lab-close-btn');
  const labTitle = document.getElementById('lab-project-title');
  const labDesc = document.getElementById('lab-project-desc');
  const labProblem = document.getElementById('lab-problem-text');
  const labSolution = document.getElementById('lab-solution-text');
  const labTech = document.getElementById('lab-tech-container');
  const labFlow = document.getElementById('lab-flow-container');
  const labFeatures = document.getElementById('lab-features-list');
  const labGithubBtn = document.getElementById('lab-github-btn');
  const labDemoBtn = document.getElementById('lab-demo-btn');

  // Project database
  const projectsData = {
    'jarvis': {
      title: 'Rudra Jarvis AI // Voice & Desktop Assistant',
      category: 'Artificial Intelligence & Automation',
      desc: 'An intelligent desktop AI voice assistant engineered in Python designed for hands-free workflow automation, real-time speech recognition, conversational responses, and system control.',
      problem: 'Frequent context switching and manual keyboard-heavy workflows slow down productivity during research, system adjustments, and everyday desktop management.',
      solution: 'Built an end-to-end voice-controlled autonomous AI architecture using Python, audio processing pipelines, intent classification, and TTS engines to execute system commands, look up information, and interact via synthesized speech.',
      tech: ['Python', 'SpeechRecognition', 'pyttsx3 / TTS', 'NLP & AI Logic', 'System Automation', 'Web APIs', 'OS Shell Bridge'],
      flow: [
        'Microphone Input Stream',
        'Audio Noise Filtering',
        'Speech-to-Text Transcription',
        'Intent & Keyword Parsing',
        'Task Execution / API Query',
        'Voice Synthesis (TTS)',
        'Audio Feedback Confirmation'
      ],
      features: [
        'Hands-free wake recognition and fast speech-to-text transcription',
        'Automated web search, Wikipedia lookups, and real-time knowledge queries',
        'System-level controls: application launch, volume toggles, process execution',
        'Modular command architecture for effortless capability expansion',
        'Natural-sounding interactive speech audio feedback loops'
      ],
      github: 'https://github.com/RUDRACR72010/Rudra_jarvis',
      demo: '#'
    },

    'attendance': {
      title: 'Smart Attendance System',
      category: 'Computer Vision & Automation',
      desc: 'An automated biometric attendance platform engineered to eliminate manual proxy sign-ins and streamline student attendance logging using real-time facial recognition.',
      problem: 'Traditional classroom and enterprise attendance systems suffer from proxy attendances, paper tracking errors, and slow roll calls that consume valuable lecture time.',
      solution: 'Developed an automated pipeline using Python and OpenCV that captures frames from high-definition webcams, extracts facial landmarks, matches feature vectors against known student databases, and persists timestamped logs into SQLite with an administrative Flask dashboard.',
      tech: ['Python', 'Flask', 'OpenCV', 'SQLite', 'Face Recognition', 'NumPy', 'HTML5/CSS3'],
      flow: [
        'Webcam Video Stream',
        'Frame Preprocessing',
        'Face Detection (Haar/HOG)',
        'Feature Vector Encoding',
        'SQLite Vector Match',
        'Timestamp Persisted',
        'Flask Admin HUD'
      ],
      features: [
        'Sub-second multi-face simultaneous detection and recognition',
        'Automated duplicate sign-in prevention within configured time windows',
        'Interactive administrative web panel with search, filters, and CSV export',
        'Lightweight database queries optimized for high concurrency',
        'Audio alert confirmation upon successful identity verification'
      ],
      github: 'https://github.com/RUDRACR72010',
      demo: '#'
    },

    'rudra-os': {
      title: 'Rudra.OS // Developer Command Center',
      category: 'Creative WebGL Engineering',
      desc: 'A futuristic personal developer operating system and interactive 3D command universe engineered to push modern web UI aesthetics and WebGL performance.',
      problem: 'Most developer portfolios are static, template-driven, and fail to demonstrate actual creative engineering, 3D interaction capabilities, or spatial UX.',
      solution: 'Built an in-browser spatial universe featuring a custom procedural 3D Digital Core and Cybernetic Avatar via Three.js, zero-dependency Web Audio synthesizer, an interactive CLI terminal, and responsive glassmorphism.',
      tech: ['Three.js', 'WebGL', 'JavaScript ES6+', 'Web Audio API', 'CSS Glassmorphism'],
      flow: [
        'User Input & Scroll',
        'Three.js Scene Graph',
        'Raycasting & Cursor Lerp',
        'Audio Synthesizer Oscillators',
        'AURA.AI Knowledge Engine',
        '60 FPS Smooth Render'
      ],
      features: [
        'Interactive 3D Digital Core with rotating orbital rings and telemetry satellites',
        'Procedural Cybernetic Developer Avatar that turns to follow cursor position',
        'Zero-dependency procedural sound engine synthesized with Web Audio oscillators',
        'Fully functional developer CLI terminal with command parsing & Easter eggs',
        'AURA.AI interactive assistant widget'
      ],
      github: 'https://github.com/RUDRACR72010',
      demo: '#'
    },

    'algopulse': {
      title: 'AlgoPulse // Algorithm & Data Structure Visualizer',
      category: 'Data Structures & Algorithms',
      desc: 'An interactive algorithmic animation canvas illustrating pathfinding algorithms (A*, Dijkstra) and sorting routines (QuickSort, MergeSort) step-by-step.',
      problem: 'Abstract algorithmic concepts like recursion, graph traversals, and pointer shifts can be unintuitive when studied purely through static pseudocode.',
      solution: 'Constructed an animated canvas-based visualizer with controllable playback speed, customizable obstacles, step-by-step frame inspection, and time complexity metrics.',
      tech: ['JavaScript (ES6+)', 'HTML5 Canvas', 'CSS Grid', 'Algorithms', 'Data Structures'],
      flow: [
        'Graph / Array Generation',
        'Algorithm Step Execution',
        'State Matrix Snapshot',
        'Canvas Frame Interpolation',
        'Complexity Telemetry Update'
      ],
      features: [
        'Real-time visualization of sorting algorithms (Merge, Quick, Heap, Bubble)',
        'Interactive grid-based pathfinding with obstacle drawing',
        'Step-by-step play/pause/step-forward debugging controls',
        'Live operations counter and theoretical complexity display'
      ],
      github: 'https://github.com/RUDRACR72010',
      demo: '#'
    },

    'cyberscan': {
      title: 'CyberScan // Network Port & Telemetry Inspector',
      category: 'Network Security & Scripting',
      desc: 'A high-performance asynchronous network port and socket diagnostic tool created in Python for rapid host discovery and service reconnaissance.',
      problem: 'Standard command-line network probes can be slow when scanning large IP ranges or require heavy third-party framework overhead.',
      solution: 'Implemented a lightweight multithreaded socket utility that probes open TCP ports, banners services, and generates structured security audit logs.',
      tech: ['Python', 'Socket API', 'Threading', 'Network Protocols', 'CLI Architecture'],
      flow: [
        'Target IP Input',
        'Multithreaded Socket Creation',
        'SYN / Handshake Probe',
        'Service Banner Grabbing',
        'Formatted Terminal Audit Log'
      ],
      features: [
        'Concurrent multithreaded scanning across standard port ranges (1-1024)',
        'Common service signature detection (HTTP, SSH, FTP, SMTP, MySQL)',
        'Clean ANSI-colored terminal output and JSON reporting',
        'Zero heavy external dependencies; leverages native Python socket libraries'
      ],
      github: 'https://github.com/RUDRACR72010',
      demo: '#'
    }
  };

  function openProjectLab(projectId) {
    const data = projectsData[projectId];
    if (!data || !overlay) return;

    labTitle.textContent = `${data.title} // ${data.category}`;
    labDesc.textContent = data.desc;
    labProblem.textContent = data.problem;
    labSolution.textContent = data.solution;

    // Tech chips
    labTech.innerHTML = data.tech
      .map(t => `<span class="tech-chip" style="color: var(--cyan-core); border-color: var(--border-cyan);">${t}</span>`)
      .join('');

    // Flow diagram
    labFlow.innerHTML = data.flow
      .map((step, idx) => `
        <div class="flow-node">${step}</div>
        ${idx < data.flow.length - 1 ? '<span class="flow-arrow">&rarr;</span>' : ''}
      `)
      .join('');

    // Features
    labFeatures.innerHTML = data.features
      .map(f => `<li style="margin-bottom: 0.5rem; color: var(--text-secondary);">${f}</li>`)
      .join('');

    if (labGithubBtn) labGithubBtn.href = data.github;
    if (labDemoBtn) labDemoBtn.href = data.demo;

    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';

    if (window.soundEngine) window.soundEngine.playClick();
  }

  function closeProjectLab() {
    if (!overlay) return;
    overlay.classList.remove('active');
    document.body.style.overflow = '';
    if (window.soundEngine) window.soundEngine.playClick();
  }

  // Bind explore buttons
  document.querySelectorAll('.explore-lab-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const projId = btn.getAttribute('data-project');
      openProjectLab(projId);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeProjectLab);

  if (overlay) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeProjectLab();
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay && overlay.classList.contains('active')) {
      closeProjectLab();
    }
  });

  // ==========================================================================
  // 3D CARD TILT EFFECT (Mouse Parallax)
  // ==========================================================================
  const cards = document.querySelectorAll('.project-card, .holo-card');
  cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -7;
      const rotateY = ((x - centerX) / centerX) * 7;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
  });
})();
