/* ==========================================================================
   RUDRA PRATAP SHRIVASTAVA // EDITORIAL PORTFOLIO INTERACTIONS
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // 0. Dark & Light theme toggle with localStorage persistence
  const themeBtn = document.getElementById("theme-toggle-btn");
  const applyTheme = (theme) => {
    const isLight = theme === "light";
    if (isLight) {
      document.documentElement.setAttribute("data-theme", "light");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    if (themeBtn) {
      themeBtn.title = isLight ? "Switch to Dark Mode" : "Switch to Light Mode";
      themeBtn.innerHTML = `<i data-lucide="${isLight ? "moon" : "sun"}" style="width: 17px; height: 17px;"></i>`;
    }
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  };

  const savedTheme = localStorage.getItem("rudra-theme") || "dark";
  applyTheme(savedTheme);

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const nextTheme = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
      localStorage.setItem("rudra-theme", nextTheme);
      applyTheme(nextTheme);
    });
  }

  if (window.lucide && typeof window.lucide.createIcons === "function") {
    window.lucide.createIcons();
  }

  // 1. Intro overlay auto-dismiss + skip
  const introOverlay = document.getElementById("intro-overlay");
  const skipIntroBtn = document.getElementById("intro-skip-btn");
  const closeIntro = () => {
    if (introOverlay) introOverlay.classList.add("is-done");
  };
  if (introOverlay) {
    setTimeout(closeIntro, 2100);
    if (skipIntroBtn) skipIntroBtn.addEventListener("click", closeIntro);
  }

  // 2. Smooth lerped cursor, ambient glow & 3D card tilt across all sections
  const cursor = document.getElementById("editorial-cursor");
  const cursorGlow = document.getElementById("cursor-glow");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (window.matchMedia("(hover: hover)").matches && !prefersReducedMotion) {
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let glowX = targetX;
    let glowY = targetY;
    let moved = false;

    window.addEventListener("mousemove", (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!moved) {
        moved = true;
        if (cursorGlow) cursorGlow.classList.add("is-active");
      }
    }, { passive: true });

    const animateCursor = () => {
      currentX += (targetX - currentX) * 0.2;
      currentY += (targetY - currentY) * 0.2;
      glowX += (targetX - glowX) * 0.08;
      glowY += (targetY - glowY) * 0.08;

      if (cursor) {
        cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      }
      if (cursorGlow) {
        cursorGlow.style.transform = `translate3d(${glowX}px, ${glowY}px, 0) translate(-50%, -50%)`;
      }
      requestAnimationFrame(animateCursor);
    };
    requestAnimationFrame(animateCursor);

    document.querySelectorAll("a, button, .service-card, .pillar-row, .skill-chip-card, .mindmap-node, .journey-card").forEach((el) => {
      el.addEventListener("mouseenter", () => cursor && cursor.classList.add("is-hover"));
      el.addEventListener("mouseleave", () => cursor && cursor.classList.remove("is-hover"));
    });

    // Smooth 3D tilt + specular sheen on cards in every section
    const reactiveCards = document.querySelectorAll(
      ".portrait-card, .about-portrait-box, .pillar-row, .skill-chip-card, .service-card, .project-showcase, .mindmap-node, .journey-card, .contact-form-card"
    );
    reactiveCards.forEach((card) => {
      card.classList.add("cursor-reactive-card");
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const px = (x / rect.width) - 0.5;
        const py = (y / rect.height) - 0.5;
        card.style.setProperty("--mx", `${x}px`);
        card.style.setProperty("--my", `${y}px`);
        card.style.transform = `perspective(900px) rotateX(${(-py * 4.5).toFixed(2)}deg) rotateY(${(px * 4.5).toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });

    // Cursor-reveal spotlight on Hero & About portraits
    document.querySelectorAll(".portrait-reveal-wrapper").forEach((wrap) => {
      let targetPx = wrap.clientWidth * 0.5;
      let targetPy = wrap.clientHeight * 0.45;
      let curPx = targetPx;
      let curPy = targetPy;
      let active = false;
      let rafId = 0;

      const stepReveal = () => {
        curPx += (targetPx - curPx) * 0.18;
        curPy += (targetPy - curPy) * 0.18;
        wrap.style.setProperty("--px", `${curPx.toFixed(1)}px`);
        wrap.style.setProperty("--py", `${curPy.toFixed(1)}px`);
        if (active || Math.abs(targetPx - curPx) > 0.4 || Math.abs(targetPy - curPy) > 0.4) {
          rafId = requestAnimationFrame(stepReveal);
        } else {
          rafId = 0;
        }
      };

      wrap.addEventListener("mouseenter", (e) => {
        const rect = wrap.getBoundingClientRect();
        targetPx = e.clientX - rect.left;
        targetPy = e.clientY - rect.top;
        curPx = targetPx;
        curPy = targetPy;
        active = true;
        wrap.classList.add("is-revealing");
        if (!rafId) rafId = requestAnimationFrame(stepReveal);
      });

      wrap.addEventListener("mousemove", (e) => {
        const rect = wrap.getBoundingClientRect();
        targetPx = e.clientX - rect.left;
        targetPy = e.clientY - rect.top;
        if (!rafId) rafId = requestAnimationFrame(stepReveal);
      });

      wrap.addEventListener("mouseleave", () => {
        active = false;
        wrap.classList.remove("is-revealing");
      });
    });
  }

  // 3. ScrambleText animation (GSAP-style character scramble reveal)
  const SCRAMBLE_SETS = {
    lower: "abcdefghijklmnopqrstuvwxyz",
    upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    num: "0123456789",
    xo: "XO",
    mix: "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789XO",
  };

  function scrambleText(el, finalText, { duration = 900, charset = "mix", revealDelay = 0.2 } = {}) {
    if (!el) return;
    if (prefersReducedMotion) {
      el.textContent = finalText;
      return;
    }
    const chars = SCRAMBLE_SETS[charset] || SCRAMBLE_SETS.mix;
    const len = finalText.length;
    const start = performance.now();
    if (el._scrambleRaf) cancelAnimationFrame(el._scrambleRaf);

    const frame = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const revealCount = Math.floor(Math.max(0, (progress - revealDelay) / (1 - revealDelay)) * len);
      let out = "";
      for (let i = 0; i < len; i += 1) {
        const ch = finalText[i];
        if (ch === " " || ch === "\n") {
          out += ch;
        } else if (i < revealCount || progress >= 1) {
          out += ch;
        } else {
          out += chars[Math.floor(Math.random() * chars.length)];
        }
      }
      el.textContent = out;
      if (progress < 1) {
        el._scrambleRaf = requestAnimationFrame(frame);
      } else {
        el._scrambleRaf = 0;
      }
    };
    el._scrambleRaf = requestAnimationFrame(frame);
  }

  // Hero name & rotating roles with ScrambleText
  const heroName = document.querySelector(".hero-name");
  if (heroName) {
    setTimeout(() => scrambleText(heroName, "Rudra", { duration: 950, charset: "upper" }), 2200);
  }

  const roleTarget = document.getElementById("hero-typing-role");
  const roles = [
    { text: "Python Developer", charset: "lower" },
    { text: "Web Developer", charset: "xo" },
    { text: "Computer Vision Dev", charset: "num" },
    { text: "BCA Student", charset: "upper" },
  ];
  if (roleTarget) {
    let roleIdx = 0;
    const cycleRole = () => {
      roleIdx = (roleIdx + 1) % roles.length;
      const next = roles[roleIdx];
      scrambleText(roleTarget, next.text, { duration: 1050, charset: next.charset });
    };
    setTimeout(() => {
      scrambleText(roleTarget, roles[0].text, { duration: 1000, charset: roles[0].charset });
      setInterval(cycleRole, 2800);
    }, 2250);
  }

  // Scramble section headings smoothly as they enter the viewport
  const scrambleObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const heading = entry.target;
        const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
        const textNodes = [];
        let node;
        while ((node = walker.nextNode())) {
          if (node.textContent && node.textContent.trim().length > 0) {
            textNodes.push({ node, original: node.textContent });
          }
        }
        textNodes.forEach(({ node: textNode, original }) => {
          const start = performance.now();
          const duration = 850;
          const chars = SCRAMBLE_SETS.mix;
          const run = (now) => {
            const p = Math.min(1, (now - start) / duration);
            const rev = Math.floor(p * original.length);
            let out = "";
            for (let i = 0; i < original.length; i += 1) {
              const c = original[i];
              out += (c === " " || c === "\n" || i < rev || p >= 1)
                ? c
                : chars[Math.floor(Math.random() * chars.length)];
            }
            textNode.textContent = out;
            if (p < 1) requestAnimationFrame(run);
          };
          if (!prefersReducedMotion) requestAnimationFrame(run);
        });
        scrambleObserver.unobserve(heading);
      });
    },
    { threshold: 0.35 }
  );
  document.querySelectorAll(".section-display").forEach((h) => scrambleObserver.observe(h));

  // 4. Mobile drawer & active nav links
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");
  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener("click", () => {
      mobileDrawer.classList.toggle("is-open");
    });
    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => mobileDrawer.classList.remove("is-open"));
    });
  }

  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");
  const updateActiveNav = () => {
    let activeId = "hero";
    const scrollPos = window.scrollY + 140;
    sections.forEach((sec) => {
      if (scrollPos >= sec.offsetTop) activeId = sec.id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
    });
  };
  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  // 5. Projects interactive showcase
  const showcaseProjects = [
    {
      id: "jarvis",
      num: "01",
      title: "Rudra Jarvis AI",
      category: "AUTONOMOUS AI ASSISTANT",
      summary: "An intelligent voice and desktop AI assistant engineered with Python for hands-free workflow automation, speech recognition, NLP, and dynamic voice synthesis.",
      image: "01-assets/jarvis.jpg",
      role: "Python & AI Systems Developer",
      workedOn: "Speech-to-text pipeline, intent routing, OS automation, and TTS response loops.",
      tech: ["Python", "SpeechRecognition", "NLP", "TTS", "Automation"],
      github: "https://github.com/RUDRACR72010/Rudra_jarvis",
    },
    {
      id: "attendance",
      num: "02",
      title: "Smart Attendance System",
      category: "BIOMETRIC VISION",
      summary: "Automated biometric facial recognition platform using Python, OpenCV, Flask, and SQLite to detect faces in real-time camera streams and log attendance.",
      image: "01-assets/attendance.jpg",
      role: "Computer Vision & Full-Stack Dev",
      workedOn: "Haar/HOG face detection, feature encoding, SQLite persistence, and Flask dashboard.",
      tech: ["Python", "OpenCV", "Flask", "SQLite", "NumPy"],
      github: "https://github.com/RUDRACR72010",
    },
    {
      id: "rudra-os",
      num: "03",
      title: "Rudra.OS Universe",
      category: "3D WEBGL",
      summary: "Interactive 3D developer universe combining Three.js WebGL scenes, procedural Web Audio synthesis, custom CLI terminal, and spatial UI.",
      image: "01-assets/rudra-os.jpg",
      role: "Creative & Frontend Developer",
      workedOn: "Three.js r128 scenes, custom HUD interactions, and Web Audio synthesizer.",
      tech: ["Three.js", "WebGL", "JavaScript", "CSS3"],
      github: "https://github.com/RUDRACR72010",
    },
    {
      id: "algopulse",
      num: "04",
      title: "AlgoPulse Visualizer",
      category: "ALGORITHMS",
      summary: "Interactive algorithmic canvas demonstrating pathfinding (A*, Dijkstra) and sorting routines (QuickSort, MergeSort) with real-time step inspection.",
      image: "01-assets/algopulse.jpg",
      role: "Frontend & Algorithms Developer",
      workedOn: "HTML5 Canvas grid engine, async step interpolation, and responsive controls.",
      tech: ["JavaScript", "Canvas", "Algorithms", "CSS Grid"],
      github: "https://github.com/RUDRACR72010",
    },
    {
      id: "cyberscan",
      num: "05",
      title: "CyberScan Inspector",
      category: "NETWORKING",
      summary: "Multithreaded Python socket utility to probe active network ports, inspect service banners, and export structured JSON telemetry reports.",
      image: "01-assets/cyberscan.jpg",
      role: "Systems & Network Developer",
      workedOn: "Concurrent socket scanning, banner grabbing, and JSON report formatting.",
      tech: ["Python", "Socket API", "Threading", "JSON"],
      github: "https://github.com/RUDRACR72010",
    },
  ];

  let currentProjectIndex = 0;
  const elNum = document.getElementById("proj-num");
  const elTitle = document.getElementById("proj-title");
  const elSummary = document.getElementById("proj-summary");
  const elImg = document.getElementById("proj-image");
  const elRole = document.getElementById("proj-role");
  const elWorked = document.getElementById("proj-worked");
  const elTech = document.getElementById("proj-tech");
  const elGithub = document.getElementById("proj-github");
  const elExplore = document.getElementById("proj-explore-btn");
  const tabBtns = document.querySelectorAll(".proj-tab-btn");

  const renderProject = (idx) => {
    const p = showcaseProjects[idx];
    if (!p) return;
    currentProjectIndex = idx;
    if (elNum) elNum.textContent = `${p.num} // ${p.category}`;
    if (elTitle) elTitle.textContent = p.title;
    if (elSummary) elSummary.textContent = p.summary;
    if (elImg) {
      elImg.src = p.image;
      elImg.alt = p.title;
    }
    if (elRole) elRole.textContent = p.role;
    if (elWorked) elWorked.textContent = p.workedOn;
    if (elTech) {
      elTech.innerHTML = p.tech.map((t) => `<span class="case-chip">${t}</span>`).join("");
    }
    if (elGithub) elGithub.href = p.github;
    if (elExplore) elExplore.setAttribute("data-project", p.id);
    tabBtns.forEach((btn, i) => btn.classList.toggle("active", i === idx));
  };

  tabBtns.forEach((btn, i) => {
    btn.addEventListener("click", () => renderProject(i));
  });
  renderProject(0);

  // 6. Smooth scroll progress bar, staggered section reveal & anchor ease
  const scrollProgress = document.getElementById("scroll-progress");
  const updateScrollProgress = () => {
    if (!scrollProgress) return;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
    scrollProgress.style.width = `${pct.toFixed(2)}%`;
  };
  window.addEventListener("scroll", updateScrollProgress, { passive: true });
  updateScrollProgress();

  // Stagger sibling .reveal cards inside grids
  document.querySelectorAll(".services-grid .reveal, .journey-list .reveal").forEach((el, idx) => {
    el.style.setProperty("--reveal-delay", `${(idx % 4) * 90}ms`);
  });

  const revealEls = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
  );
  revealEls.forEach((el) => revealObserver.observe(el));

  // Smooth anchor scrolling with header offset
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const id = anchor.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  });

  // 3D Cylindrical / Drum Scroll Animation on every section
  if (!prefersReducedMotion) {
    const scrollSections = Array.from(document.querySelectorAll("main > section"));
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;

    const updateSectionDrum = () => {
      const vh = window.innerHeight || 1;
      const currentY = window.scrollY;
      const rawDelta = currentY - lastScrollY;
      lastScrollY = currentY;
      scrollVelocity += (rawDelta - scrollVelocity) * 0.2;

      scrollSections.forEach((sec) => {
        const container = sec.querySelector(":scope > .container");
        if (!container) return;
        const rect = sec.getBoundingClientRect();
        // Normalized distance from viewport center (-1 above, 0 centered, +1 below)
        const secCenter = rect.top + Math.min(rect.height, vh) * 0.5;
        const norm = Math.max(-1.2, Math.min(1.2, (secCenter - vh * 0.5) / vh));

        // Deadzone around center so active reading content stays 100% flat & crisp
        const dead = 0.28;
        let tilt = 0;
        if (Math.abs(norm) > dead) {
          const excess = (Math.abs(norm) - dead) / (1.2 - dead);
          tilt = Math.sign(norm) * Math.pow(excess, 1.35) * -16;
        }
        // Subtle velocity kick while scrolling
        const velTilt = Math.max(-4, Math.min(4, scrollVelocity * -0.06));
        const finalTilt = tilt + velTilt;
        const scale = 1 - Math.min(0.05, Math.max(0, (Math.abs(norm) - dead) * 0.045));
        const opacity = 1 - Math.min(0.35, Math.max(0, (Math.abs(norm) - 0.55) * 0.55));

        container.style.transform = `perspective(1200px) rotateX(${finalTilt.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
        container.style.opacity = opacity.toFixed(3);
      });

      requestAnimationFrame(updateSectionDrum);
    };

    requestAnimationFrame(updateSectionDrum);
  }

  // 7. Contact form feedback
  const contactForm = document.getElementById("editorial-contact-form");
  const contactStatus = document.getElementById("contact-status");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (contactStatus) {
        contactStatus.textContent = "Message ready — opening your mail client or reach me directly at rudrapratapshrivastava4@gmail.com.";
      }
      contactForm.reset();
    });
  }
});
