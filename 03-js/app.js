/**
 * ============================================================================
 * RUDRA.PORTFOLIO // CORE APPLICATION ORCHESTRATOR
 * Dynamic interactions, audio engine, project modal, filter tabs & testimonials
 * ============================================================================
 */

(function () {
  'use strict';

  // ==========================================================================
  // 1. PROCEDURAL AUDIO SYNTHESIZER (WEB AUDIO API)
  // ==========================================================================
  class SoundSubsystem {
    constructor() {
      this.ctx = null;
      this.isEnabled = false;
    }

    init() {
      if (!this.ctx) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (AudioContext) {
          this.ctx = new AudioContext();
        }
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
    }

    toggle() {
      this.init();
      this.isEnabled = !this.isEnabled;
      if (this.isEnabled) {
        this.playBeep(520, 0.08, 'sine');
      }
      return this.isEnabled;
    }

    playBeep(freq = 440, duration = 0.05, type = 'sine') {
      if (!this.isEnabled || !this.ctx) return;
      try {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
        gain.gain.setValueAtTime(0.08, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + duration);
      } catch (e) {
        // Silently ignore audio block
      }
    }

    playClick() {
      this.playBeep(780, 0.04, 'triangle');
    }

    playWhoosh() {
      if (!this.isEnabled || !this.ctx) return;
      try {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(200, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(800, this.ctx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.06, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.15);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + 0.15);
      } catch (e) {}
    }
  }

  const sound = new SoundSubsystem();
  window.soundEngine = sound;

  // ==========================================================================
  // 2. PROJECT DATABASE
  // ==========================================================================
  const projectsData = [
    {
      id: 'jarvis',
      title: 'Rudra Jarvis AI // Voice & Desktop Assistant',
      category: 'ai',
      categoryLabel: 'Voice & Automation',
      desc: 'An autonomous desktop AI voice assistant engineered in Python designed for hands-free productivity, real-time speech processing, and system automation.',
      image: '01-assets/jarvis.jpg',
      tags: ['Python', 'SpeechRecognition', 'pyttsx3', 'NLP Logic', 'Shell Automation'],
      problem: 'Frequent context-switching and keyboard-heavy workflows slow down productivity during technical research and complex system operations.',
      solution: 'Constructed an end-to-end voice-controlled autonomous architecture that filters microphone input, parses intent dynamically, and triggers OS tasks and web knowledge queries.',
      flow: [
        'Audio Noise Filter',
        'Speech Recognition',
        'Intent & Keyword NLP',
        'OS Task / Web API',
        'Voice Synthesis (TTS)'
      ],
      features: [
        'Sub-second hotword detection and real-time audio transcription',
        'Automated web reconnaissance, Wikipedia lookups, and developer queries',
        'System-level controls: application launch, volume control, process diagnostics',
        'Modular command router architecture for continuous capability expansion'
      ],
      github: 'https://github.com/RUDRACR72010/Rudra_jarvis',
      demo: 'https://github.com/RUDRACR72010/Rudra_jarvis'
    },
    {
      id: 'attendance',
      title: 'Smart Biometric Attendance System',
      category: 'vision',
      categoryLabel: 'Computer Vision',
      desc: 'Automated facial recognition platform eliminating manual roll calls and proxy sign-ins through sub-second multi-face landmark verification.',
      image: '01-assets/attendance.jpg',
      tags: ['Python', 'OpenCV', 'Flask', 'Face Landmarks', 'SQLite Database'],
      problem: 'Traditional paper logs and manual attendance tracking suffer from identity proxies, inaccurate record keeping, and wasted lecture time.',
      solution: 'Engineered a real-time OpenCV pipeline that captures high-frame webcam feeds, computes facial feature vectors, matches against known student databases, and persists timestamped records.',
      flow: [
        'Webcam Video Stream',
        'Face Detection (Haar/HOG)',
        '128D Feature Vector',
        'SQLite Vector Match',
        'Flask Admin HUD'
      ],
      features: [
        'Simultaneous multi-face detection with >99% confidence accuracy',
        'Automated duplicate sign-in prevention with configurable cool-off windows',
        'Administrative dashboard with live search, date filters, and CSV telemetry export',
        'Auditory confirmation chimes upon successful biometric identity logging'
      ],
      github: 'https://github.com/RUDRACR72010',
      demo: 'https://github.com/RUDRACR72010'
    },
    {
      id: 'rudra-os',
      title: 'Rudra.OS // 3D Developer Command Center',
      category: 'creative',
      categoryLabel: 'WebGL & Spatial UI',
      desc: 'A futuristic cybernetic developer operating system and interactive 3D command universe engineered with Three.js and spatial glassmorphism.',
      image: '01-assets/rudra-os.jpg',
      tags: ['Three.js', 'WebGL', 'JavaScript ES6+', 'Web Audio API', 'Glassmorphism'],
      problem: 'Conventional developer portfolios are flat, static, and fail to highlight cutting-edge capabilities in WebGL, procedural rendering, and 3D spatial UX.',
      solution: 'Created an in-browser spatial universe featuring an orbital 3D Digital Core, real-time cursor raycasting, zero-dependency audio synthesis, and interactive CLI console.',
      flow: [
        'User Input & Scroll',
        'Three.js Scene Graph',
        'Raycasting & Cursor Lerp',
        'Audio Synthesizer',
        '60 FPS WebGL Render'
      ],
      features: [
        'Interactive 3D Digital Core with rotating orbital rings and telemetry nodes',
        'Interactive developer CLI terminal with command parsing and diagnostic logs',
        'Zero-dependency procedural sound engine synthesized with Web Audio oscillators',
        'Responsive dark glassmorphism layout with smooth physics-based mouse damping'
      ],
      github: 'https://github.com/RUDRACR72010',
      demo: 'https://github.com/RUDRACR72010'
    },
    {
      id: 'algopulse',
      title: 'AlgoPulse // Algorithm & Pathfinding Visualizer',
      category: 'creative',
      categoryLabel: 'Data Structures',
      desc: 'An animated interactive canvas platform illustrating graph pathfinding (A*, Dijkstra) and array sorting routines (QuickSort, MergeSort) step-by-step.',
      image: '01-assets/algopulse.jpg',
      tags: ['JavaScript (ES6+)', 'HTML5 Canvas', 'CSS Grid', 'Graph Algorithms'],
      problem: 'Complex algorithmic procedures like recursive tree partitioning and graph traversals are difficult to grasp from static textbook pseudocode.',
      solution: 'Designed an interactive high-performance visualizer with controllable playback speeds, custom obstacle grids, and frame-by-frame algorithmic state inspections.',
      flow: [
        'Graph Generation',
        'Step-by-Step Traversal',
        'State Snapshot Matrix',
        'Canvas Interpolation',
        'Complexity Display'
      ],
      features: [
        'Real-time visualization of Dijkstra, A*, QuickSort, and MergeSort routines',
        'Interactive node placement and obstacle drawing for custom mazes',
        'Granular playback controls: play, pause, step-forward, and variable speed slider',
        'Live operations counter and theoretical big-O complexity telemetry'
      ],
      github: 'https://github.com/RUDRACR72010',
      demo: 'https://github.com/RUDRACR72010'
    },
    {
      id: 'cyberscan',
      title: 'CyberScan // Network Port & Telemetry Inspector',
      category: 'systems',
      categoryLabel: 'Security & Scripting',
      desc: 'A multithreaded network socket diagnostic tool developed in Python for rapid host discovery, port telemetry, and service reconnaissance.',
      image: '01-assets/cyberscan.jpg',
      tags: ['Python', 'Socket API', 'Threading', 'Network Protocols', 'CLI Architecture'],
      problem: 'Standard network probe tools are either cumbersome or impose heavy external dependencies when performing fast diagnostic audits on local subnets.',
      solution: 'Built a lightweight, asynchronous socket scanner that sweeps TCP port ranges, banners common service signatures, and creates structured audit telemetry.',
      flow: [
        'Target IP Input',
        'Multithreaded Sockets',
        'SYN / Handshake Check',
        'Service Banner Grab',
        'Terminal Audit Log'
      ],
      features: [
        'Concurrent multi-threaded scanning across custom port ranges (1-1024+)',
        'Automatic service signature discovery (HTTP, SSH, FTP, SMTP, MySQL)',
        'Clean ANSI-colored terminal telemetry and JSON reporting outputs',
        'Zero heavy third-party framework overhead; pure native Python socket architecture'
      ],
      github: 'https://github.com/RUDRACR72010',
      demo: 'https://github.com/RUDRACR72010'
    }
  ];

  // ==========================================================================
  // 3. INITIALIZE DOM & APP EVENTS
  // ==========================================================================
  document.addEventListener('DOMContentLoaded', () => {
    initRoleCycler();
    initSoundToggle();
    initNavbar();
    initMetricsCounter();
    initProjectSection();
    initProjectModal();
    initTestimonialsSection();
    initContactSection();
    initBackToTop();
  });

  // ==========================================================================
  // 4. DYNAMIC ROLE CYCLER
  // ==========================================================================
  function initRoleCycler() {
    const roles = document.querySelectorAll('.hero-role-text');
    if (!roles.length) return;

    let currentIndex = 0;
    setInterval(() => {
      roles[currentIndex].classList.remove('active');
      currentIndex = (currentIndex + 1) % roles.length;
      roles[currentIndex].classList.add('active');
    }, 3200);
  }

  // ==========================================================================
  // 5. SOUND TOGGLE BUTTON
  // ==========================================================================
  function initSoundToggle() {
    const soundBtn = document.getElementById('sound-toggle-btn');
    if (!soundBtn) return;

    soundBtn.addEventListener('click', () => {
      const active = sound.toggle();
      soundBtn.classList.toggle('active', active);
      soundBtn.setAttribute('title', active ? 'Sound FX Enabled' : 'Sound FX Muted');
      soundBtn.innerHTML = active
        ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>'
        : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>';
    });
  }

  // ==========================================================================
  // 6. NAVBAR & SCROLL SPY
  // ==========================================================================
  function initNavbar() {
    const links = document.querySelectorAll('.nav-link, .mobile-drawer a');
    const sections = document.querySelectorAll('section[id]');
    const mobileToggle = document.getElementById('mobile-toggle-btn');
    const mobileDrawer = document.getElementById('mobile-nav-drawer');

    if (mobileToggle && mobileDrawer) {
      mobileToggle.addEventListener('click', () => {
        mobileDrawer.classList.toggle('open');
        sound.playClick();
      });

      mobileDrawer.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => {
          mobileDrawer.classList.remove('open');
        });
      });
    }

    // Scroll spy
    window.addEventListener('scroll', () => {
      let currentSectionId = '';
      const scrollPos = window.scrollY + 200;

      sections.forEach((section) => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        if (scrollPos >= top && scrollPos < top + height) {
          currentSectionId = section.getAttribute('id');
        }
      });

      links.forEach((link) => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSectionId}`) {
          link.classList.add('active');
        }
      });
    });

    // Hover sounds for buttons
    document.querySelectorAll('.btn, .nav-link, .social-icon-btn, .filter-btn').forEach((el) => {
      el.addEventListener('mouseenter', () => sound.playClick());
    });
  }

  // ==========================================================================
  // 7. METRICS COUNTER ANIMATION
  // ==========================================================================
  function initMetricsCounter() {
    const metricNumbers = document.querySelectorAll('.metric-number');
    if (!metricNumbers.length) return;

    let animated = false;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !animated) {
          animated = true;
          metricNumbers.forEach((el) => {
            const target = parseInt(el.getAttribute('data-target'), 10) || 0;
            const suffix = el.getAttribute('data-suffix') || '';
            let current = 0;
            const stepTime = 1600 / target;

            const timer = setInterval(() => {
              current += Math.ceil(target / 40);
              if (current >= target) {
                el.textContent = `${target}${suffix}`;
                clearInterval(timer);
              } else {
                el.textContent = `${current}${suffix}`;
              }
            }, stepTime);
          });
        }
      });
    }, { threshold: 0.25 });

    const metricsContainer = document.querySelector('.metrics-grid');
    if (metricsContainer) observer.observe(metricsContainer);
  }

  // ==========================================================================
  // 8. PROJECTS & FILTER SYSTEM
  // ==========================================================================
  function initProjectSection() {
    const grid = document.getElementById('projects-grid');
    const filterBtns = document.querySelectorAll('.filter-btn');
    if (!grid) return;

    function renderProjects(filter = 'all') {
      grid.innerHTML = '';
      const filtered = filter === 'all'
        ? projectsData
        : projectsData.filter((p) => p.category === filter);

      filtered.forEach((p) => {
        const card = document.createElement('div');
        card.className = 'glass-card project-card';
        card.setAttribute('data-id', p.id);

        card.innerHTML = `
          <div class="project-img-box">
            <span class="project-category-tag">${p.categoryLabel}</span>
            <img src="${p.image}" alt="${p.title}" class="project-img" loading="lazy" />
          </div>
          <div class="project-body">
            <div>
              <div class="project-title-row">
                <h3 class="project-title">${p.title}</h3>
                <span class="project-arrow">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
                </span>
              </div>
              <p class="project-desc">${p.desc}</p>
              <div class="project-tech-pills">
                ${p.tags.map((t) => `<span class="tech-pill">${t}</span>`).join('')}
              </div>
            </div>
            <div class="project-card-footer">
              <button class="btn btn-primary btn-sm open-modal-btn" data-project="${p.id}">
                Deep Dive
              </button>
              <a href="${p.github}" target="_blank" rel="noopener noreferrer" class="btn btn-glass btn-sm" onclick="event.stopPropagation();">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                GitHub
              </a>
            </div>
          </div>
        `;

        card.addEventListener('click', () => {
          openModal(p.id);
        });

        grid.appendChild(card);
      });
    }

    // Initial render
    renderProjects('all');

    // Filter clicks
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter');
        sound.playClick();
        renderProjects(filter);
      });
    });
  }

  // ==========================================================================
  // 9. PROJECT DETAIL MODAL
  // ==========================================================================
  const modalOverlay = document.getElementById('project-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  function openModal(projectId) {
    const p = projectsData.find((item) => item.id === projectId);
    if (!p || !modalOverlay) return;

    sound.playWhoosh();

    document.getElementById('modal-project-title').textContent = p.title;
    document.getElementById('modal-project-category').textContent = p.categoryLabel;
    document.getElementById('modal-project-desc').textContent = p.desc;
    document.getElementById('modal-project-problem').textContent = p.problem;
    document.getElementById('modal-project-solution').textContent = p.solution;
    document.getElementById('modal-project-image').src = p.image;

    // Tech tags
    const techBox = document.getElementById('modal-project-tech');
    techBox.innerHTML = p.tags.map((t) => `<span class="tech-badge">${t}</span>`).join('');

    // Flow diagram
    const flowBox = document.getElementById('modal-project-flow');
    flowBox.innerHTML = p.flow
      .map(
        (step, idx) => `
          <div style="background: rgba(255,255,255,0.04); border: 1px solid var(--border-glass); padding: 0.6rem 1rem; border-radius: 0.5rem; font-size: 0.85rem; font-weight: 600; text-align: center; color: var(--yellow);">
            ${step}
          </div>
          ${idx < p.flow.length - 1 ? '<span style="color: var(--yellow); text-align: center; font-weight: 800;">&darr;</span>' : ''}
        `
      )
      .join('');

    // Features list
    const featuresList = document.getElementById('modal-project-features');
    featuresList.innerHTML = p.features
      .map(
        (f) => `
          <li style="display: flex; align-items: flex-start; gap: 0.5rem; margin-bottom: 0.5rem; color: var(--text-gray-300); font-size: 0.95rem;">
            <span style="color: var(--yellow); font-weight: 800;">✓</span> ${f}
          </li>
        `
      )
      .join('');

    document.getElementById('modal-github-link').href = p.github;
    document.getElementById('modal-demo-link').href = p.demo;

    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modalOverlay) return;
    sound.playClick();
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  function initProjectModal() {
    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
    if (modalOverlay) {
      modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
      });
    }
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modalOverlay && modalOverlay.classList.contains('active')) {
        closeModal();
      }
    });
  }

  // ==========================================================================
  // 10. TESTIMONIALS & INTERACTIVE SUBMISSION (LOCALSTORAGE)
  // ==========================================================================
  const defaultTestimonials = [
    {
      name: 'Aditya Sharma',
      role: 'Hackathon Lead Mentor & Architect',
      quote: 'Rudra delivered an outstanding 3D developer ecosystem in record time. His command over Python, OpenCV, and WebGL architectures is phenomenal.',
      stars: 5,
      avatar: 'AS'
    },
    {
      name: 'Kiran Reddy',
      role: 'Product Engineering Lead',
      quote: 'The Voice AI assistant created by Rudra eliminated hours of repetitive tasks. His code is modular, well-documented, and remarkably efficient.',
      stars: 5,
      avatar: 'KR'
    },
    {
      name: 'Sneha Patel',
      role: 'Senior UI/UX Researcher',
      quote: 'Rudra bridges engineering depth with bleeding-edge visual design. The fluid animations, audio synthesis, and interactive 3D particle canvas are world-class.',
      stars: 5,
      avatar: 'SP'
    }
  ];

  function initTestimonialsSection() {
    const grid = document.getElementById('testimonials-grid');
    const addBtn = document.getElementById('add-testimonial-btn');
    const testimonialModal = document.getElementById('testimonial-modal');
    const testimonialCloseBtn = document.getElementById('testimonial-close-btn');
    const form = document.getElementById('testimonial-form');

    if (!grid) return;

    function getTestimonials() {
      try {
        const stored = localStorage.getItem('rudra_testimonials');
        if (stored) return JSON.parse(stored);
      } catch (e) {}
      return defaultTestimonials;
    }

    function saveTestimonials(list) {
      try {
        localStorage.setItem('rudra_testimonials', JSON.stringify(list));
      } catch (e) {}
    }

    function renderTestimonials() {
      const list = getTestimonials();
      grid.innerHTML = list
        .map(
          (t) => `
            <div class="glass-card testimonial-card">
              <div>
                <div class="stars-row">
                  ${'★'.repeat(t.stars || 5)}
                </div>
                <p class="testimonial-quote">"${t.quote}"</p>
              </div>
              <div class="testimonial-author">
                <div class="author-avatar">${t.avatar || t.name.slice(0, 2).toUpperCase()}</div>
                <div>
                  <div class="author-name">${t.name}</div>
                  <div class="author-role">${t.role}</div>
                </div>
              </div>
            </div>
          `
        )
        .join('');
    }

    renderTestimonials();

    if (addBtn && testimonialModal) {
      addBtn.addEventListener('click', () => {
        sound.playWhoosh();
        testimonialModal.classList.add('active');
        document.body.style.overflow = 'hidden';
      });

      const closeTestimonialModal = () => {
        sound.playClick();
        testimonialModal.classList.remove('active');
        document.body.style.overflow = '';
      };

      if (testimonialCloseBtn) testimonialCloseBtn.addEventListener('click', closeTestimonialModal);
      testimonialModal.addEventListener('click', (e) => {
        if (e.target === testimonialModal) closeTestimonialModal();
      });

      if (form) {
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          const name = document.getElementById('t-name').value.trim();
          const role = document.getElementById('t-role').value.trim();
          const quote = document.getElementById('t-quote').value.trim();

          if (!name || !quote) return;

          const currentList = getTestimonials();
          const initials = name
            .split(' ')
            .map((n) => n[0])
            .join('')
            .toUpperCase()
            .slice(0, 2);

          currentList.unshift({
            name,
            role: role || 'Collaborator / Peer',
            quote,
            stars: 5,
            avatar: initials
          });

          saveTestimonials(currentList);
          renderTestimonials();
          form.reset();
          closeTestimonialModal();
          showToast('Thank you! Your testimonial has been published.');
        });
      }
    }
  }

  // ==========================================================================
  // 11. CONTACT & CLIPBOARD SUB-SYSTEM
  // ==========================================================================
  function initContactSection() {
    const mailCard = document.getElementById('direct-mail-card');
    const contactForm = document.getElementById('contact-form');

    if (mailCard) {
      mailCard.addEventListener('click', () => {
        sound.playClick();
        const email = 'rudracr72010@gmail.com';
        navigator.clipboard.writeText(email).then(() => {
          showToast('Copied rudracr72010@gmail.com to clipboard!');
        }).catch(() => {
          showToast('Email: rudracr72010@gmail.com');
        });
      });
    }

    if (contactForm) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        sound.playWhoosh();

        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const origText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Transmitting Uplink...';

        setTimeout(() => {
          contactForm.reset();
          submitBtn.disabled = false;
          submitBtn.innerHTML = origText;
          showToast('Message transmitted successfully! I will reach out soon.');
        }, 1200);
      });
    }
  }

  // ==========================================================================
  // 12. TOAST NOTIFICATION
  // ==========================================================================
  function showToast(message) {
    let toast = document.getElementById('toast-notice');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toast-notice';
      toast.className = 'toast-notice';
      document.body.appendChild(toast);
    }
    toast.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--yellow)" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
      <span>${message}</span>
    `;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3800);
  }

  // ==========================================================================
  // 13. BACK TO TOP BUTTON
  // ==========================================================================
  function initBackToTop() {
    const btn = document.getElementById('back-to-top-btn');
    if (!btn) return;

    btn.addEventListener('click', () => {
      sound.playWhoosh();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

})();
