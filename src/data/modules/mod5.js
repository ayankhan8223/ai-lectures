export default {
  id: 'mod5',
  shortTitle: '5. Adversarial Search',
  title: 'Module 5: Adversarial Search — Minimax & α–β Pruning (L23–L25)',
  color: '#e11d48',
  lectures: 'GO Classes L23–L25 • GATE DA Sec 7',
  pyqWeight: 'Marks: 2024 → 1 · 2025 → 2 · 2026 → 1',
  intuition: `Chess ya Tic-Tac-Toe jaise games mein tum akele nahi ho — saamne ek opponent hai jo tumhe harana chahta hai. Tum (<strong>MAX</strong>) final score bada karna chahte ho, opponent (<strong>MIN</strong>) usi score ko chhota. <strong>Minimax</strong> maan ke chalta hai ki opponent kabhi galti nahi karega, aur har move ka "worst case" nikaal ke sabse achha worst case chunta hai. <strong>Alpha-Beta pruning</strong> wahi exact answer deta hai, bas un branches ko dekhta hi nahi jo answer badal hi nahi sakti.`,
  memoryTrick: `<strong>α = MAX ka floor</strong> ("kam se kam itna pakka", starts −∞, sirf MAX node pe badhta hai). <strong>β = MIN ka ceiling</strong> ("isse zyada nahi dunga", starts +∞, sirf MIN node pe ghatta hai). <strong>α, β neeche jaate hain; values upar aati hain.</strong> Prune jab <strong>α ≥ β</strong> (equality pe bhi!). Best ordering: O(b<sup>m/2</sup>).`,
  examApproach: `<ul class="point-list"><li>(1) Har level pe MAX/MIN likho.</li><li>(2) <strong>Left-to-right DFS</strong> chalo, har node pe (α, β) likhte jao.</li><li>(3) Har child ke return hone ke baad update karo (MAX → α, MIN → β) aur turant check karo <strong>α ≥ β?</strong></li><li>(4) Range questions mein inequality banao — equality prune karti hai, isliye finite end pe <strong>closed bracket</strong>.</li><li>(5) "Best move" pucha hai ya "value" — dhyan se padho.</li></ul>`,
  labId: 'lab-alphabeta',
  sections: [
    // =====================================================================
    {
      title: '5.1 Games as Search: MAX vs MIN, Game Tree, Ply & Utility (L23)',
      lec: 'Lecture 23 (Part 1)',
      beginner: `<strong>🌱 Zero-to-Hero (Game Search, Normal Search se alag kyun?):</strong> Module 4 mein tum akele the — maze ya map mein rasta dhoondh rahe the, aur map tumhare khilaaf saazish nahi karta tha. Ab socho tum Tic-Tac-Toe khel rahe ho. Tum ek move chalte ho, phir <strong>saamne wala</strong> move chalta hai — aur wo wahi move chunega jo <em>tumhe</em> sabse zyada nuksaan de. Isliye ab "ek achha rasta" dhoondhna kaafi nahi; tumhe har possible jawab (reply) ke baare mein sochna padega. Is tarah ki search jahan do khiladi ek doosre ke khilaaf hain, use <strong>Adversarial Search</strong> kehte hain (adversary = dushman / opponent).`,
      hinglish: `<strong>Kyun chahiye?</strong> Module 4 ke search algorithms (BFS, DFS, A*) ek aisa sequence of actions dhoondhte hain jo goal tak le jaaye. Game mein yeh kaam nahi karta, kyunki aadhe actions opponent chunta hai — tum unhe control nahi kar sakte. Humein ek <strong>strategy</strong> chahiye: "agar opponent yeh kare toh main yeh karunga". Is module ka plan: <strong>5.1</strong> game ko search problem ki tarah likhna → <strong>5.2</strong> Minimax (optimal move kaise nikaale) → <strong>5.3</strong> Alpha-Beta pruning (wahi answer, kam kaam) → <strong>5.4</strong> GATE patterns ki practice → <strong>5.5</strong> revision sheet.`,
      html: `
        <h4>1️⃣ Hum kaunse games padh rahe hain? (5 properties)</h4>
        <p>GATE aur yeh module sirf ek khaas type ke games pe focus karte hain. Har property ka matlab aur example/non-example neeche hai:</p>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Property</th><th>Matlab (plain words)</th><th>✅ Example</th><th>❌ Non-example</th></tr></thead>
            <tbody>
              <tr><td><strong>Two-player</strong></td><td>Sirf do khiladi</td><td>Chess, Tic-Tac-Toe</td><td>4 logon ka Ludo</td></tr>
              <tr><td><strong>Deterministic</strong></td><td>Koi luck / dice nahi. Ek move ka result hamesha fixed hai</td><td>Chess</td><td>Backgammon, Ludo (dice)</td></tr>
              <tr><td><strong>Turn-taking</strong></td><td>Baari-baari se move; ek time pe ek hi khiladi chalta hai</td><td>Tic-Tac-Toe</td><td>Rock-Paper-Scissors (dono saath chalte hain)</td></tr>
              <tr><td><strong>Zero-sum</strong></td><td>Ek ka fayda = doosre ka utna hi nuksaan. Dono ka total hamesha same (usually 0)</td><td>Chess: jeet +1, haar −1</td><td>Aise games jahan dono saath mein jeet sakte hain</td></tr>
              <tr><td><strong>Perfect information</strong></td><td>Dono khiladiyon ko poora game state dikhta hai (fully observable), kuch chhupa nahi</td><td>Chess, Checkers</td><td>Poker, Battleship (cards/ships chhupe hain)</td></tr>
            </tbody>
          </table>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>⚖️ Zero-sum ka asli fayda</h4>
            <p>Zero-sum mein <code>Utility(MAX) + Utility(MIN) = 0</code>. Agar kisi end state pe MAX ko <strong>+15</strong> milta hai toh MIN ko <strong>−15</strong>. Isliye har end state pe humein sirf <strong>ek number</strong> likhna padta hai — MAX ke point of view se. MAX use bada chahta hai, MIN usi number ko chhota.</p>
            <p><em>Dhyan do:</em> "Zero-sum" ka matlab yeh nahi ki score 0 hai. Matlab hai ki dono ka <strong>total</strong> fixed hai.</p>
          </div>
          <div class="mini-card">
            <h4>🔺 MAX aur 🔻 MIN kaun hain?</h4>
            <ul>
              <li><strong>MAX</strong> = woh khiladi jiske liye hum soch rahe hain ("hum"). By convention MAX pehle chalta hai (root pe MAX ki baari).</li>
              <li><strong>MIN</strong> = opponent. Wo MAX ke score ko <strong>minimum</strong> karna chahta hai (zero-sum hai, toh MAX ka score kam = MIN ka fayda).</li>
              <li>Levels alternate hote hain: MAX, MIN, MAX, MIN… (kyunki turn-taking hai).</li>
            </ul>
          </div>
        </div>

        <h4 style="margin-top:18px">2️⃣ Game ko search problem ki tarah likhna</h4>
        <p>Module 4 mein state space ke parts the (initial state, actions, transition model, goal test, path cost). Game mein almost wahi parts hain, bas do naye cheezein: <strong>kiski baari hai</strong> aur <strong>end mein score kya hai</strong>.</p>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Component</th><th>Matlab</th><th>Module 4 mein iska bhai</th></tr></thead>
            <tbody>
              <tr><td><code>S<sub>0</sub></code> (initial state)</td><td>Game shuru hone pe board kaisa hai</td><td>Initial state</td></tr>
              <tr><td><code>PLAYER(s)</code></td><td>State s mein kiski baari hai: MAX ya MIN</td><td>— (naya)</td></tr>
              <tr><td><code>ACTIONS(s)</code></td><td>State s mein legal moves ki list</td><td>Actions</td></tr>
              <tr><td><code>RESULT(s, a)</code></td><td>Move a chalne ke baad naya state</td><td>Transition model</td></tr>
              <tr><td><code>TERMINAL-TEST(s)</code></td><td>Kya game khatam ho gaya? (jeet / haar / draw). Jin states pe game khatam hota hai unhe <strong>terminal states</strong> kehte hain</td><td>Goal test</td></tr>
              <tr><td><code>UTILITY(s)</code></td><td>Terminal state s ka final score, <strong>MAX ke point of view se</strong>. Isi ko <strong>utility function</strong> kehte hain. E.g. Tic-Tac-Toe: +1 (MAX jeeta), 0 (draw), −1 (MAX haara)</td><td>Path cost (par yahan score sirf end mein milta hai)</td></tr>
            </tbody>
          </table>
        </div>

        <h4 style="margin-top:18px">3️⃣ Game Tree aur uski terminology</h4>
        <p><strong>Game tree</strong> = ek tree jismein har node ek game state hai aur har edge ek move. Root = abhi ka state. Root ke children = MAX ke saare possible moves ke baad ke states; unke children = un sab pe MIN ke saare jawab; aur aise hi aage, jab tak game khatam na ho.</p>
        <div class="diagram-box">
          <svg viewBox="0 0 680 226" width="680" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
<text x="8" y="38" font-size="11" font-weight="700" fill="#4f46e5">MAX</text>
<text x="8" y="116" font-size="11" font-weight="700" fill="#d97706">MIN</text>
<text x="8" y="194" font-size="11" font-weight="700" fill="#64748b">Leaves</text>
<line x1="285.0" y1="48.0" x2="187.5" y2="98.0" stroke="#64748b" stroke-width="2"/>
<line x1="187.5" y1="130.0" x2="138.8" y2="175.0" stroke="#64748b" stroke-width="2"/>
<line x1="187.5" y1="130.0" x2="236.2" y2="175.0" stroke="#64748b" stroke-width="2"/>
<line x1="285.0" y1="48.0" x2="382.5" y2="98.0" stroke="#64748b" stroke-width="2"/>
<line x1="382.5" y1="130.0" x2="333.8" y2="175.0" stroke="#64748b" stroke-width="2"/>
<line x1="382.5" y1="130.0" x2="431.2" y2="175.0" stroke="#64748b" stroke-width="2"/>
<rect x="123.8" y="175.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="138.8" y="195.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">3</text>
<rect x="221.2" y="175.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="236.2" y="195.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">12</text>
<polygon points="167.5,98.0 207.5,98.0 187.5,130.0" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
<text x="187.5" y="113.0" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">B</text>
<rect x="318.8" y="175.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="333.8" y="195.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">2</text>
<rect x="416.2" y="175.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="431.2" y="195.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">8</text>
<polygon points="362.5,98.0 402.5,98.0 382.5,130.0" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
<text x="382.5" y="113.0" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">C</text>
<polygon points="285.0,16.0 265.0,48.0 305.0,48.0" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
<text x="285.0" y="44.0" text-anchor="middle" font-size="12" font-weight="800" fill="#312e81">A</text>
<text x="560" y="38" font-size="11" fill="#4f46e5">root = current state</text><text x="560" y="116" font-size="11" fill="#d97706">MIN ki baari</text><text x="560" y="194" font-size="11" fill="#64748b">terminal states</text><text x="560" y="209" font-size="11" fill="#64748b">(number = utility)</text><line x1="535" y1="34" x2="535" y2="112" stroke="#0d9488" stroke-width="2"/><text x="530" y="78" text-anchor="end" font-size="11" font-weight="700" fill="#0d9488">1 ply</text><line x1="535" y1="112" x2="535" y2="190" stroke="#0d9488" stroke-width="2"/><text x="530" y="156" text-anchor="end" font-size="11" font-weight="700" fill="#0d9488">1 ply</text>
</svg>
          <div class="diagram-caption">Diagram convention (poore module mein): 🔺 upar-pointing triangle = MAX node, 🔻 neeche-pointing triangle = MIN node, ⬜ square = terminal state (andar ka number = utility). GATE bhi terminal ko square se dikhata hai (2025 Q.43).</div>
        </div>
        <div class="grid-2">
          <div class="mini-card">
            <h4>📏 Ply aur depth</h4>
            <ul>
              <li><strong>Ply</strong> = <em>ek</em> khiladi ka <em>ek</em> move (ek level neeche jaana). MAX ka move = 1 ply, MIN ka jawab = 1 aur ply.</li>
              <li>Chess wala "1 move" (White + Black dono) = <strong>2 ply</strong>.</li>
              <li>Upar wala tree <strong>depth 2</strong> (two-ply) hai: MAX ka ek move + MIN ka ek jawab, phir game khatam.</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>🔢 b aur m (Module 4 wale hi)</h4>
            <ul>
              <li><strong>b</strong> (branching factor) = ek state mein kitne legal moves (average).</li>
              <li><strong>m</strong> = tree ki maximum depth (plies mein).</li>
              <li>Agar har node ke exactly b children hain aur saare leaves depth m pe hain, toh leaves = <span class="formula-pill">b<sup>m</sup></span>. Upar: b = 2, m = 2 → 2<sup>2</sup> = 4 leaves. b = 3, m = 4 → 3<sup>4</sup> = 81 leaves.</li>
            </ul>
          </div>
        </div>

        <h4 style="margin-top:18px">4️⃣ Example: Tic-Tac-Toe ka ek chhota game tree</h4>
        <p>X = MAX, O = MIN. Utility: X jeete toh <strong>+1</strong>, draw <strong>0</strong>, O jeete toh <strong>−1</strong>. Ek mid-game position lete hain jahan X ki baari hai aur sirf 3 khaane (poora left column) khaali hain — taaki poora tree page pe aa jaaye. Har board mein <span style="color:#059669;font-weight:700">green</span> mark = abhi chala gaya move.</p>
        <div class="diagram-box">
          <svg viewBox="0 0 680 410" width="680" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
<text x="8" y="44" font-size="11" font-weight="700" fill="#4f46e5">MAX (X chalega)</text>
<text x="8" y="144" font-size="11" font-weight="700" fill="#d97706">MIN (O chalega)</text>
<text x="8" y="244" font-size="11" font-weight="700" fill="#4f46e5">MAX (X chalega)</text>
<text x="8" y="344" font-size="11" font-weight="700" fill="#64748b">Terminal</text>
<line x1="344.2" y1="67.0" x2="152.5" y2="113.0" stroke="#059669" stroke-width="4"/>
<line x1="344.2" y1="67.0" x2="325.0" y2="113.0" stroke="#64748b" stroke-width="2"/>
<line x1="325.0" y1="167.0" x2="267.5" y2="213.0" stroke="#64748b" stroke-width="2"/>
<line x1="267.5" y1="267.0" x2="267.5" y2="313.0" stroke="#64748b" stroke-width="2"/>
<line x1="325.0" y1="167.0" x2="382.5" y2="213.0" stroke="#64748b" stroke-width="2"/>
<line x1="382.5" y1="267.0" x2="382.5" y2="313.0" stroke="#64748b" stroke-width="2"/>
<line x1="344.2" y1="67.0" x2="555.0" y2="113.0" stroke="#64748b" stroke-width="2"/>
<line x1="555.0" y1="167.0" x2="497.5" y2="213.0" stroke="#64748b" stroke-width="2"/>
<line x1="555.0" y1="167.0" x2="612.5" y2="213.0" stroke="#64748b" stroke-width="2"/>
<line x1="612.5" y1="267.0" x2="612.5" y2="313.0" stroke="#64748b" stroke-width="2"/>
<rect x="125.5" y="113.0" width="54" height="54" rx="6" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<line x1="143.5" y1="116.0" x2="143.5" y2="164.0" stroke="#94a3b8" stroke-width="1"/>
<line x1="128.5" y1="131.0" x2="176.5" y2="131.0" stroke="#94a3b8" stroke-width="1"/>
<line x1="161.5" y1="116.0" x2="161.5" y2="164.0" stroke="#94a3b8" stroke-width="1"/>
<line x1="128.5" y1="149.0" x2="176.5" y2="149.0" stroke="#94a3b8" stroke-width="1"/>
<text x="134.5" y="127.0" text-anchor="middle" font-size="14" font-weight="800" fill="#059669">X</text>
<text x="152.5" y="127.0" text-anchor="middle" font-size="14" font-weight="800" fill="#4f46e5">X</text>
<text x="170.5" y="127.0" text-anchor="middle" font-size="14" font-weight="800" fill="#4f46e5">X</text>
<text x="152.5" y="145.0" text-anchor="middle" font-size="14" font-weight="800" fill="#dc2626">O</text>
<text x="170.5" y="145.0" text-anchor="middle" font-size="14" font-weight="800" fill="#dc2626">O</text>
<text x="152.5" y="163.0" text-anchor="middle" font-size="14" font-weight="800" fill="#dc2626">O</text>
<text x="170.5" y="163.0" text-anchor="middle" font-size="14" font-weight="800" fill="#4f46e5">X</text>
<text x="152.5" y="182.0" text-anchor="middle" font-size="12" font-weight="800" fill="#059669">+1 (X jeeta)</text>
<rect x="240.5" y="313.0" width="54" height="54" rx="6" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<line x1="258.5" y1="316.0" x2="258.5" y2="364.0" stroke="#94a3b8" stroke-width="1"/>
<line x1="243.5" y1="331.0" x2="291.5" y2="331.0" stroke="#94a3b8" stroke-width="1"/>
<line x1="276.5" y1="316.0" x2="276.5" y2="364.0" stroke="#94a3b8" stroke-width="1"/>
<line x1="243.5" y1="349.0" x2="291.5" y2="349.0" stroke="#94a3b8" stroke-width="1"/>
<text x="249.5" y="327.0" text-anchor="middle" font-size="14" font-weight="800" fill="#dc2626">O</text>
<text x="267.5" y="327.0" text-anchor="middle" font-size="14" font-weight="800" fill="#4f46e5">X</text>
<text x="285.5" y="327.0" text-anchor="middle" font-size="14" font-weight="800" fill="#4f46e5">X</text>
<text x="249.5" y="345.0" text-anchor="middle" font-size="14" font-weight="800" fill="#4f46e5">X</text>
<text x="267.5" y="345.0" text-anchor="middle" font-size="14" font-weight="800" fill="#dc2626">O</text>
<text x="285.5" y="345.0" text-anchor="middle" font-size="14" font-weight="800" fill="#dc2626">O</text>
<text x="249.5" y="363.0" text-anchor="middle" font-size="14" font-weight="800" fill="#059669">X</text>
<text x="267.5" y="363.0" text-anchor="middle" font-size="14" font-weight="800" fill="#dc2626">O</text>
<text x="285.5" y="363.0" text-anchor="middle" font-size="14" font-weight="800" fill="#4f46e5">X</text>
<text x="267.5" y="382.0" text-anchor="middle" font-size="12" font-weight="800" fill="#64748b">0 (draw)</text>
<rect x="240.5" y="213.0" width="54" height="54" rx="6" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
<line x1="258.5" y1="216.0" x2="258.5" y2="264.0" stroke="#94a3b8" stroke-width="1"/>
<line x1="243.5" y1="231.0" x2="291.5" y2="231.0" stroke="#94a3b8" stroke-width="1"/>
<line x1="276.5" y1="216.0" x2="276.5" y2="264.0" stroke="#94a3b8" stroke-width="1"/>
<line x1="243.5" y1="249.0" x2="291.5" y2="249.0" stroke="#94a3b8" stroke-width="1"/>
<text x="249.5" y="227.0" text-anchor="middle" font-size="14" font-weight="800" fill="#059669">O</text>
<text x="267.5" y="227.0" text-anchor="middle" font-size="14" font-weight="800" fill="#4f46e5">X</text>
<text x="285.5" y="227.0" text-anchor="middle" font-size="14" font-weight="800" fill="#4f46e5">X</text>
<text x="249.5" y="245.0" text-anchor="middle" font-size="14" font-weight="800" fill="#4f46e5">X</text>
<text x="267.5" y="245.0" text-anchor="middle" font-size="14" font-weight="800" fill="#dc2626">O</text>
<text x="285.5" y="245.0" text-anchor="middle" font-size="14" font-weight="800" fill="#dc2626">O</text>
<text x="267.5" y="263.0" text-anchor="middle" font-size="14" font-weight="800" fill="#dc2626">O</text>
<text x="285.5" y="263.0" text-anchor="middle" font-size="14" font-weight="800" fill="#4f46e5">X</text>
<rect x="355.5" y="313.0" width="54" height="54" rx="6" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<line x1="373.5" y1="316.0" x2="373.5" y2="364.0" stroke="#94a3b8" stroke-width="1"/>
<line x1="358.5" y1="331.0" x2="406.5" y2="331.0" stroke="#94a3b8" stroke-width="1"/>
<line x1="391.5" y1="316.0" x2="391.5" y2="364.0" stroke="#94a3b8" stroke-width="1"/>
<line x1="358.5" y1="349.0" x2="406.5" y2="349.0" stroke="#94a3b8" stroke-width="1"/>
<text x="364.5" y="327.0" text-anchor="middle" font-size="14" font-weight="800" fill="#059669">X</text>
<text x="382.5" y="327.0" text-anchor="middle" font-size="14" font-weight="800" fill="#4f46e5">X</text>
<text x="400.5" y="327.0" text-anchor="middle" font-size="14" font-weight="800" fill="#4f46e5">X</text>
<text x="364.5" y="345.0" text-anchor="middle" font-size="14" font-weight="800" fill="#4f46e5">X</text>
<text x="382.5" y="345.0" text-anchor="middle" font-size="14" font-weight="800" fill="#dc2626">O</text>
<text x="400.5" y="345.0" text-anchor="middle" font-size="14" font-weight="800" fill="#dc2626">O</text>
<text x="364.5" y="363.0" text-anchor="middle" font-size="14" font-weight="800" fill="#dc2626">O</text>
<text x="382.5" y="363.0" text-anchor="middle" font-size="14" font-weight="800" fill="#dc2626">O</text>
<text x="400.5" y="363.0" text-anchor="middle" font-size="14" font-weight="800" fill="#4f46e5">X</text>
<text x="382.5" y="382.0" text-anchor="middle" font-size="12" font-weight="800" fill="#059669">+1</text>
<rect x="355.5" y="213.0" width="54" height="54" rx="6" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
<line x1="373.5" y1="216.0" x2="373.5" y2="264.0" stroke="#94a3b8" stroke-width="1"/>
<line x1="358.5" y1="231.0" x2="406.5" y2="231.0" stroke="#94a3b8" stroke-width="1"/>
<line x1="391.5" y1="216.0" x2="391.5" y2="264.0" stroke="#94a3b8" stroke-width="1"/>
<line x1="358.5" y1="249.0" x2="406.5" y2="249.0" stroke="#94a3b8" stroke-width="1"/>
<text x="382.5" y="227.0" text-anchor="middle" font-size="14" font-weight="800" fill="#4f46e5">X</text>
<text x="400.5" y="227.0" text-anchor="middle" font-size="14" font-weight="800" fill="#4f46e5">X</text>
<text x="364.5" y="245.0" text-anchor="middle" font-size="14" font-weight="800" fill="#4f46e5">X</text>
<text x="382.5" y="245.0" text-anchor="middle" font-size="14" font-weight="800" fill="#dc2626">O</text>
<text x="400.5" y="245.0" text-anchor="middle" font-size="14" font-weight="800" fill="#dc2626">O</text>
<text x="364.5" y="263.0" text-anchor="middle" font-size="14" font-weight="800" fill="#059669">O</text>
<text x="382.5" y="263.0" text-anchor="middle" font-size="14" font-weight="800" fill="#dc2626">O</text>
<text x="400.5" y="263.0" text-anchor="middle" font-size="14" font-weight="800" fill="#4f46e5">X</text>
<rect x="298.0" y="113.0" width="54" height="54" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
<line x1="316.0" y1="116.0" x2="316.0" y2="164.0" stroke="#94a3b8" stroke-width="1"/>
<line x1="301.0" y1="131.0" x2="349.0" y2="131.0" stroke="#94a3b8" stroke-width="1"/>
<line x1="334.0" y1="116.0" x2="334.0" y2="164.0" stroke="#94a3b8" stroke-width="1"/>
<line x1="301.0" y1="149.0" x2="349.0" y2="149.0" stroke="#94a3b8" stroke-width="1"/>
<text x="325.0" y="127.0" text-anchor="middle" font-size="14" font-weight="800" fill="#4f46e5">X</text>
<text x="343.0" y="127.0" text-anchor="middle" font-size="14" font-weight="800" fill="#4f46e5">X</text>
<text x="307.0" y="145.0" text-anchor="middle" font-size="14" font-weight="800" fill="#059669">X</text>
<text x="325.0" y="145.0" text-anchor="middle" font-size="14" font-weight="800" fill="#dc2626">O</text>
<text x="343.0" y="145.0" text-anchor="middle" font-size="14" font-weight="800" fill="#dc2626">O</text>
<text x="325.0" y="163.0" text-anchor="middle" font-size="14" font-weight="800" fill="#dc2626">O</text>
<text x="343.0" y="163.0" text-anchor="middle" font-size="14" font-weight="800" fill="#4f46e5">X</text>
<text x="356.0" y="144.0" font-size="12" font-weight="800" fill="#d97706">= 0</text>
<rect x="470.5" y="213.0" width="54" height="54" rx="6" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<line x1="488.5" y1="216.0" x2="488.5" y2="264.0" stroke="#94a3b8" stroke-width="1"/>
<line x1="473.5" y1="231.0" x2="521.5" y2="231.0" stroke="#94a3b8" stroke-width="1"/>
<line x1="506.5" y1="216.0" x2="506.5" y2="264.0" stroke="#94a3b8" stroke-width="1"/>
<line x1="473.5" y1="249.0" x2="521.5" y2="249.0" stroke="#94a3b8" stroke-width="1"/>
<text x="497.5" y="227.0" text-anchor="middle" font-size="14" font-weight="800" fill="#4f46e5">X</text>
<text x="515.5" y="227.0" text-anchor="middle" font-size="14" font-weight="800" fill="#4f46e5">X</text>
<text x="479.5" y="245.0" text-anchor="middle" font-size="14" font-weight="800" fill="#059669">O</text>
<text x="497.5" y="245.0" text-anchor="middle" font-size="14" font-weight="800" fill="#dc2626">O</text>
<text x="515.5" y="245.0" text-anchor="middle" font-size="14" font-weight="800" fill="#dc2626">O</text>
<text x="479.5" y="263.0" text-anchor="middle" font-size="14" font-weight="800" fill="#4f46e5">X</text>
<text x="497.5" y="263.0" text-anchor="middle" font-size="14" font-weight="800" fill="#dc2626">O</text>
<text x="515.5" y="263.0" text-anchor="middle" font-size="14" font-weight="800" fill="#4f46e5">X</text>
<text x="497.5" y="282.0" text-anchor="middle" font-size="12" font-weight="800" fill="#dc2626">−1 (O jeeta)</text>
<rect x="585.5" y="313.0" width="54" height="54" rx="6" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<line x1="603.5" y1="316.0" x2="603.5" y2="364.0" stroke="#94a3b8" stroke-width="1"/>
<line x1="588.5" y1="331.0" x2="636.5" y2="331.0" stroke="#94a3b8" stroke-width="1"/>
<line x1="621.5" y1="316.0" x2="621.5" y2="364.0" stroke="#94a3b8" stroke-width="1"/>
<line x1="588.5" y1="349.0" x2="636.5" y2="349.0" stroke="#94a3b8" stroke-width="1"/>
<text x="594.5" y="327.0" text-anchor="middle" font-size="14" font-weight="800" fill="#dc2626">O</text>
<text x="612.5" y="327.0" text-anchor="middle" font-size="14" font-weight="800" fill="#4f46e5">X</text>
<text x="630.5" y="327.0" text-anchor="middle" font-size="14" font-weight="800" fill="#4f46e5">X</text>
<text x="594.5" y="345.0" text-anchor="middle" font-size="14" font-weight="800" fill="#059669">X</text>
<text x="612.5" y="345.0" text-anchor="middle" font-size="14" font-weight="800" fill="#dc2626">O</text>
<text x="630.5" y="345.0" text-anchor="middle" font-size="14" font-weight="800" fill="#dc2626">O</text>
<text x="594.5" y="363.0" text-anchor="middle" font-size="14" font-weight="800" fill="#4f46e5">X</text>
<text x="612.5" y="363.0" text-anchor="middle" font-size="14" font-weight="800" fill="#dc2626">O</text>
<text x="630.5" y="363.0" text-anchor="middle" font-size="14" font-weight="800" fill="#4f46e5">X</text>
<text x="612.5" y="382.0" text-anchor="middle" font-size="12" font-weight="800" fill="#64748b">0 (draw)</text>
<rect x="585.5" y="213.0" width="54" height="54" rx="6" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
<line x1="603.5" y1="216.0" x2="603.5" y2="264.0" stroke="#94a3b8" stroke-width="1"/>
<line x1="588.5" y1="231.0" x2="636.5" y2="231.0" stroke="#94a3b8" stroke-width="1"/>
<line x1="621.5" y1="216.0" x2="621.5" y2="264.0" stroke="#94a3b8" stroke-width="1"/>
<line x1="588.5" y1="249.0" x2="636.5" y2="249.0" stroke="#94a3b8" stroke-width="1"/>
<text x="594.5" y="227.0" text-anchor="middle" font-size="14" font-weight="800" fill="#059669">O</text>
<text x="612.5" y="227.0" text-anchor="middle" font-size="14" font-weight="800" fill="#4f46e5">X</text>
<text x="630.5" y="227.0" text-anchor="middle" font-size="14" font-weight="800" fill="#4f46e5">X</text>
<text x="612.5" y="245.0" text-anchor="middle" font-size="14" font-weight="800" fill="#dc2626">O</text>
<text x="630.5" y="245.0" text-anchor="middle" font-size="14" font-weight="800" fill="#dc2626">O</text>
<text x="594.5" y="263.0" text-anchor="middle" font-size="14" font-weight="800" fill="#4f46e5">X</text>
<text x="612.5" y="263.0" text-anchor="middle" font-size="14" font-weight="800" fill="#dc2626">O</text>
<text x="630.5" y="263.0" text-anchor="middle" font-size="14" font-weight="800" fill="#4f46e5">X</text>
<rect x="528.0" y="113.0" width="54" height="54" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
<line x1="546.0" y1="116.0" x2="546.0" y2="164.0" stroke="#94a3b8" stroke-width="1"/>
<line x1="531.0" y1="131.0" x2="579.0" y2="131.0" stroke="#94a3b8" stroke-width="1"/>
<line x1="564.0" y1="116.0" x2="564.0" y2="164.0" stroke="#94a3b8" stroke-width="1"/>
<line x1="531.0" y1="149.0" x2="579.0" y2="149.0" stroke="#94a3b8" stroke-width="1"/>
<text x="555.0" y="127.0" text-anchor="middle" font-size="14" font-weight="800" fill="#4f46e5">X</text>
<text x="573.0" y="127.0" text-anchor="middle" font-size="14" font-weight="800" fill="#4f46e5">X</text>
<text x="555.0" y="145.0" text-anchor="middle" font-size="14" font-weight="800" fill="#dc2626">O</text>
<text x="573.0" y="145.0" text-anchor="middle" font-size="14" font-weight="800" fill="#dc2626">O</text>
<text x="537.0" y="163.0" text-anchor="middle" font-size="14" font-weight="800" fill="#059669">X</text>
<text x="555.0" y="163.0" text-anchor="middle" font-size="14" font-weight="800" fill="#dc2626">O</text>
<text x="573.0" y="163.0" text-anchor="middle" font-size="14" font-weight="800" fill="#4f46e5">X</text>
<text x="586.0" y="144.0" font-size="12" font-weight="800" fill="#d97706">= −1</text>
<rect x="317.2" y="13.0" width="54" height="54" rx="6" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
<line x1="335.2" y1="16.0" x2="335.2" y2="64.0" stroke="#94a3b8" stroke-width="1"/>
<line x1="320.2" y1="31.0" x2="368.2" y2="31.0" stroke="#94a3b8" stroke-width="1"/>
<line x1="353.2" y1="16.0" x2="353.2" y2="64.0" stroke="#94a3b8" stroke-width="1"/>
<line x1="320.2" y1="49.0" x2="368.2" y2="49.0" stroke="#94a3b8" stroke-width="1"/>
<text x="344.2" y="27.0" text-anchor="middle" font-size="14" font-weight="800" fill="#4f46e5">X</text>
<text x="362.2" y="27.0" text-anchor="middle" font-size="14" font-weight="800" fill="#4f46e5">X</text>
<text x="344.2" y="45.0" text-anchor="middle" font-size="14" font-weight="800" fill="#dc2626">O</text>
<text x="362.2" y="45.0" text-anchor="middle" font-size="14" font-weight="800" fill="#dc2626">O</text>
<text x="344.2" y="63.0" text-anchor="middle" font-size="14" font-weight="800" fill="#dc2626">O</text>
<text x="362.2" y="63.0" text-anchor="middle" font-size="14" font-weight="800" fill="#4f46e5">X</text>
<text x="375.2" y="44.0" font-size="12" font-weight="800" fill="#4f46e5">= +1</text>
</svg>
          <div class="diagram-caption">Root: X ki baari, left column khaali. Indigo boxes = X (MAX) ki baari, amber boxes = O (MIN) ki baari, dark boxes = terminal (neeche utility likhi hai). Green edge = X ka best move.</div>
        </div>
        <div class="walkthrough-card">
          <h4>📖 Tree ko branch-by-branch padho</h4>
          <div class="walkthrough-step"><strong>Branch 1 — X top-left pe:</strong> top row X X X ban gayi → game turant khatam. Terminal at depth 1, utility <strong>+1</strong>.</div>
          <div class="walkthrough-step"><strong>Branch 2 — X middle-left pe:</strong> ab O ki baari, 2 khaane khaali (top-left, bottom-left).<br/>
            (a) O top-left pe → X ke paas sirf bottom-left bacha → board full, koi line nahi → <strong>0 (draw)</strong>.<br/>
            (b) O bottom-left pe → X top-left pe chalta hai → top row X X X → <strong>+1</strong>.<br/>
            O samajhdaar hai, wo (a) chunega (0 &lt; +1). Isliye is branch se X ko realistically <strong>0</strong> milega.</div>
          <div class="walkthrough-step"><strong>Branch 3 — X bottom-left pe:</strong> O ki baari.<br/>
            (a) O middle-left pe → middle row O O O → O jeeta, terminal at depth 2, <strong>−1</strong>.<br/>
            (b) O top-left pe → X middle-left → draw <strong>0</strong>.<br/>
            O (a) chunega (−1 &lt; 0), toh is branch ki value <strong>−1</strong>.</div>
          <div class="walkthrough-step"><strong>Root pe X ka faisla:</strong> teen options ki values +1, 0, −1. X sabse bada chunega → <strong>+1</strong>, yaani top-left. Yeh "neeche se values upar laana — MIN pe chhota, MAX pe bada" hi agle section ka <strong>Minimax</strong> hai.</div>
          <div class="walkthrough-step"><strong>Notice karo:</strong> terminal states alag-alag depth pe hain (depth 1, 2, 3). Game tree hamesha "perfect" nahi hota — jahan game khatam, wahan leaf.</div>
        </div>

        <h4 style="margin-top:18px">⚠️ Common confusions</h4>
        <ul>
          <li><strong>Utility hamesha MAX ke view se hoti hai</strong>, chahe leaf pe pahunchne wala last move MIN ne chala ho. −1 ka matlab "MAX ke liye bura", na ki "MIN ka score −1".</li>
          <li><strong>Ply ≠ full move.</strong> "Depth-2 tree" = MAX ka 1 move + MIN ka 1 move.</li>
          <li><strong>Root hamesha MAX nahi hota.</strong> Zyaadatar questions mein root MAX hota hai, par kabhi question root ko MIN bana deta hai — figure mein level labels padho.</li>
          <li><strong>Deterministic ≠ perfect information.</strong> Battleship mein dice nahi (deterministic) par ships chhupe hain (imperfect information). Backgammon mein sab dikhta hai (perfect information) par dice hai (not deterministic).</li>
        </ul>

        <div class="walkthrough-card">
          <h4>📝 Practice (GATE-style, 1 mark)</h4>
          <div class="walkthrough-step"><strong>Q1.</strong> Two-player zero-sum game mein kisi terminal state pe MAX ki utility +15 hai. Usi state pe MIN ki utility? <br/><strong>Solution:</strong> Zero-sum: <code>U(MAX) + U(MIN) = 0</code> ⇒ <code>U(MIN) = −15</code>.</div>
          <div class="walkthrough-step"><strong>Q2.</strong> Inmein se kaunsa game "deterministic, perfect-information, two-player, zero-sum" category mein aata hai: (A) Poker (B) Backgammon (C) Checkers (D) Ludo?<br/><strong>Solution:</strong> Poker — cards chhupe hain (imperfect info). Backgammon, Ludo — dice (not deterministic; Ludo mein 2 se zyada khiladi bhi ho sakte hain). Checkers — sab conditions satisfy. Answer <strong>(C)</strong>.</div>
          <div class="walkthrough-step"><strong>Q3.</strong> Complete game tree, b = 3, m = 4. Kitne terminal nodes? <br/><strong>Solution:</strong> <code>b<sup>m</sup> = 3<sup>4</sup> = 81</code>.</div>
        </div>
        <p><strong>🎯 Takeaway:</strong> Game = search problem + "kiski baari" + "end mein MAX ke view se score". Game tree mein levels MAX/MIN alternate karte hain; ek level = ek ply.</p>
      `,
      trap: `<strong>Utility MAX ke point of view se hi hoti hai</strong> — MIN ke level pe bhi number ko "MIN ka score" mat samjho. Aur <strong>depth plies mein</strong> count hoti hai: "two-ply game" = MAX ek baar + MIN ek baar.`
    },
    // =====================================================================
    {
      title: '5.2 Minimax Algorithm: Definition, Full Depth-3 Example, DFS Order & Complexity (L23)',
      lec: 'Lecture 23 (Part 2)',
      beginner: `<strong>🌱 Zero-to-Hero (Minimax ka idea ek line mein):</strong> Socho tum ek chess player ho aur maan ke chalte ho ki saamne wala grandmaster hai — kabhi galti nahi karega. Toh har move ke liye tum poochte ho: <em>"Agar main yeh chalun, toh opponent ka sabse khatarnaak jawab kya hoga, aur us case mein mujhe kitna milega?"</em> Phir tum wo move chunte ho jiska <strong>sabse bura nateeja bhi sabse achha</strong> ho. "Worst cases mein se best" = <strong>maximize the minimum</strong> = <strong>Minimax</strong>.`,
      hinglish: `<strong>Kyun chahiye?</strong> Tic-Tac-Toe wale example mein humne haath se values upar laayi thi. Minimax wahi kaam ek fixed rule se karta hai, kisi bhi game tree pe. <strong>Assumption:</strong> dono khiladi <strong>optimal</strong> khelte hain (MIN hamesha MAX ke liye sabse chhota value chunega). Is assumption ke saath har node ki ek value hoti hai — <strong>minimax value</strong> — jo batati hai: "is state se aage agar dono perfect khelein, toh end mein MAX ko kitna milega". Root pe MAX wo move chunta hai jiska child sabse badi minimax value wala ho.`,
      html: `
        <h4>1️⃣ Definition (pehle plain words, phir formula)</h4>
        <div class="mini-card">
          <h4>🗣️ Plain words</h4>
          <ul>
            <li><strong>Leaf (terminal)</strong> ki value = uski utility (jo likhi hai wahi).</li>
            <li><strong>MAX node</strong> ki value = children ki values mein se <strong>sabse BADI</strong> (MAX apne liye best chunega).</li>
            <li><strong>MIN node</strong> ki value = children ki values mein se <strong>sabse CHHOTI</strong> (MIN, MAX ke liye worst chunega).</li>
          </ul>
          <p>Values <strong>neeche se upar</strong> aati hain — isse "backing up the values" kehte hain.</p>
        </div>
        <div class="mini-card">
          <h4>🧮 Formal (recursive) definition</h4>
          <p><strong>Case 1 — s terminal hai:</strong> <span class="math-block">MINIMAX(s) = UTILITY(s)</span></p>
          <p><strong>Case 2 — PLAYER(s) = MAX:</strong> <span class="math-block">MINIMAX(s) = <span class="math-op"><span class="op-sym">max</span><span class="op-sub">a ∈ ACTIONS(s)</span></span> MINIMAX(RESULT(s, a))</span></p>
          <p><strong>Case 3 — PLAYER(s) = MIN:</strong> <span class="math-block">MINIMAX(s) = <span class="math-op"><span class="op-sym">min</span><span class="op-sub">a ∈ ACTIONS(s)</span></span> MINIMAX(RESULT(s, a))</span></p>
          <p>"Recursive" = node ki value uske children ki values se define hoti hai, jo apne children se… aise hi leaves tak.</p>
        </div>

        <h4 style="margin-top:18px">2️⃣ Full worked example: depth-3 game tree</h4>
        <p>Root A (MAX) ke 3 moves hain → MIN nodes B, C, D. Har MIN node ke 2 moves → MAX nodes E–J. Har MAX node ke 2 moves → terminal leaves L1–L12. Depth = 3 ply (MAX → MIN → MAX → leaf). <strong>Yahi tree hum 5.3 mein Alpha-Beta ke liye bhi use karenge</strong>, taaki dono answers compare kar sako.</p>
        <div class="diagram-box">
          <svg viewBox="0 0 680 328" width="680" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
<text x="8" y="40" font-size="11" font-weight="700" fill="#4f46e5">MAX</text>
<text x="8" y="120" font-size="11" font-weight="700" fill="#d97706">MIN</text>
<text x="8" y="200" font-size="11" font-weight="700" fill="#4f46e5">MAX</text>
<text x="8" y="280" font-size="11" font-weight="700" fill="#64748b">Leaves</text>
<line x1="367.0" y1="50.0" x2="162.3" y2="102.0" stroke="#64748b" stroke-width="2"/>
<line x1="162.3" y1="134.0" x2="111.2" y2="178.0" stroke="#64748b" stroke-width="2"/>
<line x1="111.2" y1="210.0" x2="85.6" y2="261.0" stroke="#64748b" stroke-width="2"/>
<line x1="111.2" y1="210.0" x2="136.8" y2="261.0" stroke="#64748b" stroke-width="2"/>
<line x1="162.3" y1="134.0" x2="213.5" y2="178.0" stroke="#64748b" stroke-width="2"/>
<line x1="213.5" y1="210.0" x2="187.9" y2="261.0" stroke="#64748b" stroke-width="2"/>
<line x1="213.5" y1="210.0" x2="239.1" y2="261.0" stroke="#64748b" stroke-width="2"/>
<line x1="367.0" y1="50.0" x2="367.0" y2="102.0" stroke="#64748b" stroke-width="2"/>
<line x1="367.0" y1="134.0" x2="315.8" y2="178.0" stroke="#64748b" stroke-width="2"/>
<line x1="315.8" y1="210.0" x2="290.2" y2="261.0" stroke="#64748b" stroke-width="2"/>
<line x1="315.8" y1="210.0" x2="341.4" y2="261.0" stroke="#64748b" stroke-width="2"/>
<line x1="367.0" y1="134.0" x2="418.2" y2="178.0" stroke="#64748b" stroke-width="2"/>
<line x1="418.2" y1="210.0" x2="392.6" y2="261.0" stroke="#64748b" stroke-width="2"/>
<line x1="418.2" y1="210.0" x2="443.8" y2="261.0" stroke="#64748b" stroke-width="2"/>
<line x1="367.0" y1="50.0" x2="571.7" y2="102.0" stroke="#64748b" stroke-width="2"/>
<line x1="571.7" y1="134.0" x2="520.5" y2="178.0" stroke="#64748b" stroke-width="2"/>
<line x1="520.5" y1="210.0" x2="494.9" y2="261.0" stroke="#64748b" stroke-width="2"/>
<line x1="520.5" y1="210.0" x2="546.1" y2="261.0" stroke="#64748b" stroke-width="2"/>
<line x1="571.7" y1="134.0" x2="622.8" y2="178.0" stroke="#64748b" stroke-width="2"/>
<line x1="622.8" y1="210.0" x2="597.2" y2="261.0" stroke="#64748b" stroke-width="2"/>
<line x1="622.8" y1="210.0" x2="648.4" y2="261.0" stroke="#64748b" stroke-width="2"/>
<rect x="70.6" y="261.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="85.6" y="281.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">3</text>
<rect x="121.8" y="261.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="136.8" y="281.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">5</text>
<polygon points="111.2,178.0 91.2,210.0 131.2,210.0" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
<text x="111.2" y="206.0" text-anchor="middle" font-size="12" font-weight="800" fill="#312e81">E</text>
<rect x="172.9" y="261.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="187.9" y="281.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">6</text>
<rect x="224.1" y="261.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="239.1" y="281.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">1</text>
<polygon points="213.5,178.0 193.5,210.0 233.5,210.0" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
<text x="213.5" y="206.0" text-anchor="middle" font-size="12" font-weight="800" fill="#312e81">F</text>
<polygon points="142.3,102.0 182.3,102.0 162.3,134.0" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
<text x="162.3" y="117.0" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">B</text>
<rect x="275.2" y="261.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="290.2" y="281.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">2</text>
<rect x="326.4" y="261.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="341.4" y="281.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">4</text>
<polygon points="315.8,178.0 295.8,210.0 335.8,210.0" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
<text x="315.8" y="206.0" text-anchor="middle" font-size="12" font-weight="800" fill="#312e81">G</text>
<rect x="377.6" y="261.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="392.6" y="281.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">9</text>
<rect x="428.8" y="261.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="443.8" y="281.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">0</text>
<polygon points="418.2,178.0 398.2,210.0 438.2,210.0" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
<text x="418.2" y="206.0" text-anchor="middle" font-size="12" font-weight="800" fill="#312e81">H</text>
<polygon points="347.0,102.0 387.0,102.0 367.0,134.0" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
<text x="367.0" y="117.0" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">C</text>
<rect x="479.9" y="261.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="494.9" y="281.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">7</text>
<rect x="531.1" y="261.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="546.1" y="281.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">8</text>
<polygon points="520.5,178.0 500.5,210.0 540.5,210.0" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
<text x="520.5" y="206.0" text-anchor="middle" font-size="12" font-weight="800" fill="#312e81">I</text>
<rect x="582.2" y="261.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="597.2" y="281.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">8</text>
<rect x="633.4" y="261.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="648.4" y="281.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">3</text>
<polygon points="622.8,178.0 602.8,210.0 642.8,210.0" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
<text x="622.8" y="206.0" text-anchor="middle" font-size="12" font-weight="800" fill="#312e81">J</text>
<polygon points="551.7,102.0 591.7,102.0 571.7,134.0" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
<text x="571.7" y="117.0" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">D</text>
<polygon points="367.0,18.0 347.0,50.0 387.0,50.0" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
<text x="367.0" y="46.0" text-anchor="middle" font-size="12" font-weight="800" fill="#312e81">A</text>
<text x="85.6" y="304.0" text-anchor="middle" font-size="10" fill="#64748b">L1</text>
<text x="136.8" y="304.0" text-anchor="middle" font-size="10" fill="#64748b">L2</text>
<text x="187.9" y="304.0" text-anchor="middle" font-size="10" fill="#64748b">L3</text>
<text x="239.1" y="304.0" text-anchor="middle" font-size="10" fill="#64748b">L4</text>
<text x="290.2" y="304.0" text-anchor="middle" font-size="10" fill="#64748b">L5</text>
<text x="341.4" y="304.0" text-anchor="middle" font-size="10" fill="#64748b">L6</text>
<text x="392.6" y="304.0" text-anchor="middle" font-size="10" fill="#64748b">L7</text>
<text x="443.8" y="304.0" text-anchor="middle" font-size="10" fill="#64748b">L8</text>
<text x="494.9" y="304.0" text-anchor="middle" font-size="10" fill="#64748b">L9</text>
<text x="546.1" y="304.0" text-anchor="middle" font-size="10" fill="#64748b">L10</text>
<text x="597.2" y="304.0" text-anchor="middle" font-size="10" fill="#64748b">L11</text>
<text x="648.4" y="304.0" text-anchor="middle" font-size="10" fill="#64748b">L12</text>
</svg>
          <div class="diagram-caption">Question: har node ki minimax value nikalo aur root (A) ka best move batao. Leaves left-to-right: 3, 5, 6, 1, 2, 4, 9, 0, 7, 8, 8, 3.</div>
        </div>
        <div class="walkthrough-card">
          <h4>📖 Bottom-up, level by level</h4>
          <div class="walkthrough-step"><strong>Step 1 — Sabse neeche wala MAX level (E…J): har node children mein se MAX lega.</strong><br/>
            E = max(3, 5) = <strong>5</strong> &nbsp;|&nbsp; F = max(6, 1) = <strong>6</strong> &nbsp;|&nbsp; G = max(2, 4) = <strong>4</strong><br/>
            H = max(9, 0) = <strong>9</strong> &nbsp;|&nbsp; I = max(7, 8) = <strong>8</strong> &nbsp;|&nbsp; J = max(8, 3) = <strong>8</strong></div>
          <div class="walkthrough-step"><strong>Step 2 — MIN level (B, C, D): har node children mein se MIN lega.</strong><br/>
            B = min(E, F) = min(5, 6) = <strong>5</strong><br/>
            C = min(G, H) = min(4, 9) = <strong>4</strong><br/>
            D = min(I, J) = min(8, 8) = <strong>8</strong></div>
          <div class="walkthrough-step"><strong>Step 3 — Root A (MAX):</strong> A = max(B, C, D) = max(5, 4, 8) = <strong>8</strong>. Best move = <strong>A → D</strong> (wahi child jiski value 8 hai).</div>
          <div class="walkthrough-step"><strong>Meaning:</strong> Agar MAX D chune, toh MIN ke paas I ya J hai — dono se MAX ko 8 milta hai (I pe MAX 8 chunega, J pe bhi 8). Isliye MAX ko <strong>8 guaranteed</strong> hai, MIN kuch bhi kare.</div>
          <div class="walkthrough-step"><strong>Greedy trap dekho:</strong> sabse bada leaf <strong>9</strong> (L7) hai, C ke neeche. Par agar MAX C chune, toh MIN G chunega (value 4), H nahi. Bade leaf ke peeche bhaagna galat hai — <strong>MIN beech mein baitha hai</strong>.</div>
        </div>
        <div class="diagram-box">
          <svg viewBox="0 0 680 328" width="680" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
<text x="8" y="40" font-size="11" font-weight="700" fill="#4f46e5">MAX</text>
<text x="8" y="120" font-size="11" font-weight="700" fill="#d97706">MIN</text>
<text x="8" y="200" font-size="11" font-weight="700" fill="#4f46e5">MAX</text>
<text x="8" y="280" font-size="11" font-weight="700" fill="#64748b">Leaves</text>
<line x1="367.0" y1="50.0" x2="162.3" y2="102.0" stroke="#64748b" stroke-width="2"/>
<line x1="162.3" y1="134.0" x2="111.2" y2="178.0" stroke="#64748b" stroke-width="2"/>
<line x1="111.2" y1="210.0" x2="85.6" y2="261.0" stroke="#64748b" stroke-width="2"/>
<line x1="111.2" y1="210.0" x2="136.8" y2="261.0" stroke="#64748b" stroke-width="2"/>
<line x1="162.3" y1="134.0" x2="213.5" y2="178.0" stroke="#64748b" stroke-width="2"/>
<line x1="213.5" y1="210.0" x2="187.9" y2="261.0" stroke="#64748b" stroke-width="2"/>
<line x1="213.5" y1="210.0" x2="239.1" y2="261.0" stroke="#64748b" stroke-width="2"/>
<line x1="367.0" y1="50.0" x2="367.0" y2="102.0" stroke="#64748b" stroke-width="2"/>
<line x1="367.0" y1="134.0" x2="315.8" y2="178.0" stroke="#64748b" stroke-width="2"/>
<line x1="315.8" y1="210.0" x2="290.2" y2="261.0" stroke="#64748b" stroke-width="2"/>
<line x1="315.8" y1="210.0" x2="341.4" y2="261.0" stroke="#64748b" stroke-width="2"/>
<line x1="367.0" y1="134.0" x2="418.2" y2="178.0" stroke="#64748b" stroke-width="2"/>
<line x1="418.2" y1="210.0" x2="392.6" y2="261.0" stroke="#64748b" stroke-width="2"/>
<line x1="418.2" y1="210.0" x2="443.8" y2="261.0" stroke="#64748b" stroke-width="2"/>
<line x1="367.0" y1="50.0" x2="571.7" y2="102.0" stroke="#059669" stroke-width="4"/>
<line x1="571.7" y1="134.0" x2="520.5" y2="178.0" stroke="#64748b" stroke-width="2"/>
<line x1="520.5" y1="210.0" x2="494.9" y2="261.0" stroke="#64748b" stroke-width="2"/>
<line x1="520.5" y1="210.0" x2="546.1" y2="261.0" stroke="#64748b" stroke-width="2"/>
<line x1="571.7" y1="134.0" x2="622.8" y2="178.0" stroke="#64748b" stroke-width="2"/>
<line x1="622.8" y1="210.0" x2="597.2" y2="261.0" stroke="#64748b" stroke-width="2"/>
<line x1="622.8" y1="210.0" x2="648.4" y2="261.0" stroke="#64748b" stroke-width="2"/>
<rect x="70.6" y="261.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="85.6" y="281.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">3</text>
<rect x="121.8" y="261.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="136.8" y="281.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">5</text>
<polygon points="111.2,178.0 91.2,210.0 131.2,210.0" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
<text x="111.2" y="206.0" text-anchor="middle" font-size="12" font-weight="800" fill="#312e81">E</text>
<text x="88.2" y="200.0" text-anchor="end" font-size="13" font-weight="800" fill="#4f46e5">5</text>
<rect x="172.9" y="261.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="187.9" y="281.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">6</text>
<rect x="224.1" y="261.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="239.1" y="281.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">1</text>
<polygon points="213.5,178.0 193.5,210.0 233.5,210.0" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
<text x="213.5" y="206.0" text-anchor="middle" font-size="12" font-weight="800" fill="#312e81">F</text>
<text x="236.5" y="200.0" font-size="13" font-weight="800" fill="#4f46e5">6</text>
<polygon points="142.3,102.0 182.3,102.0 162.3,134.0" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
<text x="162.3" y="117.0" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">B</text>
<text x="139.3" y="120.0" text-anchor="end" font-size="13" font-weight="800" fill="#d97706">5</text>
<rect x="275.2" y="261.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="290.2" y="281.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">2</text>
<rect x="326.4" y="261.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="341.4" y="281.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">4</text>
<polygon points="315.8,178.0 295.8,210.0 335.8,210.0" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
<text x="315.8" y="206.0" text-anchor="middle" font-size="12" font-weight="800" fill="#312e81">G</text>
<text x="292.8" y="200.0" text-anchor="end" font-size="13" font-weight="800" fill="#4f46e5">4</text>
<rect x="377.6" y="261.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="392.6" y="281.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">9</text>
<rect x="428.8" y="261.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="443.8" y="281.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">0</text>
<polygon points="418.2,178.0 398.2,210.0 438.2,210.0" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
<text x="418.2" y="206.0" text-anchor="middle" font-size="12" font-weight="800" fill="#312e81">H</text>
<text x="441.2" y="200.0" font-size="13" font-weight="800" fill="#4f46e5">9</text>
<polygon points="347.0,102.0 387.0,102.0 367.0,134.0" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
<text x="367.0" y="117.0" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">C</text>
<text x="390.0" y="120.0" font-size="13" font-weight="800" fill="#d97706">4</text>
<rect x="479.9" y="261.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="494.9" y="281.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">7</text>
<rect x="531.1" y="261.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="546.1" y="281.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">8</text>
<polygon points="520.5,178.0 500.5,210.0 540.5,210.0" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
<text x="520.5" y="206.0" text-anchor="middle" font-size="12" font-weight="800" fill="#312e81">I</text>
<text x="497.5" y="200.0" text-anchor="end" font-size="13" font-weight="800" fill="#4f46e5">8</text>
<rect x="582.2" y="261.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="597.2" y="281.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">8</text>
<rect x="633.4" y="261.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="648.4" y="281.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">3</text>
<polygon points="622.8,178.0 602.8,210.0 642.8,210.0" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
<text x="622.8" y="206.0" text-anchor="middle" font-size="12" font-weight="800" fill="#312e81">J</text>
<text x="645.8" y="200.0" font-size="13" font-weight="800" fill="#4f46e5">8</text>
<polygon points="551.7,102.0 591.7,102.0 571.7,134.0" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
<text x="571.7" y="117.0" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">D</text>
<text x="594.7" y="120.0" font-size="13" font-weight="800" fill="#d97706">8</text>
<polygon points="367.0,18.0 347.0,50.0 387.0,50.0" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
<text x="367.0" y="46.0" text-anchor="middle" font-size="12" font-weight="800" fill="#312e81">A</text>
<text x="390.0" y="40.0" font-size="13" font-weight="800" fill="#059669">8</text>
<text x="85.6" y="304.0" text-anchor="middle" font-size="10" fill="#64748b">L1</text>
<text x="136.8" y="304.0" text-anchor="middle" font-size="10" fill="#64748b">L2</text>
<text x="187.9" y="304.0" text-anchor="middle" font-size="10" fill="#64748b">L3</text>
<text x="239.1" y="304.0" text-anchor="middle" font-size="10" fill="#64748b">L4</text>
<text x="290.2" y="304.0" text-anchor="middle" font-size="10" fill="#64748b">L5</text>
<text x="341.4" y="304.0" text-anchor="middle" font-size="10" fill="#64748b">L6</text>
<text x="392.6" y="304.0" text-anchor="middle" font-size="10" fill="#64748b">L7</text>
<text x="443.8" y="304.0" text-anchor="middle" font-size="10" fill="#64748b">L8</text>
<text x="494.9" y="304.0" text-anchor="middle" font-size="10" fill="#64748b">L9</text>
<text x="546.1" y="304.0" text-anchor="middle" font-size="10" fill="#64748b">L10</text>
<text x="597.2" y="304.0" text-anchor="middle" font-size="10" fill="#64748b">L11</text>
<text x="648.4" y="304.0" text-anchor="middle" font-size="10" fill="#64748b">L12</text>
</svg>
          <div class="diagram-caption">Solved: har node ke paas uski minimax value. Green edge = root ka best move (A → D), root value 8.</div>
        </div>

        <h4 style="margin-top:18px">3️⃣ Minimax asal mein ek DFS hai</h4>
        <p>Paper pe hum level-by-level bhar dete hain, par algorithm recursive hai: wo root se shuru karke <strong>left-most branch mein neeche tak jaata hai</strong> (Module 4 wala DFS), leaf ki value lekar wapas aata hai, phir agla child. Kisi node ki value tab final hoti hai jab uske <strong>saare children</strong> wapas aa jaate hain. Neeche usi tree ka DFS order hai. "Running value" = ab tak dekhe gaye children se node ki temporary value.</p>
        <div class="table-wrap">
          <table>
            <thead><tr><th>#</th><th>DFS mein visit</th><th>Kya hua</th><th>Running / final values</th></tr></thead>
            <tbody>
              <tr><td>1</td><td>A → B → E → L1, L2</td><td>E ke dono leaves dekhe</td><td>E = max(3, 5) = <strong>5</strong> (final)</td></tr>
              <tr><td>2</td><td>wapas B</td><td>B ko pehla child value mila</td><td>B running = 5 (yaani B ≤ 5 abhi se pakka)</td></tr>
              <tr><td>3</td><td>F → L3, L4</td><td>F ke dono leaves</td><td>F = max(6, 1) = <strong>6</strong></td></tr>
              <tr><td>4</td><td>wapas B</td><td>B ke saare children done</td><td>B = min(5, 6) = <strong>5</strong> (final)</td></tr>
              <tr><td>5</td><td>wapas A</td><td>A ko pehla child value mila</td><td>A running = 5 (A ≥ 5 pakka)</td></tr>
              <tr><td>6</td><td>C → G → L5, L6</td><td>G ke dono leaves; C ko pehla child value mila</td><td>G = max(2, 4) = <strong>4</strong>; C running = 4</td></tr>
              <tr><td>7</td><td>H → L7, L8</td><td>H ke dono leaves; C ke saare children done</td><td>H = max(9, 0) = <strong>9</strong>; C = min(4, 9) = <strong>4</strong></td></tr>
              <tr><td>8</td><td>wapas A</td><td>A ko doosra child value mila</td><td>A running = max(5, 4) = 5</td></tr>
              <tr><td>9</td><td>D → I → L9, L10</td><td>I ke dono leaves; D ko pehla child value mila</td><td>I = max(7, 8) = <strong>8</strong>; D running = 8</td></tr>
              <tr><td>10</td><td>J → L11, L12</td><td>J ke dono leaves; D ke saare children done</td><td>J = max(8, 3) = <strong>8</strong>; D = min(8, 8) = <strong>8</strong></td></tr>
              <tr><td>11</td><td>wapas A</td><td>sab done</td><td>A = max(5, 8) = <strong>8</strong>, best move D</td></tr>
            </tbody>
          </table>
        </div>
        <p><strong>Visit order (pre-order):</strong> A, B, E, L1, L2, F, L3, L4, C, G, L5, L6, H, L7, L8, D, I, L9, L10, J, L11, L12.<br/>
        <strong>Values final hone ka order (post-order):</strong> L1, L2, E, L3, L4, F, B, L5, L6, G, L7, L8, H, C, L9, L10, I, L11, L12, J, D, A.</p>
        <p>Rows 2 aur 5 dhyan se dekho: <em>"B ≤ 5 abhi se pakka"</em>, <em>"A ≥ 5 pakka"</em>. Yahi partial knowledge 5.3 mein Alpha-Beta ka base banegi.</p>

        <div class="grid-2">
          <div class="mini-card">
            <h4>💻 Pseudocode (simple)</h4>
            <p><code>MAX-VALUE(s):</code><br/>
            &nbsp;&nbsp;<code>if TERMINAL-TEST(s): return UTILITY(s)</code><br/>
            &nbsp;&nbsp;<code>v = −∞</code><br/>
            &nbsp;&nbsp;<code>for each a in ACTIONS(s):</code><br/>
            &nbsp;&nbsp;&nbsp;&nbsp;<code>v = max(v, MIN-VALUE(RESULT(s, a)))</code><br/>
            &nbsp;&nbsp;<code>return v</code></p>
            <p><code>MIN-VALUE(s)</code>: bilkul same, bas <code>v = +∞</code> se shuru aur <code>min</code>, aur andar <code>MAX-VALUE</code> call.</p>
            <p>Root pe: wo action chuno jiska <code>MIN-VALUE(RESULT(root, a))</code> sabse bada ho.</p>
          </div>
          <div class="mini-card">
            <h4>📊 Complexity &amp; properties</h4>
            <ul>
              <li><strong>Time:</strong> <span class="formula-pill">O(b<sup>m</sup>)</span> — minimax <em>har</em> node visit karta hai (complete tree mein b<sup>m</sup> leaves).</li>
              <li><strong>Space:</strong> <span class="formula-pill">O(b·m)</span> — DFS hai, toh memory mein sirf current path (m levels) aur har level pe uske b siblings. (Agar moves ek-ek karke generate karo toh O(m).)</li>
              <li><strong>Complete?</strong> Haan, agar tree finite hai.</li>
              <li><strong>Optimal?</strong> Haan, <em>optimal opponent</em> ke against.</li>
            </ul>
          </div>
        </div>
        <div class="mini-card">
          <h4>😰 Problem: O(b<sup>m</sup>) bahut bada hai</h4>
          <p>Tic-Tac-Toe chhota hai (9! = 362,880 se kam move sequences), par chess mein b ≈ 35 aur ek game lagbhag 100 ply → 35<sup>100</sup> ≈ 10<sup>154</sup> nodes. Itna koi computer nahi dekh sakta. Do upaay:</p><ul class="point-list"><li>(1) <strong>Alpha-Beta pruning</strong> (5.3) — bekaar branches skip;</li><li>(2) depth limit pe ruk ke andaze se score dena (neeche, optional).</li></ul>
          <p><span class="badge warn">OPTIONAL</span> <strong>Depth-limited minimax:</strong> real programs ek fixed depth pe ruk jaate hain aur wahan <code>UTILITY</code> ki jagah ek <strong>evaluation function</strong> <code>EVAL(s)</code> lagate hain (e.g. chess mein material count: queen = 9, rook = 5…). Yeh Module 4 ke heuristic jaisa andaza hai. GATE mein usually leaves ki values di hoti hain, toh yeh sirf concept ke liye hai.</p>
        </div>

        <h4 style="margin-top:18px">4️⃣ Agar opponent optimal NA ho toh?</h4>
        <p>Minimax value ek <strong>guarantee</strong> hai: MAX agar minimax wala move khele, toh MIN chahe jo kare, MAX ko <strong>kam se kam</strong> minimax value milegi. MIN galti kare toh MAX ko utna ya usse zyada hi milta hai — kabhi kam nahi.</p>
        <div class="walkthrough-card">
          <h4>📖 Chhota example: safe vs greedy</h4>
          <div class="walkthrough-step">Root MAX ke 2 moves: Left MIN node ke leaves <code>[4, 5]</code>, Right MIN node ke leaves <code>[1, 100]</code>.</div>
          <div class="walkthrough-step">Minimax: Left = min(4, 5) = 4, Right = min(1, 100) = 1 → MAX <strong>Left</strong> chunega, value <strong>4 guaranteed</strong>.</div>
          <div class="walkthrough-step">Agar pata ho ki opponent random khelta hai (50-50), toh Right ka average = (1 + 100)/2 = 50.5, Left ka (4 + 5)/2 = 4.5. Aise weak opponent ke against Right better hota.</div>
          <div class="walkthrough-step"><strong>Lesson:</strong> Minimax "safe" hai, "exploit" nahi karta. Optimal opponent ke against best hai; weak opponent ke against bhi kabhi minimax value se kam nahi deta, par zaroori nahi ki maximum possible de. <strong>GATE mein jab tak alag se na bola ho, dono ko optimal maano.</strong></div>
        </div>

        <h4 style="margin-top:18px">⚠️ Common mistakes</h4>
        <ul>
          <li><strong>Sabse bada leaf dhoondhna</strong> (greedy). Root pe MAX ka answer leaves ka max nahi, MIN ke "jawab ke baad" ka max hai.</li>
          <li><strong>Galat level pe max/min.</strong> Pehle har level pe MAX/MIN likh lo. Agar root MIN hai, toh root pe min lagega.</li>
          <li><strong>"Value" aur "move" mein confusion.</strong> Question "best strategy/move" pooche toh edge ka label do, value nahi.</li>
          <li><strong>Leaves ka order minimax value nahi badalta</strong> (max/min order se independent hain). Order sirf Alpha-Beta ki pruning ko affect karta hai.</li>
        </ul>

        <div class="walkthrough-card">
          <h4>🏆 GATE DA 2026 Q.30 (1 mark, NAT) — solved</h4>
          <div class="walkthrough-step"><strong>Question (own words):</strong> Two-player turn-taking minimax game. Root pe MAX ke paas 3 strategies (edges 1, 2, 3); har ek ke baad MIN ke paas 3 strategies (1, 2, 3), phir game khatam. Leaves pe utilities likhi hain. Dono optimal khelte hain. Root pe MAX ki best strategy kaunsi hai? (integer)</div>
          <div class="diagram-box">
            <svg viewBox="0 0 680 246" width="680" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
<text x="8" y="40" font-size="11" font-weight="700" fill="#4f46e5">MAX</text>
<text x="8" y="126" font-size="11" font-weight="700" fill="#d97706">MIN</text>
<text x="8" y="212" font-size="11" font-weight="700" fill="#64748b">Leaves</text>
<line x1="365.0" y1="50.0" x2="161.7" y2="108.0" stroke="#64748b" stroke-width="2"/>
<text x="254.3" y="81.0" text-anchor="middle" font-size="11" font-weight="700" fill="#0d9488">1</text>
<line x1="161.7" y1="140.0" x2="93.9" y2="193.0" stroke="#64748b" stroke-width="2"/>
<text x="118.8" y="168.5" text-anchor="middle" font-size="11" font-weight="700" fill="#0d9488">1</text>
<line x1="161.7" y1="140.0" x2="161.7" y2="193.0" stroke="#64748b" stroke-width="2"/>
<text x="169.7" y="168.5" text-anchor="middle" font-size="11" font-weight="700" fill="#0d9488">2</text>
<line x1="161.7" y1="140.0" x2="229.4" y2="193.0" stroke="#64748b" stroke-width="2"/>
<text x="204.6" y="168.5" text-anchor="middle" font-size="11" font-weight="700" fill="#0d9488">3</text>
<line x1="365.0" y1="50.0" x2="365.0" y2="108.0" stroke="#64748b" stroke-width="2"/>
<text x="373.0" y="81.0" text-anchor="middle" font-size="11" font-weight="700" fill="#0d9488">2</text>
<line x1="365.0" y1="140.0" x2="297.2" y2="193.0" stroke="#64748b" stroke-width="2"/>
<text x="322.1" y="168.5" text-anchor="middle" font-size="11" font-weight="700" fill="#0d9488">1</text>
<line x1="365.0" y1="140.0" x2="365.0" y2="193.0" stroke="#64748b" stroke-width="2"/>
<text x="373.0" y="168.5" text-anchor="middle" font-size="11" font-weight="700" fill="#0d9488">2</text>
<line x1="365.0" y1="140.0" x2="432.8" y2="193.0" stroke="#64748b" stroke-width="2"/>
<text x="407.9" y="168.5" text-anchor="middle" font-size="11" font-weight="700" fill="#0d9488">3</text>
<line x1="365.0" y1="50.0" x2="568.3" y2="108.0" stroke="#64748b" stroke-width="2"/>
<text x="475.7" y="81.0" text-anchor="middle" font-size="11" font-weight="700" fill="#0d9488">3</text>
<line x1="568.3" y1="140.0" x2="500.6" y2="193.0" stroke="#64748b" stroke-width="2"/>
<text x="525.4" y="168.5" text-anchor="middle" font-size="11" font-weight="700" fill="#0d9488">1</text>
<line x1="568.3" y1="140.0" x2="568.3" y2="193.0" stroke="#64748b" stroke-width="2"/>
<text x="576.3" y="168.5" text-anchor="middle" font-size="11" font-weight="700" fill="#0d9488">2</text>
<line x1="568.3" y1="140.0" x2="636.1" y2="193.0" stroke="#64748b" stroke-width="2"/>
<text x="611.2" y="168.5" text-anchor="middle" font-size="11" font-weight="700" fill="#0d9488">3</text>
<rect x="78.9" y="193.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="93.9" y="213.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">8</text>
<rect x="146.7" y="193.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="161.7" y="213.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">6</text>
<rect x="214.4" y="193.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="229.4" y="213.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">−1</text>
<polygon points="141.7,108.0 181.7,108.0 161.7,140.0" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
<text x="161.7" y="123.0" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">M1</text>
<rect x="282.2" y="193.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="297.2" y="213.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">1</text>
<rect x="350.0" y="193.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="365.0" y="213.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">5</text>
<rect x="417.8" y="193.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="432.8" y="213.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">7</text>
<polygon points="345.0,108.0 385.0,108.0 365.0,140.0" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
<text x="365.0" y="123.0" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">M2</text>
<rect x="485.6" y="193.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="500.6" y="213.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">−4</text>
<rect x="553.3" y="193.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="568.3" y="213.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">−3</text>
<rect x="621.1" y="193.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="636.1" y="213.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">−12</text>
<polygon points="548.3,108.0 588.3,108.0 568.3,140.0" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
<text x="568.3" y="123.0" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">M3</text>
<polygon points="365.0,18.0 345.0,50.0 385.0,50.0" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
<text x="365.0" y="46.0" text-anchor="middle" font-size="12" font-weight="800" fill="#312e81">R</text>
</svg>
            <div class="diagram-caption">GATE DA 2026 Q.30 ka tree (edges pe strategy numbers).</div>
          </div>
          <div class="walkthrough-step"><strong>Step 1 — har MIN node (M1, M2, M3) pe minimum:</strong>
            <div class="table-wrap"><table>
              <thead><tr><th>MAX strategy</th><th>Leaves (MIN ke options 1, 2, 3)</th><th>MIN ki value</th></tr></thead>
              <tbody>
                <tr><td>1 → M1</td><td>8, 6, −1</td><td>min = <strong>−1</strong></td></tr>
                <tr><td>2 → M2</td><td>1, 5, 7</td><td>min = <strong>1</strong></td></tr>
                <tr><td>3 → M3</td><td>−4, −3, −12</td><td>min = <strong>−12</strong></td></tr>
              </tbody>
            </table></div>
          </div>
          <div class="walkthrough-step"><strong>Step 2 — root MAX:</strong> max(−1, 1, −12) = <strong>1</strong>, jo strategy <strong>2</strong> se aata hai.</div>
          <div class="diagram-box">
            <svg viewBox="0 0 680 246" width="680" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
<text x="8" y="40" font-size="11" font-weight="700" fill="#4f46e5">MAX</text>
<text x="8" y="126" font-size="11" font-weight="700" fill="#d97706">MIN</text>
<text x="8" y="212" font-size="11" font-weight="700" fill="#64748b">Leaves</text>
<line x1="365.0" y1="50.0" x2="161.7" y2="108.0" stroke="#64748b" stroke-width="2"/>
<text x="254.3" y="81.0" text-anchor="middle" font-size="11" font-weight="700" fill="#0d9488">1</text>
<line x1="161.7" y1="140.0" x2="93.9" y2="193.0" stroke="#64748b" stroke-width="2"/>
<text x="118.8" y="168.5" text-anchor="middle" font-size="11" font-weight="700" fill="#0d9488">1</text>
<line x1="161.7" y1="140.0" x2="161.7" y2="193.0" stroke="#64748b" stroke-width="2"/>
<text x="169.7" y="168.5" text-anchor="middle" font-size="11" font-weight="700" fill="#0d9488">2</text>
<line x1="161.7" y1="140.0" x2="229.4" y2="193.0" stroke="#64748b" stroke-width="2"/>
<text x="204.6" y="168.5" text-anchor="middle" font-size="11" font-weight="700" fill="#0d9488">3</text>
<line x1="365.0" y1="50.0" x2="365.0" y2="108.0" stroke="#059669" stroke-width="4"/>
<text x="373.0" y="81.0" text-anchor="middle" font-size="11" font-weight="700" fill="#0d9488">2</text>
<line x1="365.0" y1="140.0" x2="297.2" y2="193.0" stroke="#64748b" stroke-width="2"/>
<text x="322.1" y="168.5" text-anchor="middle" font-size="11" font-weight="700" fill="#0d9488">1</text>
<line x1="365.0" y1="140.0" x2="365.0" y2="193.0" stroke="#64748b" stroke-width="2"/>
<text x="373.0" y="168.5" text-anchor="middle" font-size="11" font-weight="700" fill="#0d9488">2</text>
<line x1="365.0" y1="140.0" x2="432.8" y2="193.0" stroke="#64748b" stroke-width="2"/>
<text x="407.9" y="168.5" text-anchor="middle" font-size="11" font-weight="700" fill="#0d9488">3</text>
<line x1="365.0" y1="50.0" x2="568.3" y2="108.0" stroke="#64748b" stroke-width="2"/>
<text x="475.7" y="81.0" text-anchor="middle" font-size="11" font-weight="700" fill="#0d9488">3</text>
<line x1="568.3" y1="140.0" x2="500.6" y2="193.0" stroke="#64748b" stroke-width="2"/>
<text x="525.4" y="168.5" text-anchor="middle" font-size="11" font-weight="700" fill="#0d9488">1</text>
<line x1="568.3" y1="140.0" x2="568.3" y2="193.0" stroke="#64748b" stroke-width="2"/>
<text x="576.3" y="168.5" text-anchor="middle" font-size="11" font-weight="700" fill="#0d9488">2</text>
<line x1="568.3" y1="140.0" x2="636.1" y2="193.0" stroke="#64748b" stroke-width="2"/>
<text x="611.2" y="168.5" text-anchor="middle" font-size="11" font-weight="700" fill="#0d9488">3</text>
<rect x="78.9" y="193.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="93.9" y="213.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">8</text>
<rect x="146.7" y="193.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="161.7" y="213.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">6</text>
<rect x="214.4" y="193.0" width="30" height="30" rx="5" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
<text x="229.4" y="213.0" text-anchor="middle" font-size="13" font-weight="700" fill="#065f46">−1</text>
<polygon points="141.7,108.0 181.7,108.0 161.7,140.0" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
<text x="161.7" y="123.0" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">M1</text>
<text x="184.7" y="126.0" font-size="13" font-weight="800" fill="#d97706">−1</text>
<rect x="282.2" y="193.0" width="30" height="30" rx="5" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
<text x="297.2" y="213.0" text-anchor="middle" font-size="13" font-weight="700" fill="#065f46">1</text>
<rect x="350.0" y="193.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="365.0" y="213.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">5</text>
<rect x="417.8" y="193.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="432.8" y="213.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">7</text>
<polygon points="345.0,108.0 385.0,108.0 365.0,140.0" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
<text x="365.0" y="123.0" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">M2</text>
<text x="388.0" y="126.0" font-size="13" font-weight="800" fill="#d97706">1</text>
<rect x="485.6" y="193.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="500.6" y="213.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">−4</text>
<rect x="553.3" y="193.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="568.3" y="213.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">−3</text>
<rect x="621.1" y="193.0" width="30" height="30" rx="5" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
<text x="636.1" y="213.0" text-anchor="middle" font-size="13" font-weight="700" fill="#065f46">−12</text>
<polygon points="548.3,108.0 588.3,108.0 568.3,140.0" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
<text x="568.3" y="123.0" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">M3</text>
<text x="591.3" y="126.0" font-size="13" font-weight="800" fill="#d97706">−12</text>
<polygon points="365.0,18.0 345.0,50.0 385.0,50.0" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
<text x="365.0" y="46.0" text-anchor="middle" font-size="12" font-weight="800" fill="#312e81">R</text>
<text x="388.0" y="40.0" font-size="13" font-weight="800" fill="#059669">1</text>
</svg>
            <div class="diagram-caption">Solved: green leaves = har MIN node ka chuna hua minimum; green edge = MAX ki best strategy 2.</div>
          </div>
          <div class="walkthrough-step"><strong>Answer: 2.</strong> Do traps:<ul class="point-list"><li>(i) root ki <em>value</em> 1 hai, par pucha <em>strategy</em> hai → 2. (Value "1" aur strategy "1" same dikhte hain — jaldi mein 1 likhna galat hoga.)</li><li>(ii) Greedy soch: sabse bada leaf 8 strategy 1 mein hai → par MIN wahan −1 dega.</li></ul></div>
        </div>
        <p><strong>🎯 Takeaway:</strong> Minimax = leaves se upar, MIN pe min, MAX pe max; DFS ki tarah chalta hai; time O(b<sup>m</sup>), space O(bm); value MAX ke liye guaranteed minimum hai.</p>
      `,
      trap: `<strong>Strategy vs value:</strong> GATE 2026 Q.30 ne best <em>strategy</em> poocha (answer 2), value nahi (jo 1 hai). Aur kabhi bhi "sabse bada leaf" wala move mat chuno — pehle MIN ka jawab lagao.`
    },
    // =====================================================================
    {
      title: '5.3 Alpha-Beta Pruning: α, β, Prune Rule (α ≥ β), Full Trace & Move Ordering (L24)',
      lec: 'Lecture 24',
      beginner: `<strong>🌱 Zero-to-Hero (Pruning kya hai?):</strong> Minimax har ek leaf dekhta hai. Par kai baar aadha tree dekhte hi pata chal jaata hai ki koi branch kabhi chuni hi nahi jaayegi — toh uske baaki hisse ko dekhna time ki barbaadi hai. <strong>Pruning</strong> = aisi branches ko "kaat dena" (bina evaluate kiye chhod dena). <strong>Alpha-Beta pruning</strong> do numbers (α aur β) ki madad se yeh decide karta hai, aur root pe <strong>bilkul wahi answer</strong> deta hai jo minimax deta — bas kam kaam karke.`,
      hinglish: `<strong>Kyun chahiye?</strong> Minimax O(b<sup>m</sup>) hai — bade games mein impossible. Alpha-Beta same tree, same answer, par achhe case mein sirf lagbhag O(b<sup>m/2</sup>) kaam karta hai — yaani same time mein <strong>do guna gehra</strong> soch sakta hai. Pehle intuition (do darwaze), phir α aur β ki exact definitions, phir rules, phir 5.2 wale tree pe poora trace.`,
      html: `
        <h4>1️⃣ Intuition: "Do darwaze" wala example</h4>
        <div class="diagram-box">
          <svg viewBox="0 0 560 234" width="560" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
<text x="8" y="40" font-size="11" font-weight="700" fill="#4f46e5">MAX</text>
<text x="8" y="120" font-size="11" font-weight="700" fill="#d97706">MIN</text>
<text x="8" y="200" font-size="11" font-weight="700" fill="#64748b">Leaves</text>
<line x1="295.0" y1="50.0" x2="182.5" y2="102.0" stroke="#64748b" stroke-width="2"/>
<line x1="182.5" y1="134.0" x2="126.2" y2="181.0" stroke="#64748b" stroke-width="2"/>
<line x1="182.5" y1="134.0" x2="238.8" y2="181.0" stroke="#64748b" stroke-width="2"/>
<line x1="295.0" y1="50.0" x2="407.5" y2="102.0" stroke="#64748b" stroke-width="2"/>
<line x1="407.5" y1="134.0" x2="351.2" y2="181.0" stroke="#64748b" stroke-width="2"/>
<line x1="407.5" y1="134.0" x2="463.8" y2="181.0" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>
<line x1="429.6" y1="151.5" x2="441.6" y2="163.5" stroke="#dc2626" stroke-width="3"/>
<line x1="429.6" y1="163.5" x2="441.6" y2="151.5" stroke="#dc2626" stroke-width="3"/>
<rect x="111.2" y="181.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="126.2" y="201.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">4</text>
<rect x="223.8" y="181.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="238.8" y="201.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">7</text>
<polygon points="162.5,102.0 202.5,102.0 182.5,134.0" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
<text x="182.5" y="117.0" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">B</text>
<text x="159.5" y="120.0" text-anchor="end" font-size="13" font-weight="800" fill="#d97706">= 4</text>
<rect x="336.2" y="181.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="351.2" y="201.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">2</text>
<rect x="448.8" y="181.0" width="30" height="30" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,3"/>
<text x="463.8" y="201.0" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">?</text>
<polygon points="387.5,102.0 427.5,102.0 407.5,134.0" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
<text x="407.5" y="117.0" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">C</text>
<text x="430.5" y="120.0" font-size="13" font-weight="800" fill="#d97706">≤ 2</text>
<polygon points="295.0,18.0 275.0,50.0 315.0,50.0" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
<text x="295.0" y="46.0" text-anchor="middle" font-size="12" font-weight="800" fill="#312e81">A</text>
<text x="318.0" y="40.0" font-size="13" font-weight="800" fill="#4f46e5">α = 4</text>
</svg>
          <div class="diagram-caption">Tum MAX ho (A). Left darwaza = MIN node B (boxes 4, 7). Right darwaza = MIN node C (boxes 2, ?). Red ✗ = jo box kholna hi nahi pada.</div>
        </div>
        <div class="walkthrough-card">
          <h4>📖 Slow walkthrough</h4>
          <div class="walkthrough-step"><strong>Step 1 (Left darwaza B):</strong> B ke andar boxes 4 aur 7. B pe opponent (MIN) chunta hai, toh wo tumhe chhota wala dega: B = min(4, 7) = <strong>4</strong>. Ab tum dimaag mein likh lo: <em>"Left choose karke mujhe 4 pakka mil sakta hai."</em> Yeh "pakka mil sakta hai" wala number hi <strong>α</strong> hai: <code>α = 4</code>.</div>
          <div class="walkthrough-step"><strong>Step 2 (Right darwaza C):</strong> C ka pehla box khola → <strong>2</strong>. C pe bhi MIN chunta hai. Uske paas 2 wala option aa chuka hai, toh wo tumhe <strong>2 se zyada kabhi nahi dega</strong>: C ≤ 2.</div>
          <div class="walkthrough-step"><strong>Step 3 (Pruning):</strong> Ab socho box "?" mein kya ho sakta hai:<br/>
            • Agar ? = 1,000,000 → MIN 2 chunega → C = 2.<br/>
            • Agar ? = −500 → MIN −500 chunega → C = −500.<br/>
            Dono cases mein C ≤ 2 &lt; 4, toh tum (MAX) Left (4) hi chunoge. Root ki value 4 hi rahegi. "?" ki value se answer nahi badalta → <strong>box kholo hi mat — PRUNE</strong>.</div>
          <div class="walkthrough-step"><strong>Asli raaz:</strong> Kabhi-kabhi kisi node ki <em>exact</em> value nahi chahiye — sirf ek <strong>bound</strong> ("C ≤ 2") kaafi hai faisla lene ke liye. Page ke end mein <strong>Interactive Lab</strong> mein yahi tree (? = 9) step-by-step chala ke dekh sakte ho.</div>
        </div>

        <h4 style="margin-top:18px">2️⃣ α aur β ki exact definitions</h4>
        <div class="grid-2">
          <div class="mini-card">
            <h4>🔺 α (alpha) — MAX ka floor</h4>
            <p><strong>Definition:</strong> Root se current node tak ke path pe, <strong>MAX ke kisi bhi choice point</strong> pe ab tak mila <strong>sabse achha (HIGHEST)</strong> value.</p>
            <p><strong>Matlab:</strong> "MAX ke paas pehle se ek option hai jo kam se kam α deta hai." Isliye MAX α se kam wala raasta kabhi nahi lega. α ek <strong>lower bound</strong> hai.</p>
            <p><strong>Shuru mein:</strong> <code>α = −∞</code> (abhi kuch guaranteed nahi).</p>
          </div>
          <div class="mini-card">
            <h4>🔻 β (beta) — MIN ka ceiling</h4>
            <p><strong>Definition:</strong> Root se current node tak ke path pe, <strong>MIN ke kisi bhi choice point</strong> pe ab tak mila <strong>sabse achha (MIN ke liye best = LOWEST)</strong> value.</p>
            <p><strong>Matlab:</strong> "MIN ke paas pehle se ek option hai jisse MAX ko zyada se zyada β milta hai." Isliye MIN β se zyada wala raasta kabhi nahi hone dega. β ek <strong>upper bound</strong> hai.</p>
            <p><strong>Shuru mein:</strong> <code>β = +∞</code>.</p>
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th></th><th>α (alpha)</th><th>β (beta)</th></tr></thead>
            <tbody>
              <tr><td>Kiska number?</td><td>MAX ka</td><td>MIN ka</td></tr>
              <tr><td>Kya batata hai?</td><td>Lower bound: "kam se kam itna"</td><td>Upper bound: "zyada se zyada itna"</td></tr>
              <tr><td>Initial value</td><td>−∞</td><td>+∞</td></tr>
              <tr><td>Kahan update hota hai?</td><td>Sirf <strong>MAX</strong> nodes pe: <code>α = max(α, v)</code></td><td>Sirf <strong>MIN</strong> nodes pe: <code>β = min(β, v)</code></td></tr>
              <tr><td>Path pe neeche jaate hue</td><td>Sirf badh sakta hai</td><td>Sirf ghat sakta hai</td></tr>
            </tbody>
          </table>
        </div>
        <p><strong>Window ka idea:</strong> Kisi node ki value root ke answer ko tabhi affect kar sakti hai jab wo <code>α &lt; value &lt; β</code> ke beech ho. Agar pakka ho jaaye ki value ≤ α ya ≥ β hogi, toh us node ko aage explore karna bekaar hai.</p>

        <h4 style="margin-top:18px">3️⃣ α, β kaise travel karte hain (sabse important rules)</h4>
        <div class="walkthrough-card">
          <h4>📜 4 rules</h4>
          <div class="walkthrough-step"><strong>Rule 1 — α, β NEECHE jaate hain:</strong> jab node kisi child pe jaata hai, child ko parent ka <em>current</em> (α, β) copy milta hai.</div>
          <div class="walkthrough-step"><strong>Rule 2 — values UPAR aati hain:</strong> child apni value v parent ko return karta hai. Child ke α/β parent ke paas wapas <strong>nahi</strong> jaate — parent sirf returned value v se khud update karta hai.</div>
          <div class="walkthrough-step"><strong>Rule 3 — update:</strong> har node apni running value v rakhta hai (MAX: −∞ se shuru, MIN: +∞ se). Child return hone pe: <br/>MAX node: <code>v = max(v, child)</code>, phir <code>α = max(α, v)</code>.<br/>MIN node: <code>v = min(v, child)</code>, phir <code>β = min(β, v)</code>.</div>
          <div class="walkthrough-step"><strong>Rule 4 — prune check:</strong> har update ke turant baad dekho: <span class="formula-pill">α ≥ β ?</span> Agar haan, is node ke <strong>baaki saare children skip</strong> karo aur v return kar do. <strong>Equality (α = β) pe bhi prune.</strong></div>
        </div>
        <div class="mini-card">
          <h4>💻 Pseudocode</h4>
          <p><code>MAX-VALUE(s, α, β):</code><br/>
          &nbsp;&nbsp;<code>if TERMINAL-TEST(s): return UTILITY(s)</code><br/>
          &nbsp;&nbsp;<code>v = −∞</code><br/>
          &nbsp;&nbsp;<code>for each child c of s (left to right):</code><br/>
          &nbsp;&nbsp;&nbsp;&nbsp;<code>v = max(v, MIN-VALUE(c, α, β))</code><br/>
          &nbsp;&nbsp;&nbsp;&nbsp;<code>α = max(α, v)</code><br/>
          &nbsp;&nbsp;&nbsp;&nbsp;<code>if α ≥ β: return v</code> &nbsp;&nbsp;← baaki children pruned<br/>
          &nbsp;&nbsp;<code>return v</code></p>
          <p><code>MIN-VALUE(s, α, β)</code>: mirror image — <code>v = +∞</code>, <code>v = min(v, MAX-VALUE(c, α, β))</code>, <code>β = min(β, v)</code>, same check <code>if α ≥ β: return v</code>. Root pe call: <code>MAX-VALUE(root, −∞, +∞)</code>.</p>
          <p>(Textbook mein MAX node pe check <code>v ≥ β</code> likha hota hai, update se pehle. Result bilkul same hai.)</p>
        </div>

        <h4 style="margin-top:18px">4️⃣ α ≥ β pe prune karna safe kyun hai?</h4>
        <div class="grid-2">
          <div class="mini-card">
            <h4>Case 1: MIN node N pe β ≤ α ho gaya</h4>
            <p>N ki final value ≤ β ≤ α (aage ke children N ko sirf aur chhota kar sakte hain). Upar kisi MAX ancestor ke paas pehle se α wala option hai. Toh wo N wala raasta kabhi better nahi paayega (zyada se zyada barabar). N ke baaki children → prune. Yeh <strong>alpha cutoff</strong> hai (α ki wajah se cut).</p>
          </div>
          <div class="mini-card">
            <h4>Case 2: MAX node N pe α ≥ β ho gaya</h4>
            <p>N ki final value ≥ α ≥ β (aage ke children N ko sirf aur bada kar sakte hain). Upar kisi MIN ancestor ke paas pehle se β wala option hai, toh MIN game ko N tak aane hi nahi dega. N ke baaki children → prune. Yeh <strong>beta cutoff</strong> hai.</p>
          </div>
        </div>
        <p><strong>Equality kyun?</strong> Agar value exactly α ke barabar ho, toh MAX ko pehle wale option se bhi α milta hai aur is naye se bhi α — root ki value same rehti hai. Isliye barabar hone pe bhi explore karne ka fayda nahi. Yahi wajah hai ki GATE range answers mein <strong>closed bracket</strong> aata hai (5.4 dekho).</p>

        <div class="walkthrough-card">
          <h4>🏆 GATE DA 2024 Q.25 (1 mark, MCQ) — solved</h4>
          <div class="walkthrough-step"><strong>Question (own words):</strong> α–β pruning kisi bhi depth ke game tree pe lag sakta hai, jahan α = path pe MAX ke choice points pe ab tak mila <strong>(m)</strong> value, aur β = MIN ke choice points pe ab tak mila <strong>(n)</strong> value. (m), (n) kya hain? (A) highest, highest (B) lowest, highest (C) highest, lowest (D) lowest, lowest.</div>
          <div class="walkthrough-step"><strong>Solution:</strong> MAX bada value chahta hai → uska best = <strong>highest</strong> → (m) = highest. MIN chhota value chahta hai → uska best = <strong>lowest</strong> → (n) = lowest. Answer <strong>(C)</strong>. Yaad: α = floor (sirf upar jaata hai), β = ceiling (sirf neeche aata hai).</div>
        </div>

        <h4 style="margin-top:18px">5️⃣ Full worked trace (5.2 wala depth-3 tree)</h4>
        <p>Wahi tree: leaves 3, 5, 6, 1, 2, 4, 9, 0, 7, 8, 8, 3. Order: left to right. Table mein α, β har event ke <strong>baad</strong> wale hain, us node ke jo us row mein likha hai. "v" = us node ki running value.</p>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Step</th><th>Node (type)</th><th>α (alpha)</th><th>β (beta)</th><th>Kya hua (v = running value)</th><th>Pruned?</th></tr></thead>
            <tbody>
              <tr><td>1</td><td>A (MAX) enter</td><td>−∞</td><td>+∞</td><td>v = −∞, pehla child B</td><td>—</td></tr>
              <tr><td>2</td><td>B (MIN) enter</td><td>−∞</td><td>+∞</td><td>A se (α, β) copy; v = +∞</td><td>—</td></tr>
              <tr><td>3</td><td>E (MAX) enter</td><td>−∞</td><td>+∞</td><td>B se copy; v = −∞</td><td>—</td></tr>
              <tr><td>4</td><td>E ← L1 = 3</td><td>3</td><td>+∞</td><td>v = 3; 3 ≥ +∞? No</td><td>No</td></tr>
              <tr><td>5</td><td>E ← L2 = 5</td><td>5</td><td>+∞</td><td>v = 5. E done → <strong>returns 5</strong></td><td>No</td></tr>
              <tr><td>6</td><td>B ← E = 5</td><td>−∞</td><td>5</td><td>v = min(+∞, 5) = 5; β = 5. −∞ ≥ 5? No</td><td>No</td></tr>
              <tr><td>7</td><td>F (MAX) enter</td><td>−∞</td><td>5</td><td>B se copy (β = 5 saath le gaya)</td><td>—</td></tr>
              <tr><td>8</td><td>F ← L3 = 6</td><td>6</td><td>5</td><td>v = 6; α = 6. <strong>6 ≥ 5 ✔</strong> → returns 6 (matlab "≥ 6")</td><td class="t-false"><strong>L4 pruned</strong> (beta cutoff)</td></tr>
              <tr><td>9</td><td>B ← F = 6</td><td>−∞</td><td>5</td><td>v = min(5, 6) = 5. B done → <strong>returns 5</strong></td><td>No</td></tr>
              <tr><td>10</td><td>A ← B = 5</td><td>5</td><td>+∞</td><td>v = 5; α = 5</td><td>No</td></tr>
              <tr><td>11</td><td>C (MIN) enter</td><td>5</td><td>+∞</td><td>A se copy (ab α = 5 neeche jaata hai)</td><td>—</td></tr>
              <tr><td>12</td><td>G (MAX) enter</td><td>5</td><td>+∞</td><td>C se copy; v = −∞</td><td>—</td></tr>
              <tr><td>13</td><td>G ← L5 = 2</td><td>5</td><td>+∞</td><td>v = 2; α = max(5, 2) = 5 (badla nahi!)</td><td>No</td></tr>
              <tr><td>14</td><td>G ← L6 = 4</td><td>5</td><td>+∞</td><td>v = 4. G done → <strong>returns 4</strong></td><td>No</td></tr>
              <tr><td>15</td><td>C ← G = 4</td><td>5</td><td>4</td><td>v = 4; β = 4. <strong>5 ≥ 4 ✔</strong> → returns 4 (matlab "≤ 4")</td><td class="t-false"><strong>H pruned</strong> (L7, L8) (alpha cutoff)</td></tr>
              <tr><td>16</td><td>A ← C = 4</td><td>5</td><td>+∞</td><td>v = max(5, 4) = 5; α = 5</td><td>No</td></tr>
              <tr><td>17</td><td>D (MIN) enter</td><td>5</td><td>+∞</td><td>A se copy</td><td>—</td></tr>
              <tr><td>18</td><td>I (MAX) enter</td><td>5</td><td>+∞</td><td>D se copy</td><td>—</td></tr>
              <tr><td>19</td><td>I ← L9 = 7</td><td>7</td><td>+∞</td><td>v = 7; α = 7</td><td>No</td></tr>
              <tr><td>20</td><td>I ← L10 = 8</td><td>8</td><td>+∞</td><td>v = 8; α = 8. I done → <strong>returns 8</strong></td><td>No</td></tr>
              <tr><td>21</td><td>D ← I = 8</td><td>5</td><td>8</td><td>v = 8; β = 8. 5 ≥ 8? No</td><td>No</td></tr>
              <tr><td>22</td><td>J (MAX) enter</td><td>5</td><td>8</td><td>D se copy</td><td>—</td></tr>
              <tr><td>23</td><td>J ← L11 = 8</td><td>8</td><td>8</td><td>v = 8; α = 8. <strong>8 ≥ 8 ✔ (equality!)</strong> → returns 8</td><td class="t-false"><strong>L12 pruned</strong> (beta cutoff)</td></tr>
              <tr><td>24</td><td>D ← J = 8</td><td>5</td><td>8</td><td>v = min(8, 8) = 8. D done → <strong>returns 8</strong></td><td>No</td></tr>
              <tr><td>25</td><td>A ← D = 8</td><td>8</td><td>+∞</td><td>v = max(5, 8) = 8. <strong>Root = 8, best move = D</strong></td><td>—</td></tr>
            </tbody>
          </table>
        </div>
        <div class="diagram-box">
          <svg viewBox="0 0 680 328" width="680" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
<text x="8" y="40" font-size="11" font-weight="700" fill="#4f46e5">MAX</text>
<text x="8" y="120" font-size="11" font-weight="700" fill="#d97706">MIN</text>
<text x="8" y="200" font-size="11" font-weight="700" fill="#4f46e5">MAX</text>
<text x="8" y="280" font-size="11" font-weight="700" fill="#64748b">Leaves</text>
<line x1="367.0" y1="50.0" x2="162.3" y2="102.0" stroke="#64748b" stroke-width="2"/>
<line x1="162.3" y1="134.0" x2="111.2" y2="178.0" stroke="#64748b" stroke-width="2"/>
<line x1="111.2" y1="210.0" x2="85.6" y2="261.0" stroke="#64748b" stroke-width="2"/>
<line x1="111.2" y1="210.0" x2="136.8" y2="261.0" stroke="#64748b" stroke-width="2"/>
<line x1="162.3" y1="134.0" x2="213.5" y2="178.0" stroke="#64748b" stroke-width="2"/>
<line x1="213.5" y1="210.0" x2="187.9" y2="261.0" stroke="#64748b" stroke-width="2"/>
<line x1="213.5" y1="210.0" x2="239.1" y2="261.0" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>
<line x1="220.3" y1="229.5" x2="232.3" y2="241.5" stroke="#dc2626" stroke-width="3"/>
<line x1="220.3" y1="241.5" x2="232.3" y2="229.5" stroke="#dc2626" stroke-width="3"/>
<line x1="367.0" y1="50.0" x2="367.0" y2="102.0" stroke="#64748b" stroke-width="2"/>
<line x1="367.0" y1="134.0" x2="315.8" y2="178.0" stroke="#64748b" stroke-width="2"/>
<line x1="315.8" y1="210.0" x2="290.2" y2="261.0" stroke="#64748b" stroke-width="2"/>
<line x1="315.8" y1="210.0" x2="341.4" y2="261.0" stroke="#64748b" stroke-width="2"/>
<line x1="367.0" y1="134.0" x2="418.2" y2="178.0" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>
<line x1="386.6" y1="150.0" x2="398.6" y2="162.0" stroke="#dc2626" stroke-width="3"/>
<line x1="386.6" y1="162.0" x2="398.6" y2="150.0" stroke="#dc2626" stroke-width="3"/>
<line x1="418.2" y1="210.0" x2="392.6" y2="261.0" stroke="#94a3b8" stroke-width="2"/>
<line x1="418.2" y1="210.0" x2="443.8" y2="261.0" stroke="#94a3b8" stroke-width="2"/>
<line x1="367.0" y1="50.0" x2="571.7" y2="102.0" stroke="#059669" stroke-width="4"/>
<line x1="571.7" y1="134.0" x2="520.5" y2="178.0" stroke="#64748b" stroke-width="2"/>
<line x1="520.5" y1="210.0" x2="494.9" y2="261.0" stroke="#64748b" stroke-width="2"/>
<line x1="520.5" y1="210.0" x2="546.1" y2="261.0" stroke="#64748b" stroke-width="2"/>
<line x1="571.7" y1="134.0" x2="622.8" y2="178.0" stroke="#64748b" stroke-width="2"/>
<line x1="622.8" y1="210.0" x2="597.2" y2="261.0" stroke="#64748b" stroke-width="2"/>
<line x1="622.8" y1="210.0" x2="648.4" y2="261.0" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>
<line x1="629.6" y1="229.5" x2="641.6" y2="241.5" stroke="#dc2626" stroke-width="3"/>
<line x1="629.6" y1="241.5" x2="641.6" y2="229.5" stroke="#dc2626" stroke-width="3"/>
<rect x="70.6" y="261.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="85.6" y="281.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">3</text>
<rect x="121.8" y="261.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="136.8" y="281.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">5</text>
<polygon points="111.2,178.0 91.2,210.0 131.2,210.0" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
<text x="111.2" y="206.0" text-anchor="middle" font-size="12" font-weight="800" fill="#312e81">E</text>
<text x="88.2" y="200.0" text-anchor="end" font-size="13" font-weight="800" fill="#4f46e5">5</text>
<rect x="172.9" y="261.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="187.9" y="281.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">6</text>
<rect x="224.1" y="261.0" width="30" height="30" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,3"/>
<text x="239.1" y="281.0" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">1</text>
<polygon points="213.5,178.0 193.5,210.0 233.5,210.0" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
<text x="213.5" y="206.0" text-anchor="middle" font-size="12" font-weight="800" fill="#312e81">F</text>
<text x="236.5" y="200.0" font-size="13" font-weight="800" fill="#4f46e5">≥6</text>
<polygon points="142.3,102.0 182.3,102.0 162.3,134.0" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
<text x="162.3" y="117.0" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">B</text>
<text x="139.3" y="120.0" text-anchor="end" font-size="13" font-weight="800" fill="#d97706">5</text>
<rect x="275.2" y="261.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="290.2" y="281.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">2</text>
<rect x="326.4" y="261.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="341.4" y="281.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">4</text>
<polygon points="315.8,178.0 295.8,210.0 335.8,210.0" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
<text x="315.8" y="206.0" text-anchor="middle" font-size="12" font-weight="800" fill="#312e81">G</text>
<text x="292.8" y="200.0" text-anchor="end" font-size="13" font-weight="800" fill="#4f46e5">4</text>
<rect x="377.6" y="261.0" width="30" height="30" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,3"/>
<text x="392.6" y="281.0" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">9</text>
<rect x="428.8" y="261.0" width="30" height="30" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,3"/>
<text x="443.8" y="281.0" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">0</text>
<polygon points="418.2,178.0 398.2,210.0 438.2,210.0" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4,3"/>
<text x="418.2" y="206.0" text-anchor="middle" font-size="12" font-weight="800" fill="#94a3b8">H</text>
<polygon points="347.0,102.0 387.0,102.0 367.0,134.0" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
<text x="367.0" y="117.0" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">C</text>
<text x="390.0" y="120.0" font-size="13" font-weight="800" fill="#d97706">≤4</text>
<rect x="479.9" y="261.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="494.9" y="281.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">7</text>
<rect x="531.1" y="261.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="546.1" y="281.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">8</text>
<polygon points="520.5,178.0 500.5,210.0 540.5,210.0" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
<text x="520.5" y="206.0" text-anchor="middle" font-size="12" font-weight="800" fill="#312e81">I</text>
<text x="497.5" y="200.0" text-anchor="end" font-size="13" font-weight="800" fill="#4f46e5">8</text>
<rect x="582.2" y="261.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="597.2" y="281.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">8</text>
<rect x="633.4" y="261.0" width="30" height="30" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,3"/>
<text x="648.4" y="281.0" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">3</text>
<polygon points="622.8,178.0 602.8,210.0 642.8,210.0" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
<text x="622.8" y="206.0" text-anchor="middle" font-size="12" font-weight="800" fill="#312e81">J</text>
<text x="645.8" y="200.0" font-size="13" font-weight="800" fill="#4f46e5">≥8</text>
<polygon points="551.7,102.0 591.7,102.0 571.7,134.0" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
<text x="571.7" y="117.0" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">D</text>
<text x="594.7" y="120.0" font-size="13" font-weight="800" fill="#d97706">8</text>
<polygon points="367.0,18.0 347.0,50.0 387.0,50.0" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
<text x="367.0" y="46.0" text-anchor="middle" font-size="12" font-weight="800" fill="#312e81">A</text>
<text x="390.0" y="40.0" font-size="13" font-weight="800" fill="#059669">8</text>
<text x="85.6" y="304.0" text-anchor="middle" font-size="10" fill="#64748b">L1</text>
<text x="136.8" y="304.0" text-anchor="middle" font-size="10" fill="#64748b">L2</text>
<text x="187.9" y="304.0" text-anchor="middle" font-size="10" fill="#64748b">L3</text>
<text x="239.1" y="304.0" text-anchor="middle" font-size="10" fill="#64748b">L4</text>
<text x="290.2" y="304.0" text-anchor="middle" font-size="10" fill="#64748b">L5</text>
<text x="341.4" y="304.0" text-anchor="middle" font-size="10" fill="#64748b">L6</text>
<text x="392.6" y="304.0" text-anchor="middle" font-size="10" fill="#64748b">L7</text>
<text x="443.8" y="304.0" text-anchor="middle" font-size="10" fill="#64748b">L8</text>
<text x="494.9" y="304.0" text-anchor="middle" font-size="10" fill="#64748b">L9</text>
<text x="546.1" y="304.0" text-anchor="middle" font-size="10" fill="#64748b">L10</text>
<text x="597.2" y="304.0" text-anchor="middle" font-size="10" fill="#64748b">L11</text>
<text x="648.4" y="304.0" text-anchor="middle" font-size="10" fill="#64748b">L12</text>
</svg>
          <div class="diagram-caption">Alpha-Beta result: red ✗ = pruned edge, red dashed boxes = leaves jo kabhi evaluate nahi hue (L4, L7, L8, L12). Node ke paas "≥6", "≤4", "≥8" = pruned node ne sirf bound return kiya. Root = 8, move D — bilkul 5.2 jaisa.</div>
        </div>
        <div class="grid-2">
          <div class="mini-card">
            <h4>✅ Result check</h4>
            <ul>
              <li>Root value <strong>8</strong> = plain minimax (5.2) ka answer. Best move bhi D hi.</li>
              <li>Leaves evaluated: L1, L2, L3, L5, L6, L9, L10, L11 = <strong>8 out of 12</strong>.</li>
              <li>Never evaluated: <strong>L4, L7, L8, L12</strong> (4 leaves). H jaisa poora subtree ek saath kat gaya.</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>🔍 Teen baarik baatein</h4>
            <ul>
              <li><strong>Step 13:</strong> G ki v = 2 hai par α = 5. <strong>α ≠ node ki value</strong> — α upar se aaya hua floor hai.</li>
              <li><strong>Pruned node ki returned value sirf bound hai.</strong> Yahan F ka asli value bhi 6 hai, par agar L4 = 10 hota toh asli F = 10 hota, phir bhi α-β 6 hi return karta — aur B = 5 hi rehta. Answer pe farak nahi.</li>
              <li><strong>Step 23:</strong> α = β = 8 pe prune hua. Equality bhool gaye toh L12 bhi evaluate kar doge (count galat).</li>
            </ul>
          </div>
        </div>

        <h4 style="margin-top:18px">6️⃣ Alpha cutoff vs Beta cutoff (naam)</h4>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Naam</th><th>Kis node pe hota hai</th><th>Condition</th><th>Is trace mein</th></tr></thead>
            <tbody>
              <tr><td><strong>Alpha cutoff</strong></td><td>MIN node</td><td>MIN ki value v ≤ α (β gir ke α tak ya neeche aa gaya)</td><td>C pe (H pruned)</td></tr>
              <tr><td><strong>Beta cutoff</strong></td><td>MAX node</td><td>MAX ki value v ≥ β (α badh ke β tak ya upar chala gaya)</td><td>F pe (L4), J pe (L12)</td></tr>
            </tbody>
          </table>
        </div>
        <p>Yaad rakhne ka tareeka: cutoff ka naam us bound pe hai jo <em>cross</em> hua, aur wo hamesha <strong>opposite type</strong> ke node pe hota hai (α MAX ka hai, par alpha cutoff MIN node pe hota hai).</p>

        <h4 style="margin-top:18px">7️⃣ Move ordering: pruning kitni hogi, yeh order pe depend karta hai</h4>
        <p>Same leaves, alag order. Dono trees mein root value 7 hai, par pruning alag:</p>
        <div class="diagram-box">
          <svg viewBox="0 0 680 230" width="680" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
<text x="165" y="222" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">Bura order: 6 leaves dekhe, 0 prune</text>
<text x="515" y="222" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">Achha order: 4 leaves dekhe, 2 prune</text>
<line x1="340" y1="10" x2="340" y2="205" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4,4"/>
<g><line x1="165.0" y1="48.0" x2="61.7" y2="92.0" stroke="#64748b" stroke-width="2"/>
<line x1="61.7" y1="124.0" x2="35.8" y2="163.0" stroke="#64748b" stroke-width="2"/>
<line x1="61.7" y1="124.0" x2="87.5" y2="163.0" stroke="#64748b" stroke-width="2"/>
<line x1="165.0" y1="48.0" x2="165.0" y2="92.0" stroke="#64748b" stroke-width="2"/>
<line x1="165.0" y1="124.0" x2="139.2" y2="163.0" stroke="#64748b" stroke-width="2"/>
<line x1="165.0" y1="124.0" x2="190.8" y2="163.0" stroke="#64748b" stroke-width="2"/>
<line x1="165.0" y1="48.0" x2="268.3" y2="92.0" stroke="#64748b" stroke-width="2"/>
<line x1="268.3" y1="124.0" x2="242.5" y2="163.0" stroke="#64748b" stroke-width="2"/>
<line x1="268.3" y1="124.0" x2="294.2" y2="163.0" stroke="#64748b" stroke-width="2"/>
<rect x="20.8" y="163.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="35.8" y="183.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">4</text>
<rect x="72.5" y="163.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="87.5" y="183.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">3</text>
<polygon points="41.7,92.0 81.7,92.0 61.7,124.0" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
<text x="61.7" y="107.0" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e"></text>
<text x="84.7" y="110.0" font-size="13" font-weight="800" fill="#d97706">3</text>
<rect x="124.2" y="163.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="139.2" y="183.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">6</text>
<rect x="175.8" y="163.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="190.8" y="183.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">5</text>
<polygon points="145.0,92.0 185.0,92.0 165.0,124.0" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
<text x="165.0" y="107.0" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e"></text>
<text x="188.0" y="110.0" font-size="13" font-weight="800" fill="#d97706">5</text>
<rect x="227.5" y="163.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="242.5" y="183.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">8</text>
<rect x="279.2" y="163.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="294.2" y="183.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">7</text>
<polygon points="248.3,92.0 288.3,92.0 268.3,124.0" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
<text x="268.3" y="107.0" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e"></text>
<text x="291.3" y="110.0" font-size="13" font-weight="800" fill="#d97706">7</text>
<polygon points="165.0,16.0 145.0,48.0 185.0,48.0" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
<text x="165.0" y="44.0" text-anchor="middle" font-size="12" font-weight="800" fill="#312e81"></text>
<text x="188.0" y="38.0" font-size="13" font-weight="800" fill="#059669">7</text></g>
<g transform="translate(350,0)"><line x1="165.0" y1="48.0" x2="61.7" y2="92.0" stroke="#64748b" stroke-width="2"/>
<line x1="61.7" y1="124.0" x2="35.8" y2="163.0" stroke="#64748b" stroke-width="2"/>
<line x1="61.7" y1="124.0" x2="87.5" y2="163.0" stroke="#64748b" stroke-width="2"/>
<line x1="165.0" y1="48.0" x2="165.0" y2="92.0" stroke="#64748b" stroke-width="2"/>
<line x1="165.0" y1="124.0" x2="139.2" y2="163.0" stroke="#64748b" stroke-width="2"/>
<line x1="165.0" y1="124.0" x2="190.8" y2="163.0" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>
<line x1="171.9" y1="137.5" x2="183.9" y2="149.5" stroke="#dc2626" stroke-width="3"/>
<line x1="171.9" y1="149.5" x2="183.9" y2="137.5" stroke="#dc2626" stroke-width="3"/>
<line x1="165.0" y1="48.0" x2="268.3" y2="92.0" stroke="#64748b" stroke-width="2"/>
<line x1="268.3" y1="124.0" x2="242.5" y2="163.0" stroke="#64748b" stroke-width="2"/>
<line x1="268.3" y1="124.0" x2="294.2" y2="163.0" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>
<line x1="275.2" y1="137.5" x2="287.2" y2="149.5" stroke="#dc2626" stroke-width="3"/>
<line x1="275.2" y1="149.5" x2="287.2" y2="137.5" stroke="#dc2626" stroke-width="3"/>
<rect x="20.8" y="163.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="35.8" y="183.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">7</text>
<rect x="72.5" y="163.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="87.5" y="183.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">8</text>
<polygon points="41.7,92.0 81.7,92.0 61.7,124.0" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
<text x="61.7" y="107.0" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e"></text>
<text x="84.7" y="110.0" font-size="13" font-weight="800" fill="#d97706">7</text>
<rect x="124.2" y="163.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="139.2" y="183.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">5</text>
<rect x="175.8" y="163.0" width="30" height="30" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,3"/>
<text x="190.8" y="183.0" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">6</text>
<polygon points="145.0,92.0 185.0,92.0 165.0,124.0" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
<text x="165.0" y="107.0" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e"></text>
<text x="188.0" y="110.0" font-size="13" font-weight="800" fill="#d97706">≤5</text>
<rect x="227.5" y="163.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="242.5" y="183.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">3</text>
<rect x="279.2" y="163.0" width="30" height="30" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,3"/>
<text x="294.2" y="183.0" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">4</text>
<polygon points="248.3,92.0 288.3,92.0 268.3,124.0" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
<text x="268.3" y="107.0" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e"></text>
<text x="291.3" y="110.0" font-size="13" font-weight="800" fill="#d97706">≤3</text>
<polygon points="165.0,16.0 145.0,48.0 185.0,48.0" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
<text x="165.0" y="44.0" text-anchor="middle" font-size="12" font-weight="800" fill="#312e81"></text>
<text x="188.0" y="38.0" font-size="13" font-weight="800" fill="#059669">7</text></g>
</svg>
          <div class="diagram-caption">Left: MIN children badhte order mein (3, 5, 7) — har naya MIN node pichhle α se bada nikalta hai, kuch prune nahi hota. Right: sabse achha MIN child (7) pehle — α = 7 jaldi ban gaya, baaki MIN nodes ka pehla leaf hi ≤ 7 nikla → prune.</div>
        </div>
        <div class="walkthrough-card">
          <h4>📖 Dono trace karo</h4>
          <div class="walkthrough-step"><strong>Bura order [4, 3], [6, 5], [8, 7]:</strong> MIN1 = 3 → α = 3. MIN2: 6 (6 ≤ 3? No), 5 (No) → 5, α = 5. MIN3: 8, 7 → 7, α = 7. <strong>6/6 leaves</strong> dekhe.</div>
          <div class="walkthrough-step"><strong>Achha order [7, 8], [5, 6], [3, 4]:</strong> MIN1 = 7 → α = 7. MIN2: pehla leaf 5 → β = 5 ≤ 7 → <strong>6 prune</strong>. MIN3: 3 ≤ 7 → <strong>4 prune</strong>. <strong>4/6 leaves</strong> dekhe.</div>
          <div class="walkthrough-step"><strong>Perfect ordering kya hai?</strong> MAX node pe uska best (sabse bada) child pehle, MIN node pe uska best (sabse chhota) child pehle. Isse α jaldi bada aur β jaldi chhota hota hai → α ≥ β jaldi.</div>
        </div>
        <div class="grid-2">
          <div class="mini-card">
            <h4>📊 Complexity</h4>
            <ul>
              <li><strong>Worst case</strong> (bura order): koi pruning nahi → <span class="formula-pill">O(b<sup>m</sup>)</span>, minimax jitna.</li>
              <li><strong>Best case</strong> (perfect order): <span class="formula-pill">O(b<sup>m/2</sup>)</span>. Exact leaves = <code>b<sup>⌈m/2⌉</sup> + b<sup>⌊m/2⌋</sup> − 1</code>.</li>
              <li><strong>Space:</strong> O(b·m) — minimax jaisa hi (DFS).</li>
              <li><span class="badge warn">OPTIONAL</span> Random order pe average lagbhag O(b<sup>3m/4</sup>).</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>🚀 Iska matlab kya hai?</h4>
            <p>b<sup>m/2</sup> = (√b)<sup>m</sup> → <strong>effective branching factor √b</strong>. Same time mein depth <strong>double</strong> kar sakte ho.</p>
            <p>Example: b = 35, m = 10: minimax ≈ 35<sup>10</sup> ≈ 2.8 × 10<sup>15</sup> leaves; perfect α-β ≈ 35<sup>5</sup> ≈ 5.3 × 10<sup>7</sup>.</p>
            <p>Formula check: b = 2, m = 2 → 2 + 2 − 1 = 3; b = 3, m = 2 → 3 + 3 − 1 = 5; b = 2, m = 3 → 4 + 2 − 1 = 5.</p>
          </div>
        </div>

        <h4 style="margin-top:18px">⚠️ Common mistakes</h4>
        <ul>
          <li><strong>α/β ko upar bhejna.</strong> Upar sirf value jaati hai; α/β sirf neeche.</li>
          <li><strong>MIN node pe α update karna</strong> ya MAX node pe β. Galat — MAX → α, MIN → β.</li>
          <li><strong>Equality bhoolna</strong> (α = β pe bhi prune).</li>
          <li><strong>Node ki value aur α/β ko same samajhna</strong> (step 13 dekho).</li>
          <li><strong>Sochna ki α-β answer badal sakta hai.</strong> Root value hamesha minimax jitni; chosen move bhi minimax-optimal.</li>
          <li><strong>Right-to-left chalna</strong> jab question left-to-right bole (default left-to-right hi hota hai).</li>
          <li><strong>Last child ke baad "prune" ginna.</strong> Agar α ≥ β kisi node ke <em>last</em> child ke baad true hua, toh kaatne ko kuch bacha hi nahi — pruned count mein kuch nahi judta (5.4 ke Problem 1 mein D pe yahi hota hai).</li>
        </ul>
        <p><strong>🎯 Takeaway:</strong> α (MAX ka floor, −∞ se) aur β (MIN ka ceiling, +∞ se) neeche jaate hain, values upar; MAX pe α, MIN pe β update; α ≥ β hote hi baaki children skip. Answer minimax jaisa, kaam order pe depend: best O(b<sup>m/2</sup>), worst O(b<sup>m</sup>).</p>
      `,
      trap: `<strong>Equality pe prune hota hai</strong> (α ≥ β, sirf α &gt; β nahi). Trace mein J pe α = β = 8 hote hi L12 cut hua. Aur yaad rakho: <strong>α-β kabhi root ki minimax value nahi badalta</strong> — sirf kitne nodes dekhe, wo badalta hai.`
    },
    // =====================================================================
    {
      title: '5.4 Practice & GATE Patterns: Pruned Leaves, Ranges of x, Leaf Counts (L25)',
      lec: 'Lecture 25',
      beginner: `<strong>🌱 Zero-to-Hero (Ab exam mode):</strong> Concept clear hai, ab GATE ke question types. Achhi baat: har type same procedure se solve hota hai — left-to-right DFS, (α, β) neeche le jao, value upar laao, har update ke baad α ≥ β check. Bas question alag cheez poochta hai: kaunse leaves bache, kis range mein prune hoga, ya kitne leaves dekhe.`,
      hinglish: `<strong>GATE ke 4 patterns:</strong> (A) "Kaunse leaves kabhi evaluate nahi hue?" (B) "x ki kis range ke liye yeh branch prune hogi?" (GATE DA 2025 Q.43) (C) "Minimum / maximum kitne leaves evaluate honge?" (D) Minimax value ya best move (GATE DA 2026 Q.30, 5.2 mein solve kiya). Neeche har pattern ka method aur worked problems hain.`,
      html: `
        <div class="table-wrap">
          <table>
            <thead><tr><th>Pattern</th><th>Kya poochte hain</th><th>Method</th></tr></thead>
            <tbody>
              <tr><td><strong>A</strong></td><td>Kaunse leaves / nodes kabhi evaluate nahi hue</td><td>Poora α-β trace, table banao, pruned edges mark karo. Pruned edge ke neeche ka <em>poora</em> subtree count karo</td></tr>
              <tr><td><strong>B</strong></td><td>x ki range jisme branch prune ho</td><td>Target edge tak trace karo, α ≥ β ko x ki inequality banao, solve karo (closed bracket)</td></tr>
              <tr><td><strong>C</strong></td><td>Min / max leaves evaluated</td><td>Max = saare b<sup>m</sup> (bura order). Min = b<sup>⌈m/2⌉</sup> + b<sup>⌊m/2⌋</sup> − 1 (perfect order)</td></tr>
              <tr><td><strong>D</strong></td><td>Root value / best move</td><td>Plain minimax (pruning ki zaroorat nahi), "move" pucha ho toh edge label do</td></tr>
            </tbody>
          </table>
        </div>

        <h4 style="margin-top:18px">Pattern A — Problem 1: Kaunse leaves evaluate nahi honge? (depth 2)</h4>
        <div class="diagram-box">
          <svg viewBox="0 0 680 256" width="680" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
<text x="8" y="40" font-size="11" font-weight="700" fill="#4f46e5">MAX</text>
<text x="8" y="124" font-size="11" font-weight="700" fill="#d97706">MIN</text>
<text x="8" y="208" font-size="11" font-weight="700" fill="#64748b">Leaves</text>
<line x1="365.0" y1="50.0" x2="161.7" y2="106.0" stroke="#64748b" stroke-width="2"/>
<line x1="161.7" y1="138.0" x2="93.9" y2="189.0" stroke="#64748b" stroke-width="2"/>
<line x1="161.7" y1="138.0" x2="161.7" y2="189.0" stroke="#64748b" stroke-width="2"/>
<line x1="161.7" y1="138.0" x2="229.4" y2="189.0" stroke="#64748b" stroke-width="2"/>
<line x1="365.0" y1="50.0" x2="365.0" y2="106.0" stroke="#64748b" stroke-width="2"/>
<line x1="365.0" y1="138.0" x2="297.2" y2="189.0" stroke="#64748b" stroke-width="2"/>
<line x1="365.0" y1="138.0" x2="365.0" y2="189.0" stroke="#64748b" stroke-width="2"/>
<line x1="365.0" y1="138.0" x2="432.8" y2="189.0" stroke="#64748b" stroke-width="2"/>
<line x1="365.0" y1="50.0" x2="568.3" y2="106.0" stroke="#64748b" stroke-width="2"/>
<line x1="568.3" y1="138.0" x2="500.6" y2="189.0" stroke="#64748b" stroke-width="2"/>
<line x1="568.3" y1="138.0" x2="568.3" y2="189.0" stroke="#64748b" stroke-width="2"/>
<line x1="568.3" y1="138.0" x2="636.1" y2="189.0" stroke="#64748b" stroke-width="2"/>
<rect x="78.9" y="189.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="93.9" y="209.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">3</text>
<rect x="146.7" y="189.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="161.7" y="209.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">12</text>
<rect x="214.4" y="189.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="229.4" y="209.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">8</text>
<polygon points="141.7,106.0 181.7,106.0 161.7,138.0" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
<text x="161.7" y="121.0" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">B</text>
<rect x="282.2" y="189.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="297.2" y="209.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">2</text>
<rect x="350.0" y="189.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="365.0" y="209.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">4</text>
<rect x="417.8" y="189.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="432.8" y="209.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">6</text>
<polygon points="345.0,106.0 385.0,106.0 365.0,138.0" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
<text x="365.0" y="121.0" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">C</text>
<rect x="485.6" y="189.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="500.6" y="209.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">14</text>
<rect x="553.3" y="189.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="568.3" y="209.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">5</text>
<rect x="621.1" y="189.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="636.1" y="209.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">2</text>
<polygon points="548.3,106.0 588.3,106.0 568.3,138.0" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
<text x="568.3" y="121.0" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">D</text>
<polygon points="365.0,18.0 345.0,50.0 385.0,50.0" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
<text x="365.0" y="46.0" text-anchor="middle" font-size="12" font-weight="800" fill="#312e81">A</text>
<text x="93.9" y="232.0" text-anchor="middle" font-size="10" fill="#64748b">L1</text>
<text x="161.7" y="232.0" text-anchor="middle" font-size="10" fill="#64748b">L2</text>
<text x="229.4" y="232.0" text-anchor="middle" font-size="10" fill="#64748b">L3</text>
<text x="297.2" y="232.0" text-anchor="middle" font-size="10" fill="#64748b">L4</text>
<text x="365.0" y="232.0" text-anchor="middle" font-size="10" fill="#64748b">L5</text>
<text x="432.8" y="232.0" text-anchor="middle" font-size="10" fill="#64748b">L6</text>
<text x="500.6" y="232.0" text-anchor="middle" font-size="10" fill="#64748b">L7</text>
<text x="568.3" y="232.0" text-anchor="middle" font-size="10" fill="#64748b">L8</text>
<text x="636.1" y="232.0" text-anchor="middle" font-size="10" fill="#64748b">L9</text>
</svg>
          <div class="diagram-caption">Root A (MAX), teen MIN children B, C, D, har ek ke 3 leaves. Left-to-right α-β lagao.</div>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Step</th><th>Node</th><th>α (alpha)</th><th>β (beta)</th><th>Kya hua</th><th>Pruned?</th></tr></thead>
            <tbody>
              <tr><td>1</td><td>B ← L1 = 3</td><td>−∞</td><td>3</td><td>v = 3</td><td>No</td></tr>
              <tr><td>2</td><td>B ← L2 = 12</td><td>−∞</td><td>3</td><td>v = min(3, 12) = 3</td><td>No</td></tr>
              <tr><td>3</td><td>B ← L3 = 8</td><td>−∞</td><td>3</td><td>v = 3. B returns 3</td><td>No</td></tr>
              <tr><td>4</td><td>A ← B = 3</td><td>3</td><td>+∞</td><td>α = 3</td><td>—</td></tr>
              <tr><td>5</td><td>C ← L4 = 2</td><td>3</td><td>2</td><td>v = 2; <strong>3 ≥ 2 ✔</strong></td><td class="t-false"><strong>L5, L6 pruned</strong></td></tr>
              <tr><td>6</td><td>A ← C = 2</td><td>3</td><td>+∞</td><td>v = max(3, 2) = 3</td><td>—</td></tr>
              <tr><td>7</td><td>D ← L7 = 14</td><td>3</td><td>14</td><td>3 ≥ 14? No</td><td>No</td></tr>
              <tr><td>8</td><td>D ← L8 = 5</td><td>3</td><td>5</td><td>3 ≥ 5? No</td><td>No</td></tr>
              <tr><td>9</td><td>D ← L9 = 2</td><td>3</td><td>2</td><td>3 ≥ 2 ✔ — par D ke paas aur children hain hi nahi</td><td>Kuch nahi bacha</td></tr>
              <tr><td>10</td><td>A ← D = 2</td><td>3</td><td>+∞</td><td>v = max(3, 2) = 3. <strong>Root = 3</strong></td><td>—</td></tr>
            </tbody>
          </table>
        </div>
        <div class="diagram-box">
          <svg viewBox="0 0 680 256" width="680" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
<text x="8" y="40" font-size="11" font-weight="700" fill="#4f46e5">MAX</text>
<text x="8" y="124" font-size="11" font-weight="700" fill="#d97706">MIN</text>
<text x="8" y="208" font-size="11" font-weight="700" fill="#64748b">Leaves</text>
<line x1="365.0" y1="50.0" x2="161.7" y2="106.0" stroke="#059669" stroke-width="4"/>
<line x1="161.7" y1="138.0" x2="93.9" y2="189.0" stroke="#64748b" stroke-width="2"/>
<line x1="161.7" y1="138.0" x2="161.7" y2="189.0" stroke="#64748b" stroke-width="2"/>
<line x1="161.7" y1="138.0" x2="229.4" y2="189.0" stroke="#64748b" stroke-width="2"/>
<line x1="365.0" y1="50.0" x2="365.0" y2="106.0" stroke="#64748b" stroke-width="2"/>
<line x1="365.0" y1="138.0" x2="297.2" y2="189.0" stroke="#64748b" stroke-width="2"/>
<line x1="365.0" y1="138.0" x2="365.0" y2="189.0" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>
<line x1="359.0" y1="157.5" x2="371.0" y2="169.5" stroke="#dc2626" stroke-width="3"/>
<line x1="359.0" y1="169.5" x2="371.0" y2="157.5" stroke="#dc2626" stroke-width="3"/>
<line x1="365.0" y1="138.0" x2="432.8" y2="189.0" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>
<line x1="392.9" y1="157.5" x2="404.9" y2="169.5" stroke="#dc2626" stroke-width="3"/>
<line x1="392.9" y1="169.5" x2="404.9" y2="157.5" stroke="#dc2626" stroke-width="3"/>
<line x1="365.0" y1="50.0" x2="568.3" y2="106.0" stroke="#64748b" stroke-width="2"/>
<line x1="568.3" y1="138.0" x2="500.6" y2="189.0" stroke="#64748b" stroke-width="2"/>
<line x1="568.3" y1="138.0" x2="568.3" y2="189.0" stroke="#64748b" stroke-width="2"/>
<line x1="568.3" y1="138.0" x2="636.1" y2="189.0" stroke="#64748b" stroke-width="2"/>
<rect x="78.9" y="189.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="93.9" y="209.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">3</text>
<rect x="146.7" y="189.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="161.7" y="209.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">12</text>
<rect x="214.4" y="189.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="229.4" y="209.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">8</text>
<polygon points="141.7,106.0 181.7,106.0 161.7,138.0" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
<text x="161.7" y="121.0" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">B</text>
<text x="184.7" y="124.0" font-size="13" font-weight="800" fill="#d97706">3</text>
<rect x="282.2" y="189.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="297.2" y="209.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">2</text>
<rect x="350.0" y="189.0" width="30" height="30" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,3"/>
<text x="365.0" y="209.0" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">4</text>
<rect x="417.8" y="189.0" width="30" height="30" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,3"/>
<text x="432.8" y="209.0" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">6</text>
<polygon points="345.0,106.0 385.0,106.0 365.0,138.0" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
<text x="365.0" y="121.0" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">C</text>
<text x="388.0" y="124.0" font-size="13" font-weight="800" fill="#d97706">≤2</text>
<rect x="485.6" y="189.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="500.6" y="209.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">14</text>
<rect x="553.3" y="189.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="568.3" y="209.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">5</text>
<rect x="621.1" y="189.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="636.1" y="209.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">2</text>
<polygon points="548.3,106.0 588.3,106.0 568.3,138.0" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
<text x="568.3" y="121.0" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">D</text>
<text x="591.3" y="124.0" font-size="13" font-weight="800" fill="#d97706">2</text>
<polygon points="365.0,18.0 345.0,50.0 385.0,50.0" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
<text x="365.0" y="46.0" text-anchor="middle" font-size="12" font-weight="800" fill="#312e81">A</text>
<text x="388.0" y="40.0" font-size="13" font-weight="800" fill="#059669">3</text>
<text x="93.9" y="232.0" text-anchor="middle" font-size="10" fill="#64748b">L1</text>
<text x="161.7" y="232.0" text-anchor="middle" font-size="10" fill="#64748b">L2</text>
<text x="229.4" y="232.0" text-anchor="middle" font-size="10" fill="#64748b">L3</text>
<text x="297.2" y="232.0" text-anchor="middle" font-size="10" fill="#64748b">L4</text>
<text x="365.0" y="232.0" text-anchor="middle" font-size="10" fill="#64748b">L5</text>
<text x="432.8" y="232.0" text-anchor="middle" font-size="10" fill="#64748b">L6</text>
<text x="500.6" y="232.0" text-anchor="middle" font-size="10" fill="#64748b">L7</text>
<text x="568.3" y="232.0" text-anchor="middle" font-size="10" fill="#64748b">L8</text>
<text x="636.1" y="232.0" text-anchor="middle" font-size="10" fill="#64748b">L9</text>
</svg>
          <div class="diagram-caption">Answer: <strong>L5 (4) aur L6 (6)</strong> kabhi evaluate nahi hue. 9 mein se 7 leaves dekhe. Root = 3, best move B.</div>
        </div>
        <p><strong>Trap:</strong> D mein 14 aur 5 dekh ke log sochte hain "D bhi prune hoga". Nahi — D ka koi bhi leaf jab tak ≤ 3 na ho, prune nahi hota; aur jab 2 aaya tab tak saare leaves dekh liye gaye the. <strong>Order matter karta hai:</strong> agar D ke leaves [2, 14, 5] hote toh 14 aur 5 prune ho jaate.</p>

        <h4 style="margin-top:18px">Pattern B — Range of x: method</h4>
        <div class="walkthrough-card">
          <h4>📜 Step-by-step method</h4>
          <div class="walkthrough-step"><strong>1.</strong> Target edge (jise prune karna hai) se pehle ka sab kuch normal α-β se solve karo. Agar variable pehle aata hai toh expression mein rakho (e.g. min(5, y)).</div>
          <div class="walkthrough-step"><strong>2.</strong> Jis node ka child prune hona hai, us tak pahunchne pe uska (α, β) likho.</div>
          <div class="walkthrough-step"><strong>3.</strong> Target se pehle wale children ke baad us node ki running value v likho (x ke terms mein), aur uska α (MAX node) ya β (MIN node) update karo.</div>
          <div class="walkthrough-step"><strong>4.</strong> Condition <span class="formula-pill">α ≥ β</span> ko inequality mein likho aur x ke liye solve karo.</div>
          <div class="walkthrough-step"><strong>5. Brackets:</strong> boundary pe α = β hota hai, aur equality pe bhi prune hota hai → finite end pe <strong>closed bracket</strong> <code>[ ]</code>. ∞ wala end hamesha open <code>( )</code>, kyunki ∞ koi number nahi.</div>
          <div class="walkthrough-step"><strong>6. Sanity check:</strong> range ke andar ka ek value, bahar ka ek value, aur boundary — teeno pe jaldi se trace karke confirm karo.</div>
        </div>

        <h4 style="margin-top:18px">Problem 2: GATE DA 2025 Q.43 (2 marks, MCQ) — solved</h4>
        <div class="walkthrough-card">
          <h4>🏆 Question (own words)</h4>
          <div class="walkthrough-step">Do game trees. Pehla level MAX, doosra MIN; square = terminal utility. <strong>Tree-1:</strong> root A (MAX) ka left child leaf 2, right child B (MIN) jiske leaves x aur 1. <strong>Tree-2:</strong> root C (MAX), children D (MIN: leaves 5, y) aur E (MIN: left leaf 2, right child ek subtree). x aur y ki kis range ke liye B ka right child aur E ka right child α-β se prune honge?<br/>
          (A) x ∈ [1, ∞), y ∈ (−∞, 2] &nbsp; (B) x ∈ (−∞, 2], y ∈ (−∞, 5] &nbsp; (C) x ∈ (−∞, 2], y ∈ [2, ∞) &nbsp; (D) x ∈ [1, ∞), y ∈ (−∞, 5]</div>
          <div class="diagram-box">
            <svg viewBox="0 0 680 250" width="680" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
<text x="130" y="244" text-anchor="middle" font-size="12" font-weight="700" fill="#64748b">Tree-1</text>
<text x="490" y="244" text-anchor="middle" font-size="12" font-weight="700" fill="#64748b">Tree-2</text>
<line x1="285" y1="10" x2="285" y2="225" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4,4"/>
<g><line x1="110.0" y1="48.0" x2="50.0" y2="99.0" stroke="#64748b" stroke-width="2"/>
<line x1="110.0" y1="48.0" x2="170.0" y2="100.0" stroke="#64748b" stroke-width="2"/>
<line x1="170.0" y1="132.0" x2="130.0" y2="179.0" stroke="#64748b" stroke-width="2"/>
<line x1="170.0" y1="132.0" x2="210.0" y2="179.0" stroke="#334155" stroke-width="2" stroke-dasharray="3,4"/>
<rect x="35.0" y="99.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="50.0" y="119.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">2</text>
<rect x="115.0" y="179.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="130.0" y="199.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">x</text>
<rect x="195.0" y="179.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="210.0" y="199.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">1</text>
<polygon points="150.0,100.0 190.0,100.0 170.0,132.0" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
<text x="170.0" y="115.0" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">B</text>
<polygon points="110.0,16.0 90.0,48.0 130.0,48.0" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
<text x="110.0" y="44.0" text-anchor="middle" font-size="12" font-weight="800" fill="#312e81">A</text></g>
<g transform="translate(300,0)"><line x1="190.0" y1="48.0" x2="100.0" y2="100.0" stroke="#64748b" stroke-width="2"/>
<line x1="100.0" y1="132.0" x2="55.0" y2="179.0" stroke="#64748b" stroke-width="2"/>
<line x1="100.0" y1="132.0" x2="145.0" y2="179.0" stroke="#64748b" stroke-width="2"/>
<line x1="190.0" y1="48.0" x2="280.0" y2="100.0" stroke="#64748b" stroke-width="2"/>
<line x1="280.0" y1="132.0" x2="235.0" y2="179.0" stroke="#64748b" stroke-width="2"/>
<line x1="280.0" y1="132.0" x2="325.0" y2="179.0" stroke="#334155" stroke-width="2" stroke-dasharray="3,4"/>
<rect x="40.0" y="179.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="55.0" y="199.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">5</text>
<rect x="130.0" y="179.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="145.0" y="199.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">y</text>
<polygon points="80.0,100.0 120.0,100.0 100.0,132.0" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
<text x="100.0" y="115.0" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">D</text>
<rect x="220.0" y="179.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="235.0" y="199.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">2</text>
<polygon points="325.0,179.0 307.0,209.0 343.0,209.0" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/>
<text x="325.0" y="205.0" text-anchor="middle" font-size="10" fill="#64748b"></text>
<polygon points="260.0,100.0 300.0,100.0 280.0,132.0" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
<text x="280.0" y="115.0" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">E</text>
<polygon points="190.0,16.0 170.0,48.0 210.0,48.0" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
<text x="190.0" y="44.0" text-anchor="middle" font-size="12" font-weight="800" fill="#312e81">C</text></g>
</svg>
            <div class="diagram-caption">GATE DA 2025 Q.43: dotted edges = woh branches jinke prune hone ki condition poochi hai. Tree-2 mein E ka right child ek poora subtree (triangle) hai.</div>
          </div>
          <div class="walkthrough-step"><strong>Tree-1:</strong><br/>
            • A (MAX) pe α = −∞, β = +∞. Left child leaf 2 → v = 2, <strong>α = 2</strong>.<br/>
            • B (MIN) ko milta hai (α = 2, β = +∞). Pehla leaf x → v = x, <strong>β = x</strong>.<br/>
            • Prune condition: α ≥ β ⇒ <strong>2 ≥ x</strong> ⇒ x ≤ 2 ⇒ <strong>x ∈ (−∞, 2]</strong>.<br/>
            • Check: x = 2 → α = β = 2 → prune ✔ (closed bracket). x = 2.5 → β = 2.5 &gt; 2 → B ko leaf 1 dekhna padega ✘. x = −5 → prune ✔.<br/>
            • <em>Leaf 1 ki value (1) ka koi role nahi</em> — wo toh prune hone wala leaf hai. Options (A), (D) mein "[1, ∞)" isi galti ka jaal hai.</div>
          <div class="walkthrough-step"><strong>Tree-2:</strong><br/>
            • D (MIN) ko (α = −∞, β = +∞). Leaf 5 → β = 5; −∞ ≥ 5? No. Leaf y → v = min(5, y). D ke andar koi prune nahi. <strong>D = min(5, y)</strong>.<br/>
            • C (MAX) pe <strong>α = min(5, y)</strong>.<br/>
            • E (MIN) ko (α = min(5, y), β = +∞). Leaf 2 → v = 2, <strong>β = 2</strong>.<br/>
            • Prune condition: α ≥ β ⇒ <strong>min(5, y) ≥ 2</strong>.<br/>
            • Cases: y ≥ 5 → min = 5 ≥ 2 ✔. 2 ≤ y &lt; 5 → min = y ≥ 2 ✔. y &lt; 2 → min = y &lt; 2 ✘.<br/>
            • Toh <strong>y ≥ 2 ⇒ y ∈ [2, ∞)</strong>. Check: y = 2 → α = 2 = β → prune ✔. y = 1 → α = 1 &lt; 2 → E ka right subtree dekhna padega ✘.</div>
          <div class="walkthrough-step"><strong>Answer: (C)</strong> — x ∈ (−∞, 2] aur y ∈ [2, ∞). Note: option (B) mein y ∈ (−∞, 5] ulta direction hai — y chhota hone pe α chhota hota hai aur pruning <em>kam</em> hoti hai.</div>
        </div>

        <h4 style="margin-top:18px">Problem 3: Range of x in a depth-3 tree</h4>
        <div class="diagram-box">
          <svg viewBox="0 0 680 314" width="680" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
<text x="8" y="40" font-size="11" font-weight="700" fill="#4f46e5">MAX</text>
<text x="8" y="120" font-size="11" font-weight="700" fill="#d97706">MIN</text>
<text x="8" y="200" font-size="11" font-weight="700" fill="#4f46e5">MAX</text>
<text x="8" y="280" font-size="11" font-weight="700" fill="#64748b">Leaves</text>
<line x1="314.2" y1="50.0" x2="161.7" y2="102.0" stroke="#64748b" stroke-width="2"/>
<line x1="161.7" y1="134.0" x2="110.8" y2="181.0" stroke="#64748b" stroke-width="2"/>
<line x1="161.7" y1="134.0" x2="212.5" y2="181.0" stroke="#64748b" stroke-width="2"/>
<line x1="314.2" y1="50.0" x2="466.7" y2="102.0" stroke="#64748b" stroke-width="2"/>
<line x1="466.7" y1="134.0" x2="365.0" y2="178.0" stroke="#64748b" stroke-width="2"/>
<line x1="365.0" y1="210.0" x2="314.2" y2="261.0" stroke="#64748b" stroke-width="2"/>
<line x1="365.0" y1="210.0" x2="415.8" y2="261.0" stroke="#64748b" stroke-width="2"/>
<line x1="466.7" y1="134.0" x2="568.3" y2="178.0" stroke="#334155" stroke-width="2" stroke-dasharray="3,4"/>
<line x1="568.3" y1="210.0" x2="517.5" y2="261.0" stroke="#64748b" stroke-width="2"/>
<line x1="568.3" y1="210.0" x2="619.2" y2="261.0" stroke="#64748b" stroke-width="2"/>
<rect x="95.8" y="181.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="110.8" y="201.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">6</text>
<rect x="197.5" y="181.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="212.5" y="201.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">9</text>
<polygon points="141.7,102.0 181.7,102.0 161.7,134.0" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
<text x="161.7" y="117.0" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">B</text>
<rect x="299.2" y="261.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="314.2" y="281.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">4</text>
<rect x="400.8" y="261.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="415.8" y="281.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">x</text>
<polygon points="365.0,178.0 345.0,210.0 385.0,210.0" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
<text x="365.0" y="206.0" text-anchor="middle" font-size="12" font-weight="800" fill="#312e81">D</text>
<rect x="502.5" y="261.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="517.5" y="281.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">1</text>
<rect x="604.2" y="261.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="619.2" y="281.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">10</text>
<polygon points="568.3,178.0 548.3,210.0 588.3,210.0" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
<text x="568.3" y="206.0" text-anchor="middle" font-size="12" font-weight="800" fill="#312e81">E</text>
<polygon points="446.7,102.0 486.7,102.0 466.7,134.0" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
<text x="466.7" y="117.0" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">C</text>
<polygon points="314.2,18.0 294.2,50.0 334.2,50.0" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
<text x="314.2" y="46.0" text-anchor="middle" font-size="12" font-weight="800" fill="#312e81">A</text>
</svg>
          <div class="diagram-caption">Root A (MAX). B (MIN) ke leaves 6, 9. C (MIN) ke children D (MAX: leaves 4, x) aur E (MAX: leaves 1, 10). x ki kis range ke liye C → E wala edge (dotted) prune hoga?</div>
        </div>
        <div class="walkthrough-card">
          <h4>📖 Solution</h4>
          <div class="walkthrough-step"><strong>1.</strong> B = min(6, 9) = 6 → A pe <strong>α = 6</strong>.</div>
          <div class="walkthrough-step"><strong>2.</strong> C (MIN) ko (α = 6, β = +∞). D (MAX) ko bhi (α = 6, β = +∞). D ke andar β = +∞ hai, toh D ke andar prune possible hi nahi. D = <strong>max(4, x)</strong>.</div>
          <div class="walkthrough-step"><strong>3.</strong> C pe v = max(4, x), <strong>β = max(4, x)</strong>.</div>
          <div class="walkthrough-step"><strong>4.</strong> E prune hoga agar α ≥ β ⇒ <strong>6 ≥ max(4, x)</strong>. 6 ≥ 4 hamesha true, toh bas <strong>x ≤ 6</strong> chahiye.</div>
          <div class="walkthrough-step"><strong>Answer: x ∈ (−∞, 6].</strong> Check: x = 6 → β = 6 = α → prune ✔. x = 7 → β = 7 &gt; 6 → E explore hoga ✘. x = −3 → D = 4, β = 4 ≤ 6 → prune ✔.</div>
          <div class="walkthrough-step"><strong>Common wrong answers:</strong> "x ≤ 4" (max(4, x) bhool gaye) ya "[4, 6]" (socha x ko 4 se bada hona chahiye — nahi, x &lt; 4 pe D = 4 aur tab bhi prune hota hai).</div>
        </div>

        <div class="mini-card">
          <h4>🔁 Problem 3b (quick): root MIN ho toh?</h4>
          <p>Root MIN, left child leaf 10, right child MAX node jiske leaves (x, 4). Kab leaf 4 prune hoga?<br/>
          Root MIN pe leaf 10 → <strong>β = 10</strong>. MAX child ko (α = −∞, β = 10); pehla leaf x → <strong>α = x</strong>. Prune: α ≥ β ⇒ <strong>x ≥ 10</strong> ⇒ <strong>x ∈ [10, ∞)</strong>. Check: x = 10 prune ✔, x = 9 → leaf 4 dekhna padega ✘. (Yahan beta cutoff hai, kyunki MAX node pe hua.)</p>
        </div>

        <h4 style="margin-top:18px">Pattern C — Problem 4: Minimum aur maximum leaves (b = 2, m = 3)</h4>
        <p><strong>Question:</strong> Complete binary game tree (MAX → MIN → MAX → leaves), 8 leaves. Left-to-right α-β mein (a) maximum aur (b) minimum kitne leaves evaluate ho sakte hain (leaves ki values hum choose kar sakte hain)?</p>
        <div class="walkthrough-card">
          <h4>📖 Solution</h4>
          <div class="walkthrough-step"><strong>(a) Maximum = 8</strong> (= 2<sup>3</sup>, saare leaves). Aisa order possible hai jismein ek bhi cut nahi hota, e.g. leaves <code>1, 3, 2, 4, 5, 7, 6, 8</code>: D = max(1, 3) = 3 → B pe β = 3; E ko (−∞, 3): leaf 2 → α = 2 &lt; 3, leaf 4 → α = 4 ≥ 3 par yeh E ka last child tha, kuch kaatne ko nahi bacha; B = 3, A pe α = 3. C: F ko (3, +∞): 5, 7 → F = 7, C pe β = 7; G ko (3, 7): leaf 6 → α = 6 &lt; 7, leaf 8 last child. Saare 8 leaves evaluate hue, root = 7.</div>
          <div class="walkthrough-step"><strong>(b) Minimum = 2<sup>⌈3/2⌉</sup> + 2<sup>⌊3/2⌋</sup> − 1 = 2<sup>2</sup> + 2<sup>1</sup> − 1 = 5.</strong> Ek perfectly ordered tree neeche hai (leaves 5, 3, 7, 1, 4, 2, 6, 9):</div>
          <div class="walkthrough-step">• D (MAX) ← 5, 3 → D = 5 (dono dekhne padte hain, kyunki β = +∞). B (MIN) pe β = 5.<br/>
            • E (MAX) ko (α = −∞, β = 5). Leaf 7 → α = 7 ≥ 5 → <strong>L4 prune</strong> (beta cutoff). B = 5 → A pe α = 5.<br/>
            • C (MIN) ko (α = 5, β = +∞). F (MAX) ← 4, 2 → F = 4 (F ke andar β = +∞, toh dono dekhne pade). C pe β = 4; 5 ≥ 4 → <strong>G poora prune</strong> (L7, L8) (alpha cutoff).<br/>
            • Evaluated: L1, L2, L3, L5, L6 = <strong>5 leaves</strong>. Root = 5.</div>
        </div>
        <div class="diagram-box">
          <svg viewBox="0 0 680 328" width="680" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
<text x="8" y="40" font-size="11" font-weight="700" fill="#4f46e5">MAX</text>
<text x="8" y="120" font-size="11" font-weight="700" fill="#d97706">MIN</text>
<text x="8" y="200" font-size="11" font-weight="700" fill="#4f46e5">MAX</text>
<text x="8" y="280" font-size="11" font-weight="700" fill="#64748b">Leaves</text>
<line x1="365.0" y1="50.0" x2="212.5" y2="102.0" stroke="#059669" stroke-width="4"/>
<line x1="212.5" y1="134.0" x2="136.2" y2="178.0" stroke="#64748b" stroke-width="2"/>
<line x1="136.2" y1="210.0" x2="98.1" y2="261.0" stroke="#64748b" stroke-width="2"/>
<line x1="136.2" y1="210.0" x2="174.4" y2="261.0" stroke="#64748b" stroke-width="2"/>
<line x1="212.5" y1="134.0" x2="288.8" y2="178.0" stroke="#64748b" stroke-width="2"/>
<line x1="288.8" y1="210.0" x2="250.6" y2="261.0" stroke="#64748b" stroke-width="2"/>
<line x1="288.8" y1="210.0" x2="326.9" y2="261.0" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>
<line x1="301.8" y1="229.5" x2="313.8" y2="241.5" stroke="#dc2626" stroke-width="3"/>
<line x1="301.8" y1="241.5" x2="313.8" y2="229.5" stroke="#dc2626" stroke-width="3"/>
<line x1="365.0" y1="50.0" x2="517.5" y2="102.0" stroke="#64748b" stroke-width="2"/>
<line x1="517.5" y1="134.0" x2="441.2" y2="178.0" stroke="#64748b" stroke-width="2"/>
<line x1="441.2" y1="210.0" x2="403.1" y2="261.0" stroke="#64748b" stroke-width="2"/>
<line x1="441.2" y1="210.0" x2="479.4" y2="261.0" stroke="#64748b" stroke-width="2"/>
<line x1="517.5" y1="134.0" x2="593.8" y2="178.0" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>
<line x1="549.6" y1="150.0" x2="561.6" y2="162.0" stroke="#dc2626" stroke-width="3"/>
<line x1="549.6" y1="162.0" x2="561.6" y2="150.0" stroke="#dc2626" stroke-width="3"/>
<line x1="593.8" y1="210.0" x2="555.6" y2="261.0" stroke="#94a3b8" stroke-width="2"/>
<line x1="593.8" y1="210.0" x2="631.9" y2="261.0" stroke="#94a3b8" stroke-width="2"/>
<rect x="83.1" y="261.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="98.1" y="281.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">5</text>
<rect x="159.4" y="261.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="174.4" y="281.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">3</text>
<polygon points="136.2,178.0 116.2,210.0 156.2,210.0" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
<text x="136.2" y="206.0" text-anchor="middle" font-size="12" font-weight="800" fill="#312e81">D</text>
<text x="113.2" y="200.0" text-anchor="end" font-size="13" font-weight="800" fill="#4f46e5">5</text>
<rect x="235.6" y="261.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="250.6" y="281.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">7</text>
<rect x="311.9" y="261.0" width="30" height="30" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,3"/>
<text x="326.9" y="281.0" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">1</text>
<polygon points="288.8,178.0 268.8,210.0 308.8,210.0" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
<text x="288.8" y="206.0" text-anchor="middle" font-size="12" font-weight="800" fill="#312e81">E</text>
<text x="311.8" y="200.0" font-size="13" font-weight="800" fill="#4f46e5">≥7</text>
<polygon points="192.5,102.0 232.5,102.0 212.5,134.0" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
<text x="212.5" y="117.0" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">B</text>
<text x="189.5" y="120.0" text-anchor="end" font-size="13" font-weight="800" fill="#d97706">5</text>
<rect x="388.1" y="261.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="403.1" y="281.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">4</text>
<rect x="464.4" y="261.0" width="30" height="30" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="479.4" y="281.0" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">2</text>
<polygon points="441.2,178.0 421.2,210.0 461.2,210.0" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
<text x="441.2" y="206.0" text-anchor="middle" font-size="12" font-weight="800" fill="#312e81">F</text>
<text x="418.2" y="200.0" text-anchor="end" font-size="13" font-weight="800" fill="#4f46e5">4</text>
<rect x="540.6" y="261.0" width="30" height="30" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,3"/>
<text x="555.6" y="281.0" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">6</text>
<rect x="616.9" y="261.0" width="30" height="30" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,3"/>
<text x="631.9" y="281.0" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">9</text>
<polygon points="593.8,178.0 573.8,210.0 613.8,210.0" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4,3"/>
<text x="593.8" y="206.0" text-anchor="middle" font-size="12" font-weight="800" fill="#94a3b8">G</text>
<polygon points="497.5,102.0 537.5,102.0 517.5,134.0" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
<text x="517.5" y="117.0" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">C</text>
<text x="540.5" y="120.0" font-size="13" font-weight="800" fill="#d97706">≤4</text>
<polygon points="365.0,18.0 345.0,50.0 385.0,50.0" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
<text x="365.0" y="46.0" text-anchor="middle" font-size="12" font-weight="800" fill="#312e81">A</text>
<text x="388.0" y="40.0" font-size="13" font-weight="800" fill="#059669">5</text>
<text x="98.1" y="304.0" text-anchor="middle" font-size="10" fill="#64748b">L1</text>
<text x="174.4" y="304.0" text-anchor="middle" font-size="10" fill="#64748b">L2</text>
<text x="250.6" y="304.0" text-anchor="middle" font-size="10" fill="#64748b">L3</text>
<text x="326.9" y="304.0" text-anchor="middle" font-size="10" fill="#64748b">L4</text>
<text x="403.1" y="304.0" text-anchor="middle" font-size="10" fill="#64748b">L5</text>
<text x="479.4" y="304.0" text-anchor="middle" font-size="10" fill="#64748b">L6</text>
<text x="555.6" y="304.0" text-anchor="middle" font-size="10" fill="#64748b">L7</text>
<text x="631.9" y="304.0" text-anchor="middle" font-size="10" fill="#64748b">L8</text>
</svg>
          <div class="diagram-caption">Perfect ordering pe b = 2, m = 3 mein sirf 5 leaves evaluate hote hain (formula b<sup>⌈m/2⌉</sup> + b<sup>⌊m/2⌋</sup> − 1 = 5).</div>
        </div>
        <p><strong>5 se kam kyun nahi?</strong> Sabse left wala MAX node (D) ke paas β = +∞ hota hai, toh uske saare b leaves dekhne hi padte hain. Isi tarah C ke pehle MAX child (F) ke paas bhi β = +∞, toh uske bhi saare b leaves. Plus E ka kam se kam 1 leaf. 2 + 1 + 2 = 5.</p>

        <h4 style="margin-top:18px">Problem 5: GATE DA 2026 Q.30 wale tree pe α-β (extension)</h4>
        <div class="walkthrough-card">
          <h4>📖 5.2 wala tree (M1: 8, 6, −1 | M2: 1, 5, 7 | M3: −4, −3, −12), left to right</h4>
          <div class="walkthrough-step"><strong>(a) Kitne leaves prune honge?</strong><br/>
            • M1 ko (−∞, +∞): 8 → β = 8, 6 → β = 6, −1 → β = −1. α = −∞ hai, toh koi prune nahi. M1 = −1 → root α = −1.<br/>
            • M2 ko (α = −1): 1 → β = 1 (−1 ≥ 1? No), 5 → v = 1, 7 → v = 1. M2 = 1 → root α = 1.<br/>
            • M3 ko (α = 1): −4 → β = −4; <strong>1 ≥ −4 ✔</strong> → <strong>−3 aur −12 prune</strong>.<br/>
            Answer: <strong>2 leaves pruned</strong>, 7 evaluated. Root = 1, best strategy 2 (minimax jaisa hi).</div>
          <div class="walkthrough-step"><strong>(b) Best possible order mein kitne leaves?</strong> b = 3, m = 2 → 3 + 3 − 1 = <strong>5</strong>. Example: pehle M2 (1, 5, 7 — teeno dekhne padenge, α = 1 bana), phir M1 ka −1 pehle (−1 ≤ 1 → baaki 2 prune), phir M3 ka koi bhi leaf (sab ≤ 1 → baaki 2 prune). 3 + 1 + 1 = 5 ✔.</div>
        </div>

        <h4 style="margin-top:18px">Quick conceptual check (MSQ style)</h4>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Statement</th><th>True / False</th><th>Kyun</th></tr></thead>
            <tbody>
              <tr><td>α-β hamesha minimax jitni hi root value deta hai</td><td class="t-true">True</td><td>Sirf wahi branches katti hain jo answer nahi badal sakti</td></tr>
              <tr><td>Pruned nodes ki ginti children ke order pe depend karti hai</td><td class="t-true">True</td><td>Move ordering example dekho</td></tr>
              <tr><td>α-β ki space complexity O(b·m) hai</td><td class="t-true">True</td><td>DFS hai, minimax jaisa</td></tr>
              <tr><td>α-β time bachane ke liye kabhi-kabhi optimal move miss kar deta hai</td><td class="t-false">False</td><td>Answer exact hai, approximate nahi</td></tr>
              <tr><td>α sirf MIN nodes pe update hota hai</td><td class="t-false">False</td><td>α MAX nodes pe, β MIN nodes pe</td></tr>
              <tr><td>Worst case mein α-β bhi O(b<sup>m</sup>) hai</td><td class="t-true">True</td><td>Bura order → zero pruning</td></tr>
            </tbody>
          </table>
        </div>
        <p><strong>🎯 Takeaway:</strong> Har GATE α-β question ek hi engine hai: left-to-right DFS + (α, β) neeche + values upar + har update pe α ≥ β. Range questions = wahi condition, inequality form mein, closed bracket ke saath.</p>
      `,
      trap: `<strong>Range questions mein:</strong><ul class="point-list"><li>(1) equality include karo → closed bracket;</li><li>(2) prune hone wale leaf ki apni value (jaise Tree-1 ka "1") ka condition mein koi role nahi;</li><li>(3) agar variable pehle wale subtree mein hai (jaise y), toh pehle uska effect α pe nikalo — min(5, y) — phir inequality lagao.</li></ul>`
    },
    // =====================================================================
    {
      title: '5.5 Summary & Revision Sheet',
      lec: 'Lectures 23–25 (Revision)',
      hinglish: `Poora module ek nazar mein. Exam se pehle yeh page padho — har line upar ke sections mein detail se samjhayi gayi hai.`,
      html: `
        <div class="table-wrap">
          <table>
            <thead><tr><th>Algorithm</th><th>Time</th><th>Space</th><th>Complete?</th><th>Optimal?</th></tr></thead>
            <tbody>
              <tr><td><strong>Minimax</strong></td><td>O(b<sup>m</sup>)</td><td>O(b·m)</td><td class="t-true">Yes (finite tree)</td><td class="t-true">Yes (optimal opponent ke against)</td></tr>
              <tr><td><strong>α-β, worst ordering</strong></td><td>O(b<sup>m</sup>)</td><td>O(b·m)</td><td class="t-true">Yes</td><td class="t-true">Same answer as minimax</td></tr>
              <tr><td><strong>α-β, perfect ordering</strong></td><td>O(b<sup>m/2</sup>) (effective b = √b)</td><td>O(b·m)</td><td class="t-true">Yes</td><td class="t-true">Same answer as minimax</td></tr>
              <tr><td>α-β, random ordering <span class="badge warn">OPTIONAL</span></td><td>≈ O(b<sup>3m/4</sup>)</td><td>O(b·m)</td><td class="t-true">Yes</td><td class="t-true">Same answer</td></tr>
            </tbody>
          </table>
        </div>
        <div class="grid-2">
          <div class="mini-card">
            <h4>🎮 Game setup</h4>
            <ul>
              <li>Two-player, deterministic, turn-taking, zero-sum, perfect information.</li>
              <li>Components: S<sub>0</sub>, PLAYER(s), ACTIONS(s), RESULT(s, a), TERMINAL-TEST(s), UTILITY(s).</li>
              <li>Utility hamesha MAX ke view se. Zero-sum: U(MIN) = −U(MAX).</li>
              <li>1 ply = ek khiladi ka ek move. Complete tree leaves = b<sup>m</sup>.</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>🧮 Minimax</h4>
            <ul>
              <li>Leaf = utility; MAX node = max(children); MIN node = min(children).</li>
              <li>DFS, left to right; node ki value tab final jab saare children wapas aa jaayein.</li>
              <li>Value = MAX ke liye guarantee; weak opponent ke against MAX ko ≥ yeh value milti hai.</li>
              <li>Leaves ka order minimax value nahi badalta.</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>✂️ α-β rules</h4>
            <ul>
              <li>α = MAX ka highest so far (floor), start −∞, update sirf MAX node pe.</li>
              <li>β = MIN ka lowest so far (ceiling), start +∞, update sirf MIN node pe.</li>
              <li>α, β neeche jaate hain; values upar aati hain.</li>
              <li>Prune: <span class="formula-pill">α ≥ β</span> (equality bhi).</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>🏷️ Cutoffs &amp; counts</h4>
            <ul>
              <li><strong>Alpha cutoff:</strong> MIN node pe, v ≤ α.</li>
              <li><strong>Beta cutoff:</strong> MAX node pe, v ≥ β.</li>
              <li>Max leaves evaluated = b<sup>m</sup>.</li>
              <li>Min leaves evaluated = b<sup>⌈m/2⌉</sup> + b<sup>⌊m/2⌋</sup> − 1 (b = 2, m = 3 → 5; b = 3, m = 2 → 5).</li>
            </ul>
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>PYQ</th><th>Topic</th><th>Answer</th><th>Kahan solve kiya</th></tr></thead>
            <tbody>
              <tr><td>GATE DA 2024 Q.25</td><td>α = highest (MAX), β = lowest (MIN)</td><td><strong>(C)</strong></td><td>5.3</td></tr>
              <tr><td>GATE DA 2025 Q.43</td><td>Range of x, y for pruning</td><td><strong>(C)</strong> x ∈ (−∞, 2], y ∈ [2, ∞)</td><td>5.4</td></tr>
              <tr><td>GATE DA 2026 Q.30</td><td>Best root strategy, two-ply minimax</td><td><strong>2</strong> (value 1)</td><td>5.2</td></tr>
            </tbody>
          </table>
        </div>
        <div class="walkthrough-card">
          <h4>⏱️ Exam checklist (10 seconds)</h4>
          <div class="walkthrough-step">1. Har level pe MAX / MIN likha? Root MIN toh nahi?</div>
          <div class="walkthrough-step">2. Left-to-right? Har node pe (α, β) parent se copy kiya?</div>
          <div class="walkthrough-step">3. Child return → MAX pe α, MIN pe β update → α ≥ β check (equality bhi).</div>
          <div class="walkthrough-step">4. Pruned edge ke neeche ka poora subtree count kiya?</div>
          <div class="walkthrough-step">5. Range: closed bracket finite end pe; prune hone wale leaf ki value ignore.</div>
          <div class="walkthrough-step">6. "Move / strategy" pucha ya "value"?</div>
        </div>
      `,
      trap: `Sabse common galtiyan: equality pe prune na karna, α/β ko upar bhejna, MIN node pe α update karna, aur "best move" ki jagah value likh dena.`
    }
  ]
};
