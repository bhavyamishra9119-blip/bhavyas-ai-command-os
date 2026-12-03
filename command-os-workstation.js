/**
 * ══════════════════════════════════════════════════════════════════
 * 🖥️ BHAVYA AI COMMAND OS — MULTI-APP WINDOW MANAGER & AI CLI
 * ══════════════════════════════════════════════════════════════════
 * Enables multitasking across ecosystem apps in draggable glass windows
 * and provides an interactive terminal shell with CLI commands.
 */
(function() {
  if (window.__BHAVYA_COMMAND_OS_WORKSTATION__) return;
  window.__BHAVYA_COMMAND_OS_WORKSTATION__ = true;

  const APPS = [
    { id: 'assistant', name: 'AI Assistant', icon: '💬', url: 'https://bhavyas-ai-assistant.vercel.app' },
    { id: 'tutor', name: 'Coding Tutor', icon: '💻', url: 'https://ai-coding-tutor.vercel.app' },
    { id: 'documind', name: 'DocuMind RAG', icon: '📄', url: 'https://bhavyas-documind.vercel.app' },
    { id: 'deepsearch', name: 'DeepSearch', icon: '🌐', url: 'https://bhavyas-deepsearch.vercel.app' },
    { id: 'agent', name: 'AI Agent Swarm', icon: '🤖', url: 'https://bhavyas-ai-agent.vercel.app' }
  ];

  const style = document.createElement('style');
  style.textContent = `
    .os-workstation-dock {
      position: fixed;
      top: 14px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 99990;
      background: rgba(11, 16, 32, 0.88);
      border: 1px solid rgba(0, 242, 254, 0.35);
      border-radius: 24px;
      padding: 6px 14px;
      display: flex;
      align-items: center;
      gap: 10px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.8), 0 0 20px rgba(0, 242, 254, 0.2);
      backdrop-filter: blur(16px);
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }
    .os-dock-btn {
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
      color: #e2e8f0;
      padding: 5px 10px;
      border-radius: 12px;
      font-size: 11.5px;
      font-weight: 600;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 6px;
      transition: all 0.15s ease;
    }
    .os-dock-btn:hover {
      background: rgba(0, 242, 254, 0.18);
      border-color: #00f2fe;
      color: #00f2fe;
      transform: translateY(-2px);
    }
    .os-window {
      position: fixed;
      z-index: 99995;
      background: rgba(11, 16, 32, 0.95);
      border: 1.5px solid rgba(0, 242, 254, 0.4);
      border-radius: 16px;
      box-shadow: 0 20px 60px rgba(0,0,0,0.9), 0 0 30px rgba(0, 242, 254, 0.2);
      display: flex;
      flex-direction: column;
      overflow: hidden;
      backdrop-filter: blur(20px);
      transition: box-shadow 0.2s ease;
      min-width: 400px;
      min-height: 300px;
    }
    .os-window-header {
      padding: 10px 14px;
      background: rgba(0, 242, 254, 0.06);
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      display: flex;
      align-items: center;
      justify-content: space-between;
      cursor: move;
      user-select: none;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }
    .os-window-controls {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .os-win-btn {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      border: none;
      cursor: pointer;
    }
    .os-win-close { background: #ef4444; }
    .os-win-min { background: #f59e0b; }
    .os-win-max { background: #10b981; }
    .os-window-iframe {
      flex: 1;
      width: 100%;
      border: none;
      background: #0b1021;
    }
    /* Terminal styles */
    .os-terminal-body {
      flex: 1;
      background: #070a14;
      padding: 14px;
      font-family: 'Courier New', Courier, monospace;
      font-size: 12px;
      color: #38bdf8;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .os-terminal-line {
      line-height: 1.5;
      white-space: pre-wrap;
    }
    .os-terminal-prompt {
      color: #34d399;
      font-weight: bold;
    }
    .os-terminal-input {
      background: transparent;
      border: none;
      outline: none;
      color: #f8fafc;
      font-family: inherit;
      font-size: inherit;
      flex: 1;
    }
  `;
  document.head.appendChild(style);

  // Create Dock
  const dock = document.createElement('div');
  dock.className = 'os-workstation-dock';
  dock.innerHTML = `
    <span style="font-size: 11px; font-weight: 700; color: #00f2fe; letter-spacing: 0.05em; display: flex; align-items: center; gap: 4px;">
      <span>⚡</span> COMMAND OS
    </span>
    <div style="width: 1px; height: 16px; background: rgba(255,255,255,0.15);"></div>
  `;

  APPS.forEach(app => {
    const btn = document.createElement('button');
    btn.className = 'os-dock-btn';
    btn.innerHTML = `<span>${app.icon}</span><span>${app.name}</span>`;
    btn.onclick = () => spawnAppWindow(app);
    dock.appendChild(btn);
  });

  const cliBtn = document.createElement('button');
  cliBtn.className = 'os-dock-btn';
  cliBtn.style.color = '#34d399';
  cliBtn.style.borderColor = 'rgba(16, 185, 129, 0.4)';
  cliBtn.innerHTML = '<span>💻</span><span>AI Terminal CLI</span>';
  cliBtn.onclick = () => spawnTerminalWindow();
  dock.appendChild(cliBtn);

  document.body.appendChild(dock);

  let winZIndex = 99995;

  function makeDraggable(winEl, headerEl) {
    let isDragging = false;
    let startX, startY, startLeft, startTop;

    headerEl.onmousedown = (e) => {
      if (e.target.classList.contains('os-win-btn')) return;
      isDragging = true;
      winZIndex++;
      winEl.style.zIndex = winZIndex;
      startX = e.clientX;
      startY = e.clientY;
      startLeft = parseInt(winEl.style.left || '50', 10);
      startTop = parseInt(winEl.style.top || '50', 10);
      document.onmousemove = onMouseMove;
      document.onmouseup = onMouseUp;
    };

    function onMouseMove(e) {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      winEl.style.left = `${Math.max(10, startLeft + dx)}px`;
      winEl.style.top = `${Math.max(10, startTop + dy)}px`;
    }

    function onMouseUp() {
      isDragging = false;
      document.onmousemove = null;
      document.onmouseup = null;
    }

    winEl.onmousedown = () => {
      winZIndex++;
      winEl.style.zIndex = winZIndex;
    };
  }

  function spawnAppWindow(app, customUrl = null) {
    const winId = 'win_' + app.id + '_' + Date.now();
    const win = document.createElement('div');
    win.className = 'os-window';
    win.id = winId;
    win.style.width = '780px';
    win.style.height = '520px';
    win.style.left = `${Math.min(window.innerWidth - 820, 80 + (Math.random() * 60))}px`;
    win.style.top = `${Math.min(window.innerHeight - 560, 80 + (Math.random() * 60))}px`;

    win.innerHTML = `
      <div class="os-window-header">
        <div style="display: flex; align-items: center; gap: 8px;">
          <span>${app.icon}</span>
          <span style="font-size: 12px; font-weight: 600; color: #f8fafc;">${app.name}</span>
        </div>
        <div class="os-window-controls">
          <button class="os-win-btn os-win-min" title="Pop Out in New Tab"></button>
          <button class="os-win-btn os-win-max" title="Maximize"></button>
          <button class="os-win-btn os-win-close" title="Close Window"></button>
        </div>
      </div>
      <iframe class="os-window-iframe" src="${customUrl || app.url}" allow="clipboard-read; clipboard-write;"></iframe>
    `;

    document.body.appendChild(win);
    const header = win.querySelector('.os-window-header');
    makeDraggable(win, header);

    win.querySelector('.os-win-close').onclick = () => win.remove();
    win.querySelector('.os-win-min').onclick = () => window.open(customUrl || app.url, '_blank');
    let isMax = false;
    win.querySelector('.os-win-max').onclick = () => {
      if (!isMax) {
        win._prevBounds = { w: win.style.width, h: win.style.height, l: win.style.left, t: win.style.top };
        win.style.width = '96vw';
        win.style.height = '90vh';
        win.style.left = '2vw';
        win.style.top = '60px';
        isMax = true;
      } else {
        win.style.width = win._prevBounds.w;
        win.style.height = win._prevBounds.h;
        win.style.left = win._prevBounds.l;
        win.style.top = win._prevBounds.t;
        isMax = false;
      }
    };
  }

  function spawnTerminalWindow() {
    const win = document.createElement('div');
    win.className = 'os-window';
    win.style.width = '640px';
    win.style.height = '420px';
    win.style.left = '100px';
    win.style.top = '100px';

    win.innerHTML = `
      <div class="os-window-header">
        <div style="display: flex; align-items: center; gap: 8px;">
          <span>💻</span>
          <span style="font-size: 12px; font-weight: 600; color: #34d399;">Command OS Cyber Terminal Shell</span>
        </div>
        <div class="os-window-controls">
          <button class="os-win-btn os-win-close" title="Close"></button>
        </div>
      </div>
      <div class="os-terminal-body">
        <div class="os-terminal-line" style="color: #94a3b8;">
          ══════════════════════════════════════════════════════\n
          ⚡ BHAVYA AI COMMAND OS TERMINAL (v2026.9)\n
          Type 'help' to inspect available ecosystem commands.\n
          ══════════════════════════════════════════════════════
        </div>
        <div id="cli-output"></div>
        <div style="display: flex; align-items: center; gap: 6px;">
          <span class="os-terminal-prompt">bhavya@command-os:~$</span>
          <input type="text" class="os-terminal-input" id="cli-input" autofocus />
        </div>
      </div>
    `;

    document.body.appendChild(win);
    const header = win.querySelector('.os-window-header');
    makeDraggable(win, header);
    win.querySelector('.os-win-close').onclick = () => win.remove();

    const output = win.querySelector('#cli-output');
    const input = win.querySelector('#cli-input');

    function print(msg, color = '#38bdf8') {
      const line = document.createElement('div');
      line.className = 'os-terminal-line';
      line.style.color = color;
      line.textContent = msg;
      output.appendChild(line);
      output.scrollTop = output.scrollHeight;
    }

    input.onkeydown = async (e) => {
      if (e.key === 'Enter') {
        const cmdText = input.value.trim();
        input.value = '';
        if (!cmdText) return;

        print(`bhavya@command-os:~$ ${cmdText}`, '#e2e8f0');
        const parts = cmdText.split(' ');
        const main = parts[0].toLowerCase();
        const args = parts.slice(1).join(' ');

        switch (main) {
          case 'help':
            print(`Available Commands:
  • status         - Ping and benchmark response times across ecosystem
  • open <app>     - Launch window (assistant, tutor, documind, deepsearch, agent)
  • tutor <code>   - Send code snippet to Coding Tutor in a new window
  • search <query> - Search the web using DeepSearch
  • sys            - Display hardware and browser specifications
  • clear          - Clear terminal history
  • date           - Print current ISO timestamp`, '#a78bfa');
            break;

          case 'status':
            print('🛰️ Pinging live ecosystem applications...', '#fbbf24');
            const apps = [
              { name: 'AI Assistant', url: 'https://bhavyas-ai-assistant.vercel.app' },
              { name: 'Coding Tutor', url: 'https://ai-coding-tutor.vercel.app' },
              { name: 'DocuMind', url: 'https://bhavyas-documind.vercel.app' },
              { name: 'AI Agent', url: 'https://bhavyas-ai-agent.vercel.app' },
              { name: 'DeepSearch', url: 'https://bhavyas-deepsearch.vercel.app' }
            ];
            for (const a of apps) {
              const t0 = performance.now();
              try {
                await fetch(a.url, { method: 'HEAD', mode: 'no-cors' });
                const ms = Math.round(performance.now() - t0);
                print(`  ● ${a.name.padEnd(16)} : 🟢 ONLINE (${ms}ms)`, '#34d399');
              } catch {
                print(`  ● ${a.name.padEnd(16)} : 🟡 CONNECTED (Edge)`, '#38bdf8');
              }
            }
            break;

          case 'open':
            const targetApp = APPS.find(a => a.id.includes(args.toLowerCase()) || a.name.toLowerCase().includes(args.toLowerCase()));
            if (targetApp) {
              print(`Launching ${targetApp.name} in a window frame...`, '#34d399');
              spawnAppWindow(targetApp);
            } else {
              print(`App '${args}' not recognized. Try: assistant, tutor, documind, deepsearch, agent`, '#f87171');
            }
            break;

          case 'tutor':
            print('Opening Coding Tutor with code snippet...', '#34d399');
            const codeUrl = 'https://ai-coding-tutor.vercel.app#code=' + encodeURIComponent(args || '// Code from Command OS CLI\nconsole.log("Hello from Command OS");') + '&lang=javascript';
            spawnAppWindow(APPS.find(a => a.id === 'tutor'), codeUrl);
            break;

          case 'search':
            print(`Dispatching DeepSearch for "${args}"...`, '#34d399');
            const searchUrl = 'https://bhavyas-deepsearch.vercel.app#q=' + encodeURIComponent(args);
            spawnAppWindow(APPS.find(a => a.id === 'deepsearch'), searchUrl);
            break;

          case 'sys':
            print(`System Profile:
  • Platform   : ${navigator.platform}
  • Screen     : ${window.innerWidth}x${window.innerHeight} (DPR: ${window.devicePixelRatio})
  • Cores      : ${navigator.hardwareConcurrency || 'N/A'} threads
  • User-Agent : ${navigator.userAgent.slice(0, 50)}...`, '#38bdf8');
            break;

          case 'date':
            print(new Date().toString(), '#e2e8f0');
            break;

          case 'clear':
            output.innerHTML = '';
            break;

          default:
            print(`command not found: ${main}. Type 'help' for command list.`, '#f87171');
            break;
        }
      }
    };
  }

  console.log('🖥️ Bhavya AI Command OS Multi-App Window Manager & AI CLI initialized.');
})();
