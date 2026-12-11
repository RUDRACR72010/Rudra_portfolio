/**
 * ============================================================================
 * RUDRA.PORTFOLIO // 3D INTERACTIVE PARTICLE CANVA ENGINE
 * Inspired by devendhar-portfolio-3d cursor dispersion & kinetic constellation
 * ============================================================================
 */

(function () {
  'use strict';

  class ParticleCanvas {
    constructor(canvasId) {
      this.canvas = document.getElementById(canvasId);
      if (!this.canvas) return;

      this.ctx = this.canvas.getContext('2d');
      this.particles = [];
      this.numParticles = 140;
      this.maxConnectDistance = 110;
      this.mouse = {
        x: -9999,
        y: -9999,
        targetX: -9999,
        targetY: -9999,
        radius: 170,
        isActive: false
      };
      this.tilt = { x: 0, y: 0 };
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.animationFrameId = null;
      this.colors = [
        'rgba(250, 204, 21, 0.85)',   // Neon Amber / Yellow #facc15
        'rgba(253, 224, 71, 0.75)',   // Bright Light Yellow #fde047
        'rgba(34, 211, 238, 0.7)',    // Cyber Cyan #22d3ee
        'rgba(255, 255, 255, 0.8)'    // Bright Starlight White
      ];

      this.init();
    }

    init() {
      this.resize();
      this.createParticles();
      this.bindEvents();
      this.animate();
    }

    resize() {
      const rect = this.canvas.getBoundingClientRect();
      this.width = rect.width || this.canvas.parentElement.clientWidth || 500;
      this.height = rect.height || this.canvas.parentElement.clientHeight || 500;

      this.canvas.width = this.width * this.dpr;
      this.canvas.height = this.height * this.dpr;
      this.ctx.scale(this.dpr, this.dpr);

      // Adjust particle count for smaller screens
      if (this.width < 600) {
        this.numParticles = 75;
        this.maxConnectDistance = 85;
      } else {
        this.numParticles = 135;
        this.maxConnectDistance = 115;
      }
    }

    createParticles() {
      this.particles = [];
      const centerX = this.width / 2;
      const centerY = this.height / 2;

      for (let i = 0; i < this.numParticles; i++) {
        // Distribute in a soft 3D orbital / cloud shape around center
        const angle = Math.random() * Math.PI * 2;
        const radius = (Math.pow(Math.random(), 0.6)) * (Math.min(this.width, this.height) * 0.44);
        
        const origX = centerX + Math.cos(angle) * radius + (Math.random() - 0.5) * 40;
        const origY = centerY + Math.sin(angle) * radius + (Math.random() - 0.5) * 40;
        const z = Math.random() * 2 + 0.5; // Depth factor

        this.particles.push({
          x: origX,
          y: origY,
          originX: origX,
          originY: origY,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          radius: (Math.random() * 1.8 + 1.2) * (z * 0.8),
          color: this.colors[Math.floor(Math.random() * this.colors.length)],
          z: z,
          alpha: Math.random() * 0.4 + 0.4,
          pulse: Math.random() * Math.PI,
          pulseSpeed: 0.02 + Math.random() * 0.03
        });
      }
    }

    bindEvents() {
      const onMove = (clientX, clientY) => {
        const rect = this.canvas.getBoundingClientRect();
        this.mouse.x = clientX - rect.left;
        this.mouse.y = clientY - rect.top;
        this.mouse.isActive = true;

        // Subtle 3D perspective shift
        const normX = (this.mouse.x / this.width) - 0.5;
        const normY = (this.mouse.y / this.height) - 0.5;
        this.tilt.x = normX * 18;
        this.tilt.y = normY * 18;
      };

      this.canvas.addEventListener('mousemove', (e) => onMove(e.clientX, e.clientY));
      
      // Also track window mouse when over hero section
      const heroSec = document.getElementById('hero');
      if (heroSec) {
        heroSec.addEventListener('mousemove', (e) => {
          const rect = this.canvas.getBoundingClientRect();
          if (
            e.clientX >= rect.left - 50 &&
            e.clientX <= rect.right + 50 &&
            e.clientY >= rect.top - 50 &&
            e.clientY <= rect.bottom + 50
          ) {
            onMove(e.clientX, e.clientY);
          }
        });
        heroSec.addEventListener('mouseleave', () => {
          this.mouse.isActive = false;
          this.mouse.x = -9999;
          this.mouse.y = -9999;
        });
      }

      this.canvas.addEventListener('mouseleave', () => {
        this.mouse.isActive = false;
        this.mouse.x = -9999;
        this.mouse.y = -9999;
      });

      this.canvas.addEventListener('touchmove', (e) => {
        if (e.touches.length > 0) {
          onMove(e.touches[0].clientX, e.touches[0].clientY);
        }
      }, { passive: true });

      this.canvas.addEventListener('touchend', () => {
        this.mouse.isActive = false;
        this.mouse.x = -9999;
        this.mouse.y = -9999;
      });

      // Shockwave burst on click
      this.canvas.addEventListener('click', (e) => {
        const rect = this.canvas.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const clickY = e.clientY - rect.top;

        for (let p of this.particles) {
          const dx = p.x - clickX;
          const dy = p.y - clickY;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 220) {
            const force = (1 - dist / 220) * 22;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
          }
        }
      });

      let resizeTimer;
      window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          this.resize();
          this.createParticles();
        }, 150);
      });
    }

    animate() {
      this.ctx.clearRect(0, 0, this.width, this.height);

      // Connect filaments
      for (let i = 0; i < this.particles.length; i++) {
        const p1 = this.particles[i];

        for (let j = i + 1; j < this.particles.length; j++) {
          const p2 = this.particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < this.maxConnectDistance) {
            const alpha = (1 - dist / this.maxConnectDistance) * 0.22 * Math.min(p1.alpha, p2.alpha);
            this.ctx.beginPath();
            this.ctx.moveTo(p1.x, p1.y);
            this.ctx.lineTo(p2.x, p2.y);
            this.ctx.strokeStyle = `rgba(250, 204, 21, ${alpha})`;
            this.ctx.lineWidth = 0.85;
            this.ctx.stroke();
          }
        }
      }

      // Update & render particles
      for (let p of this.particles) {
        // Natural gentle drift
        p.pulse += p.pulseSpeed;
        const currentAlpha = p.alpha + Math.sin(p.pulse) * 0.2;

        // Physics: Cursor Repulsion
        if (this.mouse.isActive) {
          const dx = p.x - this.mouse.x;
          const dy = p.y - this.mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < this.mouse.radius && dist > 0) {
            // Force inversely proportional to distance
            const force = (1 - dist / this.mouse.radius) * 7.5;
            const dirX = dx / dist;
            const dirY = dy / dist;

            p.vx += dirX * force;
            p.vy += dirY * force;
          }
        }

        // Return force towards anchor/origin
        const homeX = p.originX + this.tilt.x * (p.z * 1.2);
        const homeY = p.originY + this.tilt.y * (p.z * 1.2);
        const homeDx = homeX - p.x;
        const homeDy = homeY - p.y;

        p.vx += homeDx * 0.025;
        p.vy += homeDy * 0.025;

        // Dampening
        p.vx *= 0.88;
        p.vy *= 0.88;

        p.x += p.vx;
        p.y += p.vy;

        // Draw particle with glowing halo
        this.ctx.save();
        this.ctx.beginPath();
        this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);

        // Radial glow
        this.ctx.shadowBlur = 10 * p.z;
        this.ctx.shadowColor = '#facc15';
        this.ctx.fillStyle = p.color;
        this.ctx.globalAlpha = Math.max(0.15, Math.min(1, currentAlpha));
        this.ctx.fill();
        this.ctx.restore();
      }

      this.animationFrameId = requestAnimationFrame(() => this.animate());
    }

    destroy() {
      if (this.animationFrameId) {
        cancelAnimationFrame(this.animationFrameId);
      }
    }
  }

  // Initialize once DOM is loaded
  document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('hero-particle-canvas');
    if (canvas) {
      window.particleCanvas = new ParticleCanvas('hero-particle-canvas');
    }
  });
})();
