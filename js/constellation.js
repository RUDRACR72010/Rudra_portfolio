/* ==========================================================================
   RUDRA.OS // TECH CONSTELLATION INTERACTIVE GRAPH
   Interactive canvas node network for Rudra's tech stack
   ========================================================================== */

(function initConstellation() {
  const canvas = document.getElementById('constellation-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const titleEl = document.getElementById('node-info-title');
  const descEl = document.getElementById('node-info-desc');
  const tagsEl = document.getElementById('node-tags');

  // Tech stack dataset
  const techNodes = [
    {
      id: 'python',
      name: 'Python',
      category: 'Core Language',
      desc: 'Primary language for automation, computer vision, data manipulation, and backend web APIs.',
      xRatio: 0.22, yRatio: 0.35,
      connections: ['flask', 'opencv', 'sql'],
      color: '#00f0ff',
      tags: ['Automation', 'OpenCV', 'Backend', 'Scripting']
    },
    {
      id: 'flask',
      name: 'Flask',
      category: 'Backend Framework',
      desc: 'Lightweight WSGI web application framework used to build RESTful microservices and API gateways.',
      xRatio: 0.38, yRatio: 0.28,
      connections: ['python', 'sql', 'opencv'],
      color: '#38bdf8',
      tags: ['REST APIs', 'Microservices', 'Python', 'Routing']
    },
    {
      id: 'opencv',
      name: 'OpenCV',
      category: 'Computer Vision',
      desc: 'Real-time computer vision library powering face detection, biometric analysis, and camera stream recognition.',
      xRatio: 0.32, yRatio: 0.58,
      connections: ['python', 'flask'],
      color: '#10b981',
      tags: ['Face Recognition', 'Image Processing', 'Camera Pipelines']
    },
    {
      id: 'sql',
      name: 'SQL / SQLite',
      category: 'Database Architecture',
      desc: 'Relational database querying, schema modeling, ACID transactions, and data persistence for application state.',
      xRatio: 0.48, yRatio: 0.45,
      connections: ['python', 'flask', 'java'],
      color: '#f59e0b',
      tags: ['Relational DB', 'ACID', 'Queries', 'Persistence']
    },
    {
      id: 'javascript',
      name: 'JavaScript (ES6+)',
      category: 'Frontend & Logic',
      desc: 'Core web scripting language with modern asynchronous patterns, event loop mastery, DOM manipulation, and Web APIs.',
      xRatio: 0.62, yRatio: 0.32,
      connections: ['react', 'html', 'css'],
      color: '#facc15',
      tags: ['ES6+', 'Async/Await', 'Web APIs', 'Interactive UI']
    },
    {
      id: 'react',
      name: 'React.js',
      category: 'UI Library',
      desc: 'Component-driven declarative interface development, state management hooks, and responsive dynamic SPAs.',
      xRatio: 0.78, yRatio: 0.25,
      connections: ['javascript', 'html', 'css'],
      color: '#00f0ff',
      tags: ['Hooks', 'Components', 'Virtual DOM', 'State Management']
    },
    {
      id: 'html',
      name: 'HTML5',
      category: 'Semantic Web',
      desc: 'Accessible structural markup, semantic document architecture, SEO hierarchy, and multimedia integration.',
      xRatio: 0.68, yRatio: 0.58,
      connections: ['javascript', 'css', 'react'],
      color: '#ea580c',
      tags: ['Semantic Web', 'Accessibility', 'SEO', 'DOM']
    },
    {
      id: 'css',
      name: 'CSS3 / Modern Styling',
      category: 'Visual Design System',
      desc: 'Custom glassmorphism, responsive grid/flexbox layouts, CSS variables, keyframe animations, and 3D transforms.',
      xRatio: 0.82, yRatio: 0.52,
      connections: ['html', 'javascript', 'react'],
      color: '#38bdf8',
      tags: ['Glassmorphism', 'Animations', 'Responsive', 'Custom Properties']
    },
    {
      id: 'java',
      name: 'Java',
      category: 'OOP & Systems',
      desc: 'Robust object-oriented programming, algorithmic problem solving, inheritance hierarchies, and enterprise fundamentals.',
      xRatio: 0.52, yRatio: 0.72,
      connections: ['c', 'sql'],
      color: '#f97316',
      tags: ['OOP', 'Algorithms', 'Data Structures', 'Enterprise']
    },
    {
      id: 'c',
      name: 'C Programming',
      category: 'Foundational Systems',
      desc: 'Memory management, pointers, low-level data structures, algorithmic efficiency, and foundational computer science.',
      xRatio: 0.36, yRatio: 0.82,
      connections: ['java'],
      color: '#a855f7',
      tags: ['Memory Management', 'Pointers', 'Low-level Logic']
    },
    {
      id: 'git',
      name: 'Git',
      category: 'Version Control',
      desc: 'Distributed source code version control, branching strategies, conflict resolution, and commit hygiene.',
      xRatio: 0.15, yRatio: 0.70,
      connections: ['github', 'python'],
      color: '#f43f5e',
      tags: ['Branching', 'Merge Conflict Resolution', 'CLI']
    },
    {
      id: 'github',
      name: 'GitHub',
      category: 'DevOps & Collaboration',
      desc: 'Remote repository hosting, pull requests, open source workflows, documentation, and CI/CD pipelines.',
      xRatio: 0.22, yRatio: 0.88,
      connections: ['git'],
      color: '#ffffff',
      tags: ['Open Source', 'Collaboration', 'CI/CD', 'Documentation']
    }
  ];

  let width = (canvas.width = canvas.parentElement.clientWidth);
  let height = (canvas.height = 440);
  let hoveredNode = null;
  let mouseX = -9999;
  let mouseY = -9999;

  function resize() {
    width = canvas.width = canvas.parentElement.clientWidth;
    height = canvas.height = 440;
  }
  window.addEventListener('resize', resize);

  // Mouse coordinate tracker relative to canvas
  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;

    let found = null;
    techNodes.forEach((node) => {
      const nx = node.xRatio * width;
      const ny = node.yRatio * height;
      const dist = Math.hypot(mouseX - nx, mouseY - ny);
      if (dist < 26) {
        found = node;
      }
    });

    if (found !== hoveredNode) {
      hoveredNode = found;
      if (hoveredNode) {
        updateTelemetryPanel(hoveredNode);
        if (window.soundEngine) window.soundEngine.playHover();
      }
    }
  });

  canvas.addEventListener('mouseleave', () => {
    mouseX = -9999;
    mouseY = -9999;
  });

  function updateTelemetryPanel(node) {
    if (!titleEl || !descEl || !tagsEl) return;
    titleEl.textContent = `${node.name} // ${node.category}`;
    titleEl.style.color = node.color;
    descEl.textContent = node.desc;
    tagsEl.innerHTML = node.tags
      .map(tag => `<span class="telemetry-tag">${tag}</span>`)
      .join('');
  }

  // Animation Loop
  let frame = 0;
  function draw() {
    requestAnimationFrame(draw);
    frame += 0.02;
    ctx.clearRect(0, 0, width, height);

    // Draw connection lines
    techNodes.forEach((node) => {
      const x1 = node.xRatio * width;
      const y1 = node.yRatio * height;

      node.connections.forEach((targetId) => {
        const target = techNodes.find((n) => n.id === targetId);
        if (target) {
          const x2 = target.xRatio * width;
          const y2 = target.yRatio * height;

          const isConnected =
            hoveredNode &&
            (hoveredNode.id === node.id ||
             hoveredNode.id === target.id ||
             (hoveredNode.connections.includes(node.id) && hoveredNode.connections.includes(target.id)));

          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.strokeStyle = isConnected ? 'rgba(0, 240, 255, 0.7)' : 'rgba(255, 255, 255, 0.07)';
          ctx.lineWidth = isConnected ? 2 : 1;
          ctx.stroke();

          // Animated dynamic pulse particle along connection
          if (isConnected) {
            const pulseT = (Math.sin(frame * 2) + 1) / 2;
            const px = x1 + (x2 - x1) * pulseT;
            const py = y1 + (y2 - y1) * pulseT;
            ctx.beginPath();
            ctx.arc(px, py, 3, 0, Math.PI * 2);
            ctx.fillStyle = '#00f0ff';
            ctx.shadowColor = '#00f0ff';
            ctx.shadowBlur = 8;
            ctx.fill();
            ctx.shadowBlur = 0;
          }
        }
      });
    });

    // Draw technology nodes
    techNodes.forEach((node) => {
      const nx = node.xRatio * width;
      const ny = node.yRatio * height;
      const isHovered = hoveredNode && hoveredNode.id === node.id;
      const isConnected = hoveredNode && (hoveredNode.connections.includes(node.id) || isHovered);

      // Outer glow ring
      if (isHovered || isConnected) {
        ctx.beginPath();
        ctx.arc(nx, ny, isHovered ? 24 : 18, 0, Math.PI * 2);
        ctx.fillStyle = isHovered ? 'rgba(0, 240, 255, 0.2)' : 'rgba(0, 240, 255, 0.08)';
        ctx.fill();
      }

      // Main node core
      ctx.beginPath();
      ctx.arc(nx, ny, isHovered ? 12 : 9, 0, Math.PI * 2);
      ctx.fillStyle = isHovered ? '#ffffff' : (isConnected ? '#00f0ff' : '#1e293b');
      ctx.strokeStyle = node.color;
      ctx.lineWidth = 2;
      ctx.shadowColor = node.color;
      ctx.shadowBlur = isHovered ? 16 : 8;
      ctx.fill();
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Node text label
      ctx.font = `${isHovered ? 'bold 12px' : '11px'} "JetBrains Mono", monospace`;
      ctx.fillStyle = isHovered ? '#00f0ff' : (isConnected ? '#ffffff' : '#94a3b8');
      ctx.textAlign = 'center';
      ctx.fillText(node.name, nx, ny + (isHovered ? 26 : 22));
    });
  }

  draw();

  // View toggle (3D Constellation vs Matrix Grid)
  const constellationViewBtn = document.getElementById('view-constellation-btn');
  const matrixViewBtn = document.getElementById('view-matrix-btn');
  const canvasEl = document.getElementById('constellation-canvas');
  const fallbackGrid = document.getElementById('skills-grid-fallback');

  if (constellationViewBtn && matrixViewBtn && fallbackGrid) {
    constellationViewBtn.addEventListener('click', () => {
      constellationViewBtn.classList.add('active');
      matrixViewBtn.classList.remove('active');
      canvasEl.style.display = 'block';
      fallbackGrid.classList.remove('active');
    });

    matrixViewBtn.addEventListener('click', () => {
      matrixViewBtn.classList.add('active');
      constellationViewBtn.classList.remove('active');
      canvasEl.style.display = 'none';
      fallbackGrid.classList.add('active');
    });
  }
})();
