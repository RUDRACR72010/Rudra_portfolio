/* ==========================================================================
   RUDRA.OS // MAIN APP COORDINATOR & SYSTEM CONTROLLER
   Boot sequence, sound toggle, contact uplink, navigation & Easter eggs
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // ==========================================================================
  // 1. BOOT SEQUENCE
  // ==========================================================================
  const bootScreen = document.getElementById('boot-screen');
  const bootLinesContainer = document.getElementById('boot-lines');
  const bootProgressFill = document.getElementById('boot-progress-fill');
  const enterBtn = document.getElementById('enter-universe-btn');

  const bootMessages = [
    { text: 'INITIALIZING RUDRA.OS // KERNEL v2.4.0', status: 'OK' },
    { text: 'STARTING 3D WEBGL ENGINE & DIGITAL CORE', status: 'OK' },
    { text: 'SYNTHESIZING PROCEDURAL AUDIO SUBSYSTEM', status: 'OK' },
    { text: 'LOADING REPOSITORY & PROJECT LAB SCHEMATICS', status: 'OK' },
    { text: 'CONNECTING AURA.AI NEURAL GUIDE MODULE', status: 'READY' },
    { text: 'SYSTEM OPERATIONAL // ALL STACKS VERIFIED', status: 'ONLINE' }
  ];

  let currentLine = 0;

  function runBootStep() {
    if (currentLine < bootMessages.length) {
      const msg = bootMessages[currentLine];
      const line = document.createElement('div');
      line.className = 'boot-line';
      line.innerHTML = `<span class="tag">&gt;</span> <span>${msg.text}</span> <span class="status">[${msg.status}]</span>`;
      if (bootLinesContainer) bootLinesContainer.appendChild(line);

      currentLine++;
      const progress = (currentLine / bootMessages.length) * 100;
      if (bootProgressFill) bootProgressFill.style.width = `${progress}%`;

      setTimeout(runBootStep, 250);
    } else {
      if (enterBtn) {
        enterBtn.style.display = 'inline-flex';
        enterBtn.classList.add('fadeIn');
      }
    }
  }

  // Start boot sequence
  setTimeout(runBootStep, 200);

  function enterDigitalWorld() {
    if (window.soundEngine) {
      window.soundEngine.init();
      window.soundEngine.toggleSound();
    }
    if (bootScreen) {
      bootScreen.classList.add('boot-finished');
    }
  }

  if (enterBtn) {
    enterBtn.addEventListener('click', enterDigitalWorld);
  }

  // Fast skip boot on space or enter
  window.addEventListener('keydown', (e) => {
    if ((e.code === 'Space' || e.key === 'Enter') && bootScreen && !bootScreen.classList.contains('boot-finished')) {
      enterDigitalWorld();
    }
  });

  // ==========================================================================
  // 2. AUDIO TOGGLE
  // ==========================================================================
  const soundBtn = document.getElementById('sound-toggle-btn');
  if (soundBtn) {
    soundBtn.addEventListener('click', () => {
      if (window.soundEngine) {
        const isEnabled = window.soundEngine.toggleSound();
        soundBtn.classList.toggle('sound-on', isEnabled);
        soundBtn.innerHTML = isEnabled
          ? '<i data-lucide="volume-2"></i>'
          : '<i data-lucide="volume-x"></i>';
        if (typeof lucide !== 'undefined') lucide.createIcons();
      }
    });
  }

  // ==========================================================================
  // 3. NAVIGATION & SCROLL-SPY
  // ==========================================================================
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-links a');
  const sections = document.querySelectorAll('section[id]');
  const mobileMenuBtn = document.getElementById('nav-mobile-btn');
  const mobileDrawer = document.getElementById('mobile-nav-drawer');

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileDrawer.classList.toggle('active');
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('active');
      });
    });
  }

  function highlightNavOnScroll() {
    const scrollY = window.scrollY + 200;
    sections.forEach((current) => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop;
      const sectionId = current.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }
  window.addEventListener('scroll', highlightNavOnScroll, { passive: true });

  // ==========================================================================
  // 4. CONTACT FORM UPLINK SIMULATION
  // ==========================================================================
  const contactForm = document.getElementById('uplink-contact-form');
  const submitBtn = document.getElementById('uplink-submit-btn');

  if (contactForm && submitBtn) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <span class="pulse-dot" style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#00f0ff;margin-right:8px;box-shadow:0 0 10px #00f0ff;"></span>
        TRANSMITTING PACKETS...
      `;

      if (window.soundEngine) window.soundEngine.playBoot();

      setTimeout(() => {
        submitBtn.innerHTML = `
          <i data-lucide="check-circle" style="width:16px;height:16px;margin-right:8px;"></i>
          CONNECTION REQUEST SENT // STATUS 200 OK
        `;
        submitBtn.style.borderColor = 'var(--emerald-core)';
        submitBtn.style.color = 'var(--emerald-core)';
        submitBtn.style.boxShadow = '0 0 20px rgba(16, 185, 129, 0.4)';
        if (typeof lucide !== 'undefined') lucide.createIcons();

        if (window.soundEngine) window.soundEngine.playClick();
        contactForm.reset();

        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;
          submitBtn.style.borderColor = '';
          submitBtn.style.color = '';
          submitBtn.style.boxShadow = '';
          if (typeof lucide !== 'undefined') lucide.createIcons();
        }, 4000);
      }, 1200);
    });
  }

  // ==========================================================================
  // 5. EASTER EGG: KONAMI CODE HYPERDRIVE
  // ==========================================================================
  const konamiSequence = [
    'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
    'b', 'a'
  ];
  let konamiIndex = 0;

  window.addEventListener('keydown', (e) => {
    if (e.key === konamiSequence[konamiIndex]) {
      konamiIndex++;
      if (konamiIndex === konamiSequence.length) {
        konamiIndex = 0;
        triggerHyperspace();
      }
    } else {
      konamiIndex = 0;
    }
  });

  function triggerHyperspace() {
    alert('HYPERDRIVE ENGAGED: Rudra.OS Particle Overclock Initiated!');
    if (window.rudra3d) window.rudra3d.triggerWarp();
  }

  // Initialize Lucide icons if available
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
});
