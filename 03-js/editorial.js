/* ==========================================================================
   RUDRA PRATAP SHRIVASTAVA // EDITORIAL PORTFOLIO INTERACTIONS
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // 0. Dark & Light theme persistence (controlled via pull rope)
  const applyTheme = (theme) => {
    const isLight = theme === "light";
    if (isLight) {
      document.documentElement.setAttribute("data-theme", "light");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
  };

  const savedTheme = localStorage.getItem("rudra-theme") || "dark";
  applyTheme(savedTheme);

  const toggleTheme = () => {
    const nextTheme = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
    localStorage.setItem("rudra-theme", nextTheme);
    applyTheme(nextTheme);
  };

  // 0b. Interactive Dark / Light Mode Pull Rope with Spring Physics
  const ropeHandle = document.getElementById("theme-rope-handle");
  const ropePath = document.getElementById("theme-rope-path");
  if (ropeHandle && ropePath) {
    const restX = 0;
    const restY = 94;
    const pullThreshold = restY + 38;
    const maxPullY = 165;
    const maxSwingX = 36;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let posX = restX;
    let posY = restY;
    let velX = 0;
    let velY = 0;
    let lastPhysicsTime = 0;
    let isDragging = false;
    let dragMoved = false;
    let startClientX = 0;
    let startClientY = 0;
    let startPosX = restX;
    let startPosY = restY;
    let rafId = null;

    const renderRope = () => {
      const hx = 42 + posX;
      const hy = posY + 2;
      const cx = 42 + posX * 0.45;
      const cy = (4 + hy) * 0.52;
      ropePath.setAttribute("d", `M 42 4 Q ${cx.toFixed(2)} ${cy.toFixed(2)} ${hx.toFixed(2)} ${hy.toFixed(2)}`);

      const angle = Math.max(-18, Math.min(18, -posX * 0.42));
      ropeHandle.style.transform = `translate3d(calc(-50% + ${posX.toFixed(2)}px), ${posY.toFixed(2)}px, 0) rotate(${angle.toFixed(2)}deg)`;
      ropeHandle.classList.toggle("is-armed", posY >= pullThreshold);
    };

    const stepPhysics = (now) => {
      if (isDragging) {
        rafId = null;
        return;
      }

      const dt = lastPhysicsTime ? Math.min((now - lastPhysicsTime) / 1000, 0.032) : 1 / 60;
      lastPhysicsTime = now;

      const stiffnessX = 200;
      const stiffnessY = 260;
      const dampingX = 10.5;
      const dampingY = 12.5;

      const accX = (restX - posX) * stiffnessX - velX * dampingX;
      const accY = (restY - posY) * stiffnessY - velY * dampingY;

      velX += accX * dt;
      velY += accY * dt;
      posX += velX * dt;
      posY += velY * dt;

      renderRope();

      if (Math.abs(posX - restX) > 0.08 || Math.abs(posY - restY) > 0.08 || Math.abs(velX) > 1.5 || Math.abs(velY) > 1.5) {
        rafId = requestAnimationFrame(stepPhysics);
      } else {
        posX = restX;
        posY = restY;
        velX = 0;
        velY = 0;
        lastPhysicsTime = 0;
        renderRope();
        rafId = null;
      }
    };

    const ensurePhysicsRunning = () => {
      if (!rafId && !reducedMotion) {
        lastPhysicsTime = performance.now();
        rafId = requestAnimationFrame(stepPhysics);
      }
    };

    ropeHandle.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      isDragging = true;
      dragMoved = false;
      startClientX = e.clientX;
      startClientY = e.clientY;
      startPosX = posX;
      startPosY = posY;
      velX = 0;
      velY = 0;
      ropeHandle.classList.add("is-dragging");
      if (ropeHandle.setPointerCapture) {
        try { ropeHandle.setPointerCapture(e.pointerId); } catch (_) {}
      }
    });

    window.addEventListener("pointermove", (e) => {
      if (!isDragging) return;
      const dx = e.clientX - startClientX;
      const dy = e.clientY - startClientY;
      if (Math.hypot(dx, dy) > 5) dragMoved = true;

      // Rubber-band resistance past threshold
      const rawY = startPosY + dy;
      const resistedY = rawY > restY
        ? restY + Math.min(maxPullY - restY, (rawY - restY) * 0.78)
        : Math.max(58, rawY);

      posX = Math.max(-maxSwingX, Math.min(maxSwingX, startPosX + dx * 0.65));
      posY = resistedY;
      renderRope();
    });

    const releaseRope = () => {
      if (!isDragging) return;
      isDragging = false;
      ropeHandle.classList.remove("is-dragging");

      if (!dragMoved) {
        // Simple click/tap: smooth tug impulse and toggle theme
        toggleTheme();
        if (!reducedMotion) {
          velY = 760;
          velX = (Math.random() - 0.5) * 180;
          ensurePhysicsRunning();
        }
        return;
      }

      if (posY >= pullThreshold) {
        toggleTheme();
      }
      ropeHandle.classList.remove("is-armed");
      ensurePhysicsRunning();
    };

    window.addEventListener("pointerup", releaseRope);
    window.addEventListener("pointercancel", releaseRope);

    // Subtle idle breeze when hovering
    ropeHandle.addEventListener("mouseenter", () => {
      if (!isDragging && !reducedMotion) {
        velX += 95;
        ensurePhysicsRunning();
      }
    });

    renderRope();
  }

  if (window.lucide && typeof window.lucide.createIcons === "function") {
    window.lucide.createIcons();
  }

  // 1. Interactive "PULL ME INTO your team" Intro + 1-100% Loader + Warp-Zoom Exit
  const introOverlay = document.getElementById("intro-overlay");
  const skipIntroBtn = document.getElementById("intro-skip-btn");
  const hireMeBtn = document.getElementById("hire-me-btn");
  const introStage = document.getElementById("intro-interactive-stage");
  const handWrap = document.getElementById("intro-hand-wrap");
  const pinchDot = document.getElementById("intro-pinch-dot");
  const thread1 = document.getElementById("intro-thread-1");
  const thread2 = document.getElementById("intro-thread-2");
  const thread3 = document.getElementById("intro-thread-3");
  const percentNumEl = document.getElementById("intro-percent-num");
  const statusTextEl = document.getElementById("intro-status-text");
  const progressFillEl = document.getElementById("intro-progress-fill");
  const progressBarEl = document.getElementById("intro-progressbar");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (introOverlay) {
    document.body.classList.add("intro-locked");
    let currentProgress = 1;
    let isLoadingStarted = false;
    let isDismissed = false;
    let isEntering = !prefersReducedMotion;
    let ropeCaught = prefersReducedMotion;

    const getStatusLabel = (pct) => {
      if (!isLoadingStarted) return "PULL TO START";
      if (pct >= 100) return "SYSTEM READY";
      if (pct >= 86) return "COMPILING EXPERIENCE";
      if (pct >= 56) return "CALIBRATING INTERFACE";
      if (pct >= 26) return "LOADING 3D SHADERS & ASSETS";
      return "INITIALIZING KERNEL";
    };

    const renderProgress = (value) => {
      const exact = Math.max(1, Math.min(100, value));
      const clamped = Math.round(exact);
      const padded = String(clamped).padStart(2, "0");
      if (percentNumEl) percentNumEl.textContent = padded;
      if (progressFillEl) progressFillEl.style.width = `${exact.toFixed(2)}%`;
      if (progressBarEl) progressBarEl.setAttribute("aria-valuenow", String(clamped));
      if (statusTextEl) {
        const nextLabel = getStatusLabel(clamped);
        if (statusTextEl.textContent !== nextLabel) {
          statusTextEl.textContent = nextLabel;
        }
      }
    };

    // Interactive spring state for both HIRE ME button and Hand
    let btnOffsetX = 0;
    let btnOffsetY = 0;
    let btnVelX = 0;
    let btnVelY = 0;
    let handOffsetX = 0;
    let handOffsetY = 0;
    let handVelX = 0;
    let handVelY = 0;

    let activeTarget = null; // "btn" | "hand" | null
    let movedDrag = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let startOffsetX = 0;
    let startOffsetY = 0;
    let springRafId = null;
    let lastSpringTime = 0;

    const updateThreads = () => {
      if (!introStage || !pinchDot || !hireMeBtn) return;
      const stageRect = introStage.getBoundingClientRect();
      const pinchRect = pinchDot.getBoundingClientRect();
      const btnRect = hireMeBtn.getBoundingClientRect();

      const x2 = btnRect.left - stageRect.left + 8;
      const y2 = btnRect.top + btnRect.height * 0.5 - stageRect.top;

      // Before caught, the rope hangs right beside HIRE ME; once caught, it attaches to the hand's pinch
      const x1 = ropeCaught
        ? pinchRect.left + pinchRect.width * 0.5 - stageRect.left
        : x2 - 22;
      const y1 = ropeCaught
        ? pinchRect.top + pinchRect.height * 0.5 - stageRect.top
        : y2 + 44;

      const dist = Math.hypot(x2 - x1, y2 - y1);
      const pullMag = Math.hypot(btnOffsetX - handOffsetX, btnOffsetY - handOffsetY);
      const tension = ropeCaught ? Math.min(1, Math.max(0, pullMag / 80)) : 0;
      const sagBase = (1 - tension * 0.85) * Math.min(36, dist * 0.14);

      const midX = (x1 + x2) * 0.5;
      const midY = (y1 + y2) * 0.5;

      if (thread1) thread1.setAttribute("d", `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${midX.toFixed(1)} ${(midY + sagBase * 0.45).toFixed(1)} ${x2.toFixed(1)} ${(y2 - 12).toFixed(1)}`);
      if (thread2) thread2.setAttribute("d", `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${midX.toFixed(1)} ${(midY + sagBase * 0.95).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`);
      if (thread3) thread3.setAttribute("d", `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${midX.toFixed(1)} ${(midY + sagBase * 1.45).toFixed(1)} ${x2.toFixed(1)} ${(y2 + 12).toFixed(1)}`);
    };

    const renderActors = () => {
      if (hireMeBtn) {
        hireMeBtn.style.transform = `translate3d(${btnOffsetX.toFixed(2)}px, ${btnOffsetY.toFixed(2)}px, 0)`;
      }
      if (handWrap) {
        const effectiveHandX = handOffsetX + btnOffsetX * 0.14;
        const effectiveHandY = handOffsetY + btnOffsetY * 0.08;
        handWrap.style.transform = `translate3d(${effectiveHandX.toFixed(2)}px, ${effectiveHandY.toFixed(2)}px, 0)`;
      }
      updateThreads();
    };

    const stepSpring = (now) => {
      if (activeTarget || isDismissed) {
        springRafId = null;
        return;
      }
      const dt = lastSpringTime ? Math.min((now - lastSpringTime) / 1000, 0.032) : 1 / 60;
      lastSpringTime = now;

      const stiffness = 240;
      const damping = 14;

      btnVelX += ((0 - btnOffsetX) * stiffness - btnVelX * damping) * dt;
      btnVelY += ((0 - btnOffsetY) * stiffness - btnVelY * damping) * dt;
      btnOffsetX += btnVelX * dt;
      btnOffsetY += btnVelY * dt;

      handVelX += ((0 - handOffsetX) * stiffness - handVelX * damping) * dt;
      handVelY += ((0 - handOffsetY) * stiffness - handVelY * damping) * dt;
      handOffsetX += handVelX * dt;
      handOffsetY += handVelY * dt;

      renderActors();

      const stillMoving =
        Math.abs(btnOffsetX) > 0.15 || Math.abs(btnOffsetY) > 0.15 ||
        Math.abs(btnVelX) > 1.5 || Math.abs(btnVelY) > 1.5 ||
        Math.abs(handOffsetX) > 0.15 || Math.abs(handOffsetY) > 0.15 ||
        Math.abs(handVelX) > 1.5 || Math.abs(handVelY) > 1.5;

      if (stillMoving) {
        springRafId = requestAnimationFrame(stepSpring);
      } else {
        btnOffsetX = 0; btnOffsetY = 0; btnVelX = 0; btnVelY = 0;
        handOffsetX = 0; handOffsetY = 0; handVelX = 0; handVelY = 0;
        lastSpringTime = 0;
        renderActors();
        springRafId = null;
      }
    };

    const ensureSpring = () => {
      if (!springRafId && !prefersReducedMotion) {
        lastSpringTime = performance.now();
        springRafId = requestAnimationFrame(stepSpring);
      }
    };

    const dismissIntro = () => {
      if (isDismissed) return;
      isDismissed = true;
      renderProgress(100);
      if (prefersReducedMotion) {
        introOverlay.classList.add("is-done");
        document.body.classList.remove("intro-locked");
        return;
      }
      introOverlay.classList.add("is-warping");
      setTimeout(() => {
        introOverlay.classList.add("is-done");
        document.body.classList.remove("intro-locked");
      }, 560);
    };

    const startLoadingSequence = () => {
      if (isLoadingStarted || isDismissed) return;
      isLoadingStarted = true;
      if (prefersReducedMotion) {
        dismissIntro();
        return;
      }

      const loadStart = performance.now();
      const loadDuration = 1350;
      let lastTickTime = loadStart;

      const tick = (now) => {
        if (isDismissed) return;
        const dt = Math.min((now - lastTickTime) / 1000, 0.05);
        lastTickTime = now;

        const elapsed = now - loadStart;
        const t = Math.min(1, elapsed / loadDuration);
        const eased = 1 - Math.pow(1 - t, 3);
        const target = t >= 1 ? 100 : 1 + eased * 97;

        const lerpSpeed = t >= 1 ? 15 : 10;
        currentProgress += (target - currentProgress) * (1 - Math.exp(-lerpSpeed * dt));
        if (t >= 1 && currentProgress >= 99.4) {
          currentProgress = 100;
        }

        renderProgress(currentProgress);

        if (currentProgress >= 100) {
          setTimeout(dismissIntro, 180);
          return;
        }
        requestAnimationFrame(tick);
      };

      requestAnimationFrame(tick);
    };

    const beginDrag = (target, el, e) => {
      if (isEntering || isLoadingStarted || isDismissed) return;
      e.preventDefault();
      activeTarget = target;
      movedDrag = false;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      startOffsetX = target === "btn" ? btnOffsetX : handOffsetX;
      startOffsetY = target === "btn" ? btnOffsetY : handOffsetY;
      btnVelX = 0; btnVelY = 0;
      handVelX = 0; handVelY = 0;
      el.classList.add("is-dragging");
      if (introStage) introStage.classList.add("is-pulling");
      if (el.setPointerCapture) {
        try { el.setPointerCapture(e.pointerId); } catch (_) {}
      }
    };

    if (hireMeBtn) {
      hireMeBtn.addEventListener("pointerdown", (e) => beginDrag("btn", hireMeBtn, e));
    }
    if (handWrap) {
      handWrap.addEventListener("pointerdown", (e) => beginDrag("hand", handWrap, e));
    }

    window.addEventListener("pointermove", (e) => {
      if (!activeTarget) return;
      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;
      if (Math.hypot(dx, dy) > 6) movedDrag = true;

      if (activeTarget === "btn") {
        btnOffsetX = Math.max(-45, Math.min(130, startOffsetX + dx * 0.72));
        btnOffsetY = Math.max(-65, Math.min(65, startOffsetY + dy * 0.72));
      } else {
        handOffsetX = Math.max(-110, Math.min(45, startOffsetX + dx * 0.72));
        handOffsetY = Math.max(-55, Math.min(55, startOffsetY + dy * 0.72));
      }
      renderActors();
    });

    const releaseDrag = () => {
      if (!activeTarget) return;
      const released = activeTarget;
      activeTarget = null;
      if (hireMeBtn) hireMeBtn.classList.remove("is-dragging");
      if (handWrap) handWrap.classList.remove("is-dragging");
      if (introStage) introStage.classList.remove("is-pulling");

      const pullDistance = released === "btn"
        ? Math.hypot(btnOffsetX, btnOffsetY)
        : Math.hypot(handOffsetX, handOffsetY);

      if (!movedDrag || pullDistance >= 36) {
        // Snap spring back and start the 1-100% count before opening
        if (!movedDrag) {
          if (released === "btn") btnVelX = 420;
          else handVelX = -380;
        }
        ensureSpring();
        startLoadingSequence();
      } else {
        ensureSpring();
      }
    };

    window.addEventListener("pointerup", releaseDrag);
    window.addEventListener("pointercancel", releaseDrag);

    if (skipIntroBtn) {
      skipIntroBtn.addEventListener("click", dismissIntro);
    }

    window.addEventListener("resize", updateThreads, { passive: true });
    renderProgress(1);

    if (isEntering && handWrap) {
      const enterStart = performance.now();
      const reachDuration = 640;
      const pullBackDuration = 440;
      const startX = -Math.min(420, window.innerWidth * 0.45);
      // Measure exact gap so the hand's pinch reaches right up close to HIRE ME
      let reachTargetX = Math.min(260, window.innerWidth * 0.25);
      if (pinchDot && hireMeBtn) {
        const pinchR = pinchDot.getBoundingClientRect();
        const btnR = hireMeBtn.getBoundingClientRect();
        const gap = btnR.left - (pinchR.left + pinchR.width * 0.5);
        if (gap > 20) reachTargetX = gap - 18;
      }
      handOffsetX = startX;
      renderActors();

      const stepEntrance = (now) => {
        if (isDismissed) return;
        const elapsed = now - enterStart;

        if (elapsed < reachDuration) {
          // Hand slides in from left and reaches toward HIRE ME to catch the rope
          const p = Math.min(1, elapsed / reachDuration);
          const eased = 1 - Math.pow(1 - p, 3);
          handOffsetX = startX + (reachTargetX - startX) * eased;
        } else {
          if (!ropeCaught) {
            ropeCaught = true;
            btnVelX = -120;
            if (introStage) introStage.classList.add("is-pulling");
            setTimeout(() => {
              if (introStage && !activeTarget) introStage.classList.remove("is-pulling");
            }, 260);
          }
          // Hand pulls back to rest position holding the rope
          const pBack = Math.min(1, (elapsed - reachDuration) / pullBackDuration);
          const easedBack = 1 - Math.pow(1 - pBack, 3);
          handOffsetX = reachTargetX * (1 - easedBack);
        }

        renderActors();

        if (elapsed < reachDuration + pullBackDuration) {
          requestAnimationFrame(stepEntrance);
        } else {
          handOffsetX = 0;
          isEntering = false;
          ensureSpring();
        }
      };

      requestAnimationFrame(stepEntrance);
    } else {
      requestAnimationFrame(updateThreads);
    }
  }

  // 2. Smooth lerped cursor, ambient glow & 3D card tilt across all sections
  const cursor = document.getElementById("editorial-cursor");
  const cursorGlow = document.getElementById("cursor-glow");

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
    const setDrawerState = (open) => {
      mobileDrawer.classList.toggle("is-open", open);
      document.body.classList.toggle("drawer-open", open);
      mobileBtn.setAttribute("aria-expanded", String(open));
      mobileBtn.innerHTML = `<i data-lucide="${open ? "x" : "menu"}" style="width: 18px; height: 18px;"></i>`;
      if (window.lucide && typeof window.lucide.createIcons === "function") {
        window.lucide.createIcons();
      }
    };

    mobileBtn.addEventListener("click", () => {
      setDrawerState(!mobileDrawer.classList.contains("is-open"));
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setDrawerState(false));
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 900 && mobileDrawer.classList.contains("is-open")) {
        setDrawerState(false);
      }
    }, { passive: true });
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

  // 3D Cylindrical / Drum Scroll Animation on desktop viewports only
  if (!prefersReducedMotion) {
    const scrollSections = Array.from(document.querySelectorAll("main > section"));
    const desktopMq = window.matchMedia("(min-width: 901px)");
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;

    const resetSectionContainers = () => {
      scrollSections.forEach((sec) => {
        const container = sec.querySelector(":scope > .container");
        if (container) {
          container.style.transform = "";
          container.style.opacity = "";
        }
      });
    };

    const updateSectionDrum = () => {
      if (!desktopMq.matches) {
        resetSectionContainers();
        return;
      }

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

    desktopMq.addEventListener("change", (e) => {
      if (e.matches) {
        lastScrollY = window.scrollY;
        requestAnimationFrame(updateSectionDrum);
      } else {
        resetSectionContainers();
      }
    });

    if (desktopMq.matches) {
      requestAnimationFrame(updateSectionDrum);
    }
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
