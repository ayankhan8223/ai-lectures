export default {
  id: 'mod4',
  shortTitle: '4. Search Algorithms',
  title: 'Module 4: Uninformed & Informed Search (Complete L11–L22)',
  color: '#d97706',
  lectures: 'GO Classes L11–L22 • GATE DA Sec 7',
  pyqWeight: 'Marks: 2024 → 3 · 2025 → 2 · 2026 → 1',
  intuition: `Search ka matlab: ek <strong>start state</strong> se <strong>goal state</strong> tak actions ka sequence (rasta) dhoondhna. <strong>Uninformed (blind)</strong> search ke paas problem definition ke alawa koi extra jaankari nahi hoti — wo bas ek fixed order mein states kholta jaata hai (BFS, DFS, UCS, IDS...). <strong>Informed</strong> search ek <strong>heuristic h(n)</strong> (goal kitna door hai ka andaza) use karke pehle "promising" states kholta hai (Greedy, A*, IDA*). Har algorithm sirf ek cheez mein alag hai: <em>frontier se agla node kaunsa nikalna hai</em>.`,
  memoryTrick: `Frontier batao, algorithm pehchano: <strong>BFS = Queue (FIFO)</strong>, <strong>DFS = Stack (LIFO)</strong>, <strong>UCS = PQ on g</strong>, <strong>Greedy = PQ on h</strong>, <strong>A* = PQ on g+h</strong>. Optimality code <strong>AT-CG</strong>: <strong>A</strong>dmissible → <strong>T</strong>ree search optimal, <strong>C</strong>onsistent → <strong>G</strong>raph search optimal.`,
  examApproach: `Paper pe ek table banao: <code>Step | Frontier (with g, h, f) | Popped | Explored</code>. Question mein teen cheezein pehle underline karo:<ul class="point-list"><li>(1) <strong>tie-breaking order</strong> (alphabetical / ascending),</li><li>(2) <strong>goal test kab</strong> — generate pe ya pop pe (UCS/A* mein hamesha POP pe),</li><li>(3) <strong>tree search ya graph search</strong> (explored states dobara add hote hain ya nahi).</li></ul>Phir ek-ek step likho — dimaag mein trace mat karo.`,
  labId: 'lab-search',
  sections: [
    {
      title: '4.1 Search Problems: Formulation, State Space & the Generic Search Algorithm (L11–12)',
      lec: 'Lectures 11–12',
      beginner: `<strong>🌱 Zero-to-Hero (Search kyun chahiye?):</strong> Socho tum ek naye sheher mein ho aur ghar (Start) se college (Goal) jaana hai, par map pe koi ready-made rasta nahi likha. Tumhe khud chaurahon (junctions) ko ek-ek karke try karna padega: "yahan se kahan ja sakta hoon? wahan se kahan?" — jab tak college na mil jaaye. Computer bhi yahi karta hai. Pehle wo problem ko ek <strong>formal model</strong> mein likhta hai (states, actions, cost), phir ek <strong>search algorithm</strong> us model mein systematically rasta dhoondhta hai. Is section mein hum<ul class="point-list"><li>(1) problem likhna seekhenge,</li><li>(2) ek "generic" search algorithm seekhenge jisse aage ke saare algorithms (BFS, DFS, UCS, A*...) bante hain, aur</li><li>(3) algorithms ko judge karne ke 4 criteria.</li></ul>`,
      hinglish: `<strong>Ek line mein:</strong> Search problem = <em>states ka ek graph</em> jisme humein start state se kisi goal state tak ka path chahiye (aur ho sake toh sabse sasta path). Search algorithm = is graph ko <em>bina poora banaye</em>, ek-ek node khol kar explore karne ka tareeka.`,
      html: `
        <div class="mini-card" style="margin-bottom:12px;">
          <h4>📘 Step 1 — Search problem ke building blocks (har term ka matlab)</h4>
          <ul>
            <li><strong>State:</strong> duniya ki ek "photo" — utni jaankari jitni problem solve karne ke liye zaroori hai. Route finding mein state = "main abhi kis sheher mein hoon".</li>
            <li><strong>State space:</strong> saare possible states ka set. Isko ek graph samjho: har state ek node, har action ek edge.</li>
            <li><strong>Initial state:</strong> jahan se shuru karte hain (hum isko <code>S</code> likhenge).</li>
            <li><strong>Actions(s):</strong> state <code>s</code> mein kaun-kaun se moves allowed hain.</li>
            <li><strong>Transition model</strong> <code>Result(s, a)</code>: state <code>s</code> mein action <code>a</code> lene se kaunsi nayi state milti hai. Jo states ek action mein mil jaati hain unhe <code>s</code> ke <strong>successors</strong> (children) kehte hain.</li>
            <li><strong>Goal test:</strong> ek check jo bataata hai ki koi state goal hai ya nahi (kabhi ek fixed state, kabhi ek condition jaise "4-litre jug mein 2 litre").</li>
            <li><strong>Step cost</strong> <code>c(s, a, s')</code>: ek action ka kharcha (km, time, ya bas 1). <strong>Path cost</strong> = path ke saare step costs ka sum. Path cost ko hum <code>g</code> se likhte hain.</li>
            <li><strong>Solution:</strong> initial state se goal state tak actions ka koi bhi sequence. <strong>Optimal solution:</strong> sabse kam path cost wala solution.</li>
          </ul>
        </div>

        <div class="walkthrough-card">
          <h4>📖 Example 1 — Route finding (poori formulation)</h4>
          <div class="walkthrough-step"><strong>Setup:</strong> Neeche Graph U ek chhota road map hai. <code>S</code> = ghar, <code>G</code> = college, beech mein junctions A, B, C, D. Har sadak ki length 1 maan lo.</div>
          <div class="walkthrough-step"><strong>States:</strong> {S, A, B, C, D, G} — "main kis junction pe hoon". State space size = <strong>6</strong>.</div>
          <div class="walkthrough-step"><strong>Initial state:</strong> S. &nbsp; <strong>Actions(A):</strong> {go to S, go to B, go to C} (jitni sadkein A se nikalti hain).</div>
          <div class="walkthrough-step"><strong>Transition model:</strong> Result(A, "go to C") = C.</div>
          <div class="walkthrough-step"><strong>Goal test:</strong> state == G? &nbsp; <strong>Step cost:</strong> 1 per road. Path cost of S→A→C→G = 1+1+1 = 3.</div>
          <div class="walkthrough-step"><strong>Solutions:</strong> S→A→C→G (cost 3), S→B→D→G (cost 3), S→A→B→D→G (cost 4)... Optimal solutions = cost 3 wale.</div>
        </div>

        <div class="diagram-box">
          <svg viewBox="0 0 580 230" width="580" xmlns="http://www.w3.org/2000/svg"><text x="290.0" y="18" text-anchor="middle" font-weight="800" font-size="13" fill="#334155">Graph U (undirected, har edge cost 1)</text><line x1="76.1" y1="117.0" x2="183.9" y2="63.0" stroke="#334155" stroke-width="2"/><line x1="76.1" y1="133.0" x2="183.9" y2="187.0" stroke="#334155" stroke-width="2"/><line x1="200.0" y1="73.0" x2="200.0" y2="177.0" stroke="#334155" stroke-width="2"/><line x1="218.0" y1="55.0" x2="362.0" y2="55.0" stroke="#334155" stroke-width="2"/><line x1="218.0" y1="195.0" x2="362.0" y2="195.0" stroke="#334155" stroke-width="2"/><line x1="396.1" y1="63.0" x2="503.9" y2="117.0" stroke="#334155" stroke-width="2"/><line x1="396.1" y1="187.0" x2="503.9" y2="133.0" stroke="#334155" stroke-width="2"/><circle cx="60" cy="125" r="18" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2"/><text x="60" y="130" text-anchor="middle" font-weight="800" font-size="13" fill="#1e1b4b">S</text><circle cx="200" cy="55" r="18" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="200" y="60" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">A</text><circle cx="200" cy="195" r="18" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="200" y="200" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">B</text><circle cx="380" cy="55" r="18" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="380" y="60" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">C</text><circle cx="380" cy="195" r="18" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="380" y="200" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">D</text><circle cx="520" cy="125" r="18" fill="#d1fae5" stroke="#059669" stroke-width="2"/><text x="520" y="130" text-anchor="middle" font-weight="800" font-size="13" fill="#064e3b">G</text></svg>
          <div class="diagram-caption">Graph U — is module ka "road map". Isi pe hum generic search, DFS ka infinite loop, aur bidirectional search dekhenge.</div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>🧩 Example 2 — 8-puzzle</h4>
            <ul>
              <li><strong>State:</strong> 3×3 board pe 8 numbered tiles + 1 blank ki arrangement.</li>
              <li><strong>Initial state:</strong> koi bhi di hui arrangement. <strong>Goal:</strong> 1 2 3 / 4 5 6 / 7 8 _ .</li>
              <li><strong>Actions:</strong> blank ko Up / Down / Left / Right khiskao (jo board ke andar rahe). Corner pe 2 moves, edge pe 3, centre pe 4.</li>
              <li><strong>Step cost:</strong> har move = 1. Path cost = moves ki ginti.</li>
              <li><strong>State space size:</strong> 9 cells mein 9 cheezein (8 tiles + blank) = 9! = <strong>362,880</strong> arrangements. Inme se sirf aadhe (<strong>181,440</strong>) kisi given state se reachable hain (baaki aadhe "doosri parity" ke hain, wahan kabhi nahi pahunch sakte).</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>🪣 Example 3 — Water jug (4 L aur 3 L)</h4>
            <ul>
              <li><strong>State:</strong> (x, y) = 4-litre jug mein x litre, 3-litre jug mein y litre. x ∈ {0..4}, y ∈ {0..3} ⇒ 5 × 4 = <strong>20</strong> states (inme se 14 hi (0,0) se reachable hain).</li>
              <li><strong>Initial:</strong> (0, 0). <strong>Goal test:</strong> x = 2.</li>
              <li><strong>Actions:</strong> Fill-4, Fill-3, Empty-4, Empty-3, Pour 4→3 (jab tak 4 khaali ya 3 bhara na ho), Pour 3→4.</li>
              <li><strong>Ek optimal solution (6 steps):</strong> (0,0) → Fill-3 → (0,3) → Pour 3→4 → (3,0) → Fill-3 → (3,3) → Pour 3→4 → (4,2) → Empty-4 → (0,2) → Pour 3→4 → (2,0) ✅</li>
              <li><strong>Missionaries &amp; Cannibals</strong> bhi aise hi: state = (left bank pe missionaries, left bank pe cannibals, boat kis taraf) ⇒ 4 × 4 × 2 = 32 combinations, jinme se illegal states (missionaries outnumbered) hata do.</li>
            </ul>
          </div>
        </div>

        <div class="mini-card" style="margin:12px 0;">
          <h4>🌳 Step 2 — State vs Node, aur Search Tree</h4>
          <p>Search karte waqt hum ek <strong>search tree</strong> banate hain: root = initial state, aur kisi node ke children = us state ke successors. Tree ke har <strong>node</strong> mein hota hai:</p><ul class="point-list"><li>(1) state,</li><li>(2) parent node (kahan se aaye),</li><li>(3) action jo liya,</li><li>(4) path cost <code>g</code> root se yahan tak,</li><li>(5) depth.</li></ul><p><strong>State</strong> sirf duniya ki configuration hai; <strong>node</strong> = "ek specific path se us state tak pahunchna". Isliye ek hi state tree mein kai nodes ke roop mein aa sakti hai (alag-alag raaston se). Answer path nikaalne ke liye goal node se parent pointers peeche follow karte hain.</p>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>🔑 Step 3 — Frontier, Expand, Generate, Explored</h4>
            <ul>
              <li><strong>Generate:</strong> kisi node ka child banana (memory mein node create karna).</li>
              <li><strong>Expand:</strong> ek node ko utha kar uske <em>saare</em> children generate karna.</li>
              <li><strong>Frontier</strong> (a.k.a. open list / fringe): wo nodes jo generate ho chuke hain par abhi expand nahi hue — "kal kholne wali list".</li>
              <li><strong>Explored set</strong> (closed list): wo states jo expand ho chuki hain. Isse hum same state ko dobara expand karne se bachte hain.</li>
              <li><strong>Search strategy:</strong> frontier se agla node kaunsa nikalna hai — bas yahi ek choice BFS, DFS, UCS, A* sabko alag banati hai.</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>🧾 Generic Graph-Search (pseudocode)</h4>
            <p>
              <code>GRAPH-SEARCH(problem):</code><br/>
              <code>&nbsp;frontier ← { node(initial state) }</code><br/>
              <code>&nbsp;explored ← empty set</code><br/>
              <code>&nbsp;loop:</code><br/>
              <code>&nbsp;&nbsp;if frontier is empty: return FAILURE</code><br/>
              <code>&nbsp;&nbsp;node ← REMOVE(frontier)</code> &nbsp;// strategy decide karti hai<br/>
              <code>&nbsp;&nbsp;if GOAL-TEST(node.state): return path(node)</code><br/>
              <code>&nbsp;&nbsp;add node.state to explored</code><br/>
              <code>&nbsp;&nbsp;for each action a in ACTIONS(node.state):</code> // expand<br/>
              <code>&nbsp;&nbsp;&nbsp;child ← CHILD-NODE(node, a)</code> // generate<br/>
              <code>&nbsp;&nbsp;&nbsp;if child.state not in explored and not in frontier:</code><br/>
              <code>&nbsp;&nbsp;&nbsp;&nbsp;add child to frontier</code>
            </p>
          </div>
        </div>

        <div class="walkthrough-card">
          <h4>📖 Teacher's Slow Dry-Run: Generic search on Graph U (strategy = "jo frontier mein pehle aaya, wo pehle nikle")</h4>
          <div class="walkthrough-step"><strong>Rules:</strong> children ko alphabetical order mein generate karo; goal test node ko frontier se <em>nikalte (pop) waqt</em> karo.</div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Step</th><th>Frontier (before pop)</th><th>Popped</th><th>Goal?</th><th>Children generated → added</th><th>Explored (after)</th></tr></thead>
              <tbody>
                <tr><td>1</td><td>[S]</td><td>S</td><td>No</td><td>A, B → both added</td><td>{S}</td></tr>
                <tr><td>2</td><td>[A, B]</td><td>A</td><td>No</td><td>B (already in frontier ✗), C ✓, S (explored ✗)</td><td>{S, A}</td></tr>
                <tr><td>3</td><td>[B, C]</td><td>B</td><td>No</td><td>A (explored ✗), D ✓, S (explored ✗)</td><td>{S, A, B}</td></tr>
                <tr><td>4</td><td>[C, D]</td><td>C</td><td>No</td><td>A (explored ✗), G ✓ (parent = C)</td><td>{S, A, B, C}</td></tr>
                <tr><td>5</td><td>[D, G]</td><td>D</td><td>No</td><td>B (explored ✗), G (in frontier ✗)</td><td>{S, A, B, C, D}</td></tr>
                <tr><td>6</td><td>[G]</td><td>G</td><td class="t-true">YES</td><td>— stop —</td><td></td></tr>
              </tbody>
            </table>
          </div>
          <div class="walkthrough-step"><strong>Path nikalna:</strong> G ka parent C, C ka parent A, A ka parent S ⇒ <strong>S → A → C → G</strong>, cost 3. Expanded nodes = 5 (S, A, B, C, D).</div>
          <div class="walkthrough-step"><strong>Dhyan do:</strong> yahi "pehle aaya pehle nikla" strategy aage <strong>BFS</strong> kehlaayegi. Strategy badlo (stack, priority queue...) aur same pseudocode DFS, UCS, A* ban jaata hai.</div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>📏 Step 4 — Vocabulary for complexity (har symbol)</h4>
            <ul>
              <li><code>b</code> = <strong>branching factor</strong>: ek node ke maximum children.</li>
              <li><code>d</code> = <strong>depth of the shallowest goal</strong>: root se sabse paas wale goal tak kitne steps (root ki depth 0).</li>
              <li><code>m</code> = <strong>maximum depth</strong> of the search tree (kisi bhi path ki maximum length; infinite bhi ho sakti hai).</li>
              <li><code>C*</code> = <strong>optimal solution ka cost</strong>.</li>
              <li><code>ε</code> (epsilon) = <strong>minimum step cost</strong> (har action ka cost ≥ ε, aur ε &gt; 0).</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>⚖️ Step 5 — 4 evaluation criteria</h4>
            <ul>
              <li><strong>Complete?</strong> Agar solution exist karta hai, toh kya algorithm zaroor dhoondhega?</li>
              <li><strong>Optimal?</strong> Kya jo solution mila wo sabse kam path cost wala hai?</li>
              <li><strong>Time complexity:</strong> kitne nodes generate/expand hote hain (b, d, m ke terms mein).</li>
              <li><strong>Space complexity:</strong> ek waqt pe memory mein maximum kitne nodes rakhne padte hain.</li>
            </ul>
          </div>
        </div>

        <div class="walkthrough-card">
          <h4>🔢 Ek tree mein kitne nodes? (har complexity ki jad)</h4>
          <div class="walkthrough-step">Agar har node ke exactly <code>b</code> children hon: depth 0 pe 1 node, depth 1 pe b, depth 2 pe b², ..., depth d pe b<sup>d</sup>.</div>
          <div class="walkthrough-step">Total up to depth d = <span class="formula-pill">1 + b + b² + … + b<sup>d</sup> = (b<sup>d+1</sup> − 1)/(b − 1)</span> = O(b<sup>d</sup>).</div>
          <div class="walkthrough-step"><strong>Example:</strong> b = 3, d = 3 ⇒ 1 + 3 + 9 + 27 = <strong>40</strong> = (3⁴ − 1)/2 = 80/2 ✅. Dhyan do: 40 mein se 27 (lagbhag 2/3) sirf last level pe hain — <strong>last level hi dominate karta hai</strong>. Ye fact IDS (4.5) mein kaam aayega.</div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>❌ Common confusions</h4>
            <ul>
              <li><strong>State ≠ Node.</strong> 8-puzzle ke 181,440 reachable states hain, par search tree infinite ho sakta hai (aage-peeche moves se same states baar-baar).</li>
              <li><strong>Generate ≠ Expand.</strong> Generate = ek child banana; expand = ek node ke saare children banana. GATE "nodes expanded" poochta hai ya "generated" — dhyan se padho.</li>
              <li><strong>d vs m:</strong> d = sabse paas wala goal; m = tree ki sabse lambi branch. m ≥ d, aur m infinite ho sakta hai.</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>🧠 Uninformed vs Informed (preview)</h4>
            <p><strong>Uninformed (blind)</strong> strategies sirf problem definition jaanti hain (successors, goal test, costs) — unhe ye nahi pata ki kaunsa state goal ke "zyada paas" hai. Sections 4.2–4.6 inke baare mein hain. <strong>Informed</strong> strategies ek extra estimate (heuristic) use karti hain — 4.7 se aage.</p>
          </div>
        </div>
        <div class="mini-card"><h4>✅ Takeaway</h4><p>Pehle problem ko (states, initial, actions, transition, goal test, cost) mein likho; phir har search algorithm = same generic loop + "frontier se kaunsa node nikalein" ka alag rule.</p></div>
      `,
      trap: `GATE "previously expanded states are not added again" likhe toh samjho <strong>graph search</strong> (explored set) chal raha hai. Aur hamesha check karo ki question <em>expanded</em> nodes gin raha hai ya <em>generated</em> — dono ke answer alag aate hain.`
    },
    {
      title: '4.2 Depth-First Search (DFS) & Depth-Limited Search (DLS) (L13)',
      lec: 'Lecture 13',
      beginner: `<strong>🌱 Zero-to-Hero (DFS ko bhool-bhulaiya se samjho):</strong> Ek maze (bhool-bhulaiya) mein tum ek rule follow karte ho: "jo pehla rasta dikhe usme <em>seedha end tak</em> ghus jao; dead end aaye toh peeche lauto aur agla rasta try karo". Yahi <strong>Depth-First Search</strong> hai. Fayda: tumhe sirf apna current rasta (aur har mod pe bache hue options) yaad rakhne padte hain — memory bahut kam. Nuksaan: agar ek rasta kabhi khatam hi na ho (infinite), toh tum usi mein phanse rahoge.`,
      hinglish: `<strong>DFS rule:</strong> frontier mein se hamesha <strong>sabse gehra (deepest)</strong> node pehle expand karo. Iske liye frontier ek <strong>Stack (LIFO — Last In, First Out)</strong> hota hai: jo node sabse baad mein daala, wahi sabse pehle nikalta hai. Children ko <em>ulte order</em> mein push karte hain taaki leftmost child stack ke top pe aaye aur pehle khule.`,
      html: `
        <div class="diagram-box">
          <svg viewBox="0 0 620 270" width="620" xmlns="http://www.w3.org/2000/svg"><defs><marker id="m4t1-334155" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#334155"/></marker></defs><text x="310.0" y="18" text-anchor="middle" font-weight="800" font-size="13" fill="#334155">Tree T1 (goal = G, children left-to-right)</text><line x1="313.7" y1="52.6" x2="208.1" y2="101.6" stroke="#334155" stroke-width="2" marker-end="url(#m4t1-334155)"/><line x1="346.3" y1="52.6" x2="451.9" y2="101.6" stroke="#334155" stroke-width="2" marker-end="url(#m4t1-334155)"/><line x1="176.8" y1="122.2" x2="134.7" y2="161.4" stroke="#334155" stroke-width="2" marker-end="url(#m4t1-334155)"/><line x1="203.2" y1="122.2" x2="245.3" y2="161.4" stroke="#334155" stroke-width="2" marker-end="url(#m4t1-334155)"/><line x1="456.8" y1="122.2" x2="414.7" y2="161.4" stroke="#334155" stroke-width="2" marker-end="url(#m4t1-334155)"/><line x1="483.2" y1="122.2" x2="525.3" y2="161.4" stroke="#334155" stroke-width="2" marker-end="url(#m4t1-334155)"/><line x1="120.0" y1="193.0" x2="120.0" y2="220.0" stroke="#334155" stroke-width="2" marker-end="url(#m4t1-334155)"/><line x1="260.0" y1="193.0" x2="260.0" y2="220.0" stroke="#334155" stroke-width="2" marker-end="url(#m4t1-334155)"/><line x1="400.0" y1="193.0" x2="400.0" y2="220.0" stroke="#334155" stroke-width="2" marker-end="url(#m4t1-334155)"/><circle cx="330" cy="45" r="18" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2"/><text x="330" y="50" text-anchor="middle" font-weight="800" font-size="13" fill="#1e1b4b">A</text><circle cx="190" cy="110" r="18" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="190" y="115" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">B</text><circle cx="470" cy="110" r="18" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="470" y="115" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">C</text><circle cx="120" cy="175" r="18" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="120" y="180" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">D</text><circle cx="260" cy="175" r="18" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="260" y="180" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">E</text><circle cx="400" cy="175" r="18" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="400" y="180" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">F</text><circle cx="540" cy="175" r="18" fill="#d1fae5" stroke="#059669" stroke-width="2"/><text x="540" y="180" text-anchor="middle" font-weight="800" font-size="13" fill="#064e3b">G</text><circle cx="120" cy="240" r="18" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="120" y="245" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">H</text><circle cx="260" cy="240" r="18" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="260" y="245" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">I</text><circle cx="400" cy="240" r="18" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="400" y="245" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">J</text><text x="18" y="49" font-size="11" font-weight="700" fill="#64748b">depth 0</text><text x="18" y="114" font-size="11" font-weight="700" fill="#64748b">depth 1</text><text x="18" y="179" font-size="11" font-weight="700" fill="#64748b">depth 2</text><text x="18" y="244" font-size="11" font-weight="700" fill="#64748b">depth 3</text></svg>
          <div class="diagram-caption">Tree T1: 10 nodes, b = 2, goal G depth 2 pe (d = 2), sabse gehri branch depth 3 (m = 3). Section 4.2, 4.3 aur 4.5 sab isi tree pe hain.</div>
        </div>

        <div class="walkthrough-card">
          <h4>📖 Teacher's Slow Dry-Run: DFS on Tree T1 (goal = G, goal test on pop)</h4>
          <div class="walkthrough-step"><strong>Rule:</strong> pop the top; agar goal nahi hai toh uske children ko right-to-left push karo (taaki left child top pe aaye). Stack ko "top first" likha hai.</div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Step</th><th>Stack before pop (top → bottom)</th><th>Popped</th><th>Goal?</th><th>Pushed</th><th>Stack after</th></tr></thead>
              <tbody>
                <tr><td>1</td><td>[A]</td><td>A</td><td>No</td><td>C, then B</td><td>[B, C]</td></tr>
                <tr><td>2</td><td>[B, C]</td><td>B</td><td>No</td><td>E, then D</td><td>[D, E, C]</td></tr>
                <tr><td>3</td><td>[D, E, C]</td><td>D</td><td>No</td><td>H</td><td>[H, E, C]</td></tr>
                <tr><td>4</td><td>[H, E, C]</td><td>H</td><td>No</td><td>— (leaf, backtrack)</td><td>[E, C]</td></tr>
                <tr><td>5</td><td>[E, C]</td><td>E</td><td>No</td><td>I</td><td>[I, C]</td></tr>
                <tr><td>6</td><td>[I, C]</td><td>I</td><td>No</td><td>— (leaf)</td><td>[C]</td></tr>
                <tr><td>7</td><td>[C]</td><td>C</td><td>No</td><td>G, then F</td><td>[F, G]</td></tr>
                <tr><td>8</td><td>[F, G]</td><td>F</td><td>No</td><td>J</td><td>[J, G]</td></tr>
                <tr><td>9</td><td>[J, G]</td><td>J</td><td>No</td><td>— (leaf)</td><td>[G]</td></tr>
                <tr><td>10</td><td>[G]</td><td>G</td><td class="t-true">YES</td><td>stop</td><td></td></tr>
              </tbody>
            </table>
          </div>
          <div class="walkthrough-step"><strong>Result:</strong> path A → C → G. DFS ne goal se pehle <strong>9 nodes</strong> (A, B, D, H, E, I, C, F, J) expand kiye — poora left subtree aur F ki branch ghoom kar aaya, jabki goal sirf depth 2 pe tha.</div>
          <div class="walkthrough-step"><strong>Memory dekho:</strong> stack mein kabhi bhi <strong>3 se zyada nodes</strong> nahi the. Yahi DFS ki taakat hai.</div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>💾 Space O(b·m) — kyun?</h4>
            <p>DFS ek waqt pe sirf <em>ek path</em> (root se current node tak) yaad rakhta hai, aur us path ke har level pe bache hue siblings (har level pe zyada se zyada b − 1). Path ki length ≤ m ⇒ stack mein ≈ <span class="formula-pill">1 + (b − 1)·m = O(b·m)</span> nodes. Jab ek subtree poora explore ho jaata hai, uske nodes memory se hat jaate hain. T1 mein b = 2, m = 3 ⇒ bound 1 + 3 = 4; actual max = 3 ✅.<br/>Comparison: b = 10, m = 12 pe DFS ≈ 120 nodes rakhta hai, jabki poore level ko store karne wala BFS ≈ 10<sup>12</sup>.</p>
          </div>
          <div class="mini-card">
            <h4>⏱️ Time O(b<sup>m</sup>)</h4>
            <p>Worst case mein goal sabse aakhri branch mein ho, toh DFS poora tree (depth m tak) dekh leta hai ⇒ O(b<sup>m</sup>). Agar m, d se bahut bada hai (jaise goal depth 2 pe, par tree depth 50 tak), toh DFS BFS se bahut zyada kaam karega. T1 mein yahi hua: 9 expansions vs BFS ke 6 (agle section mein).</p>
          </div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>🚫 DFS incomplete kyun hai?</h4>
            <ul>
              <li><strong>Infinite depth:</strong> agar leftmost branch kabhi khatam na ho (jaise states 1 → 2 → 3 → … forever) aur goal kisi doosri branch mein ho, DFS us infinite branch mein hi utarta rahega — kabhi wapas nahi aayega.</li>
              <li><strong>Cycles (tree search mein):</strong> Graph U mein S → A → B → A → B → … (A aur B ek doosre ke neighbour hain). Explored set ke bina DFS isi loop mein ghoomta rahega. Detail trace 4.4 mein.</li>
              <li><strong>Finite graph + explored set (graph search)</strong> ho toh DFS complete hai, kyunki har state ek hi baar expand hogi.</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>🚫 DFS optimal kyun nahi?</h4>
            <p>DFS jo goal <em>pehle milta hai</em> wahi return karta hai, chahe wo kitna bhi gehra/mehenga ho. Maan lo T1 mein I bhi ek goal state hota. DFS step 6 pe I (depth 3, path A→B→E→I) return kar deta, jabki G sirf depth 2 pe tha. Isliye DFS <strong>not optimal</strong>.</p>
          </div>
        </div>

        <h4 style="margin:16px 0 6px;">✂️ Depth-Limited Search (DLS)</h4>
        <div class="mini-card" style="margin-bottom:12px;">
          <p><strong>Kyun chahiye?</strong> DFS ki infinite-branch problem ka seedha ilaaj: ek <strong>depth limit l</strong> rakh do. Depth l wale nodes ko aise treat karo jaise unke koi children hi nahi hain (unhe expand mat karo). Ab DFS kabhi bhi depth l se neeche nahi jaayega, toh infinite branch mein nahi phansega.<br/>DLS do tarah se fail ho sakta hai: <strong>failure</strong> = poore state space mein koi solution nahi; <strong>cutoff</strong> = limit l ke andar solution nahi mila (par gehraai mein ho sakta hai).</p>
        </div>

        <div class="grid-2">
          <div class="walkthrough-card">
            <h4>DLS on T1 with l = 1 (goal G)</h4>
            <div class="walkthrough-step">Pop A (depth 0 &lt; 1) → push C, B → [B, C]</div>
            <div class="walkthrough-step">Pop B (depth 1 = l) → expand nahi karte → [C]</div>
            <div class="walkthrough-step">Pop C (depth 1 = l) → expand nahi karte → [ ]</div>
            <div class="walkthrough-step">Stack khaali, goal nahi mila, par kuch nodes limit pe kaate gaye ⇒ return <strong>CUTOFF</strong>. (G depth 2 pe hai aur l = 1 &lt; d = 2.)</div>
          </div>
          <div class="walkthrough-card">
            <h4>DLS on T1 with l = 2 (goal G)</h4>
            <div class="walkthrough-step">Pop A → [B, C]; Pop B (depth 1) → push E, D → [D, E, C]</div>
            <div class="walkthrough-step">Pop D (depth 2 = l, H generate nahi hoga) → [E, C]; Pop E (depth 2) → [C]</div>
            <div class="walkthrough-step">Pop C (depth 1) → push G, F → [F, G]; Pop F (depth 2, J nahi aayega) → [G]</div>
            <div class="walkthrough-step">Pop G → <strong>GOAL ✅</strong>. Visited order: A, B, D, E, C, F, G (H, I, J kabhi generate hi nahi hue).</div>
          </div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>📊 DLS properties</h4>
            <ul>
              <li><strong>Complete:</strong> sirf tab jab <code>l ≥ d</code>. (l &lt; d ⇒ goal tak pahunch hi nahi sakte.)</li>
              <li><strong>Optimal:</strong> No (l &gt; d ho toh gehra goal pehle mil sakta hai, bilkul DFS ki tarah).</li>
              <li><strong>Time:</strong> O(b<sup>l</sup>) &nbsp; <strong>Space:</strong> O(b·l).</li>
              <li><strong>l kaise chunein?</strong> Agar pata ho ki koi bhi state kisi bhi state se k steps mein reachable hai (state space ka <em>diameter</em> = k), toh l = k safe hai. Graph U ka diameter 3 hai (S se G = 3 steps, baaki sab ≤ 3).</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>❌ Common mistakes</h4>
            <ul>
              <li>Children ko push karte waqt order ulta karna bhool jaana — phir right child pehle khulta hai aur poora trace galat ho jaata hai. Question ka order ("left to right", "alphabetical") <em>pop order</em> ke liye hota hai.</li>
              <li>DLS ka cutoff aur failure ek samajhna. Cutoff ka matlab "limit badhao" (yahi IDS karega).</li>
              <li>"DFS hamesha kam memory" sahi hai, par "DFS hamesha kam time" galat — goal ki position pe depend karta hai.</li>
            </ul>
          </div>
        </div>

        <div class="walkthrough-card">
          <h4>🎯 GATE-style practice: goal badlo, winner badal jaata hai</h4>
          <div class="walkthrough-step"><strong>Q:</strong> Tree T1 pe goal = <strong>J</strong> (depth 3). Goal test pop pe, children left-to-right. DFS goal pop karne se pehle kitne nodes expand karta hai? Aur DLS with l = 2 kya return karega?</div>
          <div class="walkthrough-step"><strong>DFS:</strong> upar wali table step 9 tak same chalegi: A, B, D, H, E, I, C, F expand hote hain, phir J pop hota hai ⇒ <strong>8 nodes</strong>. (BFS isi goal ke liye 9 expand karega — 4.3 mein dekhenge. Yahan DFS jeet gaya kyunki goal gehra tha.)</div>
          <div class="walkthrough-step"><strong>DLS (l = 2):</strong> J depth 3 pe hai, F depth 2 pe expand hi nahi hota ⇒ J kabhi generate nahi hota ⇒ <strong>CUTOFF</strong>.</div>
        </div>
        <div class="mini-card"><h4>✅ Takeaway</h4><p>DFS = stack, deepest-first, memory O(b·m) (best feature), par incomplete (infinite/cyclic) aur non-optimal. DLS = DFS + depth limit l: complete sirf jab l ≥ d.</p></div>
      `,
      trap: `DFS ka stack trace likhte waqt <strong>ulta push</strong> karo (right child pehle push) taaki left child pehle pop ho. Aur yaad rakho: DFS <em>graph search</em> finite space mein complete hai, par <em>tree search</em> cyclic graph pe incomplete — GATE options mein ye fark aksar hota hai.`
    },
    {
      title: '4.3 Breadth-First Search (BFS) & Uniform-Cost Search (UCS) (L14)',
      lec: 'Lecture 14',
      beginner: `<strong>🌱 Zero-to-Hero (Paani ki lehar):</strong> Shaant taalab mein patthar phenko — lehar ek saath har disha mein phailti hai: pehle 1 metre ka ghera, phir 2 metre ka... <strong>BFS</strong> bilkul aise hi kaam karta hai: pehle start se 1 step door ke saare states, phir 2 step door ke saare, phir 3... Isliye jo goal sabse kam <em>steps</em> mein milta hai, BFS wahi pehle dhoondhta hai. Par agar sadkon ki length alag-alag ho (ek sadak 1 km, doosri 12 km), toh "kam steps" ka matlab "kam km" nahi hota. Tab chahiye <strong>UCS</strong>: lehar ko steps se nahi, <em>actual cost</em> se phailao.`,
      hinglish: `<strong>BFS rule:</strong> sabse <strong>shallow</strong> (kam depth wala) node pehle expand karo ⇒ frontier = <strong>FIFO Queue</strong> (jo pehle aaya, wo pehle nikla). <strong>UCS rule:</strong> sabse kam <strong>path cost g(n)</strong> wala node pehle expand karo ⇒ frontier = <strong>Priority Queue (min-heap) on g(n)</strong>. Yahan <code>g(n)</code> = start se node n tak ka actual cost.`,
      html: `
        <div class="walkthrough-card">
          <h4>📖 Dry-Run 1: BFS on Tree T1 (goal = G) — goal test on POP</h4>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Step</th><th>Queue before pop (front → back)</th><th>Popped</th><th>Goal?</th><th>Enqueued (at back)</th><th>Queue after</th></tr></thead>
              <tbody>
                <tr><td>1</td><td>[A]</td><td>A</td><td>No</td><td>B, C</td><td>[B, C]</td></tr>
                <tr><td>2</td><td>[B, C]</td><td>B</td><td>No</td><td>D, E</td><td>[C, D, E]</td></tr>
                <tr><td>3</td><td>[C, D, E]</td><td>C</td><td>No</td><td>F, G</td><td>[D, E, F, G]</td></tr>
                <tr><td>4</td><td>[D, E, F, G]</td><td>D</td><td>No</td><td>H</td><td>[E, F, G, H]</td></tr>
                <tr><td>5</td><td>[E, F, G, H]</td><td>E</td><td>No</td><td>I</td><td>[F, G, H, I]</td></tr>
                <tr><td>6</td><td>[F, G, H, I]</td><td>F</td><td>No</td><td>J</td><td>[G, H, I, J]</td></tr>
                <tr><td>7</td><td>[G, H, I, J]</td><td>G</td><td class="t-true">YES</td><td>stop</td><td></td></tr>
              </tbody>
            </table>
          </div>
          <div class="walkthrough-step">BFS ne level-by-level chal kar <strong>6 nodes</strong> (A, B, C, D, E, F) expand kiye. DFS ne isi goal ke liye 9 kiye the. Par queue mein ek waqt pe <strong>4 nodes</strong> the (DFS ke stack mein max 3) — tree bada hoga toh ye fark bahut badh jaayega.</div>
        </div>

        <div class="walkthrough-card">
          <h4>📖 Dry-Run 2: Same BFS, but goal test on GENERATION ("early goal test")</h4>
          <div class="walkthrough-step"><ul class="point-list"><li>Step 1: pop A, generate B, C (koi goal nahi).</li><li>Step 2: pop B, generate D, E (koi goal nahi).</li></ul></div>
          <div class="walkthrough-step">Step 3: pop C, generate F, G → <strong>G generate hote hi goal test pass ⇒ stop</strong>. Sirf <strong>3 nodes</strong> (A, B, C) expand hue.</div>
          <div class="walkthrough-step"><strong>BFS ke liye early test safe hai:</strong> BFS mein jo goal pehle generate hota hai wo sabse shallow hai, aur jab saare step costs barabar hon toh shallow = sasta. Isliye BFS early test se optimality nahi khota, bas kaam bachata hai. (GATE ke 2024 Q.44 jaise questions mein dono conventions se check kar lena.)</div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>📊 BFS properties</h4>
            <ul>
              <li><strong>Complete:</strong> Yes, agar b finite hai (har level finite hai, toh depth d tak zaroor pahunchega).</li>
              <li><strong>Optimal:</strong> Yes <em>sirf jab saare step costs equal hon</em> (tab shallowest goal = cheapest goal).</li>
              <li><strong>Time:</strong> early goal test ke saath worst case b + b² + … + b<sup>d</sup> = <strong>O(b<sup>d</sup>)</strong>. Pop pe test karo toh depth-d nodes bhi expand ho jaate hain ⇒ <strong>O(b<sup>d+1</sup>)</strong>.</li>
              <li><strong>Space:</strong> same as time — poora last level frontier mein baitha hota hai ⇒ O(b<sup>d</sup>). Ye BFS ki sabse badi problem hai: b = 10, d = 8 pe ≈ 10<sup>8</sup> nodes memory mein.</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>⚠️ BFS weighted graph pe fail (UCS ki zaroorat)</h4>
            <p>Graph W (neeche) pe BFS chalao: pop S → queue [A, B]; pop A → children B (already in queue), C, G → queue [B, C, G]. G mil gaya with parent A ⇒ BFS ka answer <strong>S → A → G, cost 1 + 12 = 13</strong>. Par S → A → B → C → G ka cost sirf 1 + 2 + 2 + 3 = <strong>8</strong> hai! BFS ne "kam edges" wala path diya, "kam cost" wala nahi.</p>
          </div>
        </div>

        <div class="diagram-box">
          <svg viewBox="0 0 660 250" width="660" xmlns="http://www.w3.org/2000/svg"><defs><marker id="m4w-334155" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#334155"/></marker></defs><text x="330.0" y="18" text-anchor="middle" font-weight="800" font-size="13" fill="#334155">Graph W (directed, weighted) — goal G</text><line x1="76.6" y1="133.1" x2="211.5" y2="77.6" stroke="#334155" stroke-width="2" marker-end="url(#m4w-334155)"/><line x1="76.5" y1="147.3" x2="211.7" y2="206.9" stroke="#334155" stroke-width="2" marker-end="url(#m4w-334155)"/><line x1="230.0" y1="88.0" x2="230.0" y2="195.0" stroke="#334155" stroke-width="2" marker-end="url(#m4w-334155)"/><line x1="246.9" y1="76.2" x2="401.2" y2="133.1" stroke="#334155" stroke-width="2" marker-end="url(#m4w-334155)"/><line x1="246.7" y1="208.4" x2="401.4" y2="147.3" stroke="#334155" stroke-width="2" marker-end="url(#m4w-334155)"/><path d="M 247.0 64.2 Q 450 -5 585.6 126.1" fill="none" stroke="#334155" stroke-width="2" marker-end="url(#m4w-334155)"/><line x1="438.0" y1="140.0" x2="580.0" y2="140.0" stroke="#334155" stroke-width="2" marker-end="url(#m4w-334155)"/><rect x="137.5" y="96.0" width="15" height="17" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1"/><text x="145.0" y="109.0" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">1</text><rect x="137.5" y="168.5" width="15" height="17" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1"/><text x="145.0" y="181.5" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">4</text><rect x="210.5" y="133.5" width="15" height="17" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1"/><text x="218.0" y="146.5" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">2</text><rect x="317.5" y="96.0" width="15" height="17" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1"/><text x="325.0" y="109.0" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">5</text><rect x="317.5" y="168.5" width="15" height="17" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1"/><text x="325.0" y="181.5" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">2</text><rect x="422.2" y="36.1" width="22" height="17" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1"/><text x="433.2" y="49.1" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">12</text><rect x="502.5" y="131.0" width="15" height="17" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1"/><text x="510.0" y="144.0" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">3</text><circle cx="60" cy="140" r="18" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2"/><text x="60" y="145" text-anchor="middle" font-weight="800" font-size="13" fill="#1e1b4b">S</text><circle cx="230" cy="70" r="18" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="230" y="75" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">A</text><circle cx="230" cy="215" r="18" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="230" y="220" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">B</text><circle cx="420" cy="140" r="18" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="420" y="145" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">C</text><circle cx="600" cy="140" r="18" fill="#d1fae5" stroke="#059669" stroke-width="2"/><text x="600" y="145" text-anchor="middle" font-weight="800" font-size="13" fill="#064e3b">G</text></svg>
          <div class="diagram-caption">Graph W: S → A → G sirf 2 edges ka hai par cost 13; S → A → B → C → G 4 edges ka hai par cost 8 (optimal).</div>
        </div>

        <h4 style="margin:16px 0 6px;">💰 Uniform-Cost Search (UCS)</h4>
        <div class="mini-card" style="margin-bottom:12px;">
          <p><strong>Algorithm:</strong> frontier = priority queue ordered by <code>g(n)</code>. Har step:</p><ul class="point-list"><li>(1) sabse kam g wala node pop karo;</li><li>(2) <strong>ab</strong> goal test karo;</li><li>(3) explored mein daalo;</li><li>(4) har child ke liye <code>g(child) = g(parent) + c(parent, child)</code> nikalo — agar child naya hai toh frontier mein daalo; agar child pehle se frontier mein kisi bade g ke saath hai toh usko <strong>naye chhote g se replace</strong> karo (parent bhi update); agar explored hai toh ignore.</li></ul>
        </div>

        <div class="walkthrough-card">
          <h4>📖 Dry-Run 3: UCS on Graph W (goal test on POP)</h4>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Step</th><th>Frontier before pop (node:g)</th><th>Popped</th><th>Goal?</th><th>Children: g = g(parent) + cost</th><th>Frontier after</th></tr></thead>
              <tbody>
                <tr><td>1</td><td>[S:0]</td><td>S</td><td>No</td><td>A: 0+1 = 1 (new), B: 0+4 = 4 (new)</td><td>[A:1, B:4]</td></tr>
                <tr><td>2</td><td>[A:1, B:4]</td><td>A</td><td>No</td><td>B: 1+2 = <strong>3 &lt; 4 → update</strong>; C: 1+5 = 6 (new); G: 1+12 = 13 (new — goal generated, par STOP mat karo!)</td><td>[B:3, C:6, G:13]</td></tr>
                <tr><td>3</td><td>[B:3, C:6, G:13]</td><td>B</td><td>No</td><td>C: 3+2 = <strong>5 &lt; 6 → update</strong></td><td>[C:5, G:13]</td></tr>
                <tr><td>4</td><td>[C:5, G:13]</td><td>C</td><td>No</td><td>G: 5+3 = <strong>8 &lt; 13 → update</strong></td><td>[G:8]</td></tr>
                <tr><td>5</td><td>[G:8]</td><td>G</td><td class="t-true">YES</td><td>stop</td><td></td></tr>
              </tbody>
            </table>
          </div>
          <div class="walkthrough-step"><strong>Path (parent pointers):</strong> G ← C ← B ← A ← S ⇒ <strong>S → A → B → C → G, cost 8</strong> = optimal ✅. Expanded: S, A, B, C.</div>
          <div class="walkthrough-step"><strong>Agar early goal test kiya hota:</strong> step 2 mein G (g = 13) generate hote hi stop ⇒ galat answer 13. <strong>Isliye UCS mein goal test hamesha POP pe.</strong></div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>🤔 Pop pe test kyun sahi hai? (Optimality proof idea)</h4>
            <p>UCS nodes ko <strong>non-decreasing g order</strong> mein pop karta hai. Jab koi node pop hota hai, frontier ke baaki sab nodes ka g usse ≥ hai. Koi bhi doosra rasta kisi frontier node se hokar hi jaayega, aur step costs ≥ 0 hain, toh wo rasta isse sasta nahi ho sakta. Isliye <em>jab goal pop hota hai</em>, uska g = C* (optimal). Generate ke waqt ye guarantee nahi hoti — sasta rasta abhi kisi unexpanded node ke peeche chhupa ho sakta hai (jaise G:13 vs G:8).</p>
          </div>
          <div class="mini-card">
            <h4>📊 UCS properties</h4>
            <ul>
              <li><strong>Complete:</strong> Yes, agar b finite aur har step cost ≥ ε &gt; 0. (Zero-cost actions ka infinite sequence ho toh g badhta hi nahi, UCS wahin ghoomta reh sakta hai.)</li>
              <li><strong>Optimal:</strong> Yes (kisi bhi non-negative costs ke liye).</li>
              <li><strong>Time &amp; Space:</strong> <span class="formula-pill">O(b<sup>1 + ⌊C*/ε⌋</sup>)</span></li>
              <li><strong>Saare costs equal</strong> hon toh UCS ka expansion order BFS jaisa (level by level).</li>
              <li>UCS = Dijkstra ka algorithm, bas goal milte hi ruk jaata hai.</li>
            </ul>
          </div>
        </div>

        <div class="walkthrough-card">
          <h4>🔢 O(b<sup>1 + ⌊C*/ε⌋</sup>) ka matlab (slowly)</h4>
          <div class="walkthrough-step">UCS goal pop karne se pehle har woh node expand karta hai jiska g &lt; C* hai.</div>
          <div class="walkthrough-step">Har step ka cost kam se kam ε hai ⇒ cost ≤ C* wale path mein zyada se zyada ⌊C*/ε⌋ steps ho sakte hain ⇒ UCS ⌊C*/ε⌋ depth tak jaata hai, aur unke children (ek level aur) generate karta hai ⇒ exponent 1 + ⌊C*/ε⌋.</div>
          <div class="walkthrough-step"><strong>Example:</strong> b = 3, C* = 10, ε = 2 ⇒ ⌊10/2⌋ = 5 ⇒ bound 3<sup>1+5</sup> = 3⁶ = <strong>729</strong> nodes.</div>
          <div class="walkthrough-step">Saare costs = ε hon toh C*/ε = d ⇒ O(b<sup>d+1</sup>) — bilkul BFS (pop-test) jaisa.</div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>❌ Common mistakes</h4>
            <ul>
              <li>UCS mein goal generate hote hi ruk jaana (sabse common galti).</li>
              <li>Frontier mein pehle se maujood node ka g update karna bhool jaana (step 2 mein B:4 → B:3).</li>
              <li>"BFS optimal hai" bina condition ke likhna — sirf equal step costs pe.</li>
              <li>UCS ko "greedy" samajhna: UCS sirf <em>peeche ka</em> cost g(n) dekhta hai, goal ki disha ka andaza nahi.</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>🎯 Quick GATE-style check</h4>
            <p><strong>Q:</strong> Graph W pe UCS chalao par goal test <em>generation</em> pe karo. Kaunsa path/cost milega?<br/><strong>A:</strong> Step 2 (A expand) mein G g = 13 ke saath generate hota hai ⇒ return S → A → G, cost <strong>13</strong> (optimal 8 nahi). Moral: UCS + early goal test = <strong>not optimal</strong>.</p>
          </div>
        </div>
        <div class="mini-card"><h4>✅ Takeaway</h4><p>BFS = queue, shallowest-first, optimal sirf equal costs pe, memory O(b<sup>d</sup>). UCS = PQ on g, cheapest-first, hamesha optimal (costs ≥ ε &gt; 0) — <strong>goal test sirf pop pe</strong>.</p></div>
      `,
      trap: `Question "goal test on generation" ya "on expansion" kuch na bole toh: BFS/DFS ke liye dono se answer check karo (options usually same aate hain); UCS aur A* ke liye <strong>hamesha expansion (pop)</strong> pe test karo. Weighted graph pe BFS ka answer optimal maanna galat hai.`
    },
    {
      title: '4.4 Tree Search vs Graph Search + Practice on DFS, BFS, UCS (L15)',
      lec: 'Lecture 15',
      beginner: `<strong>🌱 Zero-to-Hero (Diary rakho ya nahi?):</strong> Ek naye sheher mein ghoomte hue agar tum ye likh kar na rakho ki "kaunse chaurahe pe main ho aaya hoon", toh ho sakta hai tum ek hi gol chakkar mein baar-baar ghoomte raho. <strong>Tree search</strong> = bina diary ke ghoomna (har baar naya maan lena). <strong>Graph search</strong> = diary (explored set) rakhna aur jo jagah dekh li, use dobara expand na karna. Diary ka fayda: time bachta hai, loops khatam. Diary ka kharcha: memory.`,
      hinglish: `<strong>Tree search:</strong> koi explored set nahi — har generated child frontier mein jaata hai, chahe wo state pehle dekh chuke hon. Isliye repeated states aur cycles mein infinite loop possible. <strong>Graph search:</strong> explored set rakho; jo state expand ho chuki ya frontier mein hai, use dobara mat daalo (UCS/A* mein frontier wali state ka cost chhota mile toh update karo). Har state <strong>ek hi baar</strong> expand hoti hai.`,
      html: `
        <div class="diagram-box">
          <svg viewBox="0 0 600 225" width="600" xmlns="http://www.w3.org/2000/svg"><defs><marker id="m4r-334155" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#334155"/></marker></defs><text x="300.0" y="18" text-anchor="middle" font-weight="800" font-size="13" fill="#334155">Graph U ka search tree (sirf depth 2 tak) — red = repeated states</text><line x1="284.2" y1="53.5" x2="187.6" y2="105.5" stroke="#334155" stroke-width="2" marker-end="url(#m4r-334155)"/><line x1="315.8" y1="53.5" x2="412.4" y2="105.5" stroke="#334155" stroke-width="2" marker-end="url(#m4r-334155)"/><line x1="155.6" y1="125.8" x2="86.0" y2="178.0" stroke="#334155" stroke-width="2" marker-end="url(#m4r-334155)"/><line x1="170.0" y1="133.0" x2="170.0" y2="170.0" stroke="#334155" stroke-width="2" marker-end="url(#m4r-334155)"/><line x1="184.4" y1="125.8" x2="254.0" y2="178.0" stroke="#334155" stroke-width="2" marker-end="url(#m4r-334155)"/><line x1="415.6" y1="125.8" x2="346.0" y2="178.0" stroke="#334155" stroke-width="2" marker-end="url(#m4r-334155)"/><line x1="430.0" y1="133.0" x2="430.0" y2="170.0" stroke="#334155" stroke-width="2" marker-end="url(#m4r-334155)"/><line x1="444.4" y1="125.8" x2="514.0" y2="178.0" stroke="#334155" stroke-width="2" marker-end="url(#m4r-334155)"/><circle cx="300" cy="45" r="18" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2"/><text x="300" y="50" text-anchor="middle" font-weight="800" font-size="13" fill="#1e1b4b">S</text><circle cx="170" cy="115" r="18" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="170" y="120" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">A</text><circle cx="430" cy="115" r="18" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="430" y="120" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">B</text><circle cx="70" cy="190" r="18" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><text x="70" y="195" text-anchor="middle" font-weight="800" font-size="13" fill="#7f1d1d">S</text><circle cx="170" cy="190" r="18" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><text x="170" y="195" text-anchor="middle" font-weight="800" font-size="13" fill="#7f1d1d">B</text><circle cx="270" cy="190" r="18" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="270" y="195" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">C</text><circle cx="330" cy="190" r="18" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><text x="330" y="195" text-anchor="middle" font-weight="800" font-size="13" fill="#7f1d1d">S</text><circle cx="430" cy="190" r="18" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><text x="430" y="195" text-anchor="middle" font-weight="800" font-size="13" fill="#7f1d1d">A</text><circle cx="530" cy="190" r="18" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="530" y="195" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">D</text></svg>
          <div class="diagram-caption">Graph U ka search tree: depth 2 pe hi 6 mein se 4 nodes (red) aisi states hain jo pehle aa chuki hain. Tree search inhe phir se expand karega; graph search nahi.</div>
        </div>

        <div class="grid-2">
          <div class="walkthrough-card">
            <h4>📖 DFS <em>tree search</em> on Graph U → infinite loop</h4>
            <div class="walkthrough-step">Neighbours alphabetical order mein pop hon (isliye ulta push).</div>
            <div class="walkthrough-step">1. Pop S → push B, A → stack [A, B]</div>
            <div class="walkthrough-step">2. Pop A → neighbours B, C, S → push S, C, B → [B, C, S, B]</div>
            <div class="walkthrough-step">3. Pop B → neighbours A, D, S → push S, D, A → [A, D, S, C, S, B]</div>
            <div class="walkthrough-step">4. Pop A → push S, C, B → [B, C, S, D, S, C, S, B]</div>
            <div class="walkthrough-step">5. Pop B → phir A → phir B → … <strong>A, B, A, B, … forever</strong>. Stack badhta jaata hai, G kabhi nahi milta. ⇒ DFS tree search cyclic graph pe <strong>incomplete</strong>.</div>
          </div>
          <div class="walkthrough-card">
            <h4>📖 DFS <em>graph search</em> on Graph U → finds G</h4>
            <div class="walkthrough-step">Rule: pop karo; agar state explored hai toh skip; warna explored mein daalo aur <em>unexplored</em> neighbours push karo.</div>
            <div class="walkthrough-step">1. Pop S, explored {S} → push B, A → [A, B]</div>
            <div class="walkthrough-step">2. Pop A, explored {S, A} → unexplored B, C → push C, B → [B, C, B]</div>
            <div class="walkthrough-step">3. Pop B, explored {S, A, B} → unexplored D → push D → [D, C, B]</div>
            <div class="walkthrough-step">4. Pop D, explored {S, A, B, D} → unexplored G → push G → [G, C, B]</div>
            <div class="walkthrough-step">5. Pop G → <strong>GOAL</strong>. Path S → A → B → D → G (4 steps; shortest 3 hai ⇒ DFS phir se non-optimal).</div>
          </div>
        </div>

        <div class="walkthrough-card">
          <h4>📖 Same graph, both ways: UCS on Graph W (tree search vs graph search)</h4>
          <div class="walkthrough-step"><strong>Graph search</strong> (4.3 wala trace): pops = S:0, A:1, B:3, C:5, G:8 ⇒ <strong>5 pops</strong>.</div>
          <div class="walkthrough-step"><strong>Tree search</strong> (koi explored set nahi, koi update nahi — har path ek alag node):</div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Step</th><th>Popped (node:g)</th><th>Children added</th><th>Frontier after (sorted by g)</th></tr></thead>
              <tbody>
                <tr><td>1</td><td>S:0</td><td>A:1, B:4</td><td>[A:1, B:4]</td></tr>
                <tr><td>2</td><td>A:1</td><td>B:3, C:6, G:13</td><td>[B:3, B:4, C:6, G:13]</td></tr>
                <tr><td>3</td><td>B:3 (via S-A)</td><td>C:5</td><td>[B:4, C:5, C:6, G:13]</td></tr>
                <tr><td>4</td><td><strong style="color:#dc2626">B:4 (via S) — B dobara!</strong></td><td>C:6</td><td>[C:5, C:6, C:6, G:13]</td></tr>
                <tr><td>5</td><td>C:5 (via S-A-B)</td><td>G:8</td><td>[C:6, C:6, G:8, G:13]</td></tr>
                <tr><td>6</td><td><strong style="color:#dc2626">C:6 — C dobara!</strong></td><td>G:9</td><td>[C:6, G:8, G:9, G:13]</td></tr>
                <tr><td>7</td><td><strong style="color:#dc2626">C:6 — C teesri baar!</strong></td><td>G:9</td><td>[G:8, G:9, G:9, G:13]</td></tr>
                <tr><td>8</td><td>G:8</td><td>GOAL ✅</td><td></td></tr>
              </tbody>
            </table>
          </div>
          <div class="walkthrough-step">Answer dono mein same (cost 8, kyunki UCS optimal hai), par tree search ne <strong>8 pops</strong> kiye — B do baar, C teen baar expand hua. Bade graphs mein ye repetition exponential ho jaata hai.</div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>⚖️ Trade-off</h4>
            <ul>
              <li><strong>Graph search:</strong> har state ek baar ⇒ time ≈ number of states (cycles ka koi dar nahi). Par explored set memory leta hai — DFS ka O(b·m) space advantage khatam ho jaata hai.</li>
              <li><strong>Tree search:</strong> memory kam (DFS/IDS ke liye important), par repeated states ka time waste aur cycles mein loop.</li>
              <li>A* mein graph search ke saath ek extra condition (consistency) chahiye — 4.9 mein dekhenge.</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>❌ Common confusion</h4>
            <p>"Graph search" ka matlab ye nahi ki problem graph hai aur "tree search" ka matlab problem tree hai. Dono <em>algorithms</em> kisi bhi state space pe chal sakte hain — fark sirf itna hai ki explored set rakha ya nahi. Agar state space khud ek tree hai (jaise T1), toh dono same kaam karte hain.</p>
          </div>
        </div>

        <h4 style="margin:16px 0 6px;">🏋️ Practice: DFS, BFS, UCS on one graph (tie-breaking = alphabetical, graph search, goal test on pop)</h4>
        <div class="diagram-box">
          <svg viewBox="0 0 640 275" width="640" xmlns="http://www.w3.org/2000/svg"><defs><marker id="m4p-334155" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#334155"/></marker></defs><text x="320.0" y="18" text-anchor="middle" font-weight="800" font-size="13" fill="#334155">Practice Graph P (directed) — tie-break: alphabetical</text><line x1="76.1" y1="137.0" x2="202.1" y2="73.9" stroke="#334155" stroke-width="2" marker-end="url(#m4p-334155)"/><line x1="76.1" y1="153.0" x2="202.1" y2="216.1" stroke="#334155" stroke-width="2" marker-end="url(#m4p-334155)"/><line x1="237.9" y1="63.0" x2="380.1" y2="47.2" stroke="#334155" stroke-width="2" marker-end="url(#m4p-334155)"/><line x1="236.4" y1="72.3" x2="381.7" y2="136.9" stroke="#334155" stroke-width="2" marker-end="url(#m4p-334155)"/><line x1="236.4" y1="217.7" x2="381.7" y2="153.1" stroke="#334155" stroke-width="2" marker-end="url(#m4p-334155)"/><line x1="237.9" y1="227.0" x2="380.1" y2="242.8" stroke="#334155" stroke-width="2" marker-end="url(#m4p-334155)"/><line x1="415.7" y1="53.7" x2="562.5" y2="135.3" stroke="#334155" stroke-width="2" marker-end="url(#m4p-334155)"/><line x1="418.0" y1="145.0" x2="560.0" y2="145.0" stroke="#334155" stroke-width="2" marker-end="url(#m4p-334155)"/><line x1="415.7" y1="236.3" x2="562.5" y2="154.7" stroke="#334155" stroke-width="2" marker-end="url(#m4p-334155)"/><rect x="132.5" y="96.0" width="15" height="17" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1"/><text x="140.0" y="109.0" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">2</text><rect x="132.5" y="176.0" width="15" height="17" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1"/><text x="140.0" y="189.0" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">2</text><rect x="302.5" y="46.0" width="15" height="17" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1"/><text x="310.0" y="59.0" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">2</text><rect x="302.5" y="96.0" width="15" height="17" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1"/><text x="310.0" y="109.0" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">1</text><rect x="302.5" y="176.0" width="15" height="17" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1"/><text x="310.0" y="189.0" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">3</text><rect x="302.5" y="226.0" width="15" height="17" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1"/><text x="310.0" y="239.0" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">1</text><rect x="482.5" y="86.0" width="15" height="17" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1"/><text x="490.0" y="99.0" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">3</text><rect x="482.5" y="136.0" width="15" height="17" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1"/><text x="490.0" y="149.0" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">3</text><rect x="482.5" y="186.0" width="15" height="17" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1"/><text x="490.0" y="199.0" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">5</text><circle cx="60" cy="145" r="18" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2"/><text x="60" y="150" text-anchor="middle" font-weight="800" font-size="13" fill="#1e1b4b">S</text><circle cx="220" cy="65" r="18" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="220" y="70" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">A</text><circle cx="220" cy="225" r="18" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="220" y="230" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">B</text><circle cx="400" cy="45" r="18" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="400" y="50" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">C</text><circle cx="400" cy="145" r="18" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="400" y="150" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">D</text><circle cx="400" cy="245" r="18" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="400" y="250" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">E</text><circle cx="580" cy="145" r="18" fill="#d1fae5" stroke="#059669" stroke-width="2"/><text x="580" y="150" text-anchor="middle" font-weight="800" font-size="13" fill="#064e3b">G</text></svg>
          <div class="diagram-caption">Practice Graph P. Chaar paths G tak: S-A-C-G (7), S-A-D-G (6), S-B-D-G (8), S-B-E-G (8).</div>
        </div>
        <div class="grid-2">
          <div class="walkthrough-card">
            <h4>BFS on P</h4>
            <div class="walkthrough-step">1. Pop S → add A, B → [A, B]</div>
            <div class="walkthrough-step">2. Pop A → add C, D → [B, C, D]</div>
            <div class="walkthrough-step">3. Pop B → D already in queue ✗, add E → [C, D, E]</div>
            <div class="walkthrough-step">4. Pop C → add G (parent C) → [D, E, G]</div>
            <div class="walkthrough-step">5. Pop D → G already in queue ✗ → [E, G]</div>
            <div class="walkthrough-step">6. Pop E → G already ✗ → [G]</div>
            <div class="walkthrough-step">7. Pop G → GOAL. <strong>Expansion order: S, A, B, C, D, E</strong>. Path S-A-C-G, cost 2+2+3 = <strong>7</strong> (3 edges = shallowest, par sabse sasta nahi). Early goal test pe step 4 mein ruk jaata (expanded S, A, B, C).</div>
          </div>
          <div class="walkthrough-card">
            <h4>DFS on P</h4>
            <div class="walkthrough-step">1. Pop S → push B, A → [A, B]</div>
            <div class="walkthrough-step">2. Pop A → push D, C → [C, D, B]</div>
            <div class="walkthrough-step">3. Pop C → push G → [G, D, B]</div>
            <div class="walkthrough-step">4. Pop G → GOAL. <strong>Expansion order: S, A, C</strong>. Path S-A-C-G, cost <strong>7</strong>.</div>
            <div class="walkthrough-step"><strong>Observation:</strong> DFS ne sirf 3 nodes expand kiye (lucky — goal pehli branch mein tha), par cost optimal nahi.</div>
          </div>
        </div>
        <div class="walkthrough-card">
          <h4>UCS on P (ties broken alphabetically)</h4>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Step</th><th>Frontier before pop</th><th>Popped</th><th>Children (g)</th><th>Frontier after</th></tr></thead>
              <tbody>
                <tr><td>1</td><td>[S:0]</td><td>S</td><td>A:2, B:2</td><td>[A:2, B:2]</td></tr>
                <tr><td>2</td><td>[A:2, B:2]</td><td>A (tie → alphabetical)</td><td>C:4, D:3</td><td>[B:2, D:3, C:4]</td></tr>
                <tr><td>3</td><td>[B:2, D:3, C:4]</td><td>B</td><td>D:5 (not better than 3 ✗), E:3</td><td>[D:3, E:3, C:4]</td></tr>
                <tr><td>4</td><td>[D:3, E:3, C:4]</td><td>D (tie → alphabetical)</td><td>G:6</td><td>[E:3, C:4, G:6]</td></tr>
                <tr><td>5</td><td>[E:3, C:4, G:6]</td><td>E</td><td>G:8 (not better ✗)</td><td>[C:4, G:6]</td></tr>
                <tr><td>6</td><td>[C:4, G:6]</td><td>C</td><td>G:7 (not better ✗)</td><td>[G:6]</td></tr>
                <tr><td>7</td><td>[G:6]</td><td>G</td><td class="t-true">GOAL</td><td></td></tr>
              </tbody>
            </table>
          </div>
          <div class="walkthrough-step"><strong>Expansion order: S, A, B, D, E, C, G</strong>. Path S-A-D-G, cost <strong>6</strong> = optimal ✅. Dhyan do: G (g = 6) step 4 mein generate ho gaya tha, par E:3 aur C:4 ab bhi sasti thi, isliye unhe pehle pop kiya — tab jaake confirm hua ki 6 se sasta koi rasta nahi.</div>
        </div>

        <div class="walkthrough-card">
          <h4>🎯 GATE DA 2024 Q.44 (2 marks) — BFS vs DFS states expanded</h4>
          <div class="walkthrough-step"><strong>Question (own words):</strong> Start state 1. State n ke successors n+1 aur n+2 hain. Unexpanded list ke states <em>ascending order of numbers</em> mein expand hote hain, aur pehle se expanded states list mein dobara nahi daale jaate. Goal state 6 tak pahunchne mein: (A) BFS zyada states expand karta hai, (B) DFS zyada, (C) dono barabar, (D) dono 6 tak nahi pahunchte.</div>
          <div class="walkthrough-step"><strong>Pehchano:</strong> "expanded states not added again" ⇒ <strong>graph search</strong>. Tie rule = chhota number pehle.</div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Step</th><th>BFS: pop → list (queue)</th><th>DFS: pop → smallest child next (stack)</th></tr></thead>
              <tbody>
                <tr><td>1</td><td>pop 1 → add 2, 3 → [2, 3]</td><td>pop 1 → children 2, 3 → next 2</td></tr>
                <tr><td>2</td><td>pop 2 → 3 already waiting, add 4 → [3, 4]</td><td>pop 2 → children 3, 4 → next 3</td></tr>
                <tr><td>3</td><td>pop 3 → add 5 → [4, 5]</td><td>pop 3 → children 4, 5 → next 4</td></tr>
                <tr><td>4</td><td>pop 4 → add 6 → [5, 6] &nbsp;(6 generated)</td><td>pop 4 → children 5, 6 → (6 generated) next 5</td></tr>
                <tr><td>5</td><td>pop 5 → add 7 → [6, 7]</td><td>pop 5 → children 6, 7 → next 6</td></tr>
                <tr><td>6</td><td>pop 6 → GOAL</td><td>pop 6 → GOAL</td></tr>
              </tbody>
            </table>
          </div>
          <div class="walkthrough-step"><strong>Count:</strong> goal test on pop ⇒ dono ne {1, 2, 3, 4, 5} = 5 states expand kiye. Goal test on generation ⇒ dono {1, 2, 3, 4} = 4 pe ruk jaate. <strong>Har convention mein barabar ⇒ Answer (C)</strong>. Reason: "smallest number first" rule ki wajah se is particular state space mein DFS ka rasta bhi 1, 2, 3, 4, 5 hi banta hai.</div>
        </div>
        <div class="mini-card"><h4>✅ Takeaway</h4><p>Graph search = explored set ⇒ har state ek baar, no infinite loops, par memory. Tree search = no memory of visited states ⇒ repeated work aur cycles. Trace karte waqt tie-breaking rule aur "already in frontier/explored" checks har step pe likho.</p></div>
      `,
      trap: `BFS graph search mein child ko frontier mein daalne se pehle check karo: "explored mein hai? frontier mein already hai?" — dono mein se kuch bhi ho toh skip. UCS mein frontier wale node ka <strong>cost chhota mile toh update</strong> karo, skip nahi. Ye do rules mix karna sabse common trace-error hai.`
    },
    {
      title: '4.5 Iterative Deepening Search (IDS) & Bidirectional Search (L16)',
      lec: 'Lecture 16',
      beginner: `<strong>🌱 Zero-to-Hero (Dono duniya ka best):</strong> DFS memory mein sasta hai par incomplete; BFS complete aur (equal costs pe) optimal hai par memory khaata hai. <strong>IDS</strong> kehta hai: "DLS chalao limit 0 ke saath, phir 1, phir 2, phir 3... jab tak goal na mile." Har round DFS jaisa memory-sasta hai, aur limit ek-ek badhne se pehla goal sabse shallow wala milta hai — bilkul BFS jaisa. <strong>Bidirectional search</strong> ek alag trick hai: ek search start se aage, ek goal se peeche, aur dono beech mein mil jaayein — jaise ek surang dono taraf se khodna.`,
      hinglish: `<strong>IDS:</strong> for l = 0, 1, 2, …: run DLS(l); goal mile toh return. Upar ke levels baar-baar generate hote hain, par kyunki zyaadatar nodes sabse neeche wale level pe hote hain (4.1 ka fact), ye repetition sasta padta hai. <strong>Bidirectional:</strong> do searches (S se forward, G se backward); jaise hi ek ka generated node doosre ke reached set mein mile, path jod do. Kaam ≈ 2·b<sup>d/2</sup> instead of b<sup>d</sup>.`,
      html: `
        <div class="walkthrough-card">
          <h4>📖 Dry-Run: IDS on Tree T1 (goal = G at depth 2) — iteration by iteration</h4>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Iteration (limit l)</th><th>DLS visit order (DFS, left-to-right, depth ≤ l)</th><th>Nodes visited</th><th>Result</th></tr></thead>
              <tbody>
                <tr><td>l = 0</td><td>A</td><td>1</td><td>A goal nahi, aur limit pe ruk gaye ⇒ CUTOFF → limit badhao</td></tr>
                <tr><td>l = 1</td><td>A, B, C</td><td>3</td><td>CUTOFF → limit badhao</td></tr>
                <tr><td>l = 2</td><td>A, B, D, E, C, F, G</td><td>7</td><td class="t-true">G found ✅ (path A → C → G)</td></tr>
              </tbody>
            </table>
          </div>
          <div class="walkthrough-step"><strong>Total visits</strong> = 1 + 3 + 7 = <strong>11</strong>. BFS (pop test) ne 7 nodes pop kiye the (A–G). Extra kaam sirf 4 visits ka — aur wo bhi upar ke chhote levels ka (A teen baar, B aur C do baar).</div>
          <div class="walkthrough-step"><strong>Memory:</strong> har iteration ek DLS hai ⇒ stack mein O(b·l) nodes. BFS ki tarah poora level store nahi karna padta.</div>
          <div class="walkthrough-step"><strong>Optimal kyun (unit cost)?</strong> Limit d − 1 tak koi goal nahi mila, iska matlab depth &lt; d pe koi goal nahi hai. Limit d wali iteration mein pehla goal depth d pe hi milega ⇒ shallowest goal.</div>
        </div>

        <div class="walkthrough-card">
          <h4>🔢 IDS ka overhead kitna hai? (b = 10, d = 5)</h4>
          <div class="walkthrough-step"><strong>Counting rule:</strong> depth k ke nodes har us iteration mein generate hote hain jiska limit ≥ k hai, yaani iterations l = k, k+1, …, d mein ⇒ <strong>(d − k + 1) baar</strong>. (Root ko chhod kar ginte hain.)</div>
          <div class="walkthrough-step"><span class="formula-pill">N(IDS) = d·b + (d−1)·b² + … + 2·b<sup>d−1</sup> + 1·b<sup>d</sup></span></div>
          <div class="walkthrough-step">b = 10, d = 5: 5·10 + 4·100 + 3·1,000 + 2·10,000 + 1·100,000 = 50 + 400 + 3,000 + 20,000 + 100,000 = <strong>123,450</strong></div>
          <div class="walkthrough-step">BFS (depth d tak generate): 10 + 100 + 1,000 + 10,000 + 100,000 = <strong>111,110</strong></div>
          <div class="walkthrough-step">Ratio = 123,450 / 111,110 ≈ <strong>1.11</strong> ⇒ sirf ~11% extra kaam! Kyunki 100,000 (last level) baaki sab pe bhaari hai aur last level sirf ek baar generate hota hai. General ratio ≈ b/(b − 1).</div>
          <div class="walkthrough-step"><strong>Chhota b ho toh?</strong> b = 2, d = 5: IDS = 5·2 + 4·4 + 3·8 + 2·16 + 1·32 = 114 vs BFS = 2 + 4 + 8 + 16 + 32 = 62 ⇒ lagbhag double. Phir bhi dono O(b<sup>d</sup>) hi hain.</div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>📊 IDS properties</h4>
            <ul>
              <li><strong>Complete:</strong> Yes (b finite).</li>
              <li><strong>Optimal:</strong> Yes jab saare step costs equal hon (BFS jaisa).</li>
              <li><strong>Time:</strong> O(b<sup>d</sup>) &nbsp; <strong>Space:</strong> <span class="formula-pill">O(b·d)</span></li>
              <li><strong>Kab use karein:</strong> state space bada hai aur solution ki depth pata nahi — uninformed methods mein ye usually best choice hai.</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>❌ Common mistakes</h4>
            <ul>
              <li>Har iteration ko "pichhli iteration se aage continue" samajhna — galat. Har iteration <strong>root se fresh</strong> shuru hoti hai.</li>
              <li>Total count mein root ko include/exclude ka convention mix karna — question ka convention dekho.</li>
              <li>"IDS slow hai kyunki repeat karta hai" — repetition upar ke levels ka hai jo chhote hain; asymptotically BFS jitna hi.</li>
            </ul>
          </div>
        </div>

        <h4 style="margin:16px 0 6px;">↔️ Bidirectional Search</h4>
        <div class="diagram-box">
          <svg viewBox="0 0 640 245" width="640" xmlns="http://www.w3.org/2000/svg"><text x="160" y="18" text-anchor="middle" font-weight="800" font-size="12.5" fill="#334155">Ek-taraf BFS: radius d</text><circle cx="100" cy="115" r="85" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2"/><circle cx="100" cy="115" r="6" fill="#4f46e5"/><text x="100" y="105" text-anchor="middle" font-size="12" font-weight="800" fill="#1e1b4b">S</text><circle cx="185" cy="115" r="6" fill="#059669"/><text x="200" y="110" font-size="12" font-weight="800" fill="#064e3b">G</text><text x="100" y="232" text-anchor="middle" font-size="11.5" font-weight="700" fill="#4f46e5">~ b^d nodes</text><text x="470" y="18" text-anchor="middle" font-weight="800" font-size="12.5" fill="#334155">Bidirectional: do circles, radius d/2</text><circle cx="420" cy="115" r="43" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2"/><circle cx="505" cy="115" r="43" fill="#d1fae5" stroke="#059669" stroke-width="2"/><circle cx="377" cy="115" r="6" fill="#4f46e5"/><text x="368" y="104" text-anchor="end" font-size="12" font-weight="800" fill="#1e1b4b">S</text><circle cx="548" cy="115" r="6" fill="#059669"/><text x="557" y="104" text-anchor="start" font-size="12" font-weight="800" fill="#064e3b">G</text><circle cx="462" cy="115" r="5" fill="#dc2626"/><text x="462" y="175" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">meet point</text><text x="462" y="225" text-anchor="middle" font-size="11.5" font-weight="700" fill="#4f46e5">~ 2 · b^(d/2) nodes</text></svg>
          <div class="diagram-caption">Ek bada circle (radius d) vs do chhote circles (radius d/2). Area/nodes exponential hain, isliye do chhote circles bahut sasta.</div>
        </div>
        <div class="grid-2">
          <div class="mini-card">
            <h4>🤔 Kyun? Numbers se samjho</h4>
            <p>BFS depth d tak ≈ b<sup>d</sup> nodes. Bidirectional mein dono searches sirf d/2 tak jaati hain ⇒ ≈ b<sup>d/2</sup> + b<sup>d/2</sup> = 2·b<sup>d/2</sup>.<br/><strong>b = 10, d = 6:</strong> BFS ≈ 10⁶ = 1,000,000 vs bidirectional ≈ 2 × 10³ = <strong>2,000</strong> nodes — 500 guna kam!<br/>Yaad rakho: b<sup>d/2</sup> + b<sup>d/2</sup> ≪ b<sup>d</sup> — do chhote exponentials ka sum, bade exponential ka "aadha" nahi.</p>
          </div>
          <div class="walkthrough-card">
            <h4>📖 Mini trace on Graph U (BFS from both ends)</h4>
            <div class="walkthrough-step">Forward level 1: expand S → reached_F = {S, A, B}. Koi backward set {G} mein? Nahi.</div>
            <div class="walkthrough-step">Backward level 1: expand G → reached_B = {G, C, D}. Koi reached_F mein? Nahi.</div>
            <div class="walkthrough-step">Forward level 2: expand A → C generate hua — <strong>C reached_B mein hai ⇒ MEET</strong>.</div>
            <div class="walkthrough-step">Path jodo: S → A → C (forward) + C → G (backward) = <strong>S-A-C-G</strong>, length 3 ✅</div>
          </div>
        </div>
        <div class="grid-2">
          <div class="mini-card">
            <h4>✅ Kab apply hota hai? (conditions)</h4>
            <ul>
              <li><strong>Goal state explicitly pata ho</strong> (ek specific state, jaise 8-puzzle ka goal board). Agar goal sirf ek test hai ("koi bhi checkmate position"), toh peeche se shuru kahan se karein?</li>
              <li><strong>Predecessors nikaal sakein</strong> — actions reversible hon ya "kis state se yahan aa sakte hain" compute ho sake.</li>
              <li>Har generated node ko doosri side ke reached set mein jaldi check kar sakein (hash table).</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>📊 Properties</h4>
            <ul>
              <li>Dono taraf BFS ⇒ <strong>complete</strong> (b finite) aur <strong>optimal for unit costs</strong>.</li>
              <li><strong>Time &amp; Space:</strong> <span class="formula-pill">O(b<sup>d/2</sup>)</span>. Space bhi b<sup>d/2</sup> kyunki kam se kam ek side ka reached set memory mein rakhna padta hai (meeting check ke liye).</li>
              <li>Weighted graphs pe "pehli meeting pe ruk jao" hamesha optimal nahi — extra stopping condition chahiye (GATE level pe unit-cost version kaafi hai).</li>
            </ul>
          </div>
        </div>
        <div class="mini-card"><h4>✅ Takeaway</h4><p>IDS = DLS with l = 0, 1, 2, … ⇒ BFS ki completeness/optimality (unit cost) + DFS ki O(b·d) memory, sirf ~b/(b−1) guna extra time. Bidirectional = do half-depth searches ⇒ O(b<sup>d/2</sup>), par goal explicit aur actions reversible hone chahiye.</p></div>
      `,
      trap: `IDS ki <strong>space O(b·d)</strong> hai, O(b<sup>d</sup>) nahi; time O(b<sup>d</sup>) hai. Bidirectional ka time O(b<sup>d/2</sup>) hai — "O(b<sup>d</sup>/2)" likha option galat hai (b<sup>d/2</sup> = √(b<sup>d</sup>), half nahi).`
    },
    {
      title: '4.6 Uninformed Search: Summary & GATE-Style Questions (L17)',
      lec: 'Lecture 17',
      beginner: `<strong>🌱 Zero-to-Hero (Ek baar sab jod lo):</strong> Ab tak ke 6 algorithms (BFS, UCS, DFS, DLS, IDS, Bidirectional) sab <strong>uninformed</strong> hain — kisi ko nahi pata ki goal kis disha mein hai. Inme fark sirf<ul class="point-list"><li>(1) frontier ka data structure, aur</li><li>(2) uska nateeja — completeness, optimality, time, memory — ka hai.</li></ul>Is section mein hum "kab kaunsa" ki reasoning aur exam-style questions karenge. Poori complexity table last section (4.11) mein hai.`,
      hinglish: `<strong>Yaad rakhne ka tareeka:</strong> pehle frontier pehchano (Queue / Stack / PQ on g / Stack with limit / repeated DLS / do queues), phir uske properties khud derive karo: Queue ⇒ level-by-level ⇒ shallowest goal pehle, par poora level memory mein. Stack ⇒ ek path memory mein ⇒ kam memory, par gehrai mein phans sakta hai. PQ on g ⇒ cheapest pehle ⇒ optimal.`,
      html: `
        <div class="grid-2">
          <div class="mini-card">
            <h4>🧭 Kaunsa algorithm kab?</h4>
            <ul>
              <li><strong>Saare step costs equal, memory kaafi:</strong> BFS (sabse kam steps wala path).</li>
              <li><strong>Costs alag-alag:</strong> UCS (sirf yahi uninformed algorithm hai jo weighted graph pe optimal hai).</li>
              <li><strong>Memory bahut kam, depth unknown, unit costs:</strong> IDS.</li>
              <li><strong>Depth limit pata hai (e.g., diameter):</strong> DLS with l = diameter.</li>
              <li><strong>Goal explicit + actions reversible:</strong> Bidirectional (b<sup>d/2</sup>).</li>
              <li><strong>Bas koi bhi solution chahiye, tree finite aur solutions bahut saare:</strong> DFS (kam memory, lucky ho toh jaldi).</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>🔗 Rishte (relations) jo GATE poochta hai</h4>
            <ul>
              <li>UCS with all costs equal ⇒ BFS jaisa expansion order.</li>
              <li>IDS = DLS(0), DLS(1), DLS(2), …</li>
              <li>DLS with l = ∞ ⇒ DFS.</li>
              <li>DFS / DLS / IDS ⇒ <strong>linear space</strong> (O(b·m), O(b·l), O(b·d)). BFS / UCS / Bidirectional ⇒ <strong>exponential space</strong>.</li>
              <li>Optimal (unit cost): BFS, IDS, Bidirectional (BFS both sides). Optimal (any costs ≥ ε &gt; 0): UCS. Never optimal: DFS, DLS.</li>
            </ul>
          </div>
        </div>

        <div class="walkthrough-card">
          <h4>🎯 Q1 (MSQ, GATE-style): Which statements are TRUE?</h4>
          <div class="walkthrough-step">(A) BFS is optimal when all step costs are equal. &nbsp; (B) DFS graph search is complete on finite state spaces. &nbsp; (C) UCS with goal test on generation is always optimal. &nbsp; (D) IDS needs O(b<sup>d</sup>) memory.</div>
          <div class="walkthrough-step">(A) ✅ — equal costs pe shallowest = cheapest. (B) ✅ — explored set ke saath har state ek baar, finite states ⇒ khatam hoga. (C) ❌ — Graph W pe ye 13 return karta hai, optimal 8. (D) ❌ — IDS ki memory O(b·d) hai. <strong>Answer: A, B.</strong></div>
        </div>

        <div class="grid-2">
          <div class="walkthrough-card">
            <h4>🎯 Q2 (NAT): Full tree, b = 3, depth 0 to 3 — total nodes?</h4>
            <div class="walkthrough-step">Depth 0: 1, depth 1: 3, depth 2: 9, depth 3: 27.</div>
            <div class="walkthrough-step">Sum = 1 + 3 + 9 + 27 = <strong>40</strong>. Check: (3⁴ − 1)/(3 − 1) = 80/2 = 40 ✅</div>
          </div>
          <div class="walkthrough-card">
            <h4>🎯 Q3 (NAT): IDS generated nodes, b = 3, d = 3 (root excluded)</h4>
            <div class="walkthrough-step">Depth 1 nodes 3 baar, depth 2 do baar, depth 3 ek baar: 3·3 + 2·9 + 1·27 = 9 + 18 + 27 = <strong>54</strong>.</div>
            <div class="walkthrough-step">BFS: 3 + 9 + 27 = 39. Ratio 54/39 ≈ 1.38 (b chhota hai isliye overhead zyada; b/(b−1) = 1.5 ke aas-paas).</div>
          </div>
        </div>

        <div class="grid-2">
          <div class="walkthrough-card">
            <h4>🎯 Q4 (MCQ): Memory very limited, solution depth unknown, every action costs 1. Best uninformed choice?</h4>
            <div class="walkthrough-step">BFS ⇒ O(b<sup>d</sup>) memory ✗. DFS ⇒ incomplete/non-optimal ✗. DLS ⇒ limit pata nahi ✗. <strong>IDS</strong> ⇒ complete, optimal (unit cost), O(b·d) memory ✅.</div>
          </div>
          <div class="walkthrough-card">
            <h4>🎯 Q5 (NAT): UCS bound with b = 2, C* = 6, ε = 2</h4>
            <div class="walkthrough-step">⌊C*/ε⌋ = ⌊6/2⌋ = 3 ⇒ bound = b<sup>1+3</sup> = 2⁴ = <strong>16</strong> nodes.</div>
          </div>
        </div>
        <div class="mini-card"><h4>✅ Takeaway</h4><p>Frontier batao → properties derive karo. Uninformed mein weighted-optimal sirf UCS; memory-sasta + complete sirf IDS; sabse fast (jab lagu ho) Bidirectional.</p></div>
      `,
      trap: `"Complete" aur "optimal" alag cheezein hain: BFS weighted graph pe complete hai par optimal nahi. DFS finite graph-search mein complete hai par kabhi optimal nahi. Options mein inko jod kar ek hi statement bana dete hain — har half alag check karo.`
    },
    {
      title: '4.7 Informed Search: Heuristics h(n) & Greedy Best-First Search (L18)',
      lec: 'Lecture 18',
      beginner: `<strong>🌱 Zero-to-Hero (Compass mil gaya!):</strong> Uninformed search andhere mein torch lekar har disha mein barabar dhoondhta hai. Ab socho tumhare paas ek compass hai jo bataata hai "college yahan se seedhi line mein lagbhag 4 km hai". Ab tum un raaston ko pehle try karoge jo college ki taraf jaate dikh rahe hain. Ye "lagbhag kitna door" wala andaza hi <strong>heuristic</strong> hai. Andaza galat bhi ho sakta hai — isliye sawaal ye hai ki andaze pe kitna bharosa karein. Is section mein sabse "lalchi" (greedy) tareeka dekhenge: sirf andaze pe chalo.`,
      hinglish: `<strong>Heuristic function h(n)</strong> = node n se sabse paas wale goal tak ke <em>sabse saste path ke cost</em> ka <strong>estimate</strong>. Rules: h(n) ≥ 0, aur goal pe h(goal) = 0. Asli (true) cheapest cost ko <strong>h*(n)</strong> likhte hain — ye humein pata nahi hota (pata hota toh search ki zaroorat hi nahi). <strong>Informed search</strong> = jo search h(n) use karta hai. <strong>Greedy best-first search</strong> = frontier se hamesha sabse kam h(n) wala node nikalo.`,
      html: `
        <div class="grid-2">
          <div class="mini-card">
            <h4>🗺️ Heuristic example 1: Straight-Line Distance (SLD)</h4>
            <p>Route finding mein h(n) = sheher n se goal sheher tak <strong>seedhi line (hawai) doori</strong>. Ye sadak ke raaste se kabhi zyada nahi ho sakti, kyunki do points ke beech sabse chhota rasta seedhi line hai. Isliye SLD hamesha h(n) ≤ h*(n) deta hai (ye property 4.9 mein "admissible" kehlaayegi).</p>
          </div>
          <div class="mini-card">
            <h4>🧠 Best-first search (common framework)</h4>
            <p>Frontier = priority queue ordered by ek <strong>evaluation function f(n)</strong>; hamesha sabse kam f wala node expand karo. Sirf f badalne se alag algorithm:<br/>• f(n) = g(n) ⇒ <strong>UCS</strong> (4.3)<br/>• f(n) = h(n) ⇒ <strong>Greedy best-first</strong> (yeh section)<br/>• f(n) = g(n) + h(n) ⇒ <strong>A*</strong> (4.9)</p>
          </div>
        </div>

        <h4 style="margin:16px 0 6px;">🧩 Heuristic example 2: 8-puzzle ke do heuristics</h4>
        <div class="diagram-box">
          <svg viewBox="0 0 460 200" width="460" xmlns="http://www.w3.org/2000/svg"><text x="115" y="25" text-anchor="middle" font-weight="800" font-size="12.5" fill="#334155">Start state</text><rect x="40" y="35" width="48" height="48" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="64" y="66" text-anchor="middle" font-size="20" font-weight="800" fill="#0f172a">2</text><rect x="90" y="35" width="48" height="48" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="114" y="66" text-anchor="middle" font-size="20" font-weight="800" fill="#0f172a">8</text><rect x="140" y="35" width="48" height="48" rx="6" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="164" y="66" text-anchor="middle" font-size="20" font-weight="800" fill="#0f172a">3</text><rect x="40" y="85" width="48" height="48" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="64" y="116" text-anchor="middle" font-size="20" font-weight="800" fill="#0f172a">1</text><rect x="90" y="85" width="48" height="48" rx="6" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="114" y="116" text-anchor="middle" font-size="20" font-weight="800" fill="#0f172a">5</text><rect x="140" y="85" width="48" height="48" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="2"/><rect x="40" y="135" width="48" height="48" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="64" y="166" text-anchor="middle" font-size="20" font-weight="800" fill="#0f172a">4</text><rect x="90" y="135" width="48" height="48" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="114" y="166" text-anchor="middle" font-size="20" font-weight="800" fill="#0f172a">7</text><rect x="140" y="135" width="48" height="48" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="164" y="166" text-anchor="middle" font-size="20" font-weight="800" fill="#0f172a">6</text><text x="230" y="115" text-anchor="middle" font-size="22" fill="#334155">→</text><text x="345" y="25" text-anchor="middle" font-weight="800" font-size="12.5" fill="#334155">Goal state</text><rect x="270" y="35" width="48" height="48" rx="6" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="294" y="66" text-anchor="middle" font-size="20" font-weight="800" fill="#0f172a">1</text><rect x="320" y="35" width="48" height="48" rx="6" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="344" y="66" text-anchor="middle" font-size="20" font-weight="800" fill="#0f172a">2</text><rect x="370" y="35" width="48" height="48" rx="6" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="394" y="66" text-anchor="middle" font-size="20" font-weight="800" fill="#0f172a">3</text><rect x="270" y="85" width="48" height="48" rx="6" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="294" y="116" text-anchor="middle" font-size="20" font-weight="800" fill="#0f172a">4</text><rect x="320" y="85" width="48" height="48" rx="6" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="344" y="116" text-anchor="middle" font-size="20" font-weight="800" fill="#0f172a">5</text><rect x="370" y="85" width="48" height="48" rx="6" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="394" y="116" text-anchor="middle" font-size="20" font-weight="800" fill="#0f172a">6</text><rect x="270" y="135" width="48" height="48" rx="6" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="294" y="166" text-anchor="middle" font-size="20" font-weight="800" fill="#0f172a">7</text><rect x="320" y="135" width="48" height="48" rx="6" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="344" y="166" text-anchor="middle" font-size="20" font-weight="800" fill="#0f172a">8</text><rect x="370" y="135" width="48" height="48" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="2"/></svg>
          <div class="diagram-caption">Amber tiles = galat jagah wale tiles (misplaced). Blank (grey) ko tile nahi ginte.</div>
        </div>
        <div class="grid-2">
          <div class="mini-card">
            <h4>h₁ = misplaced tiles ki ginti</h4>
            <p>Tile-by-tile: 1 ✗, 2 ✗, 3 ✓, 4 ✗, 5 ✓, 6 ✗, 7 ✗, 8 ✗ ⇒ <strong>h₁ = 6</strong>.<br/>Logic: har galat tile ko kam se kam 1 move toh chahiye hi.</p>
            <p style="margin-top:10px;"><strong>Asli answer:</strong> is state ko solve karne mein kam se kam <strong>h* = 9</strong> moves lagte hain (computer BFS se verified). Toh <strong>h₁ = 6 ≤ h₂ = 7 ≤ h* = 9</strong>. Dono heuristics asli cost se kam bolte hain, aur h₂ asli ke zyada paas hai — 4.9 mein ise "h₂ dominates h₁" kahenge.</p>
            <p style="margin-top:10px;"><strong>Convention:</strong> rows aur columns 0 se gino, top-left cell = (0, 0), blank goal mein (2, 2) pe hai.</p>
          </div>
          <div class="mini-card">
            <h4>h₂ = Manhattan distance ka sum</h4>
            <p>Har tile ke liye |row difference| + |column difference| (current → goal position):</p>
            <div class="table-wrap">
              <table>
                <thead><tr><th>Tile</th><th>Now (row, col)</th><th>Goal (row, col)</th><th>Distance</th></tr></thead>
                <tbody>
                  <tr><td>1</td><td>(1, 0)</td><td>(0, 0)</td><td>1</td></tr>
                  <tr><td>2</td><td>(0, 0)</td><td>(0, 1)</td><td>1</td></tr>
                  <tr><td>3</td><td>(0, 2)</td><td>(0, 2)</td><td>0</td></tr>
                  <tr><td>4</td><td>(2, 0)</td><td>(1, 0)</td><td>1</td></tr>
                  <tr><td>5</td><td>(1, 1)</td><td>(1, 1)</td><td>0</td></tr>
                  <tr><td>6</td><td>(2, 2)</td><td>(1, 2)</td><td>1</td></tr>
                  <tr><td>7</td><td>(2, 1)</td><td>(2, 0)</td><td>1</td></tr>
                  <tr><td>8</td><td>(0, 1)</td><td>(2, 1)</td><td>2</td></tr>
                  <tr><td colspan="3"><strong>h₂ (sum)</strong></td><td><strong>7</strong></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div class="walkthrough-card">
          <h4>🎯 GATE DA 2026 Q.13 (1 mark)</h4>
          <div class="walkthrough-step"><strong>Question (own words):</strong> Inme se kaunsa algorithm uninformed search ka example <em>nahi</em> hai? (A) BFS (B) DFS (C) A* (D) Depth-limited search.</div>
          <div class="walkthrough-step"><strong>Solution:</strong> BFS, DFS, DLS sirf problem definition use karte hain (successors, goal test) — blind hain. A* f(n) = g(n) + h(n) use karta hai, yaani heuristic h(n) ⇒ <strong>informed</strong>. <strong>Answer: (C) A*</strong>. (UCS bhi uninformed hai — wo sirf g dekhta hai, h nahi.)</div>
        </div>

        <div class="diagram-box">
          <svg viewBox="0 0 640 300" width="640" xmlns="http://www.w3.org/2000/svg"><defs><marker id="m4h-334155" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#334155"/></marker></defs><text x="320.0" y="18" text-anchor="middle" font-weight="800" font-size="13" fill="#334155">Graph H: edge cost + heuristic h(n) — goal G</text><line x1="76.1" y1="147.0" x2="202.1" y2="83.9" stroke="#334155" stroke-width="2" marker-end="url(#m4h-334155)"/><line x1="76.1" y1="163.0" x2="202.1" y2="226.1" stroke="#334155" stroke-width="2" marker-end="url(#m4h-334155)"/><line x1="237.8" y1="72.0" x2="380.3" y2="48.3" stroke="#334155" stroke-width="2" marker-end="url(#m4h-334155)"/><line x1="236.4" y1="82.3" x2="381.7" y2="146.9" stroke="#334155" stroke-width="2" marker-end="url(#m4h-334155)"/><line x1="236.4" y1="227.7" x2="381.7" y2="163.1" stroke="#334155" stroke-width="2" marker-end="url(#m4h-334155)"/><line x1="237.8" y1="238.0" x2="380.3" y2="261.7" stroke="#334155" stroke-width="2" marker-end="url(#m4h-334155)"/><line x1="415.4" y1="54.4" x2="562.9" y2="144.6" stroke="#334155" stroke-width="2" marker-end="url(#m4h-334155)"/><line x1="418.0" y1="155.0" x2="560.0" y2="155.0" stroke="#334155" stroke-width="2" marker-end="url(#m4h-334155)"/><line x1="415.4" y1="255.6" x2="562.9" y2="165.4" stroke="#334155" stroke-width="2" marker-end="url(#m4h-334155)"/><rect x="132.5" y="106.0" width="15" height="17" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1"/><text x="140.0" y="119.0" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">2</text><rect x="132.5" y="186.0" width="15" height="17" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1"/><text x="140.0" y="199.0" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">3</text><rect x="302.5" y="51.0" width="15" height="17" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1"/><text x="310.0" y="64.0" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">2</text><rect x="302.5" y="106.0" width="15" height="17" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1"/><text x="310.0" y="119.0" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">4</text><rect x="302.5" y="186.0" width="15" height="17" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1"/><text x="310.0" y="199.0" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">3</text><rect x="302.5" y="241.0" width="15" height="17" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1"/><text x="310.0" y="254.0" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">5</text><rect x="482.5" y="91.0" width="15" height="17" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1"/><text x="490.0" y="104.0" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">3</text><rect x="482.5" y="146.0" width="15" height="17" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1"/><text x="490.0" y="159.0" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">2</text><rect x="482.5" y="201.0" width="15" height="17" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1"/><text x="490.0" y="214.0" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">4</text><circle cx="60" cy="155" r="18" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2"/><text x="60" y="160" text-anchor="middle" font-weight="800" font-size="13" fill="#1e1b4b">S</text><text x="60" y="130" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">h=6</text><circle cx="220" cy="75" r="18" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="220" y="80" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">A</text><text x="220" y="50" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">h=5</text><circle cx="220" cy="235" r="18" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="220" y="240" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">B</text><text x="220" y="268" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">h=3</text><circle cx="400" cy="45" r="18" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="400" y="50" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">C</text><text x="424" y="49" text-anchor="start" font-size="11.5" font-weight="700" fill="#b45309">h=3</text><circle cx="400" cy="155" r="18" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="400" y="160" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">D</text><text x="400" y="130" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">h=2</text><circle cx="400" cy="265" r="18" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="400" y="270" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">E</text><text x="424" y="269" text-anchor="start" font-size="11.5" font-weight="700" fill="#b45309">h=1</text><circle cx="580" cy="155" r="18" fill="#d1fae5" stroke="#059669" stroke-width="2"/><text x="580" y="160" text-anchor="middle" font-weight="800" font-size="13" fill="#064e3b">G</text><text x="580" y="130" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">h=0</text></svg>
          <div class="diagram-caption">Graph H — is graph pe Greedy (yahan) aur A* (4.9) dono chalayenge. Paths: S-A-C-G = 7 (optimal), S-A-D-G = 8, S-B-D-G = 8, S-B-E-G = 12.</div>
        </div>

        <div class="walkthrough-card">
          <h4>📖 Dry-Run: Greedy best-first on Graph H (graph search, goal test on pop)</h4>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Step</th><th>Frontier before pop (node:h)</th><th>Popped</th><th>Goal?</th><th>Children added (node:h)</th><th>Frontier after</th></tr></thead>
              <tbody>
                <tr><td>1</td><td>[S:6]</td><td>S</td><td>No</td><td>A:5, B:3</td><td>[B:3, A:5]</td></tr>
                <tr><td>2</td><td>[B:3, A:5]</td><td>B</td><td>No</td><td>D:2, E:1</td><td>[E:1, D:2, A:5]</td></tr>
                <tr><td>3</td><td>[E:1, D:2, A:5]</td><td>E</td><td>No</td><td>G:0</td><td>[G:0, D:2, A:5]</td></tr>
                <tr><td>4</td><td>[G:0, D:2, A:5]</td><td>G</td><td class="t-true">YES</td><td>stop</td><td></td></tr>
              </tbody>
            </table>
          </div>
          <div class="walkthrough-step"><strong>Result:</strong> path S → B → E → G, cost 3 + 5 + 4 = <strong>12</strong>. Sirf 3 nodes expand kiye (fast!), par optimal path S → A → C → G ka cost sirf <strong>7</strong> hai.</div>
          <div class="walkthrough-step"><strong>Galti kahan hui?</strong> Step 2 mein greedy ne E (h = 1) choose kiya kyunki E goal ke "paas dikhta" hai — usne ye nahi dekha ki B → E ka edge 5 ka hai, yaani ab tak ka kharcha g(E) = 8 ho chuka hai. Greedy <strong>g(n) ko poori tarah ignore</strong> karta hai.</div>
        </div>

        <div class="diagram-box">
          <svg viewBox="0 0 640 300" width="640" xmlns="http://www.w3.org/2000/svg"><defs><marker id="m4h2-059669" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#059669"/></marker><marker id="m4h2-334155" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#334155"/></marker><marker id="m4h2-dc2626" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#dc2626"/></marker></defs><text x="320.0" y="18" text-anchor="middle" font-weight="800" font-size="13" fill="#334155">Red = Greedy ka path (cost 12), Green = optimal path (cost 7)</text><line x1="76.1" y1="147.0" x2="202.1" y2="83.9" stroke="#059669" stroke-width="3" marker-end="url(#m4h2-059669)"/><line x1="76.1" y1="163.0" x2="202.1" y2="226.1" stroke="#dc2626" stroke-width="3" marker-end="url(#m4h2-dc2626)"/><line x1="237.8" y1="72.0" x2="380.3" y2="48.3" stroke="#059669" stroke-width="3" marker-end="url(#m4h2-059669)"/><line x1="236.4" y1="82.3" x2="381.7" y2="146.9" stroke="#334155" stroke-width="2" marker-end="url(#m4h2-334155)"/><line x1="236.4" y1="227.7" x2="381.7" y2="163.1" stroke="#334155" stroke-width="2" marker-end="url(#m4h2-334155)"/><line x1="237.8" y1="238.0" x2="380.3" y2="261.7" stroke="#dc2626" stroke-width="3" marker-end="url(#m4h2-dc2626)"/><line x1="415.4" y1="54.4" x2="562.9" y2="144.6" stroke="#059669" stroke-width="3" marker-end="url(#m4h2-059669)"/><line x1="418.0" y1="155.0" x2="560.0" y2="155.0" stroke="#334155" stroke-width="2" marker-end="url(#m4h2-334155)"/><line x1="415.4" y1="255.6" x2="562.9" y2="165.4" stroke="#dc2626" stroke-width="3" marker-end="url(#m4h2-dc2626)"/><rect x="132.5" y="106.0" width="15" height="17" rx="4" fill="#ffffff" stroke="#059669" stroke-width="1"/><text x="140.0" y="119.0" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">2</text><rect x="132.5" y="186.0" width="15" height="17" rx="4" fill="#ffffff" stroke="#dc2626" stroke-width="1"/><text x="140.0" y="199.0" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">3</text><rect x="302.5" y="51.0" width="15" height="17" rx="4" fill="#ffffff" stroke="#059669" stroke-width="1"/><text x="310.0" y="64.0" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">2</text><rect x="302.5" y="106.0" width="15" height="17" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1"/><text x="310.0" y="119.0" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">4</text><rect x="302.5" y="186.0" width="15" height="17" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1"/><text x="310.0" y="199.0" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">3</text><rect x="302.5" y="241.0" width="15" height="17" rx="4" fill="#ffffff" stroke="#dc2626" stroke-width="1"/><text x="310.0" y="254.0" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">5</text><rect x="482.5" y="91.0" width="15" height="17" rx="4" fill="#ffffff" stroke="#059669" stroke-width="1"/><text x="490.0" y="104.0" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">3</text><rect x="482.5" y="146.0" width="15" height="17" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1"/><text x="490.0" y="159.0" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">2</text><rect x="482.5" y="201.0" width="15" height="17" rx="4" fill="#ffffff" stroke="#dc2626" stroke-width="1"/><text x="490.0" y="214.0" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">4</text><circle cx="60" cy="155" r="18" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2"/><text x="60" y="160" text-anchor="middle" font-weight="800" font-size="13" fill="#1e1b4b">S</text><text x="60" y="130" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">h=6</text><circle cx="220" cy="75" r="18" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="220" y="80" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">A</text><text x="220" y="50" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">h=5</text><circle cx="220" cy="235" r="18" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="220" y="240" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">B</text><text x="220" y="268" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">h=3</text><circle cx="400" cy="45" r="18" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="400" y="50" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">C</text><text x="424" y="49" text-anchor="start" font-size="11.5" font-weight="700" fill="#b45309">h=3</text><circle cx="400" cy="155" r="18" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="400" y="160" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">D</text><text x="400" y="130" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">h=2</text><circle cx="400" cy="265" r="18" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="400" y="270" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">E</text><text x="424" y="269" text-anchor="start" font-size="11.5" font-weight="700" fill="#b45309">h=1</text><circle cx="580" cy="155" r="18" fill="#d1fae5" stroke="#059669" stroke-width="2"/><text x="580" y="160" text-anchor="middle" font-weight="800" font-size="13" fill="#064e3b">G</text><text x="580" y="130" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">h=0</text></svg>
          <div class="diagram-caption">Greedy ne red path liya (har step pe "sabse paas dikhne wala" node), jabki green path sasta tha.</div>
        </div>

        <div class="grid-2">
          <div class="walkthrough-card">
            <h4>🔁 Greedy <em>tree search</em> incomplete hai — trace</h4>
            <div class="walkthrough-step">Graph neeche: start A (h = 3). D (h = 2) ek dead end hai (sirf A se juda). Asli rasta A → Y → G.</div>
            <div class="walkthrough-step">1. Pop A → add D:2, Y:4 → [D:2, Y:4]</div>
            <div class="walkthrough-step">2. Pop D → uska neighbour A:3 phir add (tree search, koi memory nahi) → [A:3, Y:4]</div>
            <div class="walkthrough-step">3. Pop A (3 &lt; 4) → add D:2, Y:4 → [D:2, Y:4, Y:4]</div>
            <div class="walkthrough-step">4. Pop D → A:3 → … <strong>A, D, A, D, … forever</strong>. Y (h = 4) kabhi pop nahi hota kyunki A (3) aur D (2) hamesha usse "behtar" dikhte hain.</div>
          </div>
          <div class="walkthrough-card">
            <h4>✅ Same graph, graph search</h4>
            <div class="walkthrough-step">1. Pop A, explored {A} → [D:2, Y:4]</div>
            <div class="walkthrough-step">2. Pop D, explored {A, D} → A already explored ✗ → [Y:4]</div>
            <div class="walkthrough-step">3. Pop Y → add G:0 → [G:0]</div>
            <div class="walkthrough-step">4. Pop G → GOAL. Explored set ne loop tod diya ⇒ greedy graph search <strong>finite state space mein complete</strong>.</div>
          </div>
        </div>
        <div class="diagram-box">
          <svg viewBox="0 0 640 140" width="640" xmlns="http://www.w3.org/2000/svg"><text x="320.0" y="18" text-anchor="middle" font-weight="800" font-size="13" fill="#334155">Greedy tree search ka infinite loop (undirected graph)</text><line x1="98.0" y1="85.0" x2="222.0" y2="85.0" stroke="#334155" stroke-width="2"/><line x1="258.0" y1="85.0" x2="382.0" y2="85.0" stroke="#334155" stroke-width="2"/><line x1="418.0" y1="85.0" x2="542.0" y2="85.0" stroke="#334155" stroke-width="2"/><circle cx="80" cy="85" r="18" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="80" y="90" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">D</text><text x="80" y="118" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">h=2 (dead end)</text><circle cx="240" cy="85" r="18" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2"/><text x="240" y="90" text-anchor="middle" font-weight="800" font-size="13" fill="#1e1b4b">A</text><text x="240" y="118" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">h=3 (start)</text><circle cx="400" cy="85" r="18" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="400" y="90" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">Y</text><text x="400" y="118" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">h=4</text><circle cx="560" cy="85" r="18" fill="#d1fae5" stroke="#059669" stroke-width="2"/><text x="560" y="90" text-anchor="middle" font-weight="800" font-size="13" fill="#064e3b">G</text><text x="560" y="118" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">h=0</text></svg>
          <div class="diagram-caption">D ka h chhota hai par wo dead end hai; tree-search greedy A ↔ D mein phans jaata hai.</div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>📊 Greedy best-first properties</h4>
            <ul>
              <li><strong>Complete:</strong> No (tree search — loops); Yes in graph search on finite spaces.</li>
              <li><strong>Optimal:</strong> No (g ignore karta hai), chahe h kitna bhi achha ho.</li>
              <li><strong>Time &amp; Space:</strong> worst case O(b<sup>m</sup>); achha heuristic ho toh practically bahut kam.</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>❌ Common mistakes</h4>
            <ul>
              <li>Greedy ko "optimal agar h admissible hai" samajhna — <strong>galat</strong>. Admissible h se A* optimal hota hai, greedy nahi (Graph H ka h admissible hai, phir bhi greedy ne 12 diya).</li>
              <li>Greedy best-first ko hill climbing samajhna: greedy poora frontier rakhta hai (wapas ja sakta hai); hill climbing sirf current state (4.8).</li>
              <li>h(n) aur h*(n) mix karna: h = andaza, h* = asli.</li>
            </ul>
          </div>
        </div>
        <div class="mini-card"><h4>✅ Takeaway</h4><p>Heuristic h(n) = goal tak ke cost ka andaza (h(goal) = 0). Greedy = PQ on h(n): fast, par g ignore karta hai ⇒ not optimal, aur tree search mein loops ⇒ incomplete.</p></div>
      `,
      trap: `"Which algorithm is informed?" — jisme h(n) ho: Greedy, A*, IDA*, (beam / hill climbing bhi heuristic use karte hain). UCS ka f = g hai, isliye UCS <strong>uninformed</strong> hai, chahe wo bhi priority queue use karta ho.`
    },
    {
      title: '4.8 Hill Climbing & Beam Search (L19) — Low-Yield',
      lec: 'Lecture 19',
      beginner: `<strong>🌱 Zero-to-Hero (Kohre mein pahaad chadhna):</strong> Ghane kohre (fog) mein tum pahaad ki choti dhoondh rahe ho. Tumhe sirf apne aas-paas ke ek kadam ki zameen dikhti hai. Tum rule banate ho: "jis taraf sabse zyada chadhaai hai, ek kadam wahan rakho; agar har taraf utaar hai toh ruk jao — main choti pe hoon." Problem: ho sakta hai tum ek chhoti pahadi ki choti pe ho, asli sabse oonchi choti kahin aur ho. Yahi <strong>hill climbing</strong> hai. <strong>Beam search</strong> isme thoda sudhaar karta hai: ek ki jagah k climbers ek saath bhejo.`,
      hinglish: `<span class="badge warn">OPTIONAL (low-yield)</span> Ab tak GATE DA mein inpe sawaal nahi aaya, par syllabus ke "informed search" ka hissa hai — concept aur properties yaad rakho, lambi traces nahi. <strong>Local search</strong> = poora path ya frontier yaad nahi rakhte, sirf ek <em>current state</em> (ya k states) rakhte hain aur use behtar banate jaate hain. Ye tab kaam ka hai jab sirf <strong>final state</strong> chahiye, rasta nahi (jaise 8-queens: queens ki final arrangement chahiye, moves ka order nahi). Har state ki ek <strong>value</strong> (objective function) hoti hai jise maximize karna hai.`,
      html: `
        <div class="mini-card" style="margin-bottom:12px;">
          <h4>⛰️ Hill climbing algorithm</h4>
          <p>
            <code>current ← initial state</code><br/>
            <code>loop:</code><br/>
            <code>&nbsp;neighbour ← highest-valued successor of current</code><br/>
            <code>&nbsp;if value(neighbour) ≤ value(current): return current</code><br/>
            <code>&nbsp;current ← neighbour</code><br/>
            Memory: sirf current state ⇒ <strong>O(1)</strong>. Na koi frontier, na explored set, na peeche jaana.
          </p>
        </div>
        <div class="diagram-box">
          <svg viewBox="0 0 600 290" width="600" xmlns="http://www.w3.org/2000/svg"><text x="300" y="18" text-anchor="middle" font-weight="800" font-size="13" fill="#334155">1-D landscape: state x (1..9), value v(x) — neighbours = x−1, x+1</text><rect x="60" y="210" width="40" height="40" rx="4" fill="#94a3b8"/><text x="80" y="205" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">2</text><text x="80" y="266" text-anchor="middle" font-size="11.5" fill="#64748b">x=1</text><rect x="118" y="170" width="40" height="80" rx="4" fill="#94a3b8"/><text x="138" y="165" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">4</text><text x="138" y="266" text-anchor="middle" font-size="11.5" fill="#64748b">x=2</text><rect x="176" y="130" width="40" height="120" rx="4" fill="#d97706"/><text x="196" y="125" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">6</text><text x="196" y="266" text-anchor="middle" font-size="11.5" fill="#64748b">x=3</text><rect x="234" y="150" width="40" height="100" rx="4" fill="#94a3b8"/><text x="254" y="145" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">5</text><text x="254" y="266" text-anchor="middle" font-size="11.5" fill="#64748b">x=4</text><rect x="292" y="190" width="40" height="60" rx="4" fill="#94a3b8"/><text x="312" y="185" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">3</text><text x="312" y="266" text-anchor="middle" font-size="11.5" fill="#64748b">x=5</text><rect x="350" y="170" width="40" height="80" rx="4" fill="#94a3b8"/><text x="370" y="165" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">4</text><text x="370" y="266" text-anchor="middle" font-size="11.5" fill="#64748b">x=6</text><rect x="408" y="110" width="40" height="140" rx="4" fill="#94a3b8"/><text x="428" y="105" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">7</text><text x="428" y="266" text-anchor="middle" font-size="11.5" fill="#64748b">x=7</text><rect x="466" y="70" width="40" height="180" rx="4" fill="#059669"/><text x="486" y="65" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">9</text><text x="486" y="266" text-anchor="middle" font-size="11.5" fill="#64748b">x=8</text><rect x="524" y="90" width="40" height="160" rx="4" fill="#94a3b8"/><text x="544" y="85" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">8</text><text x="544" y="266" text-anchor="middle" font-size="11.5" fill="#64748b">x=9</text><text x="196" y="108" text-anchor="middle" font-size="11" font-weight="800" fill="#b45309">local max</text><text x="486" y="48" text-anchor="middle" font-size="11" font-weight="800" fill="#047857">global max</text><line x1="40" y1="250" x2="580" y2="250" stroke="#334155" stroke-width="1.5"/></svg>
          <div class="diagram-caption">States x = 1..9, har state ke do neighbours (x − 1, x + 1). x = 3 local maximum (6), x = 8 global maximum (9).</div>
        </div>
        <div class="walkthrough-card">
          <h4>📖 Dry-Run: hill climbing on this landscape</h4>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Run</th><th>Current (value)</th><th>Neighbours (values)</th><th>Best neighbour</th><th>Action</th></tr></thead>
              <tbody>
                <tr><td>1</td><td>x=1 (2)</td><td>x=2 (4)</td><td>x=2 (4) &gt; 2</td><td>move</td></tr>
                <tr><td>1</td><td>x=2 (4)</td><td>x=1 (2), x=3 (6)</td><td>x=3 (6) &gt; 4</td><td>move</td></tr>
                <tr><td>1</td><td>x=3 (6)</td><td>x=2 (4), x=4 (5)</td><td>x=4 (5) &lt; 6</td><td class="t-false">STOP — stuck at local max 6</td></tr>
                <tr><td>2 (restart x=5)</td><td>x=5 (3)</td><td>x=4 (5), x=6 (4)</td><td>x=4 (5)</td><td>move</td></tr>
                <tr><td>2</td><td>x=4 (5)</td><td>x=3 (6), x=5 (3)</td><td>x=3 (6)</td><td>move → phir x=3 pe STOP (6) ✗</td></tr>
                <tr><td>3 (restart x=6)</td><td>x=6 (4)</td><td>x=5 (3), x=7 (7)</td><td>x=7 (7)</td><td>move</td></tr>
                <tr><td>3</td><td>x=7 (7)</td><td>x=6 (4), x=8 (9)</td><td>x=8 (9)</td><td>move</td></tr>
                <tr><td>3</td><td>x=8 (9)</td><td>x=7 (7), x=9 (8)</td><td>x=9 (8) &lt; 9</td><td class="t-true">STOP — global max 9 ✅</td></tr>
              </tbody>
            </table>
          </div>
          <div class="walkthrough-step"><strong>Random restart ka hisaab:</strong> starts x = 1..5 sab local max (6) pe phanste hain; starts x = 6..9 global max (9) tak pahunchte hain. Random start se success probability p = 4/9 ⇒ expected tries = 1/p = 9/4 = <strong>2.25</strong>. Isliye "baar-baar random jagah se shuru karo" ek simple par powerful fix hai.</div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>🚧 Hill climbing kahan phansta hai</h4>
            <ul>
              <li><strong>Local maximum:</strong> saare neighbours se ooncha, par global maximum se neecha (upar x = 3).</li>
              <li><strong>Plateau:</strong> samtal (flat) area — saare neighbours ki value barabar, koi uphill direction nahi; algorithm ruk jaata hai ya bhatakta hai. Agar plateau ke aage chadhaai ho toh use <em>shoulder</em> kehte hain.</li>
              <li><strong>Ridge:</strong> ek patli dhalaan jo diagonal mein upar jaati hai, par har single move (har axis) neeche le jaata hai — toh har point local max jaisa dikhta hai.</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>🔧 Fixes</h4>
            <ul>
              <li><strong>Random restarts:</strong> alag-alag random initial states se baar-baar chalao, best result rakho.</li>
              <li><strong>Sideways moves:</strong> barabar value wale neighbour pe bhi jaane do (plateau/shoulder paar karne ke liye), par limit ke saath warna infinite loop.</li>
              <li><strong>Stochastic hill climbing:</strong> best ki jagah koi random uphill neighbour chuno.</li>
              <li><strong>Simulated annealing</strong> (sirf naam yaad rakho): kabhi-kabhi downhill move bhi allow karo, jiski probability time ke saath ghatti jaati hai.</li>
            </ul>
          </div>
        </div>

        <h4 style="margin:16px 0 6px;">🔦 Beam search</h4>
        <div class="mini-card" style="margin-bottom:12px;">
          <p><strong>Idea:</strong> BFS ki tarah level-by-level chalo, par har level pe sirf <strong>k best</strong> nodes (sabse kam h wale) rakho, baaki phenk do. k = <strong>beam width</strong>. Memory har level pe sirf k nodes (aur unke ≤ k·b children candidates). k = 1 ⇒ bina backtracking wala greedy/hill-climbing jaisa; k = ∞ ⇒ kuch nahi phenka ⇒ BFS.</p>
        </div>
        <div class="grid-2">
          <div class="walkthrough-card">
            <h4>📖 Beam on Tree T1, k = 1</h4>
            <div class="walkthrough-step">h-values: A 5, B 3, C 4, D 4, E 2, F 3, G 0 (goal), H 6, I 1, J 2.</div>
            <div class="walkthrough-step">Level 1 candidates: B:3, C:4 → keep <strong>B</strong> (C phenka — aur G usi ke neeche tha!)</div>
            <div class="walkthrough-step">Level 2 candidates (children of B): D:4, E:2 → keep <strong>E</strong></div>
            <div class="walkthrough-step">Level 3 candidates: I:1 → keep I. I ke koi children nahi ⇒ beam khaali ⇒ <strong>FAIL</strong> ✗ (solution exist karta tha!)</div>
          </div>
          <div class="walkthrough-card">
            <h4>📖 Beam on Tree T1, k = 2</h4>
            <div class="walkthrough-step">Level 1 candidates: B:3, C:4 → keep both {B, C}</div>
            <div class="walkthrough-step">Level 2 candidates: D:4, E:2, F:3, G:0 → keep 2 best {G:0, E:2}</div>
            <div class="walkthrough-step">G goal hai ⇒ <strong>SUCCESS</strong> ✅ (path A → C → G)</div>
            <div class="walkthrough-step">Moral: chhota k ⇒ kam memory par galat node phenkne ka risk ⇒ <strong>incomplete</strong>.</div>
          </div>
        </div>
        <div class="grid-2">
          <div class="mini-card">
            <h4>📊 Properties (dono)</h4>
            <ul>
              <li><strong>Hill climbing:</strong> not complete, not optimal, space O(1).</li>
              <li><strong>Beam search:</strong> not complete, not optimal (jo node phenka wo kabhi wapas nahi aata), space O(k·b) per level.</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>❌ Common confusion</h4>
            <p>Hill climbing vs greedy best-first: dono h/value dekhte hain, par greedy best-first <strong>poora frontier</strong> rakhta hai (dead end pe kisi aur frontier node pe ja sakta hai), hill climbing sirf current state rakhta hai (dead end/local max pe ruk jaata hai).</p>
          </div>
        </div>
        <div class="mini-card"><h4>✅ Takeaway</h4><p>Hill climbing = sirf behtar neighbour pe jao, O(1) memory, local maxima / plateaus / ridges pe phansta hai (fix: random restarts). Beam search = har level pe k best rakho ⇒ incomplete &amp; non-optimal.</p></div>
      `
    },
    {
      title: '4.9 A* Search: f = g + h, Admissibility, Consistency, Optimality & Dominance (L20–21)',
      lec: 'Lectures 20–21',
      beginner: `<strong>🌱 Zero-to-Hero (Smart traveller):</strong> UCS sirf peeche dekhta hai ("ab tak kitna chala") — isliye har disha mein barabar phailta hai, slow. Greedy sirf aage dekhta hai ("kitna bacha lagta hai") — fast par dhokha kha jaata hai (Graph H pe 12 ka rasta). <strong>A*</strong> dono jodta hai: <em>"is node se hokar poori journey kitne ki padegi?"</em> = ab tak ka asli kharcha + aage ka andaza. Agar andaza kabhi asli se zyada na bole, toh A* guaranteed sabse sasta rasta deta hai — aur UCS se kam nodes khol kar.`,
      hinglish: `<strong>A* rule:</strong> frontier = priority queue on <span class="formula-pill">f(n) = g(n) + h(n)</span>. Yahan g(n) = start se n tak ka <em>actual</em> cost, h(n) = n se goal tak ka <em>estimated</em> cost, toh f(n) = "n se guzarne wale best solution ka estimated total cost". Goal test hamesha <strong>pop</strong> pe (UCS ki tarah). Special cases: h = 0 ⇒ f = g ⇒ <strong>UCS</strong>; g ko ignore karo ⇒ f = h ⇒ <strong>Greedy</strong>.`,
      html: `
        <div class="walkthrough-card">
          <h4>📖 Dry-Run 1: A* on Graph H (4.7 wala graph; graph search, goal test on pop)</h4>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Step</th><th>Frontier before pop — node (g, h, f)</th><th>Popped</th><th>Children: g = g(parent) + cost, f = g + h</th></tr></thead>
              <tbody>
                <tr><td>1</td><td>S (0, 6, 6)</td><td>S</td><td>A: g = 2, f = 2 + 5 = 7; &nbsp; B: g = 3, f = 3 + 3 = 6</td></tr>
                <tr><td>2</td><td>B (3, 3, 6), A (2, 5, 7)</td><td>B</td><td>D: g = 3 + 3 = 6, f = 6 + 2 = 8; &nbsp; E: g = 3 + 5 = 8, f = 8 + 1 = 9</td></tr>
                <tr><td>3</td><td>A (2, 5, 7), D (6, 2, 8), E (8, 1, 9)</td><td>A</td><td>C: g = 4, f = 4 + 3 = 7; &nbsp; D via A: g = 2 + 4 = 6 — not better than 6 ⇒ no change</td></tr>
                <tr><td>4</td><td>C (4, 3, 7), D (6, 2, 8), E (8, 1, 9)</td><td>C</td><td>G: g = 4 + 3 = 7, f = 7 + 0 = 7</td></tr>
                <tr><td>5</td><td>G (7, 0, 7), D (6, 2, 8), E (8, 1, 9)</td><td>G</td><td class="t-true">GOAL ✅ cost 7</td></tr>
              </tbody>
            </table>
          </div>
          <div class="walkthrough-step"><strong>Path:</strong> S → A → C → G, cost 7 = optimal. <strong>Expansion order:</strong> S, B, A, C, G.</div>
          <div class="walkthrough-step"><strong>Dekho kya hua:</strong> A* bhi pehle B ki taraf gaya (f = 6, greedy jaisa). Par B ke children ka g badh gaya (D f = 8, E f = 9), toh A (f = 7) ab sasta dikha aur A* wapas A pe aa gaya. <strong>g(n) ne greedy ki galti sudhaar di.</strong></div>
          <div class="walkthrough-step"><strong>Comparison on H:</strong> Greedy — 4 pops, cost 12 ✗. UCS — 6 pops (S, A, B, C, D, G), cost 7. A* — 5 pops, cost 7 ✅. (D aur E kabhi expand nahi hue.)</div>
        </div>

        <h4 style="margin:16px 0 6px;">🎯 Admissible heuristic</h4>
        <div class="grid-2">
          <div class="mini-card">
            <h4>Definition</h4>
            <p>h is <strong>admissible</strong> agar har node n ke liye <span class="formula-pill">0 ≤ h(n) ≤ h*(n)</span> — yaani h kabhi asli remaining cost ko <strong>overestimate nahi karta</strong> (optimistic hai). Iska matlab h(goal) = 0 bhi.<br/><strong>Examples:</strong> SLD (seedhi line ≤ sadak), h₁ misplaced tiles (har galat tile ≥ 1 move), h₂ Manhattan (har tile ko kam se kam utne moves, kyunki ek move = ek cell). <strong>Non-example:</strong> h₁ + h₂ — 8-puzzle state (4.7) pe 6 + 7 = 13 &gt; h* = 9 ✗.</p>
          </div>
          <div class="mini-card">
            <h4>Check Graph H (h vs h*)</h4>
            <div class="table-wrap">
              <table>
                <thead><tr><th>Node</th><th>h</th><th>h* (cheapest to G)</th><th>h ≤ h*?</th></tr></thead>
                <tbody>
                  <tr><td>S</td><td>6</td><td>7 (S-A-C-G)</td><td class="t-true">✓</td></tr>
                  <tr><td>A</td><td>5</td><td>5 (A-C-G)</td><td class="t-true">✓</td></tr>
                  <tr><td>B</td><td>3</td><td>5 (B-D-G)</td><td class="t-true">✓</td></tr>
                  <tr><td>C</td><td>3</td><td>3</td><td class="t-true">✓</td></tr>
                  <tr><td>D</td><td>2</td><td>2</td><td class="t-true">✓</td></tr>
                  <tr><td>E</td><td>1</td><td>4</td><td class="t-true">✓</td></tr>
                  <tr><td>G</td><td>0</td><td>0</td><td class="t-true">✓</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div class="walkthrough-card">
          <h4>🧠 Proof idea: admissible ⇒ A* <em>tree search</em> optimal</h4>
          <div class="walkthrough-step">Optimal cost = C*. Maan lo ek suboptimal goal node G₂ frontier mein hai: g(G₂) &gt; C*, aur h(G₂) = 0 ⇒ f(G₂) = g(G₂) &gt; C*.</div>
          <div class="walkthrough-step">Jab tak optimal goal pop nahi hua, optimal path ka koi na koi node n frontier mein hoga. Uske liye: f(n) = g(n) + h(n) ≤ g(n) + h*(n) = C* (admissible use kiya; n optimal path pe hai isliye g(n) + h*(n) = C*).</div>
          <div class="walkthrough-step">So f(n) ≤ C* &lt; f(G₂) ⇒ n hamesha G₂ se pehle pop hoga. Ye baar-baar hota rahega jab tak optimal goal pop na ho jaaye ⇒ G₂ kabhi pehle return nahi hoga ✅.</div>
        </div>

        <h4 style="margin:16px 0 6px;">📏 Consistent (monotone) heuristic</h4>
        <div class="grid-2">
          <div class="mini-card">
            <h4>Definition</h4>
            <p>h is <strong>consistent</strong> agar har edge n → n' (cost c(n, n')) ke liye <span class="formula-pill">h(n) ≤ c(n, n') + h(n')</span> aur h(goal) = 0. Ye <strong>triangle inequality</strong> hai: "n se goal ka andaza" ≤ "ek step chalo + wahan se andaza". Matlab ek step chalne pe andaza step-cost se zyada nahi girna chahiye.<br/><strong>Big consequence:</strong> f kabhi kisi path pe ghat-ta nahi: f(n') = g(n) + c(n, n') + h(n') ≥ g(n) + h(n) = f(n). Isliye jab koi node <em>pehli baar</em> pop hota hai, uska g already optimal hota hai ⇒ use closed karna safe.</p>
          </div>
          <div class="mini-card">
            <h4>Check Graph H, har edge</h4>
            <div class="table-wrap">
              <table>
                <thead><tr><th>Edge</th><th>h(n)</th><th>c + h(n')</th><th>OK?</th></tr></thead>
                <tbody>
                  <tr><td>S→A</td><td>6</td><td>2 + 5 = 7</td><td class="t-true">✓</td></tr>
                  <tr><td>S→B</td><td>6</td><td>3 + 3 = 6</td><td class="t-true">✓</td></tr>
                  <tr><td>A→C</td><td>5</td><td>2 + 3 = 5</td><td class="t-true">✓</td></tr>
                  <tr><td>A→D</td><td>5</td><td>4 + 2 = 6</td><td class="t-true">✓</td></tr>
                  <tr><td>B→D</td><td>3</td><td>3 + 2 = 5</td><td class="t-true">✓</td></tr>
                  <tr><td>B→E</td><td>3</td><td>5 + 1 = 6</td><td class="t-true">✓</td></tr>
                  <tr><td>C→G, D→G, E→G</td><td>3, 2, 1</td><td>3, 2, 4</td><td class="t-true">✓</td></tr>
                </tbody>
              </table>
            </div>
            <p style="margin-top:6px;">Consistent ✅. Trace mein popped f-values: 6, 6, 7, 7, 7 — non-decreasing, jaisa theorem kehta hai.</p>
          </div>
        </div>

        <div class="grid-2">
          <div class="walkthrough-card">
            <h4>🧠 Proof idea: consistent ⇒ admissible</h4>
            <div class="walkthrough-step">Induction on k = n se goal tak ke optimal path ke steps.</div>
            <div class="walkthrough-step"><strong>k = 0:</strong> n = goal, h(goal) = 0 = h*(goal) ✓</div>
            <div class="walkthrough-step"><strong>Step:</strong> n ka optimal path pehle n' pe jaata hai. Consistency se h(n) ≤ c(n, n') + h(n'). Induction se h(n') ≤ h*(n'). ⇒ h(n) ≤ c(n, n') + h*(n') = h*(n) ✓</div>
            <div class="walkthrough-step"><strong>Ulta sach nahi:</strong> admissible hone se consistent nahi ban jaata — neeche ka example dekho.</div>
          </div>
          <div class="mini-card">
            <h4>🏁 Optimality summary (AT-CG)</h4>
            <ul>
              <li><strong>A</strong>dmissible h ⇒ A* <strong>T</strong>ree search optimal.</li>
              <li><strong>C</strong>onsistent h ⇒ A* <strong>G</strong>raph search optimal (aur tree search bhi, kyunki consistent ⇒ admissible).</li>
              <li>Admissible but inconsistent h + graph search (closed nodes dobara nahi kholte) ⇒ <strong>optimal ki guarantee nahi</strong>.</li>
              <li>Consistent h ke saath A* har node expand karta hai jiska f &lt; C*, kuch nodes jinka f = C*, aur koi node jiska f &gt; C* nahi. Graph H: C* = 7; S, B (f = 6) expand ✓; D (8), E (9) kabhi nahi ✓.</li>
            </ul>
          </div>
        </div>

        <h4 style="margin:16px 0 6px;">⚠️ Admissible but inconsistent ⇒ graph-search A* fails (counterexample)</h4>
        <div class="diagram-box">
          <svg viewBox="0 0 650 250" width="650" xmlns="http://www.w3.org/2000/svg"><defs><marker id="m4x-059669" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#059669"/></marker><marker id="m4x-334155" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#334155"/></marker><marker id="m4x-dc2626" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#dc2626"/></marker></defs><text x="325.0" y="18" text-anchor="middle" font-weight="800" font-size="13" fill="#334155">Admissible but inconsistent h: graph-search A* fails</text><line x1="76.5" y1="127.7" x2="211.7" y2="68.1" stroke="#059669" stroke-width="3" marker-end="url(#m4x-059669)"/><line x1="76.5" y1="142.3" x2="211.7" y2="201.9" stroke="#dc2626" stroke-width="3" marker-end="url(#m4x-dc2626)"/><line x1="246.6" y1="66.9" x2="391.5" y2="127.3" stroke="#059669" stroke-width="3" marker-end="url(#m4x-059669)"/><line x1="246.6" y1="203.1" x2="391.5" y2="142.7" stroke="#dc2626" stroke-width="3" marker-end="url(#m4x-dc2626)"/><line x1="428.0" y1="135.0" x2="570.0" y2="135.0" stroke="#334155" stroke-width="2" marker-end="url(#m4x-334155)"/><rect x="137.5" y="88.5" width="15" height="17" rx="4" fill="#ffffff" stroke="#059669" stroke-width="1"/><text x="145.0" y="101.5" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">1</text><rect x="137.5" y="163.5" width="15" height="17" rx="4" fill="#ffffff" stroke="#dc2626" stroke-width="1"/><text x="145.0" y="176.5" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">1</text><rect x="312.5" y="88.5" width="15" height="17" rx="4" fill="#ffffff" stroke="#059669" stroke-width="1"/><text x="320.0" y="101.5" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">1</text><rect x="312.5" y="163.5" width="15" height="17" rx="4" fill="#ffffff" stroke="#dc2626" stroke-width="1"/><text x="320.0" y="176.5" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">2</text><rect x="492.5" y="126.0" width="15" height="17" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1"/><text x="500.0" y="139.0" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">3</text><circle cx="60" cy="135" r="18" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2"/><text x="60" y="140" text-anchor="middle" font-weight="800" font-size="13" fill="#1e1b4b">S</text><text x="60" y="110" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">h=2</text><circle cx="230" cy="60" r="18" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="230" y="65" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">A</text><text x="230" y="35" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">h=4  (h*=4)</text><circle cx="230" cy="210" r="18" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="230" y="215" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">B</text><text x="230" y="243" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">h=1  (h*=5)</text><circle cx="410" cy="135" r="18" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="410" y="140" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">C</text><text x="410" y="110" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">h=1  (h*=3)</text><circle cx="590" cy="135" r="18" fill="#d1fae5" stroke="#059669" stroke-width="2"/><text x="590" y="140" text-anchor="middle" font-weight="800" font-size="13" fill="#064e3b">G</text><text x="590" y="110" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">h=0</text></svg>
          <div class="diagram-caption">h*: S = 5, A = 4, B = 5, C = 3 ⇒ har jagah h ≤ h* (admissible). Par edge A→C pe h(A) = 4 &gt; c(A, C) + h(C) = 1 + 1 = 2 ⇒ inconsistent. Green = optimal path S-A-C-G (cost 5), red = jo graph search pakad leta hai.</div>
        </div>
        <div class="walkthrough-card">
          <h4>📖 Dry-Run 2: A* graph search (closed nodes are never reopened)</h4>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Step</th><th>Frontier before pop — node (g, h, f)</th><th>Popped</th><th>What happens</th><th>Closed after</th></tr></thead>
              <tbody>
                <tr><td>1</td><td>S (0, 2, 2)</td><td>S</td><td>A: g 1, f = 1 + 4 = 5; B: g 1, f = 1 + 1 = 2</td><td>{S}</td></tr>
                <tr><td>2</td><td>B (1, 1, 2), A (1, 4, 5)</td><td>B</td><td>C: g = 1 + 2 = 3, f = 3 + 1 = 4</td><td>{S, B}</td></tr>
                <tr><td>3</td><td>C (3, 1, 4), A (1, 4, 5)</td><td>C</td><td><strong>C closed with g = 3</strong> (asli best 2 hai!). G: g = 6, f = 6</td><td>{S, B, C}</td></tr>
                <tr><td>4</td><td>A (1, 4, 5), G (6, 0, 6)</td><td>A</td><td>C via A: g = 2 (sasta!) — par C closed hai ⇒ <strong>discard</strong></td><td>{S, B, C, A}</td></tr>
                <tr><td>5</td><td>G (6, 0, 6)</td><td>G</td><td class="t-false">Return cost 6 ✗ (optimal = 5)</td><td></td></tr>
              </tbody>
            </table>
          </div>
          <div class="walkthrough-step"><strong>Kyun hua?</strong> Path S → A → C pe f ghat gaya: f(A) = 5 se f(C via A) = 2 + 1 = 3. Inconsistent h ki wajah se A ka f "zyada mehenga" dikha, isliye C pehle B wale mehenge raaste (g = 3) se pop hokar closed ho gaya.</div>
          <div class="walkthrough-step"><strong>Same graph, tree search:</strong> steps 1–3 same; step 4 mein A pop → C (g 2, f 3) <em>naye node ki tarah</em> add hota hai → frontier [C:3, G:6] → pop C → G (g 5, f 5) → frontier [G:5, G:6] → pop G with cost <strong>5 ✅</strong>. Admissible h tree search ke liye kaafi hai — AT-CG confirm.</div>
          <div class="walkthrough-step"><strong>Graph search ko theek karne ke 2 tareeke:</strong><ul class="point-list"><li>(1) consistent h use karo;</li><li>(2) sasta path mile toh closed node ko <em>reopen</em> karo (phir optimal, par extra kaam).</li></ul></div>
        </div>

        <div class="diagram-box">
          <svg viewBox="0 0 680 270" width="680" xmlns="http://www.w3.org/2000/svg"><defs><marker id="m4q-334155" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#334155"/></marker></defs><text x="340.0" y="18" text-anchor="middle" font-weight="800" font-size="13" fill="#334155">GATE DA 2025 Q.44 — state graph (redrawn)</text><line x1="65.7" y1="131.3" x2="162.5" y2="77.7" stroke="#334155" stroke-width="2" marker-end="url(#m4q-334155)"/><line x1="65.1" y1="149.9" x2="163.3" y2="214.1" stroke="#334155" stroke-width="2" marker-end="url(#m4q-334155)"/><line x1="198.0" y1="68.0" x2="320.0" y2="68.0" stroke="#334155" stroke-width="2" marker-end="url(#m4q-334155)"/><line x1="340.0" y1="86.0" x2="340.0" y2="205.0" stroke="#334155" stroke-width="2" marker-end="url(#m4q-334155)"/><line x1="198.0" y1="225.0" x2="320.0" y2="225.0" stroke="#334155" stroke-width="2" marker-end="url(#m4q-334155)"/><line x1="355.7" y1="216.1" x2="472.6" y2="149.9" stroke="#334155" stroke-width="2" marker-end="url(#m4q-334155)"/><line x1="508.0" y1="140.0" x2="610.0" y2="140.0" stroke="#334155" stroke-width="2" marker-end="url(#m4q-334155)"/><rect x="107.5" y="95.0" width="15" height="17" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1"/><text x="115.0" y="108.0" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">4</text><rect x="107.5" y="173.5" width="15" height="17" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1"/><text x="115.0" y="186.5" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">1</text><rect x="252.5" y="59.0" width="15" height="17" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1"/><text x="260.0" y="72.0" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">2</text><rect x="332.5" y="137.5" width="15" height="17" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1"/><text x="340.0" y="150.5" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">2</text><rect x="252.5" y="216.0" width="15" height="17" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1"/><text x="260.0" y="229.0" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">2</text><rect x="407.5" y="173.5" width="15" height="17" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1"/><text x="415.0" y="186.5" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">3</text><rect x="552.5" y="131.0" width="15" height="17" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1"/><text x="560.0" y="144.0" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">3</text><circle cx="50" cy="140" r="18" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2"/><text x="50" y="145" text-anchor="middle" font-weight="800" font-size="13" fill="#1e1b4b">S</text><text x="50" y="173" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">(h not given)</text><circle cx="180" cy="68" r="18" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="180" y="73" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">A</text><text x="180" y="43" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">h=2</text><circle cx="340" cy="68" r="18" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="340" y="73" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">B</text><text x="340" y="43" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">h=2</text><circle cx="180" cy="225" r="18" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="180" y="230" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">E</text><text x="180" y="258" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">h=6</text><circle cx="340" cy="225" r="18" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="340" y="230" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">C</text><text x="340" y="258" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">h=6</text><circle cx="490" cy="140" r="18" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="490" y="145" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">D</text><text x="490" y="115" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">h=2</text><circle cx="630" cy="140" r="18" fill="#d1fae5" stroke="#059669" stroke-width="2"/><text x="630" y="145" text-anchor="middle" font-weight="800" font-size="13" fill="#064e3b">G</text><text x="630" y="115" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">h=0</text></svg>
          <div class="diagram-caption">GATE DA 2025 Q.44 ka graph. S ka h diya nahi hai — koi farak nahi, S hamesha pehle expand hota hai.</div>
        </div>
        <div class="walkthrough-card">
          <h4>🎯 GATE DA 2025 Q.44 (2 marks) — A* expansion order</h4>
          <div class="walkthrough-step"><strong>Question (own words):</strong> Upar ke state graph pe (edge costs aur h-values diye) A* priority queue ke saath chalaya. Nodes kis order mein expand honge? (A) S, A, E, C, B, D, G &nbsp;(B) S, E, A, C, B, D, G &nbsp;(C) S, A, E, B, C, D, G &nbsp;(D) S, A, B, E, C, D, G</div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Step</th><th>Frontier before pop — node (g, h, f)</th><th>Expanded</th><th>Children</th></tr></thead>
              <tbody>
                <tr><td>1</td><td>S (0, –, –)</td><td>S</td><td>A: g 4, f = 4 + 2 = 6; &nbsp; E: g 1, f = 1 + 6 = 7</td></tr>
                <tr><td>2</td><td>A (4, 2, 6), E (1, 6, 7)</td><td>A</td><td>B: g = 4 + 2 = 6, f = 6 + 2 = 8</td></tr>
                <tr><td>3</td><td>E (1, 6, 7), B (6, 2, 8)</td><td>E</td><td>C: g = 1 + 2 = 3, f = 3 + 6 = 9</td></tr>
                <tr><td>4</td><td>B (6, 2, 8), C (3, 6, 9)</td><td>B</td><td>C via B: g = 6 + 2 = 8 &gt; 3 ⇒ ignore</td></tr>
                <tr><td>5</td><td>C (3, 6, 9)</td><td>C</td><td>D: g = 3 + 3 = 6, f = 6 + 2 = 8</td></tr>
                <tr><td>6</td><td>D (6, 2, 8)</td><td>D</td><td>G: g = 6 + 3 = 9, f = 9 + 0 = 9</td></tr>
                <tr><td>7</td><td>G (9, 0, 9)</td><td>G</td><td class="t-true">GOAL, cost 9 (S-E-C-D-G)</td></tr>
              </tbody>
            </table>
          </div>
          <div class="walkthrough-step"><strong>Order: S, A, E, B, C, D, G ⇒ Answer (C)</strong>. Options ko kaise kaatein: (B) galat — A (f 6) &lt; E (f 7) toh A pehle. (D) galat — E (7) &lt; B (8). (A) galat — B (8) &lt; C (9).</div>
          <div class="walkthrough-step"><strong>Bonus observation:</strong> C (f 9) ke baad D (f 8) pop hua — f ghata! Ye inconsistency ka sign hai: h(C) = 6 &gt; c(C, D) + h(D) = 3 + 2 = 5. Phir bhi h admissible hai (h*: A = 10, B = 8, C = 6, E = 8, D = 3) aur yahan answer optimal (9) hi aaya — inconsistency hamesha galat answer nahi deti, bas guarantee chali jaati hai.</div>
        </div>

        <h4 style="margin:16px 0 6px;">🏆 Dominance</h4>
        <div class="grid-2">
          <div class="mini-card">
            <h4>Definition &amp; meaning</h4>
            <p>Agar h₁, h₂ dono admissible hain aur har n ke liye <span class="formula-pill">h₂(n) ≥ h₁(n)</span>, toh <strong>h₂ dominates h₁</strong>. Tab A* with h₂ kabhi h₁ se zyada nodes expand nahi karta (ties chhod kar).<br/><strong>Kyun?</strong> A* (consistent h) har node expand karta hai jiska f(n) &lt; C*, yaani h(n) &lt; C* − g(n). Bada h ⇒ kam nodes is condition ko satisfy karte hain ⇒ kam expansions. Bada (par phir bhi admissible) h = zyada informed.</p>
          </div>
          <div class="mini-card">
            <h4>8-puzzle example</h4>
            <p>Har misplaced tile Manhattan sum mein kam se kam 1 jodti hai, aur sahi jagah wali tile 0 ⇒ har state pe h₂ (Manhattan) ≥ h₁ (misplaced). Hamari state pe 7 ≥ 6. ⇒ <strong>Manhattan dominates misplaced tiles</strong>. Extremes: h = 0 sabse kamzor (A* = UCS); h = h* perfect (A* seedha optimal path pe chalta hai).</p>
          </div>
        </div>

        <h4 style="margin:16px 0 6px;">🧮 Combining two admissible heuristics</h4>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Combination</th><th>Always admissible?</th><th>Reason / counterexample (h₁, h₂ ≥ 0, both ≤ h*)</th></tr></thead>
            <tbody>
              <tr><td>max(h₁, h₂)</td><td class="t-true">Yes</td><td>Dono ≤ h* ⇒ bada wala bhi ≤ h*. Ye dono ko dominate karta hai ⇒ best choice. (Dono consistent hon toh max bhi consistent.)</td></tr>
              <tr><td>min(h₁, h₂)</td><td class="t-true">Yes</td><td>min ≤ max ≤ h* (par kamzor heuristic).</td></tr>
              <tr><td>|h₁ − h₂|</td><td class="t-true">Yes</td><td>Dono non-negative ⇒ |h₁ − h₂| ≤ max(h₁, h₂) ≤ h*.</td></tr>
              <tr><td>w·h₁ + (1 − w)·h₂, 0 ≤ w ≤ 1</td><td class="t-true">Yes</td><td>Weighted average ≤ max ≤ h*.</td></tr>
              <tr><td>h₁ + h₂</td><td class="t-false">No</td><td>8-puzzle state: 6 + 7 = 13 &gt; h* = 9.</td></tr>
              <tr><td>h₁ × h₂</td><td class="t-false">No</td><td>6 × 7 = 42 &gt; 9.</td></tr>
              <tr><td>h₁ / h₂ (h₂ ≠ 0)</td><td class="t-false">No</td><td>h* = 4, h₁ = 4, h₂ = 0.5 ⇒ 8 &gt; 4.</td></tr>
              <tr><td>c·h₁, c &gt; 1</td><td class="t-false">No</td><td>h₁ = h* ho toh c·h* &gt; h*.</td></tr>
            </tbody>
          </table>
        </div>
        <div class="walkthrough-card">
          <h4>🎯 GATE DA 2024 Q.23 (1 mark)</h4>
          <div class="walkthrough-step"><strong>Question (own words):</strong> h₁ aur h₂ A* ke liye do admissible heuristics hain. Kaunsa expression <em>hamesha</em> admissible hai? (A) h₁ + h₂ (B) h₁ × h₂ (C) h₁ / h₂ (h₂ ≠ 0) (D) |h₁ − h₂|</div>
          <div class="walkthrough-step"><strong>Solution:</strong> Admissible ⇒ 0 ≤ h₁ ≤ h* aur 0 ≤ h₂ ≤ h*. Dono non-negative hain, toh unka difference bade wale se bada nahi ho sakta: |h₁ − h₂| ≤ max(h₁, h₂) ≤ h* ✅. Baaki teeno ke counterexamples: h₁ = h₂ = h* = 4 ⇒ sum 8, product 16 (dono &gt; 4); h₁ = 4, h₂ = 0.5 ⇒ ratio 8 &gt; 4. <strong>Answer: (D)</strong>.</div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>📊 A* properties</h4>
            <ul>
              <li><strong>Complete:</strong> Yes (b finite, step costs ≥ ε &gt; 0).</li>
              <li><strong>Optimal:</strong> admissible h (tree search), consistent h (graph search).</li>
              <li><strong>Time:</strong> worst case exponential, O(b<sup>d</sup>); achha h ho toh bahut kam.</li>
              <li><strong>Space:</strong> O(b<sup>d</sup>) — har generated node memory mein rehta hai. <strong>Yahi A* ki asli kamzori hai</strong> ⇒ IDA* (4.10).</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>❌ Common mistakes</h4>
            <ul>
              <li>Goal ko generate hote hi return kar dena (A* mein bhi pop pe test).</li>
              <li>Frontier node ka g update bhool jaana jab sasta path mile.</li>
              <li>"Admissible ⇒ graph search optimal" — galat; consistent chahiye.</li>
              <li>"Consistent ⇒ admissible" sahi hai; "admissible ⇒ consistent" galat.</li>
              <li>Consistency sirf goal ke paas check karna — <em>har edge</em> check karo.</li>
            </ul>
          </div>
        </div>
        <div class="mini-card"><h4>✅ Takeaway</h4><p>A* = PQ on g + h, goal test on pop. Admissible (h ≤ h*) ⇒ tree-search optimal; consistent (h(n) ≤ c + h(n')) ⇒ graph-search optimal; consistent ⇒ admissible. Bada admissible h dominate karta hai (kam nodes). max / min / |h₁ − h₂| admissible; sum / product / ratio nahi.</p></div>
      `,
      trap: `A* trace mein har step pe <strong>poora frontier</strong> likho (g, h, f teeno) aur tie-breaking rule follow karo. "f kabhi ghata?" dekh kar inconsistency pakdo — par yaad rakho inconsistency ka matlab "answer pakka galat" nahi, sirf "graph search mein guarantee nahi".`
    },
    {
      title: '4.10 Iterative Deepening A* (IDA*) (L22)',
      lec: 'Lecture 22',
      beginner: `<strong>🌱 Zero-to-Hero (A* ki memory problem ka ilaaj):</strong> A* optimal hai par har generated node memory mein rakhta hai — bade problems mein RAM khatam ho jaati hai. Yaad karo IDS ne BFS ki memory problem kaise suljhaayi thi: "depth limit 0, 1, 2, … badhate jao aur har baar DFS chalao". <strong>IDA*</strong> bilkul wahi trick A* pe lagata hai, bas limit <em>depth</em> ki jagah <strong>f-cost</strong> ki hoti hai: "f ≤ cutoff wale nodes DFS se dekho; nahi mila toh cutoff badhao".`,
      hinglish: `<strong>IDA* algorithm:</strong><ul class="point-list"><li>(1) cutoff = f(S) = h(S).</li><li>(2) DFS chalao; jis node ka f(n) = g(n) + h(n) &gt; cutoff ho, use expand mat karo (prune), par uska f note kar lo.</li><li>(3) Goal mila (f ≤ cutoff) ⇒ return.</li><li>(4) Nahi mila ⇒ <strong>naya cutoff = jitne f-values cutoff se exceed hue unka minimum</strong>; step 2 se repeat.</li></ul>Memory sirf DFS ka current path ⇒ <strong>linear space</strong>.`,
      html: `
        <div class="diagram-box">
          <svg viewBox="0 0 640 265" width="640" xmlns="http://www.w3.org/2000/svg"><defs><marker id="m4i-334155" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#334155"/></marker></defs><text x="320.0" y="18" text-anchor="middle" font-weight="800" font-size="13" fill="#334155">Graph I for IDA* (h consistent) — goal G</text><line x1="76.5" y1="122.8" x2="201.7" y2="68.0" stroke="#334155" stroke-width="2" marker-end="url(#m4i-334155)"/><line x1="76.3" y1="137.6" x2="201.9" y2="196.5" stroke="#334155" stroke-width="2" marker-end="url(#m4i-334155)"/><line x1="237.9" y1="58.0" x2="380.1" y2="42.2" stroke="#334155" stroke-width="2" marker-end="url(#m4i-334155)"/><line x1="237.1" y1="65.7" x2="381.0" y2="113.7" stroke="#334155" stroke-width="2" marker-end="url(#m4i-334155)"/><line x1="237.9" y1="207.0" x2="380.1" y2="222.8" stroke="#334155" stroke-width="2" marker-end="url(#m4i-334155)"/><line x1="237.6" y1="201.3" x2="560.4" y2="134.1" stroke="#334155" stroke-width="2" marker-end="url(#m4i-334155)"/><line x1="416.1" y1="48.0" x2="562.1" y2="121.1" stroke="#334155" stroke-width="2" marker-end="url(#m4i-334155)"/><line x1="418.0" y1="121.0" x2="560.0" y2="128.9" stroke="#334155" stroke-width="2" marker-end="url(#m4i-334155)"/><line x1="415.9" y1="216.6" x2="562.3" y2="139.3" stroke="#334155" stroke-width="2" marker-end="url(#m4i-334155)"/><rect x="132.5" y="86.0" width="15" height="17" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1"/><text x="140.0" y="99.0" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">1</text><rect x="132.5" y="158.5" width="15" height="17" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1"/><text x="140.0" y="171.5" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">2</text><rect x="302.5" y="41.0" width="15" height="17" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1"/><text x="310.0" y="54.0" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">2</text><rect x="302.5" y="81.0" width="15" height="17" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1"/><text x="310.0" y="94.0" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">4</text><rect x="302.5" y="206.0" width="15" height="17" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1"/><text x="310.0" y="219.0" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">1</text><rect x="422.5" y="152.5" width="15" height="17" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1"/><text x="430.0" y="165.5" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">6</text><rect x="482.5" y="76.0" width="15" height="17" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1"/><text x="490.0" y="89.0" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">5</text><rect x="482.5" y="116.0" width="15" height="17" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1"/><text x="490.0" y="129.0" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">1</text><rect x="482.5" y="168.5" width="15" height="17" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1"/><text x="490.0" y="181.5" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">4</text><circle cx="60" cy="130" r="18" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2"/><text x="60" y="135" text-anchor="middle" font-weight="800" font-size="13" fill="#1e1b4b">S</text><text x="60" y="105" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">h=3</text><circle cx="220" cy="60" r="18" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="220" y="65" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">A</text><text x="220" y="35" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">h=2</text><circle cx="220" cy="205" r="18" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="220" y="210" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">B</text><text x="220" y="238" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">h=3</text><circle cx="400" cy="40" r="18" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="400" y="45" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">C</text><text x="424" y="44" text-anchor="start" font-size="11.5" font-weight="700" fill="#b45309">h=2</text><circle cx="400" cy="120" r="18" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="400" y="125" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">D</text><text x="400" y="95" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">h=1</text><circle cx="400" cy="225" r="18" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="400" y="230" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">E</text><text x="400" y="258" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">h=2</text><circle cx="580" cy="130" r="18" fill="#d1fae5" stroke="#059669" stroke-width="2"/><text x="580" y="135" text-anchor="middle" font-weight="800" font-size="13" fill="#064e3b">G</text><text x="580" y="105" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">h=0</text></svg>
          <div class="diagram-caption">Graph I (h consistent, isliye admissible). Paths: S-A-D-G = 6 (optimal), S-B-E-G = 7, S-A-C-G = 8, S-B-G = 8. DFS children order: alphabetical.</div>
        </div>

        <div class="walkthrough-card">
          <h4>📖 Dry-Run: IDA* on Graph I — iteration by iteration</h4>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Iteration</th><th>Cutoff</th><th>DFS walk (f = g + h)</th><th>Pruned f-values (&gt; cutoff)</th><th>Result</th></tr></thead>
              <tbody>
                <tr><td>1</td><td>f(S) = 0 + 3 = <strong>3</strong></td><td>S (3) ✓ → A (1 + 2 = 3) ✓ → C (3 + 2 = 5) ✗, D (5 + 1 = 6) ✗ → back → B (2 + 3 = 5) ✗</td><td>C:5, D:6, B:5</td><td>No goal ⇒ next cutoff = min(5, 6, 5) = <strong>5</strong></td></tr>
                <tr><td>2</td><td><strong>5</strong></td><td>S (3) → A (3) → C (5) ✓ → G via C (8 + 0 = 8) ✗; D (6) ✗ → B (5) ✓ → E (3 + 2 = 5) ✓ → G via E (7) ✗; G via B (8) ✗</td><td>8, 6, 7, 8</td><td>No goal ⇒ next cutoff = min(8, 6, 7, 8) = <strong>6</strong></td></tr>
                <tr><td>3</td><td><strong>6</strong></td><td>S (3) → A (3) → C (5) → G via C (8) ✗; D (6) ✓ → G via D (g = 6, f = 6) ✓ <strong>goal!</strong></td><td>8</td><td class="t-true">FOUND: S → A → D → G, cost 6 ✅</td></tr>
              </tbody>
            </table>
          </div>
          <div class="walkthrough-step"><strong>Memory:</strong> kisi bhi waqt sirf current DFS path (max 4 nodes: S, A, D, G) + siblings. Isi graph pe A* 7 nodes pop karta hai (S, A, B, C, E, D, G) aur sab generated nodes ek saath memory mein rakhta hai. Chhote graph pe fark chhota hai, bade problems mein yahi fark exponential vs linear ban jaata hai.</div>
          <div class="walkthrough-step"><strong>Kaam ki keemat:</strong> S aur A har iteration mein dobara khule (IDS jaisa repetition).</div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>🧠 Optimal kyun hai? (admissible h)</h4>
            <p>Har naya cutoff = "sabse chhota f jo abhi tak bahar raha". Isliye cutoff kabhi ek jhatke mein C* ko cross nahi karta: jab tak cutoff &lt; C* hai, optimal path ka koi node prune hua hoga jiska f ≤ C* (admissible), toh agla cutoff ≤ C*. Jab goal milta hai uska cost g = f ≤ cutoff ≤ C* ⇒ optimal ✅.</p>
          </div>
          <div class="mini-card">
            <h4>📊 IDA* properties</h4>
            <ul>
              <li><strong>Complete:</strong> Yes (b finite, costs ≥ ε &gt; 0).</li>
              <li><strong>Optimal:</strong> Yes with admissible h.</li>
              <li><strong>Space:</strong> <span class="formula-pill">O(b·d)</span> — linear (jabki A* ko O(b<sup>d</sup>) chahiye).</li>
              <li><strong>Time:</strong> exponential; aur agar f-values bahut saare alag-alag hon (jaise real-number costs), toh har iteration mein sirf ek-do naye nodes judte hain ⇒ bahut saari iterations.</li>
              <li>DFS-based hai, toh explored set nahi rakhta ⇒ repeated states ka kaam dobara (tree search jaisa).</li>
            </ul>
          </div>
        </div>

        <div class="grid-2">
          <div class="walkthrough-card">
            <h4>🎯 GATE-style NAT: next cutoff</h4>
            <div class="walkthrough-step"><strong>Q:</strong> IDA* mein h(S) = 3, toh pehla cutoff 3. S expand karne pe A (g = 2, h = 3) aur B (g = 1, h = 3) milte hain. Dono cutoff se bahar. Iteration 2 ka cutoff?</div>
            <div class="walkthrough-step">f(A) = 2 + 3 = 5, f(B) = 1 + 3 = 4 ⇒ next cutoff = min(5, 4) = <strong>4</strong>.</div>
          </div>
          <div class="mini-card">
            <h4>❌ Common mistakes</h4>
            <ul>
              <li>Next cutoff = cutoff + 1 maan lena — galat; <strong>minimum exceeded f</strong> lo.</li>
              <li>Pehla cutoff 0 lena — galat; pehla cutoff = f(S) = h(S).</li>
              <li>Pruned node ka f note karna bhool jaana (agla cutoff usi se banta hai).</li>
              <li>IDA* ko "depth limit" wala samajhna — limit f pe hai, depth pe nahi.</li>
            </ul>
          </div>
        </div>
        <div class="mini-card"><h4>✅ Takeaway</h4><p>IDA* = IDS with f-cost cutoff: cutoff₁ = h(S), next cutoff = min f that exceeded. Optimal (admissible h), complete, sirf O(b·d) memory — par repeated work.</p></div>
      `,
      trap: `IDA* ke questions mein sabse common sawaal: "next cutoff kya hoga?" ⇒ us iteration mein jitne bhi nodes prune hue unke f-values ka <strong>minimum</strong>. Aur pruned node ke children generate nahi hote, toh unke f mat gino.`
    },
    {
      title: '4.11 Summary & Revision Sheet',
      lec: 'Revision (L11–L22)',
      hinglish: `<strong>Exam se pehle ye page padho.</strong> Har cheez upar ke sections mein slowly explain hui hai — yahan sirf compressed form hai. Symbols: b = branching factor, d = shallowest goal ki depth, m = max depth, l = depth limit, C* = optimal cost, ε = minimum step cost.`,
      html: `
        <div class="table-wrap">
          <table>
            <thead><tr><th>Algorithm</th><th>Frontier / rule</th><th>Complete?</th><th>Optimal?</th><th>Time</th><th>Space</th></tr></thead>
            <tbody>
              <tr><td><strong>BFS</strong></td><td>FIFO queue</td><td class="t-true">Yes (b finite)</td><td>Yes if all step costs equal</td><td>O(b<sup>d</sup>) [O(b<sup>d+1</sup>) if goal test on pop]</td><td>O(b<sup>d</sup>)</td></tr>
              <tr><td><strong>UCS</strong></td><td>PQ on g(n)</td><td class="t-true">Yes (costs ≥ ε &gt; 0)</td><td class="t-true">Yes</td><td>O(b<sup>1+⌊C*/ε⌋</sup>)</td><td>O(b<sup>1+⌊C*/ε⌋</sup>)</td></tr>
              <tr><td><strong>DFS</strong></td><td>LIFO stack</td><td class="t-false">No (infinite depth / cycles in tree search); Yes graph search on finite spaces</td><td class="t-false">No</td><td>O(b<sup>m</sup>)</td><td class="t-true">O(b·m)</td></tr>
              <tr><td><strong>DLS</strong></td><td>Stack, depth ≤ l</td><td>Only if l ≥ d</td><td class="t-false">No</td><td>O(b<sup>l</sup>)</td><td class="t-true">O(b·l)</td></tr>
              <tr><td><strong>IDS</strong></td><td>DLS with l = 0, 1, 2, …</td><td class="t-true">Yes (b finite)</td><td>Yes if all step costs equal</td><td>O(b<sup>d</sup>)</td><td class="t-true">O(b·d)</td></tr>
              <tr><td><strong>Bidirectional</strong></td><td>Two BFS (from S and from G)</td><td class="t-true">Yes</td><td>Yes if all step costs equal</td><td>O(b<sup>d/2</sup>)</td><td>O(b<sup>d/2</sup>)</td></tr>
              <tr><td><strong>Greedy best-first</strong></td><td>PQ on h(n)</td><td class="t-false">No (tree search); Yes graph search, finite space</td><td class="t-false">No</td><td>O(b<sup>m</sup>)</td><td>O(b<sup>m</sup>)</td></tr>
              <tr><td><strong>A*</strong></td><td>PQ on g(n) + h(n)</td><td class="t-true">Yes (costs ≥ ε &gt; 0)</td><td>Yes: admissible (tree), consistent (graph)</td><td>Exponential, O(b<sup>d</sup>)</td><td>O(b<sup>d</sup>)</td></tr>
              <tr><td><strong>IDA*</strong></td><td>DFS with f-cutoff; next = min exceeded f</td><td class="t-true">Yes</td><td>Yes (admissible h)</td><td>Exponential</td><td class="t-true">O(b·d)</td></tr>
              <tr><td><strong>Hill climbing</strong></td><td>Move to best neighbour</td><td class="t-false">No</td><td class="t-false">No</td><td>—</td><td class="t-true">O(1)</td></tr>
              <tr><td><strong>Beam search</strong></td><td>Keep k best per level</td><td class="t-false">No</td><td class="t-false">No</td><td>—</td><td>O(k·b)</td></tr>
            </tbody>
          </table>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>📖 Defined terms</h4>
            <ul>
              <li><strong>State / state space:</strong> world configuration / set of all states.</li>
              <li><strong>Node:</strong> state + parent + action + g + depth.</li>
              <li><strong>Frontier:</strong> generated, not yet expanded. <strong>Explored:</strong> already expanded.</li>
              <li><strong>Generate</strong> = ek child banana; <strong>expand</strong> = saare children banana.</li>
              <li><strong>g(n):</strong> actual cost start → n. <strong>h(n):</strong> estimated cost n → goal. <strong>h*(n):</strong> true cheapest cost n → goal. <strong>f(n):</strong> priority value.</li>
              <li><strong>Tree search:</strong> no explored set. <strong>Graph search:</strong> explored set, each state expanded once.</li>
              <li><strong>Uninformed:</strong> no h (BFS, UCS, DFS, DLS, IDS, Bidirectional). <strong>Informed:</strong> uses h (Greedy, A*, IDA*, beam, hill climbing).</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>🎯 Heuristic properties</h4>
            <ul>
              <li><strong>Admissible:</strong> 0 ≤ h(n) ≤ h*(n) ∀n.</li>
              <li><strong>Consistent:</strong> h(n) ≤ c(n, n') + h(n') ∀ edges, h(goal) = 0 ⇒ f non-decreasing along paths.</li>
              <li>Consistent ⇒ Admissible (converse false).</li>
              <li><strong>AT-CG:</strong> Admissible → Tree-search A* optimal; Consistent → Graph-search A* optimal.</li>
              <li><strong>Dominance:</strong> h₂ ≥ h₁ (both admissible) ⇒ A* with h₂ expands ≤ nodes. Manhattan dominates misplaced tiles.</li>
              <li><strong>Always admissible:</strong> max, min, |h₁ − h₂|, convex combination. <strong>Not:</strong> h₁ + h₂, h₁ × h₂, h₁ / h₂, c·h (c &gt; 1).</li>
              <li>h = 0 ⇒ A* = UCS. f = h ⇒ Greedy.</li>
            </ul>
          </div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>🔢 Numbers to remember</h4>
            <ul>
              <li>Tree nodes up to depth d: (b<sup>d+1</sup> − 1)/(b − 1). b = 3, d = 3 ⇒ 40.</li>
              <li>IDS generated = d·b + (d−1)b² + … + 1·b<sup>d</sup>. b = 10, d = 5 ⇒ 123,450 vs BFS 111,110 (~11% extra).</li>
              <li>Bidirectional: b = 10, d = 6 ⇒ 2,000 vs 1,000,000.</li>
              <li>8-puzzle: 9! = 362,880 states, 181,440 reachable; b = 2/3/4.</li>
              <li>Water jug (4, 3): 20 states, 14 reachable; 2 L in 6 steps.</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>✅ Exam checklist (trace questions)</h4>
            <ul>
              <li>Tie-breaking order padho (alphabetical / ascending).</li>
              <li>Goal test: BFS/DFS — question ka convention; UCS/A* — <strong>always on pop</strong>.</li>
              <li>Tree ya graph search? ("expanded states not re-added" ⇒ graph).</li>
              <li>Frontier mein cheaper path mile ⇒ update g (UCS/A*).</li>
              <li>"Expanded" vs "generated" count.</li>
              <li>A* trace: har node ke g, h, f likho; f ghate toh inconsistency.</li>
              <li>IDA*: cutoff₁ = h(S); next = min exceeded f.</li>
            </ul>
          </div>
        </div>
      `
    }
  ]
};
