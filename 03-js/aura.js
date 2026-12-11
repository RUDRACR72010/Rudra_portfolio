/* ==========================================================================
   RUDRA.OS // AURA.AI KNOWLEDGE ASSISTANT
   Intelligent verified digital guide for Rudra Pratap Shrivastava
   ========================================================================== */

(function initAuraAI() {
  const triggerBtn = document.getElementById('aura-orb-trigger');
  const chatWindow = document.getElementById('aura-chat-window');
  const closeBtn = document.getElementById('aura-close-btn');
  const messagesContainer = document.getElementById('aura-messages');
  const inputEl = document.getElementById('aura-input');
  const sendBtn = document.getElementById('aura-send-btn');
  const chipButtons = document.querySelectorAll('.aura-chip');

  if (!triggerBtn || !chatWindow) return;

  // Toggle chat window
  function toggleAura(show) {
    if (show) {
      chatWindow.classList.add('active');
      if (window.soundEngine) window.soundEngine.playClick();
      inputEl.focus();
    } else {
      chatWindow.classList.remove('active');
      if (window.soundEngine) window.soundEngine.playClick();
    }
  }

  triggerBtn.addEventListener('click', () => {
    const isActive = chatWindow.classList.contains('active');
    toggleAura(!isActive);
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => toggleAura(false));
  }

  // Verified knowledge database
  const knowledgeBase = [
    {
      patterns: ['who is rudra', 'who are you', 'about', 'background', 'intro', 'tell me about rudra'],
      response: "Rudra Pratap Shrivastava is a Bachelor of Computer Applications (BCA) student and an aspiring software developer. He specializes in Python, automation, computer vision, and modern web applications, focusing on building practical, high-impact systems."
    },
    {
      patterns: ['what does rudra build', 'what do you build', 'work', 'focus'],
      response: "Rudra builds intelligent computer vision systems (like automated biometric face-recognition attendance pipelines), backend web APIs with Flask, interactive 3D web experiences, and algorithmic tools."
    },
    {
      patterns: ['jarvis', 'rudra jarvis', 'voice assistant', 'ai assistant', 'speech assistant', 'desktop ai'],
      response: "<strong>Rudra Jarvis AI</strong> is an autonomous voice-activated desktop assistant engineered in Python! It features real-time speech recognition, natural language comprehension, system workflow automation, and voice synthesis. <br><a href='https://github.com/RUDRACR72010/Rudra_jarvis' target='_blank' style='color: var(--cyan-core); text-decoration: underline; font-weight: bold;'>Click here to view the Rudra Jarvis GitHub repository</a>."
    },
    {
      patterns: ['projects', 'smart attendance', 'portfolio', 'things built', 'show me projects'],
      response: "Rudra's highlighted projects include: <br>1. <a href='https://github.com/RUDRACR72010/Rudra_jarvis' target='_blank' style='color:var(--cyan-core); font-weight:bold;'>Rudra Jarvis AI</a> — Autonomous desktop voice assistant.<br>2. <strong>Smart Attendance System</strong> — Biometric face recognition with OpenCV & Flask.<br>3. <strong>Rudra.OS Universe</strong> — Interactive 3D WebGL command center."
    },
    {
      patterns: ['technologies', 'skills', 'tech stack', 'languages', 'python'],
      response: "Rudra's core stack includes: <strong>Python, Java, C, JavaScript (ES6+), HTML5, CSS3, SQL</strong>. His framework stack features <strong>Flask, OpenCV, and React.js</strong>, accompanied by Git and GitHub for version control."
    },
    {
      patterns: ['currently learning', 'learning', 'next target', 'future'],
      response: "Rudra is currently deepening his knowledge of distributed system architecture, cloud deployment, and advanced computer vision model optimization."
    },
    {
      patterns: ['github', 'repo', 'code', 'open github'],
      response: "You can explore Rudra's open-source repositories directly on GitHub! <br><a href='https://github.com/RUDRACR72010' target='_blank' style='color: var(--cyan-core); text-decoration: underline; font-weight: bold;'>Click here to open Rudra's GitHub (RUDRACR72010)</a>."
    },
    {
      patterns: ['linkedin', 'connect', 'social network', 'profile'],
      response: "Connect with Rudra Pratap on LinkedIn! <br><a href='https://www.linkedin.com/in/rudra-pratap-bb520a39a?utm_source=share_via&utm_content=profile&utm_medium=member_android' target='_blank' style='color: var(--cyan-core); text-decoration: underline; font-weight: bold;'>Click here to view Rudra's LinkedIn Profile</a>."
    },
    {
      patterns: ['contact', 'email', 'hire', 'reach', 'message', 'socials'],
      response: "You can reach Rudra directly via email at <a href='mailto:rudrapratapshrivastava4@gmail.com' style='color: var(--cyan-core); font-weight: bold;'>rudrapratapshrivastava4@gmail.com</a> or connect with him on <a href='https://www.linkedin.com/in/rudra-pratap-bb520a39a?utm_source=share_via&utm_content=profile&utm_medium=member_android' target='_blank' style='color: var(--cyan-core); text-decoration: underline; font-weight: bold;'>LinkedIn</a>. You can also use the Communication Portal form below on this page!"
    },
    {
      patterns: ['education', 'college', 'degree', 'bca', 'university'],
      response: "Rudra is pursuing a <strong>Bachelor of Computer Applications (BCA)</strong>, mastering Computer Science fundamentals including Object-Oriented Programming, Data Structures, Relational Database Management Systems, and Software Engineering."
    }
  ];

  function getAuraResponse(query) {
    const clean = query.toLowerCase().trim();
    for (const item of knowledgeBase) {
      if (item.patterns.some(p => clean.includes(p))) {
        return item.response;
      }
    }
    return "I am specialized in Rudra's verified portfolio data! You can ask me about his <strong>education (BCA)</strong>, <strong>skills (Python, OpenCV, Web Dev)</strong>, <strong>projects (Smart Attendance System)</strong>, or how to <strong>contact him</strong>.";
  }

  function appendMessage(sender, textHtml) {
    const msg = document.createElement('div');
    msg.className = `aura-msg-bubble aura-msg-${sender}`;
    msg.innerHTML = textHtml;
    messagesContainer.appendChild(msg);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    if (window.soundEngine) window.soundEngine.playKey();
  }

  function processQuery(text) {
    if (!text.trim()) return;
    appendMessage('user', text);
    inputEl.value = '';

    // Simulate natural AI thinking delay
    setTimeout(() => {
      const answer = getAuraResponse(text);
      appendMessage('bot', answer);
    }, 350);
  }

  if (sendBtn) {
    sendBtn.addEventListener('click', () => processQuery(inputEl.value));
  }

  inputEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      processQuery(inputEl.value);
    }
  });

  // Suggestion chips
  chipButtons.forEach((chip) => {
    chip.addEventListener('click', () => {
      const q = chip.getAttribute('data-query');
      if (q) {
        processQuery(q);
      }
    });
  });
})();
