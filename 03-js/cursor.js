/* ==========================================================================
   RUDRA.OS // CUSTOM DUAL-STAGE MAGNETIC CURSOR
   ========================================================================== */

(function initCursor() {
  const dot = document.getElementById('custom-cursor-dot');
  const ring = document.getElementById('custom-cursor-ring');
  const label = ring ? ring.querySelector('.cursor-label') : null;

  if (!dot || !ring) return;

  // Touch device check
  if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) {
    dot.style.display = 'none';
    ring.style.display = 'none';
    return;
  }

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;
  let isHovered = false;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
  });

  function render() {
    // Smooth lerp for outer ring
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    ring.style.transform = `translate(${ringX}px, ${ringY}px)`;
    requestAnimationFrame(render);
  }
  requestAnimationFrame(render);

  function setCursorMode(mode, text = '') {
    if (text && label) {
      label.textContent = text;
      document.body.classList.add('cursor-hover');
    } else {
      document.body.classList.remove('cursor-hover');
    }
  }

  // Bind interactive elements with event delegation
  document.addEventListener('mouseover', (e) => {
    const target = e.target.closest('a, button, .project-card, .term-cmd-chip, .aura-chip, .toggle-pill');
    if (!target) {
      setCursorMode('default');
      return;
    }

    if (window.soundEngine) {
      window.soundEngine.playHover();
    }

    if (target.classList.contains('project-card') || target.classList.contains('explore-lab-btn')) {
      setCursorMode('project', 'EXPLORE');
    } else if (target.closest('.terminal-section-wrap') || target.classList.contains('term-cmd-chip')) {
      setCursorMode('terminal', 'EXEC');
    } else if (target.tagName === 'A' && target.target === '_blank') {
      setCursorMode('link', 'OPEN');
    } else {
      setCursorMode('view', 'VIEW');
    }
  });

  document.addEventListener('mouseout', (e) => {
    const target = e.target.closest('a, button, .project-card, .term-cmd-chip, .aura-chip, .toggle-pill');
    if (target) {
      setCursorMode('default');
    }
  });

  document.addEventListener('mousedown', () => {
    ring.style.transform += ' scale(0.85)';
    if (window.soundEngine) {
      window.soundEngine.playClick();
    }
  });
})();
