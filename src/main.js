import { MODULES } from './data/modules.js';
import { QUESTIONS } from './data/questions.js';
import { generateModulePracticeQuestions } from './data/practiceGenerator.js';
import { mountLab } from './components/visualizers.js';

// Merge 17 official GATE DA PYQs + 60 curated + 240 generated = 317 total questions!
const ALL_QUESTIONS = [...QUESTIONS, ...generateModulePracticeQuestions()];

// ==========================================================================
// State Management (safe localStorage persistence)
// ==========================================================================
const STORAGE_KEY = 'gate_da_2027_ai_notes_v1';

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : { revised: [], theme: 'light' };
  } catch {
    return { revised: [], theme: 'light' };
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      revised: [...state.revised],
      theme: state.theme
    }));
  } catch {
    // Ignore storage errors in sandboxed iframes
  }
}

const saved = loadState();
const state = {
  view: 'mod1', // 'mod1'..'mod6' | 'quiz' | 'cheatsheet'
  search: '',
  revised: new Set(saved.revised || []),
  theme: saved.theme || 'light',
  quizSource: 'ALL',
  quizModule: 'ALL',
  quizPage: 1,
  selections: {},
  checked: {}
};

// DOM References
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('sidebar-overlay');
const navList = document.getElementById('nav-list');
const contentRoot = document.getElementById('content-root');
const activeTitle = document.getElementById('active-title');
const activeCrumb = document.getElementById('active-crumb');
const markRevisedBtn = document.getElementById('mark-revised-btn');
const jumpPyqBtn = document.getElementById('jump-pyq-btn');
const searchInput = document.getElementById('search-input');
const themeToggle = document.getElementById('theme-toggle');
const progressPct = document.getElementById('progress-pct');
const progressFill = document.getElementById('progress-fill');
const progressCount = document.getElementById('progress-count');

function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
  themeToggle.textContent = state.theme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode';
}

function closeDrawer() {
  sidebar.classList.remove('open');
  overlay.classList.add('hidden');
}

function openDrawer() {
  sidebar.classList.add('open');
  overlay.classList.remove('hidden');
}

document.getElementById('open-sidebar-btn').addEventListener('click', openDrawer);
document.getElementById('close-sidebar-btn').addEventListener('click', closeDrawer);
overlay.addEventListener('click', closeDrawer);

themeToggle.addEventListener('click', () => {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  applyTheme();
  saveState();
});

jumpPyqBtn.addEventListener('click', () => {
  state.view = 'quiz';
  state.search = '';
  state.quizPage = 1;
  searchInput.value = '';
  renderAll();
});

markRevisedBtn.addEventListener('click', () => {
  if (!state.view.startsWith('mod')) return;
  if (state.revised.has(state.view)) state.revised.delete(state.view);
  else state.revised.add(state.view);
  saveState();
  renderSidebar();
  updateTopbar();
});

searchInput.addEventListener('input', (e) => {
  state.search = e.target.value.trim().toLowerCase();
  renderContent();
});

function updateProgress() {
  const done = state.revised.size;
  const total = MODULES.length;
  const pct = Math.round((done / total) * 100);
  progressPct.textContent = `${pct}%`;
  progressFill.style.width = `${pct}%`;
  progressCount.textContent = `${done} / ${total} modules revised`;
}

function renderSidebar() {
  updateProgress();
  navList.innerHTML = `
    <div class="nav-section-label">GO Classes + GATE DA Syllabus</div>
    ${MODULES.map(m => `
      <button class="nav-item ${state.view === m.id ? 'active' : ''}" data-view="${m.id}">
        <span class="nav-dot" style="background:${m.color}"></span>
        <span>${m.shortTitle}</span>
        ${state.revised.has(m.id) ? '<span class="nav-check">✓</span>' : ''}
      </button>
    `).join('')}

    <div class="nav-section-label">Practice &amp; Revision</div>
    <button class="nav-item ${state.view === 'quiz' ? 'active' : ''}" data-view="quiz">
      <span class="nav-dot" style="background:#0284c7"></span>
      <span>PYQs &amp; 300 Practice Qs</span>
      <span class="nav-check">${ALL_QUESTIONS.length}</span>
    </button>
    <button class="nav-item ${state.view === 'cheatsheet' ? 'active' : ''}" data-view="cheatsheet">
      <span class="nav-dot" style="background:#10b981"></span>
      <span>1-Page Formula Sheet</span>
    </button>
  `;

  navList.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => {
      state.view = btn.getAttribute('data-view');
      state.search = '';
      state.quizPage = 1;
      searchInput.value = '';
      closeDrawer();
      renderAll();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
}

function updateTopbar() {
  if (state.view === 'quiz') {
    activeCrumb.textContent = '17 Official GATE DA 2024–26 PYQs + 50 Practice Qs per Module';
    activeTitle.textContent = `Interactive PYQ & Practice Arena (${ALL_QUESTIONS.length} Questions)`;
    markRevisedBtn.classList.add('hidden');
  } else if (state.view === 'cheatsheet') {
    activeCrumb.textContent = 'Last-Day Rapid Revision • All 6 Modules';
    activeTitle.textContent = 'GATE DA 2027 AI — 1-Page Formula Cheat Sheet';
    markRevisedBtn.classList.add('hidden');
  } else {
    const mod = MODULES.find(m => m.id === state.view) || MODULES[0];
    activeCrumb.textContent = mod.lectures;
    activeTitle.textContent = mod.title;
    markRevisedBtn.classList.remove('hidden');
    const isRev = state.revised.has(mod.id);
    markRevisedBtn.textContent = isRev ? '✓ Revised' : 'Mark Revised';
    markRevisedBtn.classList.toggle('revised', isRev);
  }
}

function renderContent() {
  if (state.search) {
    renderSearchResults();
    return;
  }
  if (state.view === 'quiz') {
    renderQuizArena();
  } else if (state.view === 'cheatsheet') {
    renderCheatSheet();
  } else {
    renderModule(state.view);
  }
}

function renderSearchResults() {
  const q = state.search;
  const matchedSections = [];
  MODULES.forEach(m => {
    m.sections.forEach(s => {
      const hay = `${m.title} ${s.title} ${s.beginner || ''} ${s.hinglish} ${s.html} ${s.trap || ''}`.toLowerCase();
      if (hay.includes(q)) matchedSections.push({ mod: m, sec: s });
    });
  });

  const matchedQs = ALL_QUESTIONS.filter(item =>
    `${item.source} ${item.qno} ${item.question} ${item.solution}`.toLowerCase().includes(q)
  ).slice(0, 20);

  contentRoot.innerHTML = `
    <div class="hero-card">
      <div class="hero-badges"><span class="badge">Search Results for "${escapeHtml(q)}"</span></div>
      <p class="hero-intuition">${matchedSections.length} note sections aur ${matchedQs.length}+ questions mile.</p>
    </div>
    ${matchedSections.map(({ mod, sec }) => `
      <div class="topic-card">
        <div class="topic-head">
          <h3 class="topic-title">${sec.title}</h3>
          <button class="btn-outline open-mod-btn" data-mod="${mod.id}">Open ${mod.shortTitle} →</button>
        </div>
        ${sec.beginner ? `<div class="beginner-box">${sec.beginner}</div>` : ''}
        <div class="hinglish-box">${sec.hinglish}</div>
      </div>
    `).join('')}
    ${matchedQs.map(item => `
      <div class="quiz-card">
        <div class="quiz-meta">
          <span class="badge">${item.source} ${item.qno}</span>
          <span class="badge green">${item.type} • ${item.marks}M</span>
        </div>
        <div class="quiz-q">${item.question}</div>
        <div class="solution-box">${item.solution}</div>
      </div>
    `).join('')}
    ${matchedSections.length === 0 && matchedQs.length === 0 ? '<div class="topic-card">Koi match nahi mila. Try: <code>tautology</code>, <code>markov</code>, <code>d-sep</code>, <code>a*</code>, <code>alpha</code>, <code>gibbs</code>.</div>' : ''}
  `;

  contentRoot.querySelectorAll('.open-mod-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.view = btn.getAttribute('data-mod');
      state.search = '';
      searchInput.value = '';
      renderAll();
    });
  });
}

function renderModule(modId) {
  const mod = MODULES.find(m => m.id === modId) || MODULES[0];
  const modQs = ALL_QUESTIONS.filter(q => q.module === mod.id);

  contentRoot.innerHTML = `
    <div class="hero-card" style="border-left-color:${mod.color}">
      <div class="hero-badges">
        <span class="badge" style="background:${mod.color}18;color:${mod.color}">${mod.lectures}</span>
        <span class="badge green">${mod.pyqWeight}</span>
        <span class="badge warn">${modQs.length} PYQs &amp; Practice Qs</span>
      </div>
      <p class="hero-intuition"><strong>Big Picture (Hinglish):</strong> ${mod.intuition}</p>
    </div>

    ${mod.memoryTrick ? `
      <div class="grid-2">
        <div class="mini-card" style="border-left:4px solid #7c3aed;">
          <h4>🧠 Memory Trick (Exam Shortcut)</h4>
          <div class="mini-text">${mod.memoryTrick}</div>
        </div>
        <div class="mini-card" style="border-left:4px solid #059669;">
          <h4>🎯 GATE Exam Approach (How to Solve Fast)</h4>
          <div class="mini-text">${mod.examApproach}</div>
        </div>
      </div>
    ` : ''}

    ${mod.sections.map(s => `
      <section class="topic-card">
        <div class="topic-head">
          <h2 class="topic-title">${s.title}</h2>
          <span class="lec-tag">${s.lec}</span>
        </div>
        ${s.beginner ? `<div class="beginner-box">${s.beginner}</div>` : ''}
        <div class="hinglish-box">${s.hinglish}</div>
        ${s.html}
        ${s.trap ? `<div class="trap-box"><strong>⚠️ GATE Exam Trap:</strong> ${s.trap}</div>` : ''}
      </section>
    `).join('')}

    ${mod.labId ? `<div id="lab-mount"></div>` : ''}

    <div class="topic-card" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
      <div>
        <h3 class="topic-title">🎯 Practice ${mod.shortTitle} (${modQs.length} Questions!)</h3>
        <div style="font-size:13.5px;color:var(--text-muted);">Is module ke saare GATE PYQs + 50 GATE-pattern Practice Questions solve karo!</div>
      </div>
      <button id="practice-this-mod" class="btn-primary">Solve ${mod.shortTitle} Questions →</button>
    </div>
  `;

  if (mod.labId) {
    mountLab(mod.labId, document.getElementById('lab-mount'));
  }

  document.getElementById('practice-this-mod').addEventListener('click', () => {
    state.view = 'quiz';
    state.quizSource = 'ALL';
    state.quizModule = mod.id;
    state.quizPage = 1;
    renderAll();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ==========================================================================
// Interactive Quiz & PYQ Arena (Paginated for 317 Questions)
// ==========================================================================
function renderQuizArena() {
  const PAGE_SIZE = 15;
  const sources = ['ALL', 'GATE DA 2024', 'GATE DA 2025', 'GATE DA 2026', 'Practice'];
  const filtered = ALL_QUESTIONS.filter(q =>
    (state.quizSource === 'ALL' || q.source === state.quizSource) &&
    (state.quizModule === 'ALL' || q.module === state.quizModule)
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  if (state.quizPage > totalPages) state.quizPage = totalPages;
  const start = (state.quizPage - 1) * PAGE_SIZE;
  const pageItems = filtered.slice(start, start + PAGE_SIZE);

  const attempted = Object.keys(state.checked).length;
  const correctCount = Object.values(state.checked).filter(Boolean).length;

  contentRoot.innerHTML = `
    <div class="score-banner">
      <div>
        <strong>Your Score:</strong> <span class="badge green">${correctCount} / ${attempted} Correct</span>
        <span style="font-size:13px;color:var(--text-soft);margin-left:8px;">Showing ${start + 1}–${Math.min(start + PAGE_SIZE, filtered.length)} of ${filtered.length} matching questions</span>
      </div>
      <button id="reset-quiz-btn" class="btn-outline">Reset Score</button>
    </div>

    <div class="filter-bar">
      <strong style="font-size:12.5px;">Source:</strong>
      ${sources.map(src => `
        <button class="filter-pill ${state.quizSource === src ? 'active' : ''}" data-src="${src}">${src}</button>
      `).join('')}
      <select id="quiz-mod-filter" style="margin-left:auto;padding:6px 10px;border-radius:8px;border:1px solid var(--border);background:var(--bg);color:var(--text);font-size:12.5px;">
        <option value="ALL">All Modules (${ALL_QUESTIONS.length} Qs)</option>
        ${MODULES.map(m => `<option value="${m.id}" ${state.quizModule === m.id ? 'selected' : ''}>${m.shortTitle}</option>`).join('')}
      </select>
    </div>

    ${pageItems.map(q => renderQuestionCard(q)).join('')}

    ${totalPages > 1 ? `
      <div class="pagination-bar">
        <button id="pg-prev" class="btn-outline" ${state.quizPage <= 1 ? 'disabled' : ''}>◀ Previous 15</button>
        <span class="badge">Page ${state.quizPage} of ${totalPages}</span>
        <button id="pg-next" class="btn-primary" ${state.quizPage >= totalPages ? 'disabled' : ''}>Next 15 ▶</button>
      </div>
    ` : ''}
  `;

  contentRoot.querySelectorAll('[data-src]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.quizSource = btn.getAttribute('data-src');
      state.quizPage = 1;
      renderQuizArena();
    });
  });

  document.getElementById('quiz-mod-filter').addEventListener('change', (e) => {
    state.quizModule = e.target.value;
    state.quizPage = 1;
    renderQuizArena();
  });

  document.getElementById('reset-quiz-btn').addEventListener('click', () => {
    state.selections = {};
    state.checked = {};
    renderQuizArena();
  });

  const pgPrev = document.getElementById('pg-prev');
  const pgNext = document.getElementById('pg-next');
  if (pgPrev) pgPrev.addEventListener('click', () => { if (state.quizPage > 1) { state.quizPage--; renderQuizArena(); window.scrollTo({ top: 0, behavior: 'smooth' }); } });
  if (pgNext) pgNext.addEventListener('click', () => { if (state.quizPage < totalPages) { state.quizPage++; renderQuizArena(); window.scrollTo({ top: 0, behavior: 'smooth' }); } });

  contentRoot.querySelectorAll('.opt-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const qid = btn.getAttribute('data-qid');
      const idx = Number(btn.getAttribute('data-idx'));
      const q = ALL_QUESTIONS.find(x => x.id === qid);
      if (!q) return;
      if (!state.selections[qid]) state.selections[qid] = new Set();
      if (q.type === 'MCQ') {
        state.selections[qid] = new Set([idx]);
      } else {
        if (state.selections[qid].has(idx)) state.selections[qid].delete(idx);
        else state.selections[qid].add(idx);
      }
      renderQuizArena();
    });
  });

  contentRoot.querySelectorAll('.nat-input').forEach(inp => {
    inp.addEventListener('input', () => {
      const qid = inp.getAttribute('data-qid');
      state.selections[qid] = inp.value;
    });
  });

  contentRoot.querySelectorAll('.check-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const qid = btn.getAttribute('data-qid');
      const q = ALL_QUESTIONS.find(x => x.id === qid);
      if (!q) return;
      if (q.type === 'NAT') {
        const val = parseFloat(state.selections[qid]);
        const ok = !Number.isNaN(val) && Math.abs(val - q.natAnswer) <= (q.tolerance || 0);
        state.checked[qid] = ok;
      } else {
        const sel = state.selections[qid] ? [...state.selections[qid]].sort((a,b)=>a-b) : [];
        const ans = [...q.answer].sort((a,b)=>a-b);
        state.checked[qid] = sel.length === ans.length && sel.every((v, i) => v === ans[i]);
      }
      renderQuizArena();
    });
  });
}

function renderQuestionCard(q) {
  const isChecked = q.id in state.checked;
  const isCorrect = state.checked[q.id];
  const modObj = MODULES.find(m => m.id === q.module);

  let bodyHtml = '';
  if (q.type === 'NAT') {
    const val = typeof state.selections[q.id] === 'string' ? state.selections[q.id] : '';
    bodyHtml = `
      <div class="nat-input-row">
        <input type="text" class="nat-input" data-qid="${q.id}" value="${escapeHtml(val)}" placeholder="Enter numeric answer" />
        <span style="font-size:12px;color:var(--text-soft);">Numerical Answer Type (NAT)</span>
      </div>
    `;
  } else {
    const selSet = state.selections[q.id] instanceof Set ? state.selections[q.id] : new Set();
    bodyHtml = `
      <div class="options-list">
        ${q.options.map((opt, idx) => {
          let cls = 'opt-btn';
          if (isChecked) {
            if (q.answer.includes(idx)) cls += ' correct';
            else if (selSet.has(idx)) cls += ' wrong';
          } else if (selSet.has(idx)) {
            cls += ' selected';
          }
          return `<button class="${cls}" data-qid="${q.id}" data-idx="${idx}">${opt}</button>`;
        }).join('')}
      </div>
    `;
  }

  return `
    <div class="quiz-card">
      <div class="quiz-meta">
        <span class="badge">${q.source} • ${q.qno}</span>
        <span class="badge warn">${q.type} (${q.marks} Mark${q.marks > 1 ? 's' : ''})</span>
        ${modObj ? `<span class="badge" style="background:${modObj.color}18;color:${modObj.color}">${modObj.shortTitle}</span>` : ''}
      </div>
      <div class="quiz-q">${q.question}</div>
      ${bodyHtml}
      <div class="quiz-actions">
        <button class="btn-primary check-btn" data-qid="${q.id}">Check Answer</button>
        ${isChecked ? `<span class="badge ${isCorrect ? 'green' : 'red'}">${isCorrect ? '✅ Sahi Jawaab!' : '❌ Galat — Niche Solution Dekho'}</span>` : ''}
      </div>
      ${isChecked ? `<div class="solution-box">${q.solution}</div>` : ''}
    </div>
  `;
}

// ==========================================================================
// 1-Page Rapid Revision Formula Sheet (Properly Typeset Math)
// ==========================================================================
function renderCheatSheet() {
  contentRoot.innerHTML = `
    <div class="grid-2">
      <div class="topic-card">
        <h3 class="topic-title">1️⃣ Propositional Logic</h3>
        <ul style="padding-left:18px;font-size:13.5px;">
          <li>p → q ≡ ¬p ∨ q ≡ ¬q → ¬p (Contrapositive)</li>
          <li>¬(p → q) ≡ p ∧ ¬q &nbsp;|&nbsp; p unless q ≡ ¬q → p ≡ p ∨ q</li>
          <li>p only if q ≡ p → q (S → N: Sufficient → Necessary)</li>
          <li>X ⊨ Y iff X → Y is Tautology iff X ∧ ¬Y is False</li>
          <li>Distinct formulas for n vars: <strong>2<sup>2<sup>n</sup></sup></strong> &nbsp;|&nbsp; Precedence: ¬ &gt; ∧ &gt; ∨ &gt; → &gt; ↔</li>
        </ul>
      </div>
      <div class="topic-card">
        <h3 class="topic-title">2️⃣ Predicate Logic (FOL)</h3>
        <ul style="padding-left:18px;font-size:13.5px;">
          <li><strong>Golden Pairing:</strong> ∀x (A(x) → B(x)) &amp; ∃x (A(x) ∧ B(x))</li>
          <li>¬∀x P(x) ≡ ∃x ¬P(x) &nbsp;|&nbsp; ¬∃x P(x) ≡ ∀x ¬P(x)</li>
          <li>Distributes ✅: ∀ over ∧, and ∃ over ∨</li>
          <li>Strength: ∃y ∀x P(x,y) → ∀x ∃y P(x,y) (Valid, converse NOT valid)</li>
          <li>Non-empty domain: ∀x P(x) → ∃x P(x) is Valid!</li>
        </ul>
      </div>
      <div class="topic-card">
        <h3 class="topic-title">3️⃣ Bayesian Networks &amp; D-Sep</h3>
        <ul style="padding-left:18px;font-size:13.5px;">
          <li>Joint: P(X<sub>1</sub>,…,X<sub>n</sub>) = ∏<sub>i</sub> P(X<sub>i</sub> | Parents(X<sub>i</sub>))</li>
          <li>Binary Params: ∑<sub>i</sub> 2<sup>k<sub>i</sub></sup> (vs Full Joint 2<sup>n</sup> − 1)</li>
          <li><strong>Markov Blanket:</strong> Parents + Children + Co-parents</li>
          <li>Chain/Fork: Observed middle = <strong>BLOCKED</strong></li>
          <li>Collider (V-structure): Observed middle/descendant = <strong>ACTIVE</strong>!</li>
        </ul>
      </div>
      <div class="topic-card">
        <h3 class="topic-title">4️⃣ Search, Games &amp; Inference</h3>
        <ul style="padding-left:18px;font-size:13.5px;">
          <li><strong>A*:</strong> f(n) = g(n) + h(n); Admissible → Tree Opt; Consistent → Graph Opt</li>
          <li>Admissible combos: max(h<sub>1</sub>, h<sub>2</sub>) &amp; |h<sub>1</sub> − h<sub>2</sub>| always admissible</li>
          <li><strong>Alpha-Beta:</strong> α = MAX highest, β = MIN lowest; Prune at β ≤ α</li>
          <li>Best-case Alpha-Beta: O(b<sup>m/2</sup>) &nbsp;|&nbsp; IDS Space: O(b·d)</li>
          <li><strong>Exact:</strong> Enumeration &amp; VE &nbsp;|&nbsp; <strong>Approx:</strong> Prior, Rejection, LW (w = ∏<sub>i</sub> P(e<sub>i</sub> | Pa(e<sub>i</sub>))), Gibbs (P(X | MB(X)))</li>
        </ul>
      </div>
    </div>
  `;
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

function renderAll() {
  renderSidebar();
  updateTopbar();
  renderContent();
}

applyTheme();
renderAll();
