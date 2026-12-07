// ==========================================================================
// 4 Interactive Visual Labs (Vanilla JS + Inline SVG)
// ==========================================================================

export function mountLab(labId, container) {
  if (!container) return;
  if (labId === 'lab-truth-table') mountTruthTableLab(container);
  else if (labId === 'lab-dsep') mountDSepLab(container);
  else if (labId === 'lab-search') mountSearchLab(container);
  else if (labId === 'lab-alphabeta') mountAlphaBetaLab(container);
}

// --------------------------------------------------------------------------
// LAB 1: Truth Table & Tautology Checker
// --------------------------------------------------------------------------
function mountTruthTableLab(el) {
  const imp = (a, b) => !a || b;
  const iff = (a, b) => a === b;
  const presets = [
    { label: 'GATE 2025 Q.15: (p → q) ↔ (¬p ∨ q)', fn: (p, q) => iff(imp(p, q), !p || q), note: 'Implication Elimination Law — Hamesha True!' },
    { label: 'GATE 2024 Q.29(B): (p ∧ ¬q) → (¬p → q)', fn: (p, q) => imp(p && !q, imp(!p, q)), note: 'LHS True sirf (T,F) pe, aur tab RHS (F→F) = True!' },
    { label: 'GATE 2024 Q.29(A): (¬p ∧ q) → (q → p)', fn: (p, q) => imp(!p && q, imp(q, p)), note: 'Row (F,T) pe LHS=T par RHS=F → Contingency (Not Tautology)!' },
    { label: 'Contrapositive: (p → q) ↔ (¬q → ¬p)', fn: (p, q) => iff(imp(p, q), imp(!q, !p)), note: 'Original aur Contrapositive hamesha logically equivalent hote hain!' },
    { label: 'Contradiction: (p → q) ∧ (p ∧ ¬q)', fn: (p, q) => imp(p, q) && (p && !q), note: 'Koi formula aur uska negation saath mein kabhi True nahi ho sakte!' }
  ];

  el.innerHTML = `
    <div class="lab-card">
      <div class="lab-header">
        <h3 class="topic-title">🧪 Interactive Lab 1: Live Truth Table &amp; Tautology Checker</h3>
        <span class="badge">Hands-On</span>
      </div>
      <div class="lab-controls">
        <label for="tt-select"><strong>Select Formula:</strong></label>
        <select id="tt-select">
          ${presets.map((p, i) => `<option value="${i}">${p.label}</option>`).join('')}
        </select>
      </div>
      <div id="tt-output"></div>
    </div>
  `;

  const sel = el.querySelector('#tt-select');
  const out = el.querySelector('#tt-output');

  const render = () => {
    const preset = presets[Number(sel.value)];
    const rows = [
      [true, true], [true, false], [false, true], [false, false]
    ].map(([p, q]) => ({ p, q, res: preset.fn(p, q) }));

    const allT = rows.every(r => r.res);
    const allF = rows.every(r => !r.res);
    const verdict = allT
      ? '<span class="badge green">✅ TAUTOLOGY (Valid — Always True)</span>'
      : allF
        ? '<span class="badge red">❌ CONTRADICTION (Unsatisfiable — Always False)</span>'
        : '<span class="badge warn">🟡 CONTINGENCY (Satisfiable, Not Valid)</span>';

    out.innerHTML = `
      <div class="table-wrap">
        <table>
          <thead><tr><th>p</th><th>q</th><th>Result</th></tr></thead>
          <tbody>
            ${rows.map(r => `
              <tr>
                <td>${r.p ? 'T' : 'F'}</td>
                <td>${r.q ? 'T' : 'F'}</td>
                <td class="${r.res ? 't-true' : 't-false'}">${r.res ? 'TRUE' : 'FALSE'}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
      <div class="lab-status">
        ${verdict}
        <div style="margin-top:6px;">${preset.note}</div>
      </div>
    `;
  };

  sel.addEventListener('change', render);
  render();
}

// --------------------------------------------------------------------------
// LAB 2: Interactive D-Separation Explorer (GATE DA 2024 Q.24 Network!)
// --------------------------------------------------------------------------
function mountDSepLab(el) {
  const observed = new Set(['W']);
  let queryPair = 'U-V';

  el.innerHTML = `
    <div class="lab-card">
      <div class="lab-header">
        <h3 class="topic-title">🧪 Interactive Lab 2: D-Separation Explorer (GATE DA 2024 Q.24 DAG)</h3>
        <span class="badge">Click W, X, or Y to Observe</span>
      </div>
      <div class="lab-controls">
        <label for="dsep-pair"><strong>Check Independence:</strong></label>
        <select id="dsep-pair">
          <option value="U-V">U ⊥ V | Observed? (Collider / V-Structure)</option>
          <option value="U-X">U ⊥ X | Observed? (Causal Chain)</option>
          <option value="V-Y">V ⊥ Y | Observed? (Causal Chain)</option>
          <option value="X-Y">X ⊥ Y | Observed? (Common Cause Fork)</option>
        </select>
        <button id="dsep-toggle-w" class="btn-outline">Toggle W (Observed)</button>
        <button id="dsep-toggle-x" class="btn-outline">Toggle X</button>
        <button id="dsep-toggle-y" class="btn-outline">Toggle Y</button>
      </div>
      <div class="diagram-box" id="dsep-svg-wrap"></div>
      <div class="lab-status" id="dsep-status"></div>
    </div>
  `;

  const pairSel = el.querySelector('#dsep-pair');
  const svgWrap = el.querySelector('#dsep-svg-wrap');
  const statusEl = el.querySelector('#dsep-status');

  const evaluate = () => {
    const wObs = observed.has('W');
    const xObs = observed.has('X');
    const yObs = observed.has('Y');
    let active = false;
    let reason = '';

    if (queryPair === 'U-V') {
      // Collider U -> W <- V; descendants of W are X and Y
      active = wObs || xObs || yObs;
      reason = active
        ? 'Path <strong>U → W ← V</strong> ek <strong>Collider (V-Structure)</strong> hai. Kyunki W ya uska descendant (X/Y) OBSERVED hai, path <strong>ACTIVE (Open)</strong> ho gaya! ⇒ <strong>NOT Independent</strong> (GATE 2024 Q.24!).'
        : 'Path <strong>U → W ← V</strong> ek <strong>Collider</strong> hai. Na W aur na uska koi descendant observed hai → Path <strong>BLOCKED</strong> hai! ⇒ <strong>U ⊥ V (Independent!)</strong>.';
    } else if (queryPair === 'U-X') {
      active = !wObs;
      reason = wObs
        ? 'Path <strong>U → W → X</strong> ek <strong>Causal Chain</strong> hai. Beech ka node W OBSERVED hai → Path <strong>BLOCKED</strong>! ⇒ <strong>U ⊥ X | W (Independent!)</strong>.'
        : 'Path <strong>U → W → X</strong> ek <strong>Causal Chain</strong> hai. W unobserved hai → information flow ho rahi hai (<strong>ACTIVE</strong>)!';
    } else if (queryPair === 'V-Y') {
      active = !wObs;
      reason = wObs
        ? 'Path <strong>V → W → Y</strong> ek <strong>Causal Chain</strong> hai. W OBSERVED hai → Path <strong>BLOCKED</strong>! ⇒ <strong>V ⊥ Y | W (Independent!)</strong>.'
        : 'Path <strong>V → W → Y</strong> ek <strong>Causal Chain</strong> hai. W unobserved hai → Path <strong>ACTIVE</strong>!';
    } else {
      active = !wObs;
      reason = wObs
        ? 'Path <strong>X ← W → Y</strong> ek <strong>Common Cause (Fork)</strong> hai. W OBSERVED hai → Path <strong>BLOCKED</strong>! ⇒ <strong>X ⊥ Y | W (Independent!)</strong>.'
        : 'Path <strong>X ← W → Y</strong> ek <strong>Fork</strong> hai. W unobserved hai → Path <strong>ACTIVE</strong>!';
    }

    const edgeColor = (a, b) => {
      const pairs = {
        'U-V': ['U-W', 'V-W'],
        'U-X': ['U-W', 'W-X'],
        'V-Y': ['V-W', 'W-Y'],
        'X-Y': ['W-X', 'W-Y']
      }[queryPair];
      if (!pairs.includes(`${a}-${b}`)) return '#94a3b8';
      return active ? '#dc2626' : '#059669';
    };

    const nodeFill = (n) => observed.has(n) ? '#0f172a' : '#ffffff';
    const nodeText = (n) => observed.has(n) ? '#ffffff' : '#0f172a';
    const nodeStroke = (n) => queryPair.includes(n) ? '#4f46e5' : '#334155';

    svgWrap.innerHTML = `
      <svg viewBox="0 0 460 220" width="440" xmlns="http://www.w3.org/2000/svg">
        <line x1="130" y1="45" x2="215" y2="98" stroke="${edgeColor('U','W')}" stroke-width="3"/>
        <line x1="330" y1="45" x2="245" y2="98" stroke="${edgeColor('V','W')}" stroke-width="3"/>
        <line x1="215" y1="122" x2="130" y2="175" stroke="${edgeColor('W','X')}" stroke-width="3"/>
        <line x1="245" y1="122" x2="330" y2="175" stroke="${edgeColor('W','Y')}" stroke-width="3"/>
        ${[
          ['U', 120, 40], ['V', 340, 40], ['W', 230, 110], ['X', 120, 180], ['Y', 340, 180]
        ].map(([n, x, y]) => `
          <g class="dsep-node" data-node="${n}" style="cursor:pointer;">
            <circle cx="${x}" cy="${y}" r="22" fill="${nodeFill(n)}" stroke="${nodeStroke(n)}" stroke-width="3"/>
            <text x="${x}" y="${y + 5}" text-anchor="middle" font-weight="800" font-size="14" fill="${nodeText(n)}">${n}</text>
          </g>
        `).join('')}
      </svg>
      <div class="diagram-caption">Dark Circle = Observed (Given) | Red Path = ACTIVE (Dependent) | Green Path = BLOCKED (Independent)</div>
    `;

    svgWrap.querySelectorAll('.dsep-node').forEach(g => {
      g.addEventListener('click', () => {
        const n = g.getAttribute('data-node');
        if (['W', 'X', 'Y'].includes(n)) {
          if (observed.has(n)) observed.delete(n); else observed.add(n);
          evaluate();
        }
      });
    });

    el.querySelector('#dsep-toggle-w').textContent = `W: ${wObs ? 'Observed ✓' : 'Hidden'}`;
    el.querySelector('#dsep-toggle-x').textContent = `X: ${xObs ? 'Observed ✓' : 'Hidden'}`;
    el.querySelector('#dsep-toggle-y').textContent = `Y: ${yObs ? 'Observed ✓' : 'Hidden'}`;

    statusEl.innerHTML = `
      <span class="badge ${active ? 'red' : 'green'}">${active ? '⚡ PATH ACTIVE (NOT d-separated)' : '🛑 PATH BLOCKED (d-separated / Independent!)'}</span>
      <div style="margin-top:6px;">${reason}</div>
    `;
  };

  pairSel.addEventListener('change', () => { queryPair = pairSel.value; evaluate(); });
  el.querySelector('#dsep-toggle-w').addEventListener('click', () => { observed.has('W') ? observed.delete('W') : observed.add('W'); evaluate(); });
  el.querySelector('#dsep-toggle-x').addEventListener('click', () => { observed.has('X') ? observed.delete('X') : observed.add('X'); evaluate(); });
  el.querySelector('#dsep-toggle-y').addEventListener('click', () => { observed.has('Y') ? observed.delete('Y') : observed.add('Y'); evaluate(); });
  evaluate();
}

// --------------------------------------------------------------------------
// LAB 3: Interactive Search Algorithm Stepper (GATE DA 2025 Q.44 Graph!)
// --------------------------------------------------------------------------
function mountSearchLab(el) {
  const traces = {
    astar: [
      { cur: 'S', exp: ['S'], pq: 'A(g=4, h=2, f=6), E(g=1, h=6, f=7)', msg: 'Start S expand hua → neighbors A(f=6) aur E(f=7) PQ mein daale.' },
      { cur: 'A', exp: ['S','A'], pq: 'E(f=7), B(g=6, h=2, f=8)', msg: 'Lowest f=6 wala A expand hua → B(f=8) add hua.' },
      { cur: 'E', exp: ['S','A','E'], pq: 'B(f=8), C(g=3, h=6, f=9)', msg: 'Lowest f=7 wala E expand hua → C(g=3, f=9) add hua.' },
      { cur: 'B', exp: ['S','A','E','B'], pq: 'C(f=9) [C via B is f=14, worse]', msg: 'Lowest f=8 wala B expand hua → B→C gives g=8 (worse than 3, ignore).' },
      { cur: 'C', exp: ['S','A','E','B','C'], pq: 'D(g=6, h=2, f=8)', msg: 'C(f=9) expand hua → D(g=6, f=8) add hua.' },
      { cur: 'D', exp: ['S','A','E','B','C','D'], pq: 'G(g=9, h=0, f=9)', msg: 'D(f=8) expand hua → Goal G(g=9, f=9) add hua.' },
      { cur: 'G', exp: ['S','A','E','B','C','D','G'], pq: '(Empty — Goal Reached!)', msg: '🎯 Goal G expand hua! Optimal path: S→E→C→D→G (Cost=9). Exact GATE 2025 Q.44 sequence!' }
    ],
    ucs: [
      { cur: 'S', exp: ['S'], pq: 'E(g=1), A(g=4)', msg: 'UCS sirf g(n) dekhta hai (h=0)! S ke baad E(g=1) aur A(g=4).' },
      { cur: 'E', exp: ['S','E'], pq: 'C(g=3), A(g=4)', msg: 'Lowest g=1 wala E expand → C(g=3).' },
      { cur: 'C', exp: ['S','E','C'], pq: 'A(g=4), D(g=6)', msg: 'Lowest g=3 wala C expand → D(g=6).' },
      { cur: 'A', exp: ['S','E','C','A'], pq: 'B(g=6), D(g=6)', msg: 'Lowest g=4 wala A expand → B(g=6).' },
      { cur: 'D', exp: ['S','E','C','A','D'], pq: 'B(g=6), G(g=9)', msg: 'D(g=6) expand → G(g=9).' },
      { cur: 'B', exp: ['S','E','C','A','D','B'], pq: 'G(g=9)', msg: 'B(g=6) expand → C already explored with better g=3.' },
      { cur: 'G', exp: ['S','E','C','A','D','B','G'], pq: '(Goal Reached!)', msg: '🎯 Goal G pop hua with optimal cost 9!' }
    ]
  };

  let algo = 'astar';
  let step = 0;

  el.innerHTML = `
    <div class="lab-card">
      <div class="lab-header">
        <h3 class="topic-title">🧪 Interactive Lab 3: A* vs UCS Stepper (GATE DA 2025 Q.44 Graph)</h3>
        <span class="badge">Step-by-Step</span>
      </div>
      <div class="lab-controls">
        <select id="search-algo">
          <option value="astar">A* Search (f = g + h)</option>
          <option value="ucs">Uniform Cost Search (f = g)</option>
        </select>
        <button id="search-prev" class="btn-outline">◀ Prev</button>
        <button id="search-next" class="btn-primary">Next Step ▶</button>
        <button id="search-reset" class="btn-ghost">Reset</button>
      </div>
      <div class="diagram-box" id="search-svg"></div>
      <div class="lab-status" id="search-status"></div>
    </div>
  `;

  const algoSel = el.querySelector('#search-algo');
  const svgBox = el.querySelector('#search-svg');
  const statusBox = el.querySelector('#search-status');

  const coords = {
    S: [55, 110], A: [165, 50], E: [185, 165],
    B: [285, 50], C: [395, 75], D: [505, 130], G: [610, 130]
  };
  const hVals = { S: '-', A: 2, B: 2, E: 6, C: 6, D: 2, G: 0 };
  const edges = [
    ['S','A',4], ['S','E',1], ['A','B',2], ['B','C',2],
    ['E','C',2], ['C','D',3], ['D','G',3]
  ];

  const render = () => {
    const t = traces[algo][step];
    svgBox.innerHTML = `
      <svg viewBox="0 0 665 210" width="650" xmlns="http://www.w3.org/2000/svg">
        ${edges.map(([u, v, w]) => {
          const [x1, y1] = coords[u], [x2, y2] = coords[v];
          const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 - 8;
          return `
            <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#94a3b8" stroke-width="2.5"/>
            <rect x="${mx - 10}" y="${my - 10}" width="20" height="17" rx="4" fill="#f1f5f9"/>
            <text x="${mx}" y="${my + 3}" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">${w}</text>
          `;
        }).join('')}
        ${Object.entries(coords).map(([n, [x, y]]) => {
          const isCur = t.cur === n;
          const isExp = t.exp.includes(n);
          const fill = isCur ? '#4f46e5' : isExp ? '#10b981' : '#ffffff';
          const text = (isCur || isExp) ? '#ffffff' : '#0f172a';
          return `
            <circle cx="${x}" cy="${y}" r="22" fill="${fill}" stroke="#1e293b" stroke-width="2.5"/>
            <text x="${x}" y="${y + 5}" text-anchor="middle" font-weight="800" font-size="14" fill="${text}">${n}</text>
            <text x="${x}" y="${y - 28}" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">h=${hVals[n]}</text>
          `;
        }).join('')}
      </svg>
      <div class="diagram-caption">Blue = Currently Expanding | Green = Already Expanded | Step ${step + 1} / ${traces[algo].length}</div>
    `;
    statusBox.innerHTML = `
      <div><strong>Expanded Sequence:</strong> <span class="formula-pill">${t.exp.join(' → ')}</span></div>
      <div style="margin-top:5px;"><strong>Priority Queue (Frontier):</strong> <code>${t.pq}</code></div>
      <div style="margin-top:5px;">${t.msg}</div>
    `;
  };

  algoSel.addEventListener('change', () => { algo = algoSel.value; step = 0; render(); });
  el.querySelector('#search-next').addEventListener('click', () => { if (step < traces[algo].length - 1) { step++; render(); } });
  el.querySelector('#search-prev').addEventListener('click', () => { if (step > 0) { step--; render(); } });
  el.querySelector('#search-reset').addEventListener('click', () => { step = 0; render(); });
  render();
}

// --------------------------------------------------------------------------
// LAB 4: Interactive Alpha-Beta Pruning Simulator
// --------------------------------------------------------------------------
function mountAlphaBetaLab(el) {
  const steps = [
    { active: 'A', pruned: false, a: '-∞', b: '+∞', min1: '?', min2: '?', msg: 'Start at Root MAX (A): α = −∞, β = +∞. Left child MIN (B) pe jaate hain.' },
    { active: 'L1', pruned: false, a: '-∞', b: '+∞', min1: '4', min2: '?', msg: 'MIN (B) ne left leaf 4 dekha → B ka value = 4 (β = 4).' },
    { active: 'L2', pruned: false, a: '4', b: '+∞', min1: '4', min2: '?', msg: 'MIN (B) ne right leaf 7 dekha → min(4, 7) = 4. B returns 4 to MAX (A) → Ab A ka α = 4!' },
    { active: 'L3', pruned: false, a: '4', b: '+∞', min1: '4', min2: '2', msg: 'Ab right child MIN (C) pe gaye (α = 4 lekar). C ne left leaf 2 dekha → C ka β = 2!' },
    { active: 'L4', pruned: true, a: '4', b: '+∞', min1: '4', min2: '≤2', msg: '✂️ PRUNE! C pe β (2) ≤ α (4) ho gaya! MAX (A) ke paas pehle se 4 hai, wo kabhi ≤2 branch nahi chunega → Leaf 9 CUT!' }
  ];

  let step = 0;

  el.innerHTML = `
    <div class="lab-card">
      <div class="lab-header">
        <h3 class="topic-title">🧪 Interactive Lab 4: Alpha-Beta Pruning Live Simulator</h3>
        <span class="badge">Leaves: [4, 7, 2, 9]</span>
      </div>
      <div class="lab-controls">
        <button id="ab-prev" class="btn-outline">◀ Prev</button>
        <button id="ab-next" class="btn-primary">Next Step ▶</button>
        <button id="ab-reset" class="btn-ghost">Reset</button>
      </div>
      <div class="diagram-box" id="ab-svg"></div>
      <div class="lab-status" id="ab-status"></div>
    </div>
  `;

  const svgBox = el.querySelector('#ab-svg');
  const statusBox = el.querySelector('#ab-status');

  const render = () => {
    const s = steps[step];
    svgBox.innerHTML = `
      <svg viewBox="0 0 540 220" width="520" xmlns="http://www.w3.org/2000/svg">
        <!-- Edges -->
        <line x1="270" y1="45" x2="150" y2="105" stroke="#64748b" stroke-width="2.5"/>
        <line x1="270" y1="45" x2="390" y2="105" stroke="#64748b" stroke-width="2.5"/>
        <line x1="150" y1="120" x2="90" y2="175" stroke="#64748b" stroke-width="2.5"/>
        <line x1="150" y1="120" x2="210" y2="175" stroke="#64748b" stroke-width="2.5"/>
        <line x1="390" y1="120" x2="330" y2="175" stroke="#64748b" stroke-width="2.5"/>
        <line x1="390" y1="120" x2="450" y2="175" stroke="${s.pruned ? '#dc2626' : '#64748b'}" stroke-width="2.5" stroke-dasharray="${s.pruned ? '5' : '0'}"/>
        ${s.pruned ? '<line x1="410" y1="138" x2="435" y2="158" stroke="#dc2626" stroke-width="4"/><line x1="435" y1="138" x2="410" y2="158" stroke="#dc2626" stroke-width="4"/>' : ''}

        <!-- MAX Root A -->
        <circle cx="270" cy="40" r="22" fill="${s.active === 'A' ? '#4f46e5' : '#eef2ff'}" stroke="#4f46e5" stroke-width="2.5"/>
        <text x="270" y="45" text-anchor="middle" font-weight="800" font-size="13" fill="${s.active === 'A' ? '#fff' : '#312e81'}">MAX</text>
        <text x="345" y="44" font-size="12" font-weight="700" fill="#4f46e5">α = ${s.a}</text>

        <!-- MIN B & C -->
        <circle cx="150" cy="110" r="22" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
        <text x="150" y="114" text-anchor="middle" font-weight="800" font-size="12" fill="#92400e">MIN(${s.min1})</text>
        <circle cx="390" cy="110" r="22" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
        <text x="390" y="114" text-anchor="middle" font-weight="800" font-size="12" fill="#92400e">MIN(${s.min2})</text>

        <!-- Leaves -->
        ${[['L1', 90, 4], ['L2', 210, 7], ['L3', 330, 2], ['L4', 450, 9]].map(([id, x, val]) => {
          const isPruned = id === 'L4' && s.pruned;
          const isAct = s.active === id;
          return `
            <rect x="${x - 20}" y="170" width="40" height="34" rx="8"
              fill="${isPruned ? '#fee2e2' : isAct ? '#10b981' : '#ffffff'}"
              stroke="${isPruned ? '#dc2626' : '#334155'}" stroke-width="2"/>
            <text x="${x}" y="192" text-anchor="middle" font-weight="800" font-size="14"
              fill="${isPruned ? '#dc2626' : isAct ? '#fff' : '#0f172a'}">${val}</text>
          `;
        }).join('')}
      </svg>
      <div class="diagram-caption">Step ${step + 1} / ${steps.length} • Root Final Value = 4 (Leaf 9 never evaluated!)</div>
    `;
    statusBox.innerHTML = s.msg;
  };

  el.querySelector('#ab-next').addEventListener('click', () => { if (step < steps.length - 1) { step++; render(); } });
  el.querySelector('#ab-prev').addEventListener('click', () => { if (step > 0) { step--; render(); } });
  el.querySelector('#ab-reset').addEventListener('click', () => { step = 0; render(); });
  render();
}
