/* ==========================================================================
   RUDRA.OS // INTERACTIVE DEVELOPER CLI TERMINAL
   Interactive shell with command parser, audio feedback & Easter eggs
   ========================================================================== */

(function initTerminal() {
  const terminalBody = document.getElementById('terminal-body');
  const outputStream = document.getElementById('terminal-output-stream');
  const inputEl = document.getElementById('terminal-real-input');
  const chips = document.querySelectorAll('.term-cmd-chip');

  if (!outputStream || !inputEl) return;

  const commands = {
    help: () => `
<div class="term-msg-line term-text-cyan">RUDRA.OS KERNEL COMMAND DIRECTORY:</div>
<div class="term-msg-line">  <span class="term-text-yellow">about</span>       - Print bio and developer profile</div>
<div class="term-msg-line">  <span class="term-text-yellow">skills</span>      - Display full technology stack</div>
<div class="term-msg-line">  <span class="term-text-yellow">projects</span>    - List engineered projects & architecture</div>
<div class="term-msg-line">  <span class="term-text-yellow">jarvis</span>      - Launch Rudra Jarvis AI repository bridge</div>
<div class="term-msg-line">  <span class="term-text-yellow">journey</span>     - Display educational & building timeline</div>
<div class="term-msg-line">  <span class="term-text-yellow">contact</span>     - Display communication bridges & socials</div>
<div class="term-msg-line">  <span class="term-text-yellow">github</span>      - Launch GitHub repository bridge</div>
<div class="term-msg-line">  <span class="term-text-yellow">linkedin</span>    - Open LinkedIn professional profile</div>
<div class="term-msg-line">  <span class="term-text-yellow">email</span>       - Send message via direct email bridge</div>
<div class="term-msg-line">  <span class="term-text-yellow">matrix</span>      - Run digital rain diagnostic</div>
<div class="term-msg-line">  <span class="term-text-yellow">whoami</span>      - Display current session credentials</div>
<div class="term-msg-line">  <span class="term-text-yellow">date</span>        - Display active system timestamp</div>
<div class="term-msg-line">  <span class="term-text-yellow">clear</span>       - Clear the terminal screen</div>
<div class="term-msg-line">  <span class="term-text-purple">sudo rudra</span>  - [RESTRICTED] Developer root override</div>
`,

    about: () => `
<div class="term-msg-line term-text-cyan">[DOSSIER]: Rudra Pratap Shrivastava</div>
<div class="term-msg-line">Degree: Bachelor of Computer Applications (BCA)</div>
<div class="term-msg-line">Role: Aspiring Software Developer & Creative Technologist</div>
<div class="term-msg-line">Focus: Python, Automation, Computer Vision, Full-Stack Web Development</div>
<div class="term-msg-line">Philosophy: "Turn ideas into robust software with clean code and intuitive design."</div>
`,

    skills: () => `
<div class="term-msg-line term-text-cyan">[SYSTEM CAPABILITIES // TECH MATRIX]:</div>
<div class="term-msg-line">  <span class="term-text-green">Languages:</span>      Python, Java, C, JavaScript (ES6+), SQL, HTML5, CSS3</div>
<div class="term-msg-line">  <span class="term-text-green">Frameworks:</span>     Flask, OpenCV, React.js</div>
<div class="term-msg-line">  <span class="term-text-green">Databases:</span>      SQLite, Relational DBMS</div>
<div class="term-msg-line">  <span class="term-text-green">Tools & DevOps:</span> Git, GitHub, VS Code, Linux CLI, WebGL/Three.js</div>
<div class="term-msg-line">  <span class="term-text-purple">Exploring Now:</span>  System Design, Distributed Microservices, Cloud Architecture</div>
`,

    projects: () => `
<div class="term-msg-line term-text-cyan">[REPOSITORY SHOWCASE]:</div>
<div class="term-msg-line">  1. <span class="term-text-yellow">Rudra Jarvis AI</span> [Python | SpeechRecognition | TTS | Automation]</div>
<div class="term-msg-line">     Autonomous desktop & voice AI assistant. Type 'jarvis' or click repo bridge.</div>
<div class="term-msg-line">  2. <span class="term-text-yellow">Smart Attendance System</span> [Python | Flask | OpenCV | SQLite]</div>
<div class="term-msg-line">     Automated facial recognition pipeline eliminating manual attendance proxies.</div>
<div class="term-msg-line">  3. <span class="term-text-yellow">Rudra.OS Developer Command Center</span> [Three.js | WebGL | Web Audio API]</div>
<div class="term-msg-line">     Immersive 3D portfolio environment and interactive micro-kernel.</div>
<div class="term-msg-line">  4. <span class="term-text-yellow">AlgoPulse Visualizer</span> [JavaScript ES6+ | HTML5 Canvas]</div>
<div class="term-msg-line">     Interactive data structure & algorithmic traversal visualizer.</div>
<div class="term-msg-line">  5. <span class="term-text-yellow">CyberScan Inspector</span> [Python | Sockets | Network Security]</div>
<div class="term-msg-line">     High-speed lightweight TCP port and diagnostic network scanner.</div>
<div class="term-msg-line term-text-muted">(Click "EXPLORE" on any project card above for full architectural diagrams)</div>
`,

    jarvis: () => {
      window.open('https://github.com/RUDRACR72010/Rudra_jarvis', '_blank');
      return `<div class="term-msg-line term-text-green">Opening Rudra Jarvis AI repository (github.com/RUDRACR72010/Rudra_jarvis) in new secure tab...</div>`;
    },

    journey: () => `
<div class="term-msg-line term-text-cyan">[DEVELOPMENT VECTOR]:</div>
<div class="term-msg-line">  Phase 1: Foundations in C & Computational Logic</div>
<div class="term-msg-line">  Phase 2: Semantic Web Architecture (HTML/CSS/JS)</div>
<div class="term-msg-line">  Phase 3: Python Automation & Data Systems</div>
<div class="term-msg-line">  Phase 4: Computer Vision with OpenCV & Flask Web APIs</div>
<div class="term-msg-line">  Phase 5: 3D Graphics & Creative Web Engineering</div>
<div class="term-msg-line">  Phase 6: Problem Solving & Hackathon Endeavors</div>
<div class="term-msg-line">  Phase 7: Next Target &rarr; Enterprise Distributed Systems</div>
`,

    contact: () => `
<div class="term-msg-line term-text-cyan">[SECURE COMMUNICATION UPLINK]:</div>
<div class="term-msg-line">  Email:    rudrapratapshrivastava4@gmail.com</div>
<div class="term-msg-line">  GitHub:   github.com/RUDRACR72010</div>
<div class="term-msg-line">  LinkedIn: linkedin.com/in/rudra-pratap-bb520a39a</div>
<div class="term-msg-line">  Terminal: Type 'github' or 'linkedin' or 'email' to connect directly.</div>
`,

    socials: () => commands.contact(),
    social: () => commands.contact(),

    github: () => {
      window.open('https://github.com/RUDRACR72010', '_blank');
      return `<div class="term-msg-line term-text-green">Opening GitHub repository bridge (github.com/RUDRACR72010) in new secure tab...</div>`;
    },

    linkedin: () => {
      window.open('https://www.linkedin.com/in/rudra-pratap-bb520a39a?utm_source=share_via&utm_content=profile&utm_medium=member_android', '_blank');
      return `<div class="term-msg-line term-text-green">Opening LinkedIn profile in new secure tab...</div>`;
    },

    email: () => {
      window.location.href = 'mailto:rudrapratapshrivastava4@gmail.com';
      return `<div class="term-msg-line term-text-green">Opening mail client for direct transmission to rudrapratapshrivastava4@gmail.com...</div>`;
    },

    date: () => `
<div class="term-msg-line">SYSTEM CHRONO: ${new Date().toISOString()} | UPTIME: 99.98%</div>
`,

    whoami: () => `
<div class="term-msg-line">USER: GUEST_EXPLORER@RUDRA.OS [PERMISSIONS: READ-ONLY]</div>
<div class="term-msg-line">IP_NODE: LOCAL_SECURE_ROUTER | CIPHER: AES-GCM-256</div>
`,

    matrix: () => `
<div class="term-msg-line term-text-green">01001000 01100101 01101100 01101100 01101111 00100000 01010111 01101111 01110010 01101100 01100100</div>
<div class="term-msg-line term-text-green">WAKE UP, NEO... THE MATRIX HAS YOU. FOLLOW THE WHITE RABBIT.</div>
<div class="term-msg-line term-text-cyan">[DIAGNOSTIC COMPLETE: ALL BUFFERS HEALTHY]</div>
`,

    'sudo rudra': () => {
      if (window.soundEngine) window.soundEngine.playWarp();
      if (window.rudra3d) window.rudra3d.triggerWarp();
      return `
<div class="term-msg-line term-text-purple">===============================================================</div>
<div class="term-msg-line term-text-purple">   ACCESS GRANTED // OVERRIDE KEY ACCEPTED // ROOT USER INITIALIZED</div>
<div class="term-msg-line term-text-purple">===============================================================</div>
<div class="term-msg-line term-text-cyan">&gt; Welcome back, Architect Rudra.</div>
<div class="term-msg-line term-text-cyan">&gt; All sub-systems operational: 3D Core overclocked, Neural Link online.</div>
<div class="term-msg-line term-text-green">&gt; "Keep building what others think is impossible."</div>
`;
    },

    clear: () => {
      outputStream.innerHTML = '';
      return '';
    }
  };

  function handleCommand(rawCmd) {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    // Append user input line
    const userLine = document.createElement('div');
    userLine.className = 'terminal-msg-line';
    userLine.innerHTML = `<span class="terminal-prompt-sym">rudra@os:~$</span> <span class="term-text-cyan">${rawCmd}</span>`;
    outputStream.appendChild(userLine);

    if (window.soundEngine) {
      window.soundEngine.playKey();
    }

    // Process output
    if (commands[cmd]) {
      const response = commands[cmd]();
      if (response) {
        const respBlock = document.createElement('div');
        respBlock.innerHTML = response;
        outputStream.appendChild(respBlock);
      }
    } else {
      const errLine = document.createElement('div');
      errLine.className = 'term-msg-line';
      errLine.innerHTML = `<span style="color: #ef4444;">Command not found: '${cmd}'. Type <span class="term-text-yellow">'help'</span> for supported commands.</span>`;
      outputStream.appendChild(errLine);
    }

    // Scroll to bottom
    terminalBody.scrollTop = terminalBody.scrollHeight;
    inputEl.value = '';
  }

  inputEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      handleCommand(inputEl.value);
    } else if (window.soundEngine) {
      window.soundEngine.playKey();
    }
  });

  // Handle clickable chips
  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const cmd = chip.getAttribute('data-cmd');
      if (cmd) {
        inputEl.value = cmd;
        handleCommand(cmd);
      }
    });
  });
})();
