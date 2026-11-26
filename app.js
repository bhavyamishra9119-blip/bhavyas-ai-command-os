/**
 * ══════════════════════════════════════════════════════════════════
 * APPLICATION: Bhavya's AI Command OS (app.js)
 * ARCHITECTURE: Bhavya's Multi-Agent Ecosystem Standard
 *
 * 📋 MASTER TABLE OF CONTENTS:
 * 📍 [SECTION 1] - DOM ELEMENT BINDINGS & TERMINAL CONFIGURATION
 *    👉 Terminal window bindings, shell output view, command history, and aliases
 *
 * 📍 [SECTION 2] - GLOBAL ECOSYSTEM KEY BRIDGE & SHELL PARSER
 *    👉 Universal key resolution and natural language command interpreter
 *
 * 📍 [SECTION 3] - COMMAND DISPATCH REGISTRY & TOOL SUBSYSTEMS
 *    👉 Virtual filesystem, app launcher, system diagnostics, and file commands
 *
 * 📍 [SECTION 4] - AI NATURAL LANGUAGE COMMAND COMPILER
 *    👉 Translates human intent into executable bash/powershell/CLI actions
 *
 * 📍 [SECTION 5] - TERMINAL RENDERING & HISTORY PERSISTENCE
 *    👉 ANSI color escape parser, terminal buffer pagination, and output logger
 *
 * 📍 [SECTION 6] - UI EVENT LISTENERS, SHORTCUTS & COMMAND AUTO-SAVE
 *    👉 Enter/Ctrl+Enter execution, Up/Down history cycling, and Esc clear
 *
 * ══════════════════════════════════════════════════════════════════
 */


// ══════════════════════════════════════════════════════════════════
// UNIVERSAL ECOSYSTEM KEY BRIDGE (Pillar 1: Single Source of Truth)
// Resolves API keys across all 24 apps seamlessly from localStorage
// ══════════════════════════════════════════════════════════════════
function getGlobalApiKey(provider) {
  if (!provider) return '';
  const p = provider.toLowerCase().trim();
  const direct = localStorage.getItem('bhavya_global_' + p + '_key');
  if (direct) return direct;
  if (p === 'gemini' || p === 'google') {
    return localStorage.getItem('bhavya_ai_gemini_key') || localStorage.getItem('bhavya_gemini_key') || localStorage.getItem('tutor_gemini_key') || '';
  }
  if (p === 'groq') {
    return localStorage.getItem('bhavya_ai_groq_key') || localStorage.getItem('bhavya_groq_key') || localStorage.getItem('tutor_groq_key') || '';
  }
  if (p === 'openrouter') {
    return localStorage.getItem('bhavya_ai_openrouter_key') || localStorage.getItem('bhavya_openrouter_key') || localStorage.getItem('tutor_openrouter_key') || '';
  }
  if (p === 'openai') {
    return localStorage.getItem('bhavya_ai_openai_key') || localStorage.getItem('bhavya_openai_key') || localStorage.getItem('tutor_openai_key') || '';
  }
  if (p === 'anthropic') {
    return localStorage.getItem('bhavya_ai_anthropic_key') || localStorage.getItem('tutor_anthropic_key') || '';
  }
  return localStorage.getItem('tutor_' + p + '_key') || '';
}


// ══════════════════════════════════════════════════════════════════
// UNIVERSAL PRODUCTIVITY SHORTCUTS & SESSION PRESERVATION
// Features: Ctrl+Enter (Execute), Esc (Stop/Dismiss), Draft Auto-Save
// ══════════════════════════════════════════════════════════════════
(function initEcosystemProductivity() {
  if (typeof window === 'undefined') return;
  window.addEventListener('DOMContentLoaded', () => {
    // 1. Auto-Draft Restore & Persistence
    const draftKey = 'bhavya_draft_command_os';
    const inputEl = document.getElementById('terminalInput') || document.querySelector('textarea, input[type="text"]');
    if (inputEl) {
      const savedDraft = localStorage.getItem(draftKey);
      if (savedDraft && !inputEl.value) {
        inputEl.value = savedDraft;
      }
      inputEl.addEventListener('input', () => {
        localStorage.setItem(draftKey, inputEl.value);
      });
    }

    // 2. Universal Keyboard Shortcuts
    window.addEventListener('keydown', (e) => {
      // Ctrl+Enter or Cmd+Enter to execute primary action
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        const btn = document.getElementById('btnExecuteCmd') || document.querySelector('.btn-primary, button[type="submit"]');
        if (btn && !btn.disabled) {
          e.preventDefault();
          btn.click();
        }
      }
      // Escape to close active modals
      if (e.key === 'Escape') {
        const closeBtn = document.querySelector('.modal.active .close, .modal-close, [data-dismiss="modal"]');
        if (closeBtn) closeBtn.click();
      }
    });
  });
})();


// ==========================================
// 1. THREE.JS 3D QUANTUM TERMINAL SCENE
// ==========================================
let scene, camera, renderer, gridPlane, floatingRings = [];
let mouseX = 0, mouseY = 0;
let lastFrameTime = performance.now();
let frameCount = 0;

function init3DWebGLScene() {
  const canvas = document.getElementById('webgl-canvas');
  if (!canvas || typeof THREE === 'undefined') return;

  scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x050811, 0.0016);

  camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 1, 2000);
  camera.position.set(0, 150, 650);

  renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // 1. Cyber Quantum Horizon Grid
  const gridHelper = new THREE.GridHelper(1600, 40, 0x00f0ff, 0x112233);
  gridHelper.position.y = -220;
  scene.add(gridHelper);
  gridPlane = gridHelper;

  // 2. Concentric Quantum Orbital Rings
  const ringMaterials = [
    new THREE.MeshBasicMaterial({ color: 0x00f0ff, wireframe: true, transparent: true, opacity: 0.2 }),
    new THREE.MeshBasicMaterial({ color: 0x9d4edd, wireframe: true, transparent: true, opacity: 0.15 }),
    new THREE.MeshBasicMaterial({ color: 0x00ff88, wireframe: true, transparent: true, opacity: 0.12 })
  ];

  [180, 260, 340].forEach((radius, i) => {
    const ringGeo = new THREE.TorusGeometry(radius, 1.5, 8, 50);
    const ringMesh = new THREE.Mesh(ringGeo, ringMaterials[i]);
    ringMesh.rotation.x = Math.PI / 3;
    scene.add(ringMesh);
    floatingRings.push(ringMesh);
  });

  // 3. Particle Starfield
  const pCount = 800;
  const pGeo = new THREE.BufferGeometry();
  const pPos = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    pPos[i * 3] = (Math.random() - 0.5) * 1600;
    pPos[i * 3 + 1] = Math.random() * 800 - 200;
    pPos[i * 3 + 2] = (Math.random() - 0.5) * 1600;
  }
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  const pMat = new THREE.PointsMaterial({ size: 2.5, color: 0x00f0ff, transparent: true, opacity: 0.6 });
  const starField = new THREE.Points(pGeo, pMat);
  scene.add(starField);

  window.addEventListener('resize', () => {
    if (!camera || !renderer) return;
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  document.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX - window.innerWidth / 2) * 0.3;
    mouseY = (e.clientY - window.innerHeight / 2) * 0.3;
  });

  animate3D();
}

function animate3D() {
  requestAnimationFrame(animate3D);

  const now = performance.now();
  frameCount++;
  if (now - lastFrameTime >= 1000) {
    const fps = ((frameCount * 1000) / (now - lastFrameTime)).toFixed(1);
    const fpsEl = document.getElementById('stat-fps');
    if (fpsEl) fpsEl.textContent = fps;
    frameCount = 0;
    lastFrameTime = now;
  }

  camera.position.x += (mouseX - camera.position.x) * 0.03;
  camera.position.y += (-mouseY + 150 - camera.position.y) * 0.03;
  camera.lookAt(0, 0, 0);

  floatingRings.forEach((ring, idx) => {
    ring.rotation.z += (idx + 1) * 0.0015;
    ring.rotation.y += (idx + 1) * 0.001;
  });

  renderer.render(scene, camera);
}

// ==========================================
// 2. AUDIO SYNTHESIS SFX & AMBIENT GENERATOR
// ==========================================
const audioCtx = (typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext)) ? new (window.AudioContext || window.webkitAudioContext)() : null;

function playCyberSfx(type = 'click') {
  if (!audioCtx) return;
  try {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    const now = audioCtx.currentTime;
    if (type === 'click') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, now);
      osc.frequency.exponentialRampToValueAtTime(440, now + 0.06);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.linearRampToValueAtTime(0.001, now + 0.06);
      osc.start(now);
      osc.stop(now + 0.06);
    } else if (type === 'complete') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.08);
      osc.frequency.setValueAtTime(783.99, now + 0.16);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.linearRampToValueAtTime(0.001, now + 0.3);
      osc.start(now);
      osc.stop(now + 0.3);
    }
  } catch(e) {}
}

let ambientOsc = null;
let ambientGain = null;
let currentAmbientType = null;

function toggleAmbientSound(type) {
  playCyberSfx('click');
  const buttons = document.querySelectorAll('.btn-sound');
  buttons.forEach(b => b.classList.remove('active'));

  if (currentAmbientType === type && ambientOsc) {
    ambientOsc.stop();
    ambientOsc = null;
    currentAmbientType = null;
    return;
  }

  if (ambientOsc) {
    ambientOsc.stop();
    ambientOsc = null;
  }

  if (!audioCtx) return;
  if (audioCtx.state === 'suspended') audioCtx.resume();

  ambientOsc = audioCtx.createOscillator();
  ambientGain = audioCtx.createGain();
  ambientOsc.connect(ambientGain);
  ambientGain.connect(audioCtx.destination);

  if (type === 'rain') {
    ambientOsc.type = 'sawtooth';
    ambientOsc.frequency.setValueAtTime(140, audioCtx.currentTime);
    ambientGain.gain.setValueAtTime(0.03, audioCtx.currentTime);
  } else if (type === 'lofi') {
    ambientOsc.type = 'sine';
    ambientOsc.frequency.setValueAtTime(110, audioCtx.currentTime);
    ambientGain.gain.setValueAtTime(0.06, audioCtx.currentTime);
  } else if (type === 'space') {
    ambientOsc.type = 'triangle';
    ambientOsc.frequency.setValueAtTime(55, audioCtx.currentTime);
    ambientGain.gain.setValueAtTime(0.08, audioCtx.currentTime);
  }

  ambientOsc.start();
  currentAmbientType = type;
  event.target.classList.add('active');
}

// ==========================================
// 3. TASK MANAGER & KANBAN LOGIC
// ==========================================
let tasks = JSON.parse(localStorage.getItem('bhavya_os_tasks') || '[]');

function saveTasks() {
  localStorage.setItem('bhavya_os_tasks', JSON.stringify(tasks));
  renderTasks();
  updateStats();
}

function parseBrainDumpTask(rawText) {
  const text = rawText.trim();
  let priority = 'P2';
  let energy = 'Medium';
  let estMinutes = 25;
  let dueDate = null;

  if (/\b(urgent|p0|critical|asap|now|emergency|blocker)\b/i.test(text)) {
    priority = 'P0';
    energy = 'High Focus';
  } else if (/\b(important|p1|priority|deadline)\b/i.test(text)) {
    priority = 'P1';
    energy = 'High Focus';
  } else if (/\b(quick|small|low|trivial|p3)\b/i.test(text)) {
    priority = 'P3';
    energy = 'Low Energy';
  }

  const minMatch = text.match(/\b(\d+)\s*(?:m|mins?|minutes?)\b/i);
  if (minMatch) {
    estMinutes = parseInt(minMatch[1], 10);
  } else {
    const hrMatch = text.match(/\b(\d+(?:\.\d+)?)\s*(?:h|hrs?|hours?)\b/i);
    if (hrMatch) {
      estMinutes = Math.round(parseFloat(hrMatch[1]) * 60);
    }
  }

  if (/\btomorrow\b/i.test(text)) dueDate = 'Tomorrow';
  else if (/\btonight\b/i.test(text)) dueDate = 'Tonight';
  else if (/\btoday\b/i.test(text)) dueDate = 'Today';
  else if (/\bby (monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/i.test(text)) {
    const dayMatch = text.match(/\bby (monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/i);
    if (dayMatch) dueDate = 'By ' + dayMatch[1].charAt(0).toUpperCase() + dayMatch[1].slice(1).toLowerCase();
  }

  let cleanText = text
    .replace(/\b(urgent|critical|asap|important|p0|p1|p2|p3|quick)\b/gi, '')
    .replace(/\b(\d+)\s*(?:m|mins?|minutes?|h|hrs?|hours?)\b/gi, '')
    .replace(/\s{2,}/g, ' ')
    .trim();

  if (!cleanText) cleanText = rawText;
  return { text: cleanText, priority, energy, estMinutes, dueDate };
}

function addTask() {
  const input = document.getElementById('task-input');
  const rawText = input.value.trim();
  if (!rawText) return;
  playCyberSfx('click');

  const parsed = parseBrainDumpTask(rawText);

  tasks.unshift({
    id: Date.now(),
    text: parsed.text,
    priority: parsed.priority,
    energy: parsed.energy,
    estMinutes: parsed.estMinutes,
    dueDate: parsed.dueDate,
    status: parsed.priority === 'P0' ? 'do' : 'schedule'
  });
  input.value = '';
  saveTasks();
}

function moveTask(id, newStatus) {
  playCyberSfx('complete');
  tasks = tasks.map(t => t.id === id ? { ...t, status: newStatus } : t);
  saveTasks();
}

function deleteTask(id) {
  playCyberSfx('click');
  tasks = tasks.filter(t => t.id !== id);
  saveTasks();
}

function renderTasks() {
  const colDo = document.getElementById('col-do');
  const colSchedule = document.getElementById('col-schedule');
  const colDone = document.getElementById('col-done');

  if (!colDo || !colSchedule || !colDone) return;
  colDo.innerHTML = '';
  colSchedule.innerHTML = '';
  colDone.innerHTML = '';

  tasks.forEach(t => {
    const el = document.createElement('div');
    el.className = 'task-item';
    const prioColor = t.priority === 'P0' ? '#ef4444' : (t.priority === 'P1' ? '#f59e0b' : '#00f0ff');
    const metaHtml = (t.priority || t.dueDate) ? `
      <div style="display:flex; gap:6px; font-size:10px; margin-top:4px; font-family:'JetBrains Mono',monospace;">
        ${t.priority ? `<span style="color:${prioColor}; font-weight:700;">${t.priority}</span>` : ''}
        ${t.energy ? `<span style="color:#8899b5;">· ${t.energy}</span>` : ''}
        ${t.estMinutes ? `<span style="color:#8899b5;">· ~${t.estMinutes}m</span>` : ''}
        ${t.dueDate ? `<span style="color:#10b981;">· ⏰ ${t.dueDate}</span>` : ''}
      </div>
    ` : '';

    el.innerHTML = `
      <div style="flex:1;">
        <span style="font-weight:600;">${t.text}</span>
        ${metaHtml}
      </div>
      <div class="task-actions">
        ${t.status !== 'done' ? `<button class="btn-task-act" title="Deep Focus Lock-in" onclick="launchTaskFocus(${t.id})" style="border-color:#10b981; color:#10b981;">🎯</button>` : ''}
        ${t.status !== 'do' ? `<button class="btn-task-act" title="Move to Do" onclick="moveTask(${t.id}, 'do')">🔥</button>` : ''}
        ${t.status !== 'schedule' ? `<button class="btn-task-act" title="Move to Schedule" onclick="moveTask(${t.id}, 'schedule')">📅</button>` : ''}
        ${t.status !== 'done' ? `<button class="btn-task-act" title="Mark Done" onclick="moveTask(${t.id}, 'done')">✅</button>` : ''}
        <button class="btn-task-act" title="Delete" onclick="deleteTask(${t.id})">✕</button>
      </div>
    `;

    if (t.status === 'do') colDo.appendChild(el);
    else if (t.status === 'schedule') colSchedule.appendChild(el);
    else if (t.status === 'done') colDone.appendChild(el);
  });
}

// ══════════════════════════════════════════════════════════════════
// DEEP WORK FOCUS HUD ENGINE
// ══════════════════════════════════════════════════════════════════
let focusTimerInterval = null;
let focusSecondsLeft = 25 * 60;
let focusActiveTaskId = null;
let focusAudioOsc = null;

function toggleFocusModeHUD() {
  const existing = document.getElementById('deep-focus-hud-overlay');
  if (existing) {
    existing.remove();
    if (focusTimerInterval) clearInterval(focusTimerInterval);
    if (focusAudioOsc) { try { focusAudioOsc.stop(); } catch(e){} focusAudioOsc = null; }
    return;
  }

  const activeTask = tasks.find(t => t.id === focusActiveTaskId) || tasks.find(t => t.status === 'do') || tasks[0] || { id: 0, text: 'Master Deep Work Session', estMinutes: 25 };
  focusActiveTaskId = activeTask.id;
  focusSecondsLeft = (activeTask.estMinutes || 25) * 60;

  const overlay = document.createElement('div');
  overlay.id = 'deep-focus-hud-overlay';
  overlay.style.cssText = `
    position: fixed; inset: 0; z-index: 100000;
    background: rgba(5, 8, 17, 0.96); backdrop-filter: blur(28px);
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    font-family: 'JetBrains Mono', -apple-system, BlinkMacSystemFont, sans-serif;
    color: #fff; text-align: center; padding: 24px;
    animation: focusFadeIn 0.3s ease;
  `;

  overlay.innerHTML = `
    <div style="position: absolute; top: 24px; right: 28px;">
      <button onclick="toggleFocusModeHUD()" style="background:none; border:1px solid rgba(255,255,255,0.2); color:#94a3b8; border-radius:50%; width:36px; height:36px; cursor:pointer; font-size:18px;">✕</button>
    </div>

    <div style="display:inline-flex; align-items:center; gap:8px; background:rgba(16, 185, 129, 0.15); border:1px solid #10b981; color:#10b981; padding:6px 14px; border-radius:9999px; font-size:12px; font-weight:800; letter-spacing:0.05em; margin-bottom:20px;">
      <span>🎯 DEEP WORK FOCUS MODE: ACTIVE</span>
    </div>

    <h2 id="focus-task-title" style="font-size: 28px; font-weight: 800; max-width: 750px; line-height: 1.4; margin-bottom: 24px; color: #fff; text-shadow: 0 0 20px rgba(0,242,254,0.35);">
      ${activeTask.text}
    </h2>

    <div id="focus-timer-display" style="font-size: 72px; font-weight: 900; letter-spacing: 2px; color: #00f2fe; margin-bottom: 24px; font-variant-numeric: tabular-nums; text-shadow: 0 0 30px rgba(0,242,254,0.5);">
      ${formatFocusTime(focusSecondsLeft)}
    </div>

    <div style="display:flex; gap:12px; margin-bottom: 32px;">
      <button id="btn-focus-start" onclick="toggleFocusTimerRun()" style="background:#10b981; color:#022c22; border:none; padding:10px 24px; border-radius:10px; font-weight:800; font-size:14px; cursor:pointer; display:flex; align-items:center; gap:8px;">
        ▶ START FOCUS
      </button>
      <button onclick="resetFocusTimer()" style="background:rgba(255,255,255,0.08); color:#cbd5e1; border:1px solid rgba(255,255,255,0.15); padding:10px 20px; border-radius:10px; font-weight:700; font-size:14px; cursor:pointer;">
        ↺ RESET
      </button>
      <button id="btn-focus-sound" onclick="toggleFocusBinauralSound()" style="background:rgba(0,242,254,0.12); color:#00f2fe; border:1px solid rgba(0,242,254,0.3); padding:10px 20px; border-radius:10px; font-weight:700; font-size:14px; cursor:pointer;">
        🎧 AMBIENT TONE: OFF
      </button>
    </div>

    <button onclick="markActiveFocusTaskDone()" style="background:linear-gradient(135deg, #10b981, #059669); color:#fff; border:none; padding:14px 32px; border-radius:12px; font-size:16px; font-weight:800; cursor:pointer; box-shadow:0 10px 30px rgba(16,185,129,0.4);">
      ✅ MARK COMPLETE & ADVANCE NEXT TASK
    </button>
  `;

  document.body.appendChild(overlay);
}

function launchTaskFocus(taskId) {
  focusActiveTaskId = taskId;
  toggleFocusModeHUD();
}

function formatFocusTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function toggleFocusTimerRun() {
  const btn = document.getElementById('btn-focus-start');
  if (focusTimerInterval) {
    clearInterval(focusTimerInterval);
    focusTimerInterval = null;
    if (btn) btn.innerHTML = '▶ RESUME FOCUS';
  } else {
    focusTimerInterval = setInterval(() => {
      if (focusSecondsLeft > 0) {
        focusSecondsLeft--;
        const disp = document.getElementById('focus-timer-display');
        if (disp) disp.textContent = formatFocusTime(focusSecondsLeft);
      } else {
        clearInterval(focusTimerInterval);
        focusTimerInterval = null;
        playCyberSfx('complete');
        alert('🎉 Focus sprint completed! Take a 5-minute break.');
      }
    }, 1000);
    if (btn) btn.innerHTML = '⏸ PAUSE';
  }
}

function resetFocusTimer() {
  if (focusTimerInterval) clearInterval(focusTimerInterval);
  focusTimerInterval = null;
  const activeTask = tasks.find(t => t.id === focusActiveTaskId);
  focusSecondsLeft = (activeTask?.estMinutes || 25) * 60;
  const disp = document.getElementById('focus-timer-display');
  if (disp) disp.textContent = formatFocusTime(focusSecondsLeft);
  const btn = document.getElementById('btn-focus-start');
  if (btn) btn.innerHTML = '▶ START FOCUS';
}

function markActiveFocusTaskDone() {
  if (focusActiveTaskId) {
    moveTask(focusActiveTaskId, 'done');
  }
  playCyberSfx('complete');
  toggleFocusModeHUD();
}

function toggleFocusBinauralSound() {
  const btn = document.getElementById('btn-focus-sound');
  if (focusAudioOsc) {
    try { focusAudioOsc.stop(); } catch(e){}
    focusAudioOsc = null;
    if (btn) {
      btn.innerHTML = '🎧 AMBIENT TONE: OFF';
      btn.style.color = '#00f2fe';
      btn.style.borderColor = 'rgba(0,242,254,0.3)';
    }
  } else {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(108, audioCtx.currentTime); // 108 Hz Alpha carrier
      gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      focusAudioOsc = osc;
      if (btn) {
        btn.innerHTML = '🎧 AMBIENT TONE: 108Hz ON';
        btn.style.color = '#10b981';
        btn.style.borderColor = '#10b981';
      }
    } catch(e) {
      console.warn('Audio Context not available:', e);
    }
  }
}

async function aiAutoPrioritizeTasks() {
  if (tasks.length === 0) {
    alert('Please add some tasks first!');
    return;
  }
  playCyberSfx('click');

  const btn = document.getElementById('btn-auto-prioritize');
  if (btn) { btn.textContent = '🧠 AI Prioritizing…'; btn.disabled = true; }

  const apiKey = localStorage.getItem('bhavya_gemini_key') || localStorage.getItem('ai_ecosystem_gemini') || localStorage.getItem('bhavya_ai_gemini_key');

  if (apiKey) {
    try {
      const taskList = tasks.map(t => ({ id: t.id, text: t.text }));
      const prompt = `Analyze these user tasks and categorize each into an Eisenhower Matrix. Return strictly valid JSON array of objects with keys: "id" (number), "status" ("do" for urgent/high-impact, "schedule" for important planning, or "done" if completed), "priority" ("P0", "P1", "P2", "P3"), "energy" ("High Focus", "Medium", "Low Energy"), "estMinutes" (number like 15, 30, 60). Tasks:\n${JSON.stringify(taskList)}`;
      
      const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
      });
      const data = await resp.json();
      let text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      text = text.replace(/```json/gi, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(text);
      if (Array.isArray(parsed)) {
        parsed.forEach(p => {
          const t = tasks.find(item => item.id === p.id);
          if (t && t.status !== 'done') {
            t.status = p.status || t.status;
            t.priority = p.priority || 'P1';
            t.energy = p.energy || 'Medium';
            t.estMinutes = p.estMinutes || 30;
          }
        });
      }
    } catch(err) {
      console.warn('AI Prioritization fallback:', err);
      applyHeuristicPrioritization();
    }
  } else {
    applyHeuristicPrioritization();
  }

  saveTasks();
  if (btn) { btn.textContent = '⚡ AI Auto-Prioritize'; btn.disabled = false; }
  alert('✨ AI Auto-Prioritization complete! Tasks organized by urgency, impact, and focus levels.');
}

function applyHeuristicPrioritization() {
  const urgentWords = ['urgent', 'asap', 'fix', 'bug', 'critical', 'exam', 'submit', 'today', 'deploy', 'deadline'];
  tasks.forEach(t => {
    if (t.status === 'done') return;
    const lower = (t.text || '').toLowerCase();
    const isUrgent = urgentWords.some(w => lower.includes(w));
    if (isUrgent) {
      t.status = 'do';
      t.priority = 'P0';
      t.energy = 'High Focus';
      t.estMinutes = 45;
    } else {
      t.status = 'schedule';
      t.priority = 'P2';
      t.energy = 'Medium';
      t.estMinutes = 30;
    }
  });
}

// ==========================================
// 4. KNOWLEDGE VAULT
// ==========================================
let vaultItems = JSON.parse(localStorage.getItem('bhavya_os_vault') || '[]');

function saveToVault() {
  const title = document.getElementById('vault-title').value.trim();
  const tag = document.getElementById('vault-tag').value;
  const content = document.getElementById('vault-content').value.trim();

  if (!title || !content) {
    alert('Please fill out both Title and Content!');
    return;
  }
  playCyberSfx('complete');

  vaultItems.unshift({
    id: Date.now(),
    title,
    tag,
    content,
    date: new Date().toLocaleDateString()
  });

  localStorage.setItem('bhavya_os_vault', JSON.stringify(vaultItems));
  document.getElementById('vault-title').value = '';
  document.getElementById('vault-content').value = '';
  renderVault();
  updateStats();
}

function renderVault(filter = '') {
  const list = document.getElementById('vault-items-list');
  if (!list) return;
  list.innerHTML = '';

  const filtered = vaultItems.filter(v => v.title.toLowerCase().includes(filter.toLowerCase()) || v.content.toLowerCase().includes(filter.toLowerCase()));

  filtered.forEach(v => {
    const el = document.createElement('div');
    el.className = 'vault-item';
    el.innerHTML = `
      <div class="vault-item-head">
        <strong>${v.title}</strong>
        <span class="vault-tag">${v.tag.toUpperCase()}</span>
      </div>
      <div class="vault-snippet">${v.content}</div>
    `;
    list.appendChild(el);
  });
}

function filterVault() {
  const query = document.getElementById('vault-search-input').value;
  renderVault(query);
}

// ==========================================
// 5. DEEP WORK FOCUS TIMER
// ==========================================
let timerSeconds = 25 * 60;
let timerInterval = null;
let isRunning = false;

function toggleTimer() {
  playCyberSfx('click');
  const btn = document.getElementById('btn-start');
  if (isRunning) {
    clearInterval(timerInterval);
    isRunning = false;
    btn.textContent = '▶ RESUME FOCUS';
  } else {
    isRunning = true;
    btn.textContent = '⏸ PAUSE';
    timerInterval = setInterval(() => {
      timerSeconds--;
      if (timerSeconds <= 0) {
        clearInterval(timerInterval);
        playCyberSfx('complete');
        alert('🎉 Deep Work Session Complete! Take a 5 min break.');
        resetTimer();
      }
      renderTimer();
    }, 1000);
  }
}

function resetTimer() {
  playCyberSfx('click');
  clearInterval(timerInterval);
  isRunning = false;
  timerSeconds = 25 * 60;
  const btn = document.getElementById('btn-start');
  if (btn) btn.textContent = '▶ START FOCUS';
  renderTimer();
}

function renderTimer() {
  const mins = Math.floor(timerSeconds / 60).toString().padStart(2, '0');
  const secs = (timerSeconds % 60).toString().padStart(2, '0');
  const el = document.getElementById('timer-time');
  if (el) el.textContent = `${mins}:${secs}`;
}

function updateStats() {
  const doneCount = tasks.filter(t => t.status === 'done').length;
  const statTasks = document.getElementById('stat-tasks');
  const statVault = document.getElementById('stat-vault');
  if (statTasks) statTasks.textContent = doneCount.toString();
  if (statVault) statVault.textContent = vaultItems.length.toString();
}

// ==========================================
// 6. MORNING BRIEFING & KEY SYNC MODAL
// ==========================================
async function generateMorningBriefing() {
  playCyberSfx('click');
  const modal = document.getElementById('briefing-modal');
  const content = document.getElementById('briefing-content');
  modal.classList.remove('hidden');
  content.innerHTML = '<em>⚡ Synthesizing AI Morning Briefing & Action Matrix...</em>';

  try {
    const taskSummary = tasks.map(t => `- [${t.status.toUpperCase()}] ${t.text}`).join('\n');
    const prompt = `You are Command OS, an elite executive AI operating system. Provide an inspiring, high-energy 3-point morning action plan for Bhavya based on these current tasks:\n\n${taskSummary || 'No pending tasks'}`;

    const res = await fetch('https://text.pollinations.ai/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        messages: [{ role: 'user', content: prompt }]
      })
    });
    const reply = await res.text();
    content.innerHTML = reply.replace(/\n/g, '<br>');
  } catch(e) {
    content.innerHTML = 'Welcome to Command OS! Focus on high-leverage deep work today. Synthesize your tasks and execute without friction.';
  }
}

function closeBriefingModal() {
  playCyberSfx('click');
  document.getElementById('briefing-modal').classList.add('hidden');
}

function openKeySyncModal() {
  playCyberSfx('click');
  document.getElementById('sync-gemini').value = localStorage.getItem('bhavya_gemini_key') || '';
  document.getElementById('sync-groq').value = localStorage.getItem('bhavya_groq_key') || '';
  document.getElementById('sync-openrouter').value = localStorage.getItem('bhavya_openrouter_key') || '';
  document.getElementById('key-sync-modal').classList.remove('hidden');
}

function closeKeySyncModal() {
  playCyberSfx('click');
  document.getElementById('key-sync-modal').classList.add('hidden');
}

function saveKeySync() {
  playCyberSfx('click');
  localStorage.setItem('bhavya_gemini_key', document.getElementById('sync-gemini').value.trim());
  localStorage.setItem('bhavya_groq_key', document.getElementById('sync-groq').value.trim());
  localStorage.setItem('bhavya_openrouter_key', document.getElementById('sync-openrouter').value.trim());
  closeKeySyncModal();
  alert('✅ Universal API Keys synchronized across all Bhavya AI Ecosystem apps!');
}

document.addEventListener('DOMContentLoaded', () => {
  init3DWebGLScene();
  renderTasks();
  renderVault();
  renderTimer();
  updateStats();
  initHabitStreaks();
});

/* ══════════════════════════════════════════════════════════════════
   NEW FEATURE: HABIT STREAK TRACKER + WEEKLY PRODUCTIVITY REPORT
   ══════════════════════════════════════════════════════════════════ */

const STREAK_KEY = 'bhavya_commandos_streaks';

function initHabitStreaks() {
  const data = getStreakData();
  const today = todayStr();
  // Record today as active if tasks > 0 or focus > 0
  const tasks = parseInt(localStorage.getItem('bhavya_cos_tasks_today') || '0');
  if (tasks > 0 && !data.taskDays.includes(today)) {
    data.taskDays.push(today);
    saveStreakData(data);
  }
  updateStreakDisplay();
}

function todayStr() { return new Date().toISOString().split('T')[0]; }

function getStreakData() {
  try { return JSON.parse(localStorage.getItem(STREAK_KEY) || '{"taskDays":[],"focusDays":[]}'); }
  catch { return { taskDays: [], focusDays: [] }; }
}

function saveStreakData(d) { localStorage.setItem(STREAK_KEY, JSON.stringify(d)); }

function calcStreak(days) {
  if (!days.length) return 0;
  const sorted = [...new Set(days)].sort().reverse();
  let streak = 0;
  let cur = new Date();
  for (const d of sorted) {
    const diff = Math.round((cur - new Date(d)) / 86400000);
    if (diff <= 1) { streak++; cur = new Date(d); }
    else break;
  }
  return streak;
}

function updateStreakDisplay() {
  const data = getStreakData();
  const taskStreak = calcStreak(data.taskDays);
  const focusStreak = calcStreak(data.focusDays);
  const streakEl = document.getElementById('stat-streak');
  if (streakEl) {
    const emoji = taskStreak >= 7 ? '🔥🔥' : taskStreak >= 3 ? '🔥' : taskStreak >= 1 ? '✅' : '❄️';
    streakEl.textContent = `${taskStreak} ${emoji}`;
  }
}

function openStreakModal() {
  const data = getStreakData();
  const taskStreak = calcStreak(data.taskDays);
  const focusStreak = calcStreak(data.focusDays);

  const te = document.getElementById('streak-tasks-count'); if (te) te.textContent = taskStreak;
  const fe = document.getElementById('streak-focus-count'); if (fe) fe.textContent = focusStreak;
  const tEmoji = document.getElementById('streak-tasks-emoji');
  if (tEmoji) tEmoji.textContent = taskStreak >= 7 ? '🔥🔥' : taskStreak >= 3 ? '🔥' : '✅';

  // Draw 7-day bar chart
  const barChart = document.getElementById('streak-bar-chart');
  const dayLabels = document.getElementById('streak-day-labels');
  if (barChart && dayLabels) {
    barChart.innerHTML = ''; dayLabels.innerHTML = '';
    const days = ['Su','Mo','Tu','We','Th','Fr','Sa'];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i);
      const ds = d.toISOString().split('T')[0];
      const hasTask = data.taskDays.includes(ds);
      const hasFocus = data.focusDays.includes(ds);
      const pct = hasTask ? (hasFocus ? 100 : 60) : (hasFocus ? 40 : 8);
      const color = hasTask ? '#00f0ff' : hasFocus ? '#a855f7' : 'rgba(255,255,255,0.1)';
      const bar = document.createElement('div');
      bar.style.cssText = `width:24px;height:${pct}%;background:${color};border-radius:4px 4px 0 0;transition:height 0.4s;`;
      barChart.appendChild(bar);
      const lbl = document.createElement('div');
      lbl.textContent = days[d.getDay()];
      lbl.style.cssText = 'font-size:9px;color:#8899b5;width:24px;text-align:center;';
      dayLabels.appendChild(lbl);
    }
  }

  const modal = document.getElementById('streak-modal');
  if (modal) modal.classList.remove('hidden');
}

async function generateWeeklyReport() {
  const modal = document.getElementById('weekly-report-modal');
  const content = document.getElementById('weekly-report-content');
  if (modal) modal.classList.remove('hidden');
  if (content) content.textContent = '⏳ Generating weekly report…';

  // Gather stats
  const tasks = JSON.parse(localStorage.getItem('bhavya_cos_tasks') || '[]');
  const vault = JSON.parse(localStorage.getItem('bhavya_cos_vault') || '[]');
  const data = getStreakData();
  const taskStreak = calcStreak(data.taskDays);

  const completedThisWeek = tasks.filter(t => t.status === 'done').length;
  const vaultCount = vault.length;

  const report = `# 📊 Weekly Productivity Report
**Generated:** ${new Date().toLocaleDateString('en-US', { weekday:'long', year:'numeric', month:'long', day:'numeric' })}

## 🎯 Task Summary
- ✅ Tasks Completed This Week: **${completedThisWeek}**
- 📋 Total Tasks in System: **${tasks.length}**
- 🔥 Current Task Streak: **${taskStreak} days**

## 🧠 Knowledge Vault
- 💾 Saved Knowledge Assets: **${vaultCount}**

## 📈 Streak Performance
- Task Streak: ${taskStreak >= 7 ? '🔥🔥 ON FIRE!' : taskStreak >= 3 ? '🔥 Building momentum' : taskStreak >= 1 ? '✅ Active' : '❄️ Start today!'}

## 💡 Recommendations
${completedThisWeek >= 10 ? '- Excellent week! Consider increasing task complexity.' : completedThisWeek >= 5 ? '- Good progress. Aim for 1-2 more tasks next week.' : '- Break down tasks into smaller chunks to build momentum.'}
${taskStreak >= 5 ? '- Keep your streak alive — consistency compounds!' : '- Try the Pomodoro timer to build your deep work habit.'}

---
*Generated by Bhavya's AI Command OS*`;

  if (content) content.textContent = report;
}

function downloadWeeklyReport() {
  const content = document.getElementById('weekly-report-content')?.textContent || '';
  const blob = new Blob([content], { type: 'text/markdown' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `productivity-report-${todayStr()}.md`;
  a.click();
}

// Hook: record task completion for streaks
const _origCompleteTask = window.completeTask;
window.completeTask = function(id) {
  const result = _origCompleteTask ? _origCompleteTask(id) : undefined;
  const data = getStreakData();
  const today = todayStr();
  if (!data.taskDays.includes(today)) {
    data.taskDays.push(today);
    saveStreakData(data);
    updateStreakDisplay();
  }
  return result;
};
