export default {
  id: 'mod2',
  shortTitle: '2. Predicate Logic (FOL)',
  title: 'Module 2: Predicate Logic / First-Order Logic (Complete L1–L39)',
  color: '#7c3aed',
  lectures: 'GO Classes L1–L39 + Optional • GATE DA Sec 7',
  pyqWeight: 'Marks: 2024 → 2 · 2025 → 0 · 2026 → 3',
  intuition: `Propositional logic poore sentence ko ek single letter (p, q) maan leta hai. Predicate Logic (FOL) sentence ke andar jaata hai: <strong>objects</strong> (Ram, 5, x), unki <strong>properties</strong> (Student(x)), unke beech <strong>relations</strong> (Loves(x, y)), aur <strong>quantifiers</strong> (∀ = "sabhi ke liye", ∃ = "kam se kam ek ke liye"). Isse "Sabhi insaan mortal hain" jaise general rules likh paate hain.`,
  memoryTrick: `<strong>∀ = big AND</strong>, <strong>∃ = big OR</strong>. Pairing: <strong>∀ ke saath →</strong>, <strong>∃ ke saath ∧</strong>. Negation: ¬ andar jaate hi ∀ ↔ ∃ flip. Distribution: same-same (∀ over ∧, ∃ over ∨) dono taraf chalta hai; mixed sirf ek taraf. "Only A are B" = ∀x(B(x) → A(x)) (arrow ulta!). Null quantification: P(x) arrow ke LEFT mein ho toh quantifier bahar aate hi flip.`,
  examApproach: `Validity/equivalence ke options check karne ke liye <strong>2-element domain {1, 2}</strong> lo aur predicate ko ek jagah T, ek jagah F rakho (P(1) = T, P(2) = F). Zyadatar galat options isi chhote counter-model se gir jaate hain. Translation ke sawal mein har option ko <strong>tiny domain pe test</strong> karo: ek situation banao jahan English sentence sach ho aur dekho kaunsa formula bhi sach aata hai.`,
  sections: [
    {
      title: '2.1 Propositional Logic Kaafi Kyun Nahi Hai? (Overview)',
      lec: 'Lecture 1',
      beginner: `<strong>🌱 Zero-to-Hero:</strong> Module 1 mein humne har statement ko ek letter diya (p, q, r) aur connectives (¬, ∧, ∨, →, ↔) se joda. Ye tab tak theek hai jab tak statements ke <em>andar</em> jhaankne ki zaroorat na pade. Par bahut saare normal arguments mein asli logic sentence ke andar chhupa hota hai: "sabhi", "koi ek", "Socrates", "insaan". Predicate logic yahi andar ka structure pakadta hai.`,
      hinglish: `<strong>Ek line mein:</strong> Propositional logic mein "Sabhi insaan mortal hain" sirf ek letter p hai; usse pata hi nahi chalta ki is sentence mein "insaan", "mortal" aur "sabhi" kya hain. First-Order Logic (FOL, ya Predicate Logic) in hisson ko alag-alag symbols deta hai, isliye general rules ko specific cases pe laga sakte hain.`,
      html: `
        <div class="walkthrough-card">
          <h4>📖 Socrates Argument: Propositional Logic Kahaan Fail Hota Hai</h4>
          <div class="walkthrough-step"><strong>English argument:</strong><ul class="point-list"><li>(1) Sabhi insaan mortal hain.</li><li>(2) Socrates ek insaan hai.</li><li>Isliye (3) Socrates mortal hai.</li></ul>Koi bhi samajhdaar insaan bolega ki ye argument bilkul sahi (valid) hai.</div>
          <div class="walkthrough-step"><strong>Propositional logic mein likho:</strong> p = "Sabhi insaan mortal hain", q = "Socrates insaan hai", r = "Socrates mortal hai". Teeno alag-alag sentences hain, toh teen alag letters. Argument ban gaya: premises p, q ⇒ conclusion r.</div>
          <div class="walkthrough-step"><strong>Module 1 wala test lagao:</strong> argument valid tab hai jab <code>(p ∧ q) → r</code> tautology ho. Row p = T, q = T, r = F lo: <code>(T ∧ T) → F = T → F = F</code>. Ek row mein False aa gaya, toh propositional logic ke hisaab se ye argument <strong>invalid</strong> hai.</div>
          <div class="walkthrough-step"><strong>Problem kya hai?</strong> Letters p, q, r ke beech koi connection nahi dikhta. "Socrates" word q aur r dono mein hai, "insaan" p aur q dono mein hai, par letters banate hi ye information kho gayi.</div>
          <div class="walkthrough-step"><strong>FOL mein likho (abhi bas jhalak, sab symbols aage define honge):</strong><br/>
          (1) <code>∀x (Human(x) → Mortal(x))</code> = "har object x ke liye: agar x insaan hai toh x mortal hai"<br/>
          (2) <code>Human(Socrates)</code><br/>
          (3) <code>Mortal(Socrates)</code><br/>
          Ab rule (1) ko x = Socrates pe lagao: <code>Human(Socrates) → Mortal(Socrates)</code>. Saath mein (2) hai, toh Modus Ponens se (3) mil jaata hai. Argument valid ✅.</div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>Doosri problem: bahut saare letters</h4>
            <p>"Class ke har student ke paas roll number hai." Agar class mein 500 students hain, toh propositional logic mein 500 alag propositions banane padenge (p<sub>1</sub> = "Student 1 ke paas roll number hai", ..., p<sub>500</sub>) aur unka AND lena padega. Agar students ki ginti pata hi na ho (ya infinite ho, jaise "har natural number ka ek successor hai"), toh likh hi nahi sakte. FOL mein ek hi chhota formula kaafi hai: <code>∀x (Student(x) → HasRoll(x))</code>.</p>
          </div>
          <div class="mini-card">
            <h4>Is module ka roadmap</h4>
            <ul>
              <li>Objects, domain, predicates (2.2) → quantifiers ∀, ∃ (2.3–2.4)</li>
              <li>English → FOL translation (2.5) → free/bound variables (2.6)</li>
              <li>Nested quantifiers (2.7) → negation (2.8)</li>
              <li>Validity, satisfiability, equivalence (2.9–2.11)</li>
              <li>FOL arguments / proofs (2.12) → optional topics → revision sheet</li>
            </ul>
          </div>
        </div>

        <div class="mini-card" style="margin-top:14px;">
          <h4>🎯 Takeaway</h4>
          <p>Propositional logic sentence ko ek dabba maanta hai; FOL us dabbe ko kholkar objects, properties aur "sabhi / koi ek" ko alag symbols deta hai. Isi wajah se Socrates jaisa argument FOL mein valid prove hota hai.</p>
        </div>
      `
    },
    {
      title: '2.2 Objects, Domain & Predicates (Predicate ≠ Proposition)',
      lec: 'Lectures 2–4',
      beginner: `<strong>🌱 Zero-to-Hero:</strong> Socho tum ek school ki baat kar rahe ho. School ke log (Ram, Sita, Amit...) <strong>objects</strong> hain. "Ram student hai", "Sita Ram ki dost hai" jaise statements in objects ke baare mein kuch bolte hain. FOL mein "___ student hai" ek <strong>predicate</strong> hai: ek khaali jagah wala sentence jismein object daalo toh T ya F nikalta hai. Jab tak khaali jagah bhari nahi, tab tak koi truth value nahi.`,
      hinglish: `<strong>Teen basic shabd:</strong><ul class="point-list"><li>(1) <strong>Object / constant</strong> = ek specific cheez (Ram, 5, Socrates).</li><li>(2) <strong>Domain</strong> (universe of discourse) = un sabhi objects ka set jinke baare mein hum baat kar rahe hain.</li><li>(3) <strong>Predicate</strong> = ek function jo object (ya objects) leta hai aur T/F deta hai.</li></ul>Variable (x, y, z) ek khaali jagah hai jismein domain ka koi bhi object aa sakta hai.`,
      html: `
        <div class="grid-2">
          <div class="mini-card">
            <h4>1️⃣ Domain (Universe of Discourse)</h4>
            <p><strong>Kyun chahiye?</strong> "Sab pass ho gaye" ka matlab tabhi clear hai jab pata ho "sab" kaun hain: class ke students? poore school ke? duniya ke saare log?</p>
            <p><strong>Definition:</strong> Domain D woh set hai jismein se variables apni values lete hain. Har FOL statement kisi fixed domain ke upar padha jaata hai. Example: D = {1, 2, 3, 4}, ya D = sabhi natural numbers, ya D = {Ram, Sita, Amit}.</p>
            <p><strong>Rule:</strong> FOL mein domain hamesha <strong>non-empty</strong> maana jaata hai (kam se kam ek object). Iska asar 2.4 mein dekhenge.</p>
          </div>
          <div class="mini-card">
            <h4>2️⃣ Constants vs Variables</h4>
            <ul>
              <li><strong>Constant</strong> = ek fixed object ka naam: <code>Ram</code>, <code>Socrates</code>, <code>5</code>. Iski value badalti nahi.</li>
              <li><strong>Variable</strong> = placeholder: <code>x</code>, <code>y</code>, <code>z</code>. Ye domain ke kisi bhi object ke liye khada ho sakta hai.</li>
              <li>Convention: x, y, z, u, v, w variables hote hain; naam (Ram, a, b, c) ya numbers constants.</li>
            </ul>
          </div>
        </div>

        <div class="mini-card">
          <h4>3️⃣ Predicate = Object → T/F wala function</h4>
          <p><strong>Plain words:</strong> Predicate ek "property" ya "relation" hai. Usme object daalo, woh batata hai ki property us object pe sach hai ya nahi.</p>
          <p><strong>Formal:</strong> Ek predicate P jo k objects leta hai, ek function hai <code>P : D × D × ... × D (k baar) → {T, F}</code>. Number k ko predicate ki <strong>arity</strong> kehte hain.</p>
          <ul>
            <li><strong>Unary</strong> (arity 1): ek object ki property. <code>Even(x)</code> = "x even hai", <code>Student(x)</code> = "x student hai".</li>
            <li><strong>Binary</strong> (arity 2): do objects ke beech relation. <code>Less(x, y)</code> = "x &lt; y", <code>Loves(x, y)</code> = "x, y ko pyaar karta hai".</li>
            <li><strong>Ternary</strong> (arity 3): <code>Between(x, y, z)</code> = "y, x aur z ke beech hai". Aise hi aage.</li>
          </ul>
        </div>

        <div class="diagram-box">
          <svg viewBox="0 0 640 210" width="620" xmlns="http://www.w3.org/2000/svg">
            <text x="320" y="20" text-anchor="middle" font-size="14" font-weight="800" fill="#334155">Predicate Even(x) on Domain D = {1, 2, 3, 4}</text>
            <rect x="30" y="40" width="130" height="150" rx="12" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
            <text x="95" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="#4c1d95">Domain D</text>
            <text x="95" y="88" text-anchor="middle" font-size="14" fill="#334155">1</text>
            <text x="95" y="115" text-anchor="middle" font-size="14" fill="#334155">2</text>
            <text x="95" y="142" text-anchor="middle" font-size="14" fill="#334155">3</text>
            <text x="95" y="169" text-anchor="middle" font-size="14" fill="#334155">4</text>
            <rect x="250" y="80" width="140" height="70" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <text x="320" y="110" text-anchor="middle" font-size="15" font-weight="800" fill="#0c4a6e">Even( · )</text>
            <text x="320" y="132" text-anchor="middle" font-size="11" fill="#334155">machine: object in, T/F out</text>
            <line x1="160" y1="115" x2="248" y2="115" stroke="#334155" stroke-width="2"/>
            <polygon points="248,115 238,110 238,120" fill="#334155"/>
            <line x1="390" y1="115" x2="470" y2="115" stroke="#334155" stroke-width="2"/>
            <polygon points="470,115 460,110 460,120" fill="#334155"/>
            <rect x="475" y="40" width="140" height="150" rx="12" fill="#f8fafc" stroke="#334155" stroke-width="1.5"/>
            <text x="545" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">Output</text>
            <text x="545" y="88" text-anchor="middle" font-size="13" fill="#dc2626">Even(1) = F</text>
            <text x="545" y="115" text-anchor="middle" font-size="13" fill="#059669">Even(2) = T</text>
            <text x="545" y="142" text-anchor="middle" font-size="13" fill="#dc2626">Even(3) = F</text>
            <text x="545" y="169" text-anchor="middle" font-size="13" fill="#059669">Even(4) = T</text>
          </svg>
          <div class="diagram-caption">Predicate ek machine jaisa hai: domain ka ek object andar daalo, bahar T ya F aata hai.</div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>Example: Binary predicate Less(x, y) on D = {1, 2, 3}</h4>
            <p>Row = x, column = y. Har cell = Less(x, y) ki value. Total 3 × 3 = 9 ordered pairs.</p>
            <div class="table-wrap"><table>
              <thead><tr><th>x \\ y</th><th>1</th><th>2</th><th>3</th></tr></thead>
              <tbody>
                <tr><td><strong>1</strong></td><td class="t-false">F</td><td class="t-true">T</td><td class="t-true">T</td></tr>
                <tr><td><strong>2</strong></td><td class="t-false">F</td><td class="t-false">F</td><td class="t-true">T</td></tr>
                <tr><td><strong>3</strong></td><td class="t-false">F</td><td class="t-false">F</td><td class="t-false">F</td></tr>
              </tbody>
            </table></div>
            <p>Sirf 3 pairs True: (1,2), (1,3), (2,3). Dhyan do: <code>Less(1, 2) = T</code> par <code>Less(2, 1) = F</code>. <strong>Arguments ka order matter karta hai.</strong></p>
          </div>
          <div class="mini-card">
            <h4>Predicate ko poora kaise "jaante" hain?</h4>
            <p>Finite domain pe predicate ko poora jaanne ka matlab hai har input ki T/F value pata hona:</p>
            <ul>
              <li>Unary predicate on n objects: n values (yaani kaunse objects pe T hai, woh subset).</li>
              <li>Binary predicate on n objects: n × n = n² values (upar wali grid).</li>
            </ul>
            <p><strong>Note:</strong> Predicate T/F deta hai. Kuch books "function symbols" bhi use karti hain (jaise <code>father(Ram)</code>) jo ek <em>object</em> return karte hain, T/F nahi. GATE DA ke sawalon mein predicates hi kaafi hain.</p>
          </div>
        </div>

        <div class="walkthrough-card">
          <h4>📖 Predicate Proposition Kyun Nahi Hai, Aur Proposition Kaise Banta Hai</h4>
          <div class="walkthrough-step"><strong>Module 1 yaad karo:</strong> Proposition woh sentence hai jiski fixed truth value ho. "x + 2 = 5" proposition nahi tha kyunki x unknown hai.</div>
          <div class="walkthrough-step"><strong>Same baat yahan:</strong> <code>Even(x)</code> ki value x pe depend karti hai (x = 2 pe T, x = 3 pe F). Isliye <code>Even(x)</code> akela <strong>proposition nahi</strong>, ye ek predicate / open statement hai.</div>
          <div class="walkthrough-step"><strong>Tarika 1: Constant daal do.</strong> <code>Even(4)</code> = T, <code>Even(3)</code> = F, <code>Loves(Ram, Sita)</code> = (jo bhi fact ho) T ya F. Ab har ek proposition hai.</div>
          <div class="walkthrough-step"><strong>Tarika 2: Quantifier laga do</strong> (2.3 mein detail). <code>∀x Even(x)</code> = "domain ka har object even hai" → D = {1,2,3,4} pe F (1 even nahi). <code>∃x Even(x)</code> = "kam se kam ek object even hai" → T (2 even hai). Dono ki fixed value hai, toh dono propositions hain.</div>
          <div class="walkthrough-step"><strong>Aadha bharna:</strong> <code>Less(x, 3)</code> mein ek jagah bhari, ek khaali. Ye ab bhi proposition nahi, ye x ka ek unary predicate ban gaya ("x &lt; 3"). Har variable ko ya constant se bharo ya quantifier se "baandho", tabhi proposition banega.</div>
        </div>

        <div class="mini-card">
          <h4>✍️ Practice: Proposition hai ya nahi? (D = {1, 2, 3, 4})</h4>
          <div class="table-wrap"><table>
            <thead><tr><th>Expression</th><th>Proposition?</th><th>Kyun / Value</th></tr></thead>
            <tbody>
              <tr><td><code>Even(4)</code></td><td class="t-true">Haan</td><td>Constant daala → T</td></tr>
              <tr><td><code>Even(x)</code></td><td class="t-false">Nahi</td><td>x khaali hai</td></tr>
              <tr><td><code>Less(2, y)</code></td><td class="t-false">Nahi</td><td>y khaali hai (y ka predicate "2 &lt; y")</td></tr>
              <tr><td><code>Less(3, 1)</code></td><td class="t-true">Haan</td><td>3 &lt; 1 → F (False bhi proposition hai!)</td></tr>
              <tr><td><code>∃x Even(x)</code></td><td class="t-true">Haan</td><td>x quantifier se bandh gaya → T</td></tr>
              <tr><td><code>∀x Less(x, y)</code></td><td class="t-false">Nahi</td><td>x bandha hai par y abhi bhi khaali</td></tr>
            </tbody>
          </table></div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>⚠️ Common confusions</h4>
            <ul>
              <li>"<code>P(x)</code> True hai ya False?" — galat sawal. Pehle x ki value chahiye.</li>
              <li><code>Loves(Ram, Sita)</code> aur <code>Loves(Sita, Ram)</code> alag propositions hain.</li>
              <li>Domain badla toh truth value badal sakti hai: "x &gt; 0" har natural number 1, 2, 3... pe T hai, par integers mein x = −1 pe F.</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>🎯 Takeaway</h4>
            <p>Predicate = khaali jagah wala sentence (object → T/F). Proposition banane ke sirf do tarike: <strong>constant daalo</strong> ya <strong>quantifier lagao</strong>. Jab tak koi variable khaali (free) hai, truth value nahi.</p>
          </div>
        </div>
      `
    },
    {
      title: '2.3 Quantifiers ∀ and ∃: Big AND, Big OR & The Pairing Rule',
      lec: 'Lectures 5–9',
      beginner: `<strong>🌱 Zero-to-Hero:</strong> Teacher bolti hai "Sab students ne homework kiya." Ise check karne ke liye tumhe <em>har ek</em> student dekhna padega. Agar bolti "Kisi ne toh homework kiya", toh bas <em>ek</em> student dhoondhna kaafi hai. Yahi do shabd FOL ke do quantifiers hain: <strong>∀</strong> ("for all", sabhi ke liye) aur <strong>∃</strong> ("there exists", kam se kam ek ke liye).`,
      hinglish: `<strong>Definition:</strong> <code>∀x P(x)</code> True hai agar domain ke <strong>har</strong> object pe P True ho. <code>∃x P(x)</code> True hai agar domain ke <strong>kam se kam ek</strong> object pe P True ho. ∀ ko False karne ke liye ek <strong>counterexample</strong> (jis object pe P False ho) kaafi hai; ∃ ko True karne ke liye ek <strong>witness</strong> (jis object pe P True ho) kaafi hai.`,
      html: `
        <div class="walkthrough-card">
          <h4>📖 Finite Domain Pe ∀ = Big AND, ∃ = Big OR (D = {1, 2, 3})</h4>
          <div class="walkthrough-step"><strong>Setup:</strong> D = {1, 2, 3}. Domain mein sirf 3 objects hain, toh "har object pe P" ka matlab hai "1 pe P AND 2 pe P AND 3 pe P".</div>
          <div class="walkthrough-step"><strong>∀ ko expand karo:</strong> <span class="formula-pill">∀x P(x) ≡ P(1) ∧ P(2) ∧ P(3)</span></div>
          <div class="walkthrough-step"><strong>∃ ko expand karo:</strong> "kam se kam ek pe P" = "1 pe P OR 2 pe P OR 3 pe P": <span class="formula-pill">∃x P(x) ≡ P(1) ∨ P(2) ∨ P(3)</span></div>
          <div class="walkthrough-step"><strong>P = Even lo:</strong> Even(1) = F, Even(2) = T, Even(3) = F.<br/>
          • <code>∀x Even(x) = F ∧ T ∧ F = F</code> (counterexample: 1)<br/>
          • <code>∃x Even(x) = F ∨ T ∨ F = T</code> (witness: 2)</div>
          <div class="walkthrough-step"><strong>Kyun useful hai?</strong> Ab Module 1 ke saare laws (De Morgan, distributive, ...) quantifiers pe bhi laga sakte hain, bas expansion likho. Aage har law isi tarah samjhenge. (Infinite domain pe expansion likh nahi sakte, par rule wahi rehta hai: ∀ = "sab", ∃ = "kam se kam ek".)</div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>Truth conditions ek nazar mein</h4>
            <div class="table-wrap"><table>
              <thead><tr><th>Formula</th><th>True kab?</th><th>False kab?</th></tr></thead>
              <tbody>
                <tr><td><code>∀x P(x)</code></td><td>P har object pe T</td><td>Kam se kam ek object pe P = F</td></tr>
                <tr><td><code>∃x P(x)</code></td><td>Kam se kam ek object pe P = T</td><td>P har object pe F</td></tr>
              </tbody>
            </table></div>
          </div>
          <div class="mini-card">
            <h4>Pehli jhalak: ∀ aur ∃ ka rishta</h4>
            <p>De Morgan (Module 1) expansion pe lagao:<br/>
            <code>¬∀x P(x) = ¬(P(1) ∧ P(2) ∧ P(3)) = ¬P(1) ∨ ¬P(2) ∨ ¬P(3) = ∃x ¬P(x)</code><br/>
            Dono taraf ¬ lagao toh: <span class="formula-pill">∀x P(x) ≡ ¬∃x ¬P(x)</span><br/>
            "Sab ne homework kiya" = "Aisa koi nahi jisne homework nahi kiya". Detail 2.8 mein.</p>
          </div>
        </div>

        <div class="mini-card">
          <h4>🧩 Kyun chahiye: "All kings are persons" kaise likhein?</h4>
          <p>Domain mein kings ke alawa bhi cheezein hain (log, kursiyan...). Humein claim sirf kings ke baare mein karna hai. Toh bolna hai: "har object x ke liye, <em>agar</em> x king hai <em>toh</em> x person hai." Is "agar ... toh" wale hisse ko <strong>guard</strong> (filter) samjho: ye decide karta hai ki claim kis group pe laagu hai. Do candidate formulas hain: <code>∀x (King(x) → Person(x))</code> aur <code>∀x (King(x) ∧ Person(x))</code>. Chhote domain pe dono ko test karte hain.</p>
        </div>

        <div class="walkthrough-card">
          <h4>📖 Worked: ∀ ke saath → hi kyun? (D = {Ram, Sita, Chair})</h4>
          <div class="walkthrough-step"><strong>World:</strong> Ram king hai aur person hai. Sita king nahi, person hai. Chair na king, na person. English sentence "Har king person hai" is world mein <strong>sach</strong> hai (ek hi king hai, Ram, aur woh person hai).</div>
          <div class="walkthrough-step">
            <div class="table-wrap"><table>
              <thead><tr><th>x</th><th>King(x)</th><th>Person(x)</th><th>King(x) → Person(x)</th><th>King(x) ∧ Person(x)</th></tr></thead>
              <tbody>
                <tr><td>Ram</td><td>T</td><td>T</td><td class="t-true">T → T = T</td><td class="t-true">T</td></tr>
                <tr><td>Sita</td><td>F</td><td>T</td><td class="t-true">F → T = T</td><td class="t-false">F</td></tr>
                <tr><td>Chair</td><td>F</td><td>F</td><td class="t-true">F → F = T</td><td class="t-false">F</td></tr>
              </tbody>
            </table></div>
          </div>
          <div class="walkthrough-step"><strong>∀x (King(x) → Person(x))</strong> = T ∧ T ∧ T = <strong>T</strong> ✅ English se match. Sita aur Chair king nahi hain, toh unke liye implication apne aap True (Module 1: F → kuch bhi = T). Matlab non-kings claim ko na support karte hain, na todte hain. Bilkul yahi chahiye tha.</div>
          <div class="walkthrough-step"><strong>∀x (King(x) ∧ Person(x))</strong> = T ∧ F ∧ F = <strong>F</strong> ❌. Ye formula bol raha hai "domain ki har cheez king bhi hai aur person bhi" — Chair bhi king! English sentence sach tha, formula False aaya, toh translation galat.</div>
        </div>

        <div class="walkthrough-card">
          <h4>📖 Worked: ∃ ke saath ∧ hi kyun? (D = {Amit, Chair})</h4>
          <div class="walkthrough-step"><strong>World:</strong> Amit student hai par smart nahi. Chair na student, na smart. English "Koi student smart hai" is world mein <strong>jhooth</strong> hai (ek hi student hai, woh smart nahi).</div>
          <div class="walkthrough-step">
            <div class="table-wrap"><table>
              <thead><tr><th>x</th><th>Student(x)</th><th>Smart(x)</th><th>Student(x) ∧ Smart(x)</th><th>Student(x) → Smart(x)</th></tr></thead>
              <tbody>
                <tr><td>Amit</td><td>T</td><td>F</td><td class="t-false">F</td><td class="t-false">T → F = F</td></tr>
                <tr><td>Chair</td><td>F</td><td>F</td><td class="t-false">F</td><td class="t-true">F → F = T</td></tr>
              </tbody>
            </table></div>
          </div>
          <div class="walkthrough-step"><strong>∃x (Student(x) ∧ Smart(x))</strong> = F ∨ F = <strong>F</strong> ✅ English se match.</div>
          <div class="walkthrough-step"><strong>∃x (Student(x) → Smart(x))</strong> = F ∨ T = <strong>T</strong> ❌. Chair ne isse True kar diya, sirf isliye ki Chair student nahi hai! Jab bhi domain mein ek bhi non-student ho, ye formula True ho jaata hai. Isliye ∃ ke saath → lagbhag hamesha galat translation hai.</div>
        </div>

        <div class="diagram-box">
          <svg viewBox="0 0 680 165" width="660" xmlns="http://www.w3.org/2000/svg">
            <rect x="20" y="15" width="300" height="135" rx="12" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
            <text x="170" y="42" text-anchor="middle" font-weight="800" font-size="14" fill="#4c1d95">UNIVERSAL ∀x (For All)</text>
            <text x="170" y="69" text-anchor="middle" font-size="13" font-weight="700" fill="#059669">✅ ∀x (King(x) → Person(x))</text>
            <text x="170" y="92" text-anchor="middle" font-size="11.5" fill="#475569">"Har King ek Person hai"</text>
            <text x="170" y="119" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">❌ ∀x (King(x) ∧ Person(x))</text>
            <text x="170" y="139" text-anchor="middle" font-size="11" fill="#991b1b">"Domain ki har cheez King aur Person hai"</text>
            <rect x="360" y="15" width="300" height="135" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <text x="510" y="42" text-anchor="middle" font-weight="800" font-size="14" fill="#0c4a6e">EXISTENTIAL ∃x (There Exists)</text>
            <text x="510" y="69" text-anchor="middle" font-size="13" font-weight="700" fill="#059669">✅ ∃x (Student(x) ∧ Smart(x))</text>
            <text x="510" y="92" text-anchor="middle" font-size="11.5" fill="#475569">"Kam se kam ek Student Smart hai"</text>
            <text x="510" y="119" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">❌ ∃x (Student(x) → Smart(x))</text>
            <text x="510" y="139" text-anchor="middle" font-size="11" fill="#991b1b">"Koi bhi non-student isse True kar deta hai"</text>
          </svg>
          <div class="diagram-caption">Golden pairing rule: ∀ ke saath → (guard filter karta hai), ∃ ke saath ∧ (witness mein dono properties ek saath honi chahiye).</div>
        </div>

        <div class="mini-card">
          <h4>📝 Notation note: brackets aur scope</h4>
          <p>Quantifier sirf apne turant baad wale bracket (ya single predicate) ko cover karta hai. <code>∀x (King(x) → Person(x))</code> mein ∀x poore bracket pe laga hai. Strict reading mein <code>∀x King(x) → Person(x)</code> ka matlab <code>(∀x King(x)) → Person(x)</code> hota (aur aakhri x kisi quantifier se bandha nahi). GATE ke translation sawalon mein kabhi-kabhi bracket chhod dete hain (jaise 2026 Q.14 option D); wahan intent saaf hai ki ∀x poore implication pe hai. Free/bound variable wale sawalon (2.6) mein strict rule lagao.</p>
        </div>

        <div class="mini-card">
          <h4>✍️ Practice: D = {1, 2, 3, 4}, Even(x), Prime(x) (2 aur 3 prime hain; 1 aur 4 nahi), Small(x) = "x ≤ 3"</h4>
          <div class="table-wrap"><table>
            <thead><tr><th>Formula</th><th>Row-by-row check</th><th>Value</th></tr></thead>
            <tbody>
              <tr><td><code>∀x (Even(x) → Prime(x))</code></td><td>x = 4: Even T, Prime F → T → F = F (counterexample)</td><td class="t-false">F</td></tr>
              <tr><td><code>∃x (Even(x) ∧ Prime(x))</code></td><td>x = 2: T ∧ T = T (witness)</td><td class="t-true">T</td></tr>
              <tr><td><code>∀x (Prime(x) → Small(x))</code></td><td>Primes 2, 3 dono ≤ 3 → T; x = 1, 4 pe Prime F → T</td><td class="t-true">T</td></tr>
              <tr><td><code>∀x (Even(x) ∨ Prime(x))</code></td><td>x = 1: F ∨ F = F</td><td class="t-false">F</td></tr>
              <tr><td><code>∃x (Even(x) ∧ ¬Prime(x))</code></td><td>x = 4: T ∧ T = T</td><td class="t-true">T</td></tr>
              <tr><td><code>∃x (Prime(x) → Even(x))</code></td><td>x = 1: Prime F → F → (kuch bhi) = T. Ek non-prime ne True kar diya (∃ + → trap)</td><td class="t-true">T</td></tr>
            </tbody>
          </table></div>
        </div>

        <div class="walkthrough-card">
          <h4>🎯 GATE DA 2026 Q.14 (1 mark, MCQ) — Solved</h4>
          <div class="walkthrough-step"><strong>Sawal (apne shabdon mein):</strong> Kaunsa statement TRUE <strong>nahi</strong> hai? (Predicate names apna matlab khud batate hain.)<br/>
          (A) <code>∀x ∀y Classmate(x, y) ⇒ Classmate(y, x)</code><br/>
          (B) <code>∀x Likes(x, Icecream) ⇒ ¬∃x ¬Likes(x, Icecream)</code><br/>
          (C) "Each king is a person" is equivalent to <code>∀x IsKing(x) ∧ IsPerson(x)</code><br/>
          (D) "All humans are mortal" is equivalent to <code>∀x IsHuman(x) ⇒ IsMortal(x)</code></div>
          <div class="walkthrough-step"><strong>(A):</strong> Do quantifiers ek saath: "har x aur har y ke liye, agar x, y ka classmate hai toh y, x ka classmate hai." Classmate hona dono taraf se hota hai (symmetric relation), toh ye real-world mein sach hai. ✅ True.</div>
          <div class="walkthrough-step"><strong>(B):</strong> Upar dekha: <code>¬∃x ¬P(x) ≡ ∀x P(x)</code>. Toh RHS = <code>∀x Likes(x, Icecream)</code> = LHS. Statement ban gaya "A ⇒ A", jo hamesha True. ✅ True.</div>
          <div class="walkthrough-step"><strong>(C):</strong> ∀ ke saath ∧! Ye bolta hai "har object king hai aur person hai". Upar Ram–Sita–Chair world mein "each king is a person" sach tha par ye formula False aaya. Sahi translation <code>∀x (IsKing(x) ⇒ IsPerson(x))</code> hai. ❌ Ye statement galat hai.</div>
          <div class="walkthrough-step"><strong>(D):</strong> Exactly pairing rule wala sahi form (∀ + ⇒). ✅ True.</div>
          <div class="walkthrough-step"><strong>Answer: (C)</strong></div>
        </div>

        <div class="mini-card">
          <h4>🎯 Takeaway</h4>
          <p>∀ = sab pe check (big AND), ∃ = ek witness kaafi (big OR). "All A are B" → <code>∀x (A(x) → B(x))</code>; "Some A is B" → <code>∃x (A(x) ∧ B(x))</code>. Ulti pairing lagbhag hamesha galat.</p>
        </div>
      `,
      trap: `<strong>∀ + ∧</strong> ka matlab "domain ki HAR cheez dono properties rakhti hai" — almost kabhi English ka matlab nahi hota. <strong>∃ + →</strong> lagbhag hamesha True ho jaata hai (koi bhi object jo guard fail kare, witness ban jaata hai). Options mein ye dono dikhe toh turant shak karo.`
    },
    {
      title: '2.4 Quantifier Tricky Points: Non-Empty Domain, Vacuous Truth & Wrong Domain',
      lec: 'Lecture 10',
      beginner: `<strong>🌱 Zero-to-Hero:</strong> Teacher bolti hai "Jo bhi student 100 marks laayega use chocolate milegi." Kisi ne 100 nahi laaye. Kya teacher ne jhooth bola? Nahi! Promise toota tab hota jab koi 100 laata aur chocolate na milti. Isi ko <strong>vacuous truth</strong> kehte hain: "har A, B hai" sach hai jab koi A hai hi nahi. Is section mein aise 4 chhote par exam-favourite points hain.`,
      hinglish: `<strong>Chaar points:</strong><ul class="point-list"><li>(1) Domain hamesha non-empty, isliye <code>∀x P(x) → ∃x P(x)</code> valid hai.</li><li>(2) Guard predicate kisi pe bhi True na ho toh <code>∀x (A(x) → B(x))</code> vacuously True.</li><li>(3) Isliye <code>∀x (A(x) → B(x))</code> se <code>∃x (A(x) ∧ B(x))</code> nahi nikalta.</li><li>(4) Same formula alag domain pe alag value de sakta hai, aur domain decide karta hai ki guard predicate chahiye ya nahi.</li></ul>`,
      html: `
        <div class="mini-card">
            <h4>Pehle do shabd (formal definition 2.9 mein)</h4>
            <p><strong>Valid formula</strong> = aisa formula jo <em>har</em> non-empty domain aur predicates ke <em>har</em> possible matlab pe True ho (Module 1 ke tautology jaisa). <strong>Counter-model</strong> = ek specific world (domain + predicate values) jahan formula False aaye. Ek counter-model mil gaya ⇒ formula valid nahi.</p>
        </div>
        <div class="grid-2">
          <div class="mini-card">
            <h4>1️⃣ Non-empty domain ⇒ ∀x P(x) → ∃x P(x)</h4>
            <p><strong>Rule:</strong> Standard FOL (aur GATE) mein domain mein kam se kam ek object hota hai.</p>
            <p><strong>Kyun valid?</strong> Maano <code>∀x P(x)</code> True hai: har object pe P True. Domain khaali nahi hai, toh koi object a hai, aur P(a) = T. Wahi a witness hai, toh <code>∃x P(x)</code> True. LHS True hote hue RHS False ho hi nahi sakta ⇒ implication hamesha True ⇒ <strong>valid</strong>.</p>
            <p><strong>Ek-element domain D = {a}:</strong> <code>∀x P(x) = P(a)</code> aur <code>∃x P(x) = P(a)</code>. Dono same!</p>
          </div>
          <div class="mini-card">
            <h4>2️⃣ Agar domain khaali hota? (sirf samajhne ke liye)</h4>
            <p>Khaali domain mein <code>∀x P(x)</code> ko todne wala koi counterexample nahi, toh woh vacuously <strong>True</strong>. <code>∃x P(x)</code> ka koi witness nahi, toh <strong>False</strong>. Implication T → F = F ho jaata. Isi problem se bachne ke liye FOL domain ko non-empty rakhta hai. Exam mein hamesha non-empty maano.</p>
          </div>
        </div>

        <div class="walkthrough-card">
          <h4>📖 3️⃣ Vacuous Truth: guard predicate kisi pe True nahi</h4>
          <div class="walkthrough-step"><strong>World:</strong> D = {Ram, Sita}. Dono mein se koi king nahi. Formula: <code>∀x (King(x) → HasCrown(x))</code> ("har king ke paas crown hai"). Maano HasCrown dono ke liye F.</div>
          <div class="walkthrough-step">Ram: <code>King(Ram) → HasCrown(Ram) = F → F = T</code>. Sita: <code>F → F = T</code>. Toh <code>∀x (...) = T ∧ T = T</code>. Koi king hai hi nahi, toh promise todne wala bhi koi nahi.</div>
          <div class="walkthrough-step">Same world mein <code>∃x (King(x) ∧ HasCrown(x)) = (F ∧ F) ∨ (F ∧ F) = F</code>.</div>
          <div class="walkthrough-step"><strong>Nateeja:</strong> <code>∀x (A(x) → B(x))</code> True hai par <code>∃x (A(x) ∧ B(x))</code> False. Isliye <span class="formula-pill">∀x (A(x) → B(x)) → ∃x (A(x) ∧ B(x))</span> <strong>valid NAHI</strong> hai. "Sab kings ke paas crown hai" se ye nahi nikalta ki koi king exist karta hai. (Point 1 se compare karo: <code>∀x P(x) → ∃x P(x)</code> valid hai kyunki wahan koi guard nahi.)</div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>4️⃣ Galat domain = galat answer</h4>
            <p>Formula <code>∀x (x ≥ 0)</code>:</p>
            <ul>
              <li>D = natural numbers {0, 1, 2, ...}: <strong>T</strong></li>
              <li>D = integers {..., −1, 0, 1, ...}: <strong>F</strong> (counterexample −1)</li>
            </ul>
            <p>Formula ka koi "absolute" truth value nahi hota; domain (aur predicates ka matlab) fix karne ke baad hi value aati hai.</p>
          </div>
          <div class="mini-card">
            <h4>Domain decide karta hai guard chahiye ya nahi</h4>
            <p>Sentence: "Sab students pass hue."</p>
            <ul>
              <li>Agar D = sirf class ke students: <code>∀x Pass(x)</code> kaafi hai.</li>
              <li>Agar D = saare log (students + teachers + ...): guard chahiye: <code>∀x (Student(x) → Pass(x))</code>.</li>
            </ul>
            <p>Sawal mein domain na diya ho toh "saari cheezein" maano aur guard predicate lagao.</p>
          </div>
        </div>

        <div class="mini-card">
          <h4>🎯 GATE link</h4>
          <p>GATE DA 2026 Q.48 ka option (A) exactly point 1 hai: <code>∀x P(x) ⇒ ∃x P(x)</code> valid hai. Poora sawal 2.9 mein validity ke saath solve karenge.</p>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>⚠️ Common mistakes</h4>
            <ul>
              <li>Ye sochna ki <code>∀x (A(x) → B(x))</code> ka matlab hai "A wale log exist karte hain". Nahi karte zaroori.</li>
              <li>Empty domain maan kar <code>∀x P(x) → ∃x P(x)</code> ko invalid bol dena. GATE mein non-empty.</li>
              <li>Domain dekhe bina formula ki value bol dena.</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>🎯 Takeaway</h4>
            <p>Non-empty domain ki wajah se ∀ ⇒ ∃ valid. Guard wala ∀ (∀x (A → B)) vacuously True ho sakta hai, isliye usse ∃ nahi nikalta. Hamesha domain pehle fix karo.</p>
          </div>
        </div>
      `,
      trap: `<code>∀x P(x) → ∃x P(x)</code> <strong>valid</strong> hai, par <code>∀x (A(x) → B(x)) → ∃x (A(x) ∧ B(x))</code> <strong>valid nahi</strong>. Dono ek jaise dikhte hain; farq guard ka hai (vacuous truth).`
    },
    {
      title: '2.5 English → FOL Translation: Pattern by Pattern (All, Some, No, Only, Except, Counting, Nested)',
      lec: 'Lectures 11–19, 28–29',
      beginner: `<strong>🌱 Zero-to-Hero:</strong> Translation ek recipe ki tarah hai. Har English sentence mein do cheezein dhoondho:<ul class="point-list"><li>(1) <strong>kitno ki baat hai</strong> (sab? koi ek? koi nahi?) → quantifier;</li><li>(2) <strong>kis group ki baat hai aur unke baare mein kya claim hai</strong> → guard aur claim.</li></ul>Phir 2.3 wala pairing rule lagao. Neeche ek-ek pattern ko example ke saath banayenge, aur last mein "apni translation check kaise karein" ka tarika.`,
      hinglish: `<strong>6-step recipe:</strong><ul class="point-list"><li>(1) Domain fix karo.</li><li>(2) Predicates likho aur unka matlab (S(x) = x student hai...).</li><li>(3) Quantifier word pakdo (all/every/each/any → ∀; some/a/at least one/there is → ∃; no/none/nobody → ¬∃ ya ∀...¬).</li><li>(4) Guard (kis group pe claim) aur claim alag karo.</li><li>(5) ∀ ke saath →, ∃ ke saath ∧.</li><li>(6) Tiny domain pe test karo.</li></ul>`,
      html: `
        <div class="mini-card">
          <h4>Is section ke predicates (domain = saare log/cheezein)</h4>
          <p><code>S(x)</code> = x student hai, <code>T(x)</code> = x teacher hai, <code>L(x)</code> = x ke paas laptop hai, <code>P(x)</code> = x pass hua, <code>Likes(x, y)</code> = x, y ko pasand karta hai. Constants: Ram, Sita.</p>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>Pattern 1: All / Every / Each / Any → ∀ + →</h4>
            <p><strong>"Every student has a laptop."</strong></p>
            <p>Guard = student, claim = laptop. <span class="formula-pill">∀x (S(x) → L(x))</span></p>
            <p>"All", "every", "each" teeno same. "Any student can solve this" mein bhi "any" = har ek → ∀. (Dhyan: "if any student cheats..." jaise sentences mein "any" ka matlab "koi ek" hota hai; 2.11 mein dekhenge ki woh bhi same formula deta hai.)</p>
          </div>
          <div class="mini-card">
            <h4>Pattern 2: Some / At least one / There is / A → ∃ + ∧</h4>
            <p><strong>"Some student has a laptop."</strong> <span class="formula-pill">∃x (S(x) ∧ L(x))</span></p>
            <p><strong>"Some students do not have a laptop."</strong> <span class="formula-pill">∃x (S(x) ∧ ¬L(x))</span></p>
            <p>"Some" logic mein "kam se kam ek" hai, "kuch hi, sab nahi" nahi. Agar sab students ke paas laptop hai, "some student has a laptop" bhi True hai.</p>
          </div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>Pattern 3: No / None / Nobody</h4>
            <p><strong>"No student has a laptop."</strong> Teen equivalent forms:</p>
            <ul>
              <li><span class="formula-pill">¬∃x (S(x) ∧ L(x))</span> — "aisa koi nahi jo student ho aur laptop rakhe"</li>
              <li><span class="formula-pill">∀x (S(x) → ¬L(x))</span> — "har student ke paas laptop nahi"</li>
              <li><span class="formula-pill">∀x (L(x) → ¬S(x))</span> — contrapositive: "laptop wala koi student nahi"</li>
            </ul>
            <p><strong>Kyun same?</strong> Andar ka part Module 1 se: <code>S → ¬L ≡ ¬S ∨ ¬L ≡ ¬(S ∧ L)</code>, aur <code>L → ¬S</code> uska contrapositive hai. ∀ + ¬(...) = ¬∃(...) (2.8 mein proof).</p>
          </div>
          <div class="mini-card">
            <h4>Pattern 4: Not all / Not every</h4>
            <p><strong>"Not every student has a laptop."</strong></p>
            <p><span class="formula-pill">¬∀x (S(x) → L(x))</span> ≡ <span class="formula-pill">∃x (S(x) ∧ ¬L(x))</span></p>
            <p>"Not every" = "kam se kam ek student bina laptop ke". (Doosra form 2.8 ke negation rules se aata hai.)</p>
            <p>⚠️ "No student has a laptop" aur "Not every student has a laptop" alag hain. Pehla = zero students ke paas laptop; doosra = kam se kam ek ke paas nahi (baaki ke paas ho sakta hai).</p>
          </div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>Pattern 5: "Every A who is B is C" → guard mein ∧</h4>
            <p><strong>"Every student who studies passes."</strong> (St(x) = x studies)</p>
            <p>Guard = "student AND studies", claim = passes. <span class="formula-pill">∀x ((S(x) ∧ St(x)) → P(x))</span></p>
            <p>Equivalent (Module 1 exportation law <code>(a ∧ b) → c ≡ a → (b → c)</code>): <code>∀x (S(x) → (St(x) → P(x)))</code>.</p>
            <p><strong>"Some student who studies passes":</strong> <code>∃x (S(x) ∧ St(x) ∧ P(x))</code> (∃ mein sab ∧ se judta hai).</p>
          </div>
          <div class="mini-card">
            <h4>Galat option ko pakadna (Pattern 5)</h4>
            <p>Candidate: <code>∀x ((S(x) → St(x)) → P(x))</code>. Ek chair lo: S = F, St = F, P = F.</p>
            <ul>
              <li>Sahi formula: <code>(F ∧ F) → F = F → F = T</code> (chair pe koi claim nahi, theek)</li>
              <li>Candidate: <code>(F → F) → F = T → F = F</code> ❌</li>
            </ul>
            <p>Candidate bolta hai ki chair bhi pass honi chahiye! Galat.</p>
          </div>
        </div>

        <div class="mini-card">
          <h4>Equality predicate (aage ke patterns ke liye)</h4>
          <p><code>x = y</code> ek special binary predicate hai: True tab jab x aur y <strong>same object</strong> hon. <code>x ≠ y</code> ka matlab <code>¬(x = y)</code>. "Only Ram", "except Ram", "at least two" jaise sentences ke liye iski zaroorat padti hai.</p>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>Pattern 6: Only → arrow ulta</h4>
            <p><strong>"Only students can enter the library."</strong> (E(x) = x can enter)</p>
            <p>Socho: agar koi andar gaya, toh woh zaroor student hai. Par har student andar jaaye, ye zaroori nahi. Toh <span class="formula-pill">∀x (E(x) → S(x))</span>.</p>
            <p><strong>Rule:</strong> "Only A are B" = <code>∀x (B(x) → A(x))</code>. "Only" ke baad wala word arrow ke <strong>right</strong> mein jaata hai. (Module 1: "p only if q" = p → q, wahi idea.)</p>
            <p><strong>"Only Ram passed":</strong> <code>P(Ram) ∧ ∀x (P(x) → x = Ram)</code> — Ram pass hua, aur jo bhi pass hua woh Ram hi hai.</p>
          </div>
          <div class="mini-card">
            <h4>Tiny-domain check (Pattern 6)</h4>
            <p>D = {Ram (student, enters), Sita (student, does not enter), Guard (not student, does not enter)}. English sach hai (andar sirf student gaya).</p>
            <div class="table-wrap"><table>
              <thead><tr><th>x</th><th>E → S</th><th>S → E</th></tr></thead>
              <tbody>
                <tr><td>Ram</td><td class="t-true">T → T = T</td><td class="t-true">T → T = T</td></tr>
                <tr><td>Sita</td><td class="t-true">F → T = T</td><td class="t-false">T → F = F</td></tr>
                <tr><td>Guard</td><td class="t-true">F → F = T</td><td class="t-true">F → F = T</td></tr>
              </tbody>
            </table></div>
            <p><code>∀x (E → S)</code> = T ✅; <code>∀x (S → E)</code> = F ❌ (woh "all students enter" bolta hai).</p>
          </div>
        </div>

        <div class="mini-card">
          <h4>Pattern 7: Except</h4>
          <p><strong>"All students except Ram passed."</strong> Normal English mein iska matlab do baatein:</p><ul class="point-list"><li>(i) Ram ke alawa har student pass hua,</li><li>(ii) Ram pass nahi hua.</li></ul>
          <p><span class="formula-pill">∀x ((S(x) ∧ x ≠ Ram) → P(x)) ∧ ¬P(Ram)</span></p>
          <p><strong>"All balls are round except rugby balls"</strong> (Rg(x) = rugby ball, Rd(x) = round; domain = balls):</p><ul class="point-list"><li>(i) non-rugby balls round hain,</li><li>(ii) rugby balls round nahi.</li></ul>
          <p><span class="formula-pill">∀x (¬Rg(x) → Rd(x)) ∧ ∀x (Rg(x) → ¬Rd(x))</span> ≡ <span class="formula-pill">∀x (Rd(x) ↔ ¬Rg(x))</span></p>
          <p>(Do ∀ ko ek mein milana 2.10 ka "∀ distributes over ∧" law hai; andar <code>(¬Rg → Rd) ∧ (Rg → ¬Rd)</code> = <code>(¬Rg → Rd) ∧ (Rd → ¬Rg)</code> = <code>Rd ↔ ¬Rg</code>, Module 1 se.)</p>
        </div>

        <div class="walkthrough-card">
          <h4>🎯 GATE DA 2024 Q.54 (2 marks, MSQ) — Solved</h4>
          <div class="walkthrough-step"><strong>Sawal (apne shabdon mein):</strong> <code>game(ball, rugby)</code> True agar ball rugby mein use hoti hai; <code>shape(ball, round)</code> True agar ball round hai. Sentences:<br/>
          s1: <code>∀ball ¬game(ball, rugby) ⇒ shape(ball, round)</code><br/>
          s2: <code>∀ball ¬shape(ball, round) ⇒ game(ball, rugby)</code><br/>
          s3: <code>∀ball game(ball, rugby) ⇒ ¬shape(ball, round)</code><br/>
          s4: <code>∀ball shape(ball, round) ⇒ ¬game(ball, rugby)</code><br/>
          "All balls are round except balls used in rugby" ke sahi representation kaunse hain? (A) s1 ∧ s3 (B) s1 ∧ s2 (C) s2 ∧ s3 (D) s3 ∧ s4</div>
          <div class="walkthrough-step"><strong>Notation samjho:</strong> Yahan <code>ball</code> variable ka naam hai (x ki jagah), aur <code>rugby</code>, <code>round</code> constants hain. Toh <code>game(ball, rugby)</code> asal mein Rg(ball) hai aur <code>shape(ball, round)</code> asal mein Rd(ball). Brackets nahi hain par intent hai ki ∀ poore implication pe laga hai. Short mein: s1: ∀(¬Rg → Rd), s2: ∀(¬Rd → Rg), s3: ∀(Rg → ¬Rd), s4: ∀(Rd → ¬Rg).</div>
          <div class="walkthrough-step"><strong>Assertion ke do hisse (Pattern 7):</strong><ul class="point-list"><li>(i) non-rugby ⇒ round = <strong>s1</strong>.</li><li>(ii) rugby ⇒ not round = <strong>s3</strong>.</li></ul></div>
          <div class="walkthrough-step"><strong>Contrapositive (Module 1: a → b ≡ ¬b → ¬a):</strong><br/>
          • s1 = ¬Rg → Rd. Contrapositive: ¬Rd → ¬¬Rg = ¬Rd → Rg = <strong>s2</strong>. Toh s2 ≡ s1.<br/>
          • s3 = Rg → ¬Rd. Contrapositive: Rd → ¬Rg = <strong>s4</strong>. Toh s4 ≡ s3.<br/>
          (Har ball ke liye andar wala part equivalent hai, toh ∀ lagane ke baad bhi equivalent.)</div>
          <div class="walkthrough-step"><strong>Options check:</strong><br/>
          (A) s1 ∧ s3 = part (i) ∧ part (ii) ✅<br/>
          (B) s1 ∧ s2 ≡ s1 ∧ s1 = sirf part (i). Rugby balls ke baare mein kuch nahi bolta ❌<br/>
          (C) s2 ∧ s3 ≡ s1 ∧ s3 ✅<br/>
          (D) s3 ∧ s4 ≡ s3 = sirf part (ii) ❌</div>
          <div class="walkthrough-step"><strong>Tiny-domain proof ki (B) aur (D) kam hain:</strong><br/>
          • (B) ke liye world: ek round rugby ball. s1: ¬Rg = F → (kuch bhi) = T; s2: ¬Rd = F → T. Toh s1 ∧ s2 = T, par assertion jhooth (rugby ball round hai). ❌<br/>
          • (D) ke liye world: ek non-rugby, non-round ball. s3: Rg = F → T; s4: Rd = F → T. Toh s3 ∧ s4 = T, par assertion jhooth (non-rugby ball round nahi). ❌</div>
          <div class="walkthrough-step"><strong>Answer: (A) aur (C)</strong></div>
        </div>

        <div class="mini-card">
          <h4>Pattern 8: Do variables wale relations (andar se bahar banao)</h4>
          <p>Jab sentence mein do objects ka rishta ho, pehle andar wala hissa ek variable ke liye likho, phir bahar ka quantifier lagao.</p>
          <div class="table-wrap"><table>
            <thead><tr><th>English</th><th>Build-up</th><th>FOL</th></tr></thead>
            <tbody>
              <tr><td>Every student likes some teacher.</td><td>"x likes some teacher" = <code>∃y (T(y) ∧ Likes(x, y))</code>; ab "har student x" lagao (∀ + →)</td><td><span class="formula-pill">∀x (S(x) → ∃y (T(y) ∧ Likes(x, y)))</span></td></tr>
              <tr><td>There is a teacher whom every student likes.</td><td>"every student likes y" = <code>∀x (S(x) → Likes(x, y))</code>; ab "koi teacher y" lagao (∃ + ∧)</td><td><span class="formula-pill">∃y (T(y) ∧ ∀x (S(x) → Likes(x, y)))</span></td></tr>
              <tr><td>Every student likes every teacher.</td><td>Har (student, teacher) pair ke liye</td><td><span class="formula-pill">∀x ∀y ((S(x) ∧ T(y)) → Likes(x, y))</span></td></tr>
              <tr><td>Some student likes some teacher.</td><td>Ek (student, teacher) pair jahan like ho</td><td><span class="formula-pill">∃x ∃y (S(x) ∧ T(y) ∧ Likes(x, y))</span></td></tr>
              <tr><td>Everyone likes someone.</td><td>Domain = log, guard nahi chahiye</td><td><span class="formula-pill">∀x ∃y Likes(x, y)</span></td></tr>
              <tr><td>Someone is liked by everyone.</td><td>Ek y aisa jise har x like kare</td><td><span class="formula-pill">∃y ∀x Likes(x, y)</span></td></tr>
            </tbody>
          </table></div>
          <p>Pehli do lines mein same words hain par meaning bilkul alag: pehli mein har student ka apna teacher ho sakta hai, doosri mein ek hi teacher sabka favourite hai. Quantifier ka order kyun matter karta hai, woh 2.7 mein grid se dekhenge.</p>
        </div>

        <div class="mini-card">
          <h4>Pattern 9: Counting — at least two, at most one, exactly one</h4>
          <div class="table-wrap"><table>
            <thead><tr><th>English</th><th>FOL</th><th>Idea</th></tr></thead>
            <tbody>
              <tr><td>At least one student passed</td><td><span class="formula-pill">∃x (S(x) ∧ P(x))</span></td><td>Normal ∃</td></tr>
              <tr><td>At least two students passed</td><td><span class="formula-pill">∃x ∃y (x ≠ y ∧ S(x) ∧ P(x) ∧ S(y) ∧ P(y))</span></td><td>Do <strong>alag</strong> witnesses. <code>x ≠ y</code> bhool gaye toh x = y same banda ho sakta hai aur formula sirf "at least one" reh jaata hai.</td></tr>
              <tr><td>At most one student passed</td><td><span class="formula-pill">∀x ∀y ((S(x) ∧ P(x) ∧ S(y) ∧ P(y)) → x = y)</span></td><td>Agar do pass hue toh woh same hi honge. Zero pass hon tab bhi True (vacuous).</td></tr>
              <tr><td>Exactly one student passed</td><td><span class="formula-pill">∃x (S(x) ∧ P(x) ∧ ∀y ((S(y) ∧ P(y)) → y = x))</span></td><td>"At least one" (koi x) + "at most one" (baaki har pass student wahi x hai)</td></tr>
            </tbody>
          </table></div>
        </div>

        <div class="walkthrough-card">
          <h4>📖 "At most one" ko tiny domain pe check karo</h4>
          <div class="walkthrough-step">Simple banane ke liye domain = students, Top(x) = x ne top kiya. Formula: <code>∀x ∀y ((Top(x) ∧ Top(y)) → x = y)</code>. D = {a, b}. ∀x ∀y ka matlab: saare 4 ordered pairs (x, y) check karo.</div>
          <div class="walkthrough-step"><strong>World 1: sirf a ne top kiya</strong> (Top(a) = T, Top(b) = F).<br/>
          (a, a): T ∧ T → a = a: T → T = T<br/>
          (a, b): T ∧ F → ...: F → ... = T<br/>
          (b, a): F ∧ T → ...: T<br/>
          (b, b): F ∧ F → ...: T<br/>
          Sab T ⇒ formula <strong>T</strong> ✅ (ek topper = at most one).</div>
          <div class="walkthrough-step"><strong>World 2: dono ne top kiya.</strong> Pair (a, b): <code>T ∧ T → a = b</code> = T → F = <strong>F</strong>. Ek pair F ⇒ formula <strong>F</strong> ✅ (do toppers, "at most one" jhooth).</div>
          <div class="walkthrough-step"><strong>World 3: kisi ne top nahi kiya.</strong> Har pair mein LHS F ⇒ sab T ⇒ formula <strong>T</strong> ✅ (zero ≤ 1).</div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>Pattern 10: "Nobody likes everyone" type nested sentences</h4>
            <p><strong>"Nobody likes everyone."</strong> = "Aisa koi x nahi jo har y ko like kare."</p>
            <p><span class="formula-pill">¬∃x ∀y Likes(x, y)</span> ≡ <span class="formula-pill">∀x ∃y ¬Likes(x, y)</span></p>
            <p>Doosra form: "har insaan ke liye koi na koi aisa hai jise woh like nahi karta." (Conversion 2.8 mein step by step.)</p>
            <p><strong>"Nobody is liked by everyone":</strong> <code>¬∃y ∀x Likes(x, y)</code>.</p>
          </div>
          <div class="mini-card">
            <h4>Pattern 10 (contd.): guard ke saath</h4>
            <p><strong>"No student likes every teacher."</strong></p>
            <p>"x likes every teacher" = <code>∀y (T(y) → Likes(x, y))</code>. "No student x does that" = <code>¬∃x (S(x) ∧ ...)</code>:</p>
            <p><span class="formula-pill">¬∃x (S(x) ∧ ∀y (T(y) → Likes(x, y)))</span></p>
          </div>
        </div>

        <div class="walkthrough-card">
          <h4>📖 Apni Translation Check Kaise Karein (Tiny-Domain Method)</h4>
          <div class="walkthrough-step"><strong>Method:</strong><ul class="point-list"><li>(1) 2–4 objects ka chhota world banao jahan English sentence <em>sach</em> ho; dekho tumhara formula T aata hai ya nahi.</li><li>(2) Ek world banao jahan sentence <em>jhooth</em> ho; formula F aana chahiye.</li></ul>Kisi bhi world mein mismatch = translation galat.</div>
          <div class="walkthrough-step"><strong>Sentence:</strong> "Every student likes some teacher." Candidates:<br/>
          (i) <code>∀x (S(x) → ∃y (T(y) ∧ Likes(x, y)))</code><br/>
          (ii) <code>∀x ∀y ((S(x) ∧ T(y)) → Likes(x, y))</code><br/>
          (iii) <code>∃y (T(y) ∧ ∀x (S(x) → Likes(x, y)))</code></div>
          <div class="walkthrough-step"><strong>World:</strong> D = {s1, s2, t1, t2}; s1, s2 students; t1, t2 teachers. Likes: s1 → t1, s2 → t2 (bas). English sentence <strong>sach</strong> hai (har student ka ek pasandida teacher hai).</div>
          <div class="walkthrough-step"><strong>(i):</strong> s1: t1 witness ✓. s2: t2 witness ✓. t1, t2: S = F, implication T. ⇒ <strong>T</strong> ✅<br/>
          <strong>(ii):</strong> pair (s1, t2): S ∧ T = T, Likes(s1, t2) = F ⇒ T → F = F ⇒ <strong>F</strong> ❌ (ye "har student har teacher ko like karta hai" hai)<br/>
          <strong>(iii):</strong> y = t1: s2 t1 ko like nahi karta ✗. y = t2: s1 t2 ko like nahi karta ✗. Koi y nahi ⇒ <strong>F</strong> ❌ (ye "ek common teacher" hai)</div>
          <div class="walkthrough-step"><strong>Nateeja:</strong> Sirf (i) bach gaya. Ek chhota world 2 galat options gira deta hai.</div>
        </div>

        <div class="mini-card">
          <h4>✍️ Practice drill (answers saath mein)</h4>
          <div class="table-wrap"><table>
            <thead><tr><th>#</th><th>English</th><th>FOL</th></tr></thead>
            <tbody>
              <tr><td>1</td><td>Every bird can fly. (B, F)</td><td><code>∀x (B(x) → F(x))</code></td></tr>
              <tr><td>2</td><td>Some birds cannot fly.</td><td><code>∃x (B(x) ∧ ¬F(x))</code></td></tr>
              <tr><td>3</td><td>No bird is a mammal. (M)</td><td><code>∀x (B(x) → ¬M(x))</code> ≡ <code>¬∃x (B(x) ∧ M(x))</code> ≡ <code>∀x (M(x) → ¬B(x))</code></td></tr>
              <tr><td>4</td><td>Only graduates can apply. (G, A)</td><td><code>∀x (A(x) → G(x))</code></td></tr>
              <tr><td>5</td><td>Every student who attends class passes. (S, Att, P)</td><td><code>∀x ((S(x) ∧ Att(x)) → P(x))</code></td></tr>
              <tr><td>6</td><td>Not all that glitters is gold. (Gl, Go)</td><td><code>¬∀x (Gl(x) → Go(x))</code> ≡ <code>∃x (Gl(x) ∧ ¬Go(x))</code></td></tr>
              <tr><td>7</td><td>Every person has a mother. (Mother(y, x) = y is mother of x; domain = persons)</td><td><code>∀x ∃y Mother(y, x)</code></td></tr>
              <tr><td>8</td><td>There is a student who likes every teacher.</td><td><code>∃x (S(x) ∧ ∀y (T(y) → Likes(x, y)))</code></td></tr>
              <tr><td>9</td><td>At least two students failed. (Fl)</td><td><code>∃x ∃y (x ≠ y ∧ S(x) ∧ Fl(x) ∧ S(y) ∧ Fl(y))</code></td></tr>
              <tr><td>10</td><td>Nobody likes everyone. (domain = persons)</td><td><code>¬∃x ∀y Likes(x, y)</code> ≡ <code>∀x ∃y ¬Likes(x, y)</code></td></tr>
            </tbody>
          </table></div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>⚠️ Common mistakes</h4>
            <ul>
              <li>∀ ke saath ∧, ya ∃ ke saath → (2.3).</li>
              <li>"Only A are B" ko <code>∀x (A → B)</code> likh dena (arrow ulta hona chahiye).</li>
              <li>"Except" mein sirf ek hissa likhna (2024 Q.54 ke (B), (D)).</li>
              <li>"At least two" mein <code>x ≠ y</code> bhoolna.</li>
              <li>Do variables wale sentence mein quantifier order ulta karna (∀x∃y vs ∃y∀x).</li>
              <li>"No A is B" ko <code>∀x (¬A(x) → ¬B(x))</code> likhna — ye bilkul alag claim hai (non-A ke baare mein).</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>🎯 Takeaway</h4>
            <p>Quantifier word → ∀/∃; guard + claim alag karo; ∀ + →, ∃ + ∧; "only" = arrow ulta; "except" = do hisse; counting ke liye "=" / "≠". Doubt ho toh 2–4 objects ka world banao aur test karo.</p>
          </div>
        </div>
      `,
      trap: `<strong>"Only A are B" = ∀x (B(x) → A(x))</strong> — "only" ke baad wala word arrow ke right mein. Aur <strong>"except"</strong> mein do claims hote hain (baaki sab mein property hai, exception mein nahi); ek hissa chhoda toh option galat (2024 Q.54).`
    },
    {
      title: '2.6 Bound vs Free Variables, Scope, Closed vs Open Formulas & Renaming',
      lec: 'Lectures 20–24, 30',
      beginner: `<strong>🌱 Zero-to-Hero:</strong> 2.2 mein dekha ki variable jab tak "khaali" hai, formula proposition nahi banta. Lambe formulas mein ye dekhna mushkil ho jaata hai ki kaunsa x kis quantifier se juda hai aur kaunsa akela ghoom raha hai. Is section mein ek mechanical tarika seekhenge: har quantifier ka <strong>scope</strong> (area) nikalo, phir har variable occurrence ko <strong>bound</strong> ya <strong>free</strong> label karo.`,
      hinglish: `<strong>Definitions:</strong> <strong>Scope</strong> of ∀x / ∃x = woh formula jo uske turant baad aata hai (ek bracket, ya bracket na ho toh sirf agla predicate). Variable x ki ek <strong>occurrence</strong> (formula mein ek jagah jahan x likha hai) <strong>bound</strong> hai agar woh kisi ∀x ya ∃x ke scope ke andar ho; warna <strong>free</strong>. Jis formula mein ek bhi free occurrence nahi, woh <strong>closed formula / sentence</strong> hai (domain aur predicates ka matlab fix ho toh T/F milta hai). Kam se kam ek free occurrence ho toh <strong>open formula</strong>.`,
      html: `
        <div class="diagram-box">
          <svg viewBox="0 0 640 170" width="620" xmlns="http://www.w3.org/2000/svg">
            <text x="320" y="20" text-anchor="middle" font-size="14" font-weight="800" fill="#334155">Formula: ∀x ( P(x) → Q(x, y) ) ∧ R(x)</text>
            <text x="40" y="70" font-size="22" font-family="monospace" fill="#4f46e5" font-weight="700">∀x</text>
            <text x="85" y="70" font-size="22" font-family="monospace" fill="#334155">( P(</text>
            <text x="148" y="70" font-size="22" font-family="monospace" fill="#059669" font-weight="700">x</text>
            <text x="162" y="70" font-size="22" font-family="monospace" fill="#334155">) → Q(</text>
            <text x="257" y="70" font-size="22" font-family="monospace" fill="#059669" font-weight="700">x</text>
            <text x="271" y="70" font-size="22" font-family="monospace" fill="#334155">,</text>
            <text x="290" y="70" font-size="22" font-family="monospace" fill="#dc2626" font-weight="700">y</text>
            <text x="304" y="70" font-size="22" font-family="monospace" fill="#334155">) ) ∧ R(</text>
            <text x="425" y="70" font-size="22" font-family="monospace" fill="#dc2626" font-weight="700">x</text>
            <text x="439" y="70" font-size="22" font-family="monospace" fill="#334155">)</text>
            <line x1="85" y1="84" x2="345" y2="84" stroke="#4f46e5" stroke-width="3"/>
            <text x="215" y="102" text-anchor="middle" font-size="12" fill="#4f46e5" font-weight="700">scope of ∀x (bracket ke andar)</text>
            <text x="150" y="132" text-anchor="middle" font-size="12" fill="#059669" font-weight="700">x, x: BOUND</text>
            <text x="295" y="132" text-anchor="middle" font-size="12" fill="#dc2626" font-weight="700">y: FREE</text>
            <text x="430" y="132" text-anchor="middle" font-size="12" fill="#dc2626" font-weight="700">x: FREE (scope ke bahar)</text>
            <text x="320" y="158" text-anchor="middle" font-size="12" fill="#334155">Free occurrences hain ⇒ OPEN formula (proposition nahi)</text>
          </svg>
          <div class="diagram-caption">Scope bracket ke saath khatam hota hai. Same naam ka variable (x) ek jagah bound aur doosri jagah free ho sakta hai.</div>
        </div>

        <div class="walkthrough-card">
          <h4>📖 Step-by-step procedure (har formula pe lagao)</h4>
          <div class="walkthrough-step"><strong>Step 1:</strong> Har quantifier ke baad wala bracket dhoondho aur uske neeche line kheencho (scope). Bracket na ho toh scope sirf agla predicate.</div>
          <div class="walkthrough-step"><strong>Step 2:</strong> Quantifier ke saath likha variable (∀<strong>x</strong> wala x) sirf naam batata hai; use occurrence mat gino.</div>
          <div class="walkthrough-step"><strong>Step 3:</strong> Har baaki variable occurrence ke liye: kya woh kisi same-naam quantifier ki line ke neeche hai? Haan → bound (sabse andar wale / nearest quantifier se). Nahi → free.</div>
          <div class="walkthrough-step"><strong>Step 4:</strong> Ek bhi free occurrence → open formula. Koi nahi → closed (sentence).</div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>Shadowing (andar wala quantifier jeetta hai)</h4>
            <p><code>∀x (P(x) ∧ ∃x Q(x))</code></p>
            <ul>
              <li><code>P(x)</code> wala x → bahar wale ∀x se bound.</li>
              <li><code>Q(x)</code> wala x → andar wale ∃x se bound (nearest quantifier). Andar wala ∃x bahar wale ∀x ko "chhupa" deta hai: isse <strong>shadowing</strong> kehte hain.</li>
              <li>Koi free occurrence nahi ⇒ closed.</li>
            </ul>
            <p>Confusion hatane ke liye rename karo: <code>∀x (P(x) ∧ ∃z Q(z))</code>. Matlab same rehta hai.</p>
          </div>
          <div class="mini-card">
            <h4>Renaming (bound variable ka naam badalna)</h4>
            <p><strong>Rule 1:</strong> Bound variable ka naam badal sakte ho: quantifier mein aur uske scope ki <em>sirf usi se bandhi</em> occurrences mein, ek <strong>naya</strong> naam lo. <code>∀x P(x) ≡ ∀z P(z)</code>.</p>
            <p><strong>Rule 2:</strong> Free variable ka naam nahi badal sakte (woh "bahar se aayi value" hai; <code>P(x)</code> aur <code>P(y)</code> alag cheezein hain).</p>
            <p><strong>Rule 3 (capture se bacho):</strong> Naya naam pehle se formula mein free nahi hona chahiye. <code>∀x Likes(x, y)</code> mein x ko y bana diya toh <code>∀y Likes(y, y)</code> — free y bhi pakda gaya, matlab badal gaya ("sab y ko like karte hain" → "sab khud ko like karte hain") ❌.</p>
          </div>
        </div>

        <div class="mini-card">
          <h4>✍️ Practice: free occurrences kaunsi hain? Closed ya open?</h4>
          <div class="table-wrap"><table>
            <thead><tr><th>#</th><th>Formula</th><th>Free occurrences</th><th>Closed?</th></tr></thead>
            <tbody>
              <tr><td>1</td><td><code>∀x P(x, y)</code></td><td>y</td><td class="t-false">Open</td></tr>
              <tr><td>2</td><td><code>∀x (P(x) → ∃y Q(x, y))</code></td><td>koi nahi</td><td class="t-true">Closed</td></tr>
              <tr><td>3</td><td><code>(∀x P(x)) ∧ Q(x)</code></td><td>Q(x) wala x</td><td class="t-false">Open</td></tr>
              <tr><td>4</td><td><code>∀x (P(x) ∧ ∃x Q(x))</code></td><td>koi nahi (shadowing)</td><td class="t-true">Closed</td></tr>
              <tr><td>5</td><td><code>∃x (P(x) ∧ Q(y)) ∨ ∀y R(y)</code></td><td>Q(y) wala y (R(y) wala bound)</td><td class="t-false">Open</td></tr>
              <tr><td>6</td><td><code>∀x ∃y (P(x, y) → Q(z))</code></td><td>z</td><td class="t-false">Open</td></tr>
              <tr><td>7</td><td><code>∀x P(x) → P(x)</code> (strict reading)</td><td>aakhri x</td><td class="t-false">Open</td></tr>
              <tr><td>8</td><td><code>∃y ∀x Likes(x, y)</code></td><td>koi nahi</td><td class="t-true">Closed</td></tr>
              <tr><td>9</td><td><code>∀x (∃y P(x, y) ∧ Q(y))</code></td><td>Q(y) wala y (∃y ka scope sirf P(x, y))</td><td class="t-false">Open</td></tr>
              <tr><td>10</td><td><code>P(x) ∧ ∃x Q(x)</code></td><td>P(x) wala x</td><td class="t-false">Open</td></tr>
              <tr><td>11</td><td><code>∃x ∀y (P(x) ∨ ∀x Q(x, y))</code></td><td>koi nahi (Q ka x andar wale ∀x se)</td><td class="t-true">Closed</td></tr>
              <tr><td>12</td><td><code>∀x ∀y (x = y → P(x))</code></td><td>koi nahi</td><td class="t-true">Closed</td></tr>
            </tbody>
          </table></div>
          <p>#9 sabse common trap hai: ∃y ka bracket <code>P(x, y)</code> pe hi khatam ho gaya, toh <code>Q(y)</code> ka y bahar hai.</p>
        </div>

        <div class="walkthrough-card">
          <h4>🎯 GATE-style question (practice)</h4>
          <div class="walkthrough-step"><strong>Sawal:</strong> Formula <code>(∀x P(x, y)) ∧ (∃y Q(x, y))</code> mein kin variables ki kam se kam ek free occurrence hai? (A) sirf x (B) sirf y (C) x aur y dono (D) koi nahi</div>
          <div class="walkthrough-step"><strong>Pehla bracket</strong> <code>∀x P(x, y)</code>: x bound; y ke liye koi ∀y/∃y nahi → <strong>y free</strong>.</div>
          <div class="walkthrough-step"><strong>Doosra bracket</strong> <code>∃y Q(x, y)</code>: y bound; ∀x ka scope pehle bracket pe khatam ho chuka tha → <strong>x free</strong>.</div>
          <div class="walkthrough-step"><strong>Answer: (C)</strong>. Dhyan do: x aur y dono ek jagah bound aur doosri jagah free hain. "Bound" ya "free" variable ki nahi, uski har <em>occurrence</em> ki property hai.</div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>⚠️ Common mistakes</h4>
            <ul>
              <li>Formula mein kahin ∀x likha dekh kar saare x ko bound maan lena. Scope bracket pe khatam hota hai.</li>
              <li>Shadowing mein andar wali occurrence ko bahar wale quantifier se jodna.</li>
              <li>Renaming mein capture karna (naya naam pehle se free ho).</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>🎯 Takeaway</h4>
            <p>Scope = quantifier ke turant baad wala bracket. Andar wali occurrence bound (nearest quantifier se), bahar wali free. Sirf closed formula (sentence) ki T/F value hoti hai.</p>
          </div>
        </div>
      `
    },
    {
      title: '2.7 Nested Quantifiers: ∀∀, ∃∃, ∀∃, ∃∀ & Why Order Matters',
      lec: 'Lectures 25–27',
      beginner: `<strong>🌱 Zero-to-Hero:</strong> "Har bachche ki ek maa hai" aur "Ek aisi aurat hai jo har bachche ki maa hai" — dono mein same words (har, ek, maa) hain, par pehla sach hai aur doosra bilkul bakwaas. Farq sirf <strong>order</strong> ka hai: pehle mein maa bachche ke hisaab se badal sakti hai, doosre mein ek hi maa fix hai. FOL mein ye farq ∀x∃y vs ∃y∀x se aata hai.`,
      hinglish: `<strong>Padhne ka rule:</strong> Quantifiers ko <strong>left se right</strong> padho. Baad wala (andar wala) variable pehle wale variable pe <strong>depend</strong> kar sakta hai. <code>∀x ∃y Loves(x, y)</code> = "har x ke liye (x ke hisaab se) ek y milta hai". <code>∃y ∀x Loves(x, y)</code> = "ek y pehle fix karo, jo har x ke liye kaam kare".`,
      html: `
        <div class="mini-card">
          <h4>Grid method: Loves(x, y) ko table ki tarah dekho</h4>
          <p>Domain = {A, B, C}. Row = x (pyaar karne wala), column = y (jise pyaar kiya). Cell = Loves(x, y). Ab har formula ek simple grid sawal ban jaata hai:</p>
          <div class="table-wrap"><table>
            <thead><tr><th>Formula</th><th>English</th><th>Grid mein kya check karo</th></tr></thead>
            <tbody>
              <tr><td><code>∀x ∀y L(x, y)</code></td><td>Sab sabko pyaar karte hain</td><td>Saare 9 cells T</td></tr>
              <tr><td><code>∃x ∃y L(x, y)</code></td><td>Koi kisi ko pyaar karta hai</td><td>Kam se kam ek cell T</td></tr>
              <tr><td><code>∀x ∃y L(x, y)</code></td><td>Har koi kisi na kisi ko pyaar karta hai</td><td><strong>Har row</strong> mein kam se kam ek T</td></tr>
              <tr><td><code>∃x ∀y L(x, y)</code></td><td>Koi ek sabko pyaar karta hai</td><td><strong>Koi ek row</strong> poori T</td></tr>
              <tr><td><code>∀y ∃x L(x, y)</code></td><td>Har kisi ko koi na koi pyaar karta hai</td><td><strong>Har column</strong> mein kam se kam ek T</td></tr>
              <tr><td><code>∃y ∀x L(x, y)</code></td><td>Koi ek hai jise sab pyaar karte hain</td><td><strong>Koi ek column</strong> poora T</td></tr>
            </tbody>
          </table></div>
        </div>

        <div class="diagram-box">
          <svg viewBox="0 0 640 200" width="620" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <marker id="m2arr" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#334155"/></marker>
            </defs>
            <text x="160" y="20" text-anchor="middle" font-size="13" font-weight="800" fill="#4f46e5">World 1: Cycle (A→B, B→C, C→A)</text>
            <circle cx="160" cy="60" r="20" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/><text x="160" y="65" text-anchor="middle" font-size="14" font-weight="700" fill="#312e81">A</text>
            <circle cx="90" cy="165" r="20" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/><text x="90" y="170" text-anchor="middle" font-size="14" font-weight="700" fill="#312e81">C</text>
            <circle cx="230" cy="165" r="20" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/><text x="230" y="170" text-anchor="middle" font-size="14" font-weight="700" fill="#312e81">B</text>
            <line x1="172" y1="77" x2="218" y2="146" stroke="#334155" stroke-width="2" marker-end="url(#m2arr)"/>
            <line x1="208" y1="165" x2="114" y2="165" stroke="#334155" stroke-width="2" marker-end="url(#m2arr)"/>
            <line x1="100" y1="146" x2="146" y2="78" stroke="#334155" stroke-width="2" marker-end="url(#m2arr)"/>
            <text x="480" y="20" text-anchor="middle" font-size="13" font-weight="800" fill="#d97706">World 2: Star (sab C ko pyaar karte hain)</text>
            <circle cx="480" cy="60" r="20" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="480" y="65" text-anchor="middle" font-size="14" font-weight="700" fill="#92400e">C</text>
            <circle cx="400" cy="165" r="20" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="400" y="170" text-anchor="middle" font-size="14" font-weight="700" fill="#92400e">A</text>
            <circle cx="560" cy="165" r="20" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="560" y="170" text-anchor="middle" font-size="14" font-weight="700" fill="#92400e">B</text>
            <line x1="410" y1="147" x2="468" y2="80" stroke="#334155" stroke-width="2" marker-end="url(#m2arr)"/>
            <line x1="550" y1="147" x2="492" y2="80" stroke="#334155" stroke-width="2" marker-end="url(#m2arr)"/>
            <path d="M465,45 C445,10 515,10 495,45" fill="none" stroke="#334155" stroke-width="2" marker-end="url(#m2arr)"/>
          </svg>
          <div class="diagram-caption">Arrow X → Y ka matlab Loves(X, Y) = T. World 2 mein C khud ko bhi pyaar karta hai (loop).</div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>World 1 (Cycle) ka grid</h4>
            <div class="table-wrap"><table>
              <thead><tr><th>x \\ y</th><th>A</th><th>B</th><th>C</th></tr></thead>
              <tbody>
                <tr><td><strong>A</strong></td><td class="t-false">F</td><td class="t-true">T</td><td class="t-false">F</td></tr>
                <tr><td><strong>B</strong></td><td class="t-false">F</td><td class="t-false">F</td><td class="t-true">T</td></tr>
                <tr><td><strong>C</strong></td><td class="t-true">T</td><td class="t-false">F</td><td class="t-false">F</td></tr>
              </tbody>
            </table></div>
            <ul>
              <li>∀x∀y: F (bahut F cells)</li>
              <li>∃x∃y: T (e.g. (A, B))</li>
              <li>∀x∃y: <strong>T</strong> (har row mein ek T)</li>
              <li>∃x∀y: F (koi row poori T nahi)</li>
              <li>∀y∃x: T (har column mein ek T)</li>
              <li>∃y∀x: <strong>F</strong> (koi column poora T nahi)</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>World 2 (Star) ka grid</h4>
            <div class="table-wrap"><table>
              <thead><tr><th>x \\ y</th><th>A</th><th>B</th><th>C</th></tr></thead>
              <tbody>
                <tr><td><strong>A</strong></td><td class="t-false">F</td><td class="t-false">F</td><td class="t-true">T</td></tr>
                <tr><td><strong>B</strong></td><td class="t-false">F</td><td class="t-false">F</td><td class="t-true">T</td></tr>
                <tr><td><strong>C</strong></td><td class="t-false">F</td><td class="t-false">F</td><td class="t-true">T</td></tr>
              </tbody>
            </table></div>
            <ul>
              <li>∀x∀y: F</li>
              <li>∃x∃y: T</li>
              <li>∀x∃y: <strong>T</strong> (har row mein C wala T)</li>
              <li>∃x∀y: F</li>
              <li>∀y∃x: F (column A khaali)</li>
              <li>∃y∀x: <strong>T</strong> (column C poora T: C "superstar" hai)</li>
            </ul>
          </div>
        </div>

        <div class="walkthrough-card">
          <h4>📖 Order kab matter karta hai?</h4>
          <div class="walkthrough-step"><strong>Same type quantifiers: order matter nahi karta.</strong> <code>∀x ∀y L(x, y) ≡ ∀y ∀x L(x, y)</code> (dono = "saare cells T"). <code>∃x ∃y L(x, y) ≡ ∃y ∃x L(x, y)</code> (dono = "koi cell T").</div>
          <div class="walkthrough-step"><strong>Mixed quantifiers: order matter karta hai.</strong> World 1 mein <code>∀x ∃y L(x, y)</code> = T par <code>∃y ∀x L(x, y)</code> = F. Same predicate, same variables, sirf order badla aur answer badal gaya.</div>
          <div class="walkthrough-step"><strong>Numbers wala example</strong> (domain = integers, L(x, y) = "y &gt; x"): <code>∀x ∃y (y &gt; x)</code> = "har integer se bada koi integer hai" = T (y = x + 1 lo). <code>∃y ∀x (y &gt; x)</code> = "ek integer jo sab se bada hai" = F (woh khud se bada nahi ho sakta).</div>
        </div>

        <div class="walkthrough-card">
          <h4>📖 Kaunsa implication valid hai: ∃y∀x → ∀x∃y ✅, ulta ❌</h4>
          <div class="walkthrough-step"><strong>Claim:</strong> <span class="formula-pill">∃y ∀x L(x, y) → ∀x ∃y L(x, y)</span> valid hai.<br/>
          <strong>Kyun:</strong> Maano LHS True: ek superstar y<sub>0</sub> hai jise har x pyaar karta hai. Ab koi bhi x lo; uske liye y = y<sub>0</sub> chal jaayega. Toh har x ke liye koi y mil gaya ⇒ RHS True. LHS T aur RHS F kabhi nahi ⇒ valid.</div>
          <div class="walkthrough-step"><strong>Converse</strong> <code>∀x ∃y L(x, y) → ∃y ∀x L(x, y)</code> <strong>valid nahi</strong>. Counter-model = World 1 (Cycle): LHS T, RHS F ⇒ T → F = F.<br/>
          Aur chhota counter-model: D = {1, 2}, L(1, 1) = T, L(2, 2) = T, baaki F ("har koi sirf khud ko pyaar karta hai"). Har row mein T hai (LHS T), par column 1 mein L(2, 1) = F aur column 2 mein L(1, 2) = F, koi column poora T nahi (RHS F).</div>
          <div class="walkthrough-step"><strong>Trap:</strong> Predicate mein variables ki jagah same rehni chahiye. <code>∃x ∀y L(x, y) → ∀y ∃x L(x, y)</code> bhi valid hai ("koi sabko pyaar karta hai" ⇒ "har kisi ko koi pyaar karta hai"). Par <code>∃x ∀y L(x, y) → ∀x ∃y L(x, y)</code> valid <strong>nahi</strong>: World "A sabko pyaar karta hai, B aur C kisi ko nahi" lo. A ki row poori T (LHS T), par B ki row khaali (RHS F).</div>
        </div>

        <div class="diagram-box">
          <svg viewBox="0 0 660 120" width="640" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <marker id="m2arr2" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#059669"/></marker>
            </defs>
            <text x="330" y="18" text-anchor="middle" font-size="13" font-weight="800" fill="#334155">Strength chain (left wala right wale ko imply karta hai; ulta nahi)</text>
            <rect x="10" y="40" width="130" height="44" rx="10" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
            <text x="75" y="67" text-anchor="middle" font-size="14" font-weight="800" fill="#312e81">∀x ∀y L(x,y)</text>
            <rect x="180" y="40" width="130" height="44" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
            <text x="245" y="67" text-anchor="middle" font-size="14" font-weight="800" fill="#991b1b">∃y ∀x L(x,y)</text>
            <rect x="350" y="40" width="130" height="44" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
            <text x="415" y="67" text-anchor="middle" font-size="14" font-weight="800" fill="#92400e">∀x ∃y L(x,y)</text>
            <rect x="520" y="40" width="130" height="44" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
            <text x="585" y="67" text-anchor="middle" font-size="14" font-weight="800" fill="#065f46">∃x ∃y L(x,y)</text>
            <line x1="140" y1="62" x2="178" y2="62" stroke="#059669" stroke-width="2.5" marker-end="url(#m2arr2)"/>
            <line x1="310" y1="62" x2="348" y2="62" stroke="#059669" stroke-width="2.5" marker-end="url(#m2arr2)"/>
            <line x1="480" y1="62" x2="518" y2="62" stroke="#059669" stroke-width="2.5" marker-end="url(#m2arr2)"/>
            <text x="75" y="105" text-anchor="middle" font-size="11" fill="#475569">sab cells T</text>
            <text x="245" y="105" text-anchor="middle" font-size="11" fill="#475569">ek column poora T</text>
            <text x="415" y="105" text-anchor="middle" font-size="11" fill="#475569">har row mein ek T</text>
            <text x="585" y="105" text-anchor="middle" font-size="11" fill="#475569">koi ek cell T</text>
          </svg>
          <div class="diagram-caption">Pehla aur aakhri arrow non-empty domain ki wajah se valid hain. Usi tarah doosri chain: ∀x∀y → ∃x∀y → ∀y∃x → ∃x∃y.</div>
        </div>

        <div class="mini-card">
          <h4>✍️ Practice: D = {1, 2, 3}, R(x, y) = "x ≤ y"</h4>
          <div class="table-wrap"><table>
            <thead><tr><th>Formula</th><th>Reasoning</th><th>Value</th></tr></thead>
            <tbody>
              <tr><td><code>∀x ∃y R(x, y)</code></td><td>Har x ke liye y = x le lo (x ≤ x)</td><td class="t-true">T</td></tr>
              <tr><td><code>∃y ∀x R(x, y)</code></td><td>y = 3: 1 ≤ 3, 2 ≤ 3, 3 ≤ 3 sab T</td><td class="t-true">T</td></tr>
              <tr><td><code>∃x ∀y R(x, y)</code></td><td>x = 1: 1 ≤ 1, 1 ≤ 2, 1 ≤ 3 sab T</td><td class="t-true">T</td></tr>
              <tr><td><code>∀x ∀y R(x, y)</code></td><td>(3, 1): 3 ≤ 1 F</td><td class="t-false">F</td></tr>
              <tr><td><code>∀y ∃x ¬R(x, y)</code></td><td>y = 3: koi x &gt; 3 nahi</td><td class="t-false">F</td></tr>
            </tbody>
          </table></div>
          <p>Dhyan do: ek finite domain pe ∃y∀x bhi True aa sakta hai; GATE "hamesha" (valid) poochta hai, "is world mein" nahi.</p>
        </div>

        <div class="walkthrough-card">
          <h4>🎯 GATE-style MSQ (practice): kaunse implications hamesha valid hain?</h4>
          <div class="walkthrough-step">(A) <code>∃y ∀x P(x, y) → ∀x ∃y P(x, y)</code> (B) <code>∀x ∃y P(x, y) → ∃y ∀x P(x, y)</code> (C) <code>∀x ∀y P(x, y) → ∃x ∃y P(x, y)</code> (D) <code>∃x ∀y P(x, y) → ∀x ∃y P(x, y)</code></div>
          <div class="walkthrough-step">(A) superstar argument ✅. (B) Cycle world counter-model ❌. (C) Saare cells T, aur domain non-empty toh kam se kam ek cell hai ✅. (D) "A sabko pyaar karta hai, baaki kisi ko nahi" counter-model ❌ (variables ki positions badal gayi hain).</div>
          <div class="walkthrough-step"><strong>Answer: (A), (C)</strong></div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>⚠️ Common mistakes</h4>
            <ul>
              <li>∀x∃y aur ∃y∀x ko same samajhna.</li>
              <li>Ek specific world mein dono True dekh kar "equivalent" bol dena.</li>
              <li>Implication check karte waqt variables ki position (L(x, y) vs L(y, x)) ignore karna.</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>🎯 Takeaway</h4>
            <p>Same quantifiers swap ho sakte hain; mixed nahi. ∃y∀x (ek fixed y sabke liye) strong hai, ∀x∃y (har x ka apna y) weak. Strong ⇒ weak valid, weak ⇒ strong invalid.</p>
          </div>
        </div>
      `,
      trap: `<strong>∃y∀x L(x, y) → ∀x∃y L(x, y)</strong> valid, converse invalid. Strength chain: <code>∀x∀y → ∃y∀x → ∀x∃y → ∃x∃y</code>. Implication check karte waqt dekho ki predicate ke andar variables ki jagah same hai ya nahi.`
    },
    {
      title: '2.8 Negation of Quantified Statements (Push ¬ Inward)',
      lec: 'Lecture 31',
      beginner: `<strong>🌱 Zero-to-Hero:</strong> Dost bolta hai "Class ke SAB students pass ho gaye." Tumhe use galat saabit karna hai. Kya sabko fail dikhana padega? Nahi — bas <strong>ek</strong> fail student dikha do. Toh "sab pass" ka ulta hai "koi ek fail". Aur "koi ek pass hua" ka ulta hai "sab fail". Yahi do rules poore negation ka base hain.`,
      hinglish: `<strong>De Morgan for quantifiers:</strong> <span class="formula-pill">¬∀x P(x) ≡ ∃x ¬P(x)</span> aur <span class="formula-pill">¬∃x P(x) ≡ ∀x ¬P(x)</span>. Matlab: ¬ ko quantifier ke paar le jaao, quantifier flip (∀ ↔ ∃) ho jaata hai, aur ¬ andar chala jaata hai. Lambe formula mein ye ek-ek quantifier pe repeat karo, phir andar Module 1 ke laws lagao.`,
      html: `
        <div class="grid-2">
          <div class="mini-card">
            <h4>Proof (finite domain {a, b, c} pe)</h4>
            <p><code>¬∀x P(x)</code><br/>
            = <code>¬(P(a) ∧ P(b) ∧ P(c))</code> (∀ = big AND)<br/>
            = <code>¬P(a) ∨ ¬P(b) ∨ ¬P(c)</code> (De Morgan, Module 1)<br/>
            = <code>∃x ¬P(x)</code> (big OR = ∃)</p>
            <p>Same tarike se <code>¬∃x P(x) = ¬(P(a) ∨ P(b) ∨ P(c)) = ¬P(a) ∧ ¬P(b) ∧ ¬P(c) = ∀x ¬P(x)</code>.</p>
          </div>
          <div class="mini-card">
            <h4>Andar ke liye Module 1 laws (yaad karo)</h4>
            <ul>
              <li><code>¬(A → B) ≡ A ∧ ¬B</code></li>
              <li><code>¬(A ∧ B) ≡ ¬A ∨ ¬B ≡ A → ¬B</code></li>
              <li><code>¬(A ∨ B) ≡ ¬A ∧ ¬B</code></li>
              <li><code>¬(A ↔ B) ≡ A ↔ ¬B</code></li>
              <li><code>¬¬A ≡ A</code></li>
            </ul>
          </div>
        </div>

        <div class="walkthrough-card">
          <h4>📖 Worked 1: "Every student passed" ka negation</h4>
          <div class="walkthrough-step"><code>¬∀x (S(x) → P(x))</code></div>
          <div class="walkthrough-step">= <code>∃x ¬(S(x) → P(x))</code> (¬∀ → ∃¬)</div>
          <div class="walkthrough-step">= <code>∃x (S(x) ∧ ¬P(x))</code> (¬(A → B) ≡ A ∧ ¬B)</div>
          <div class="walkthrough-step"><strong>English:</strong> "Koi ek student hai jo pass nahi hua." ✅ Bilkul wahi jo intuition kehti hai. Note: guard (S) waise hi raha, sirf claim (P) negate hua; aur → ki jagah ∧ aa gaya (∃ ke saath ∧, pairing rule automatic follow ho gaya).</div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>Worked 2: "Some student cheated" ka negation</h4>
            <p><code>¬∃x (S(x) ∧ C(x))</code><br/>
            = <code>∀x ¬(S(x) ∧ C(x))</code><br/>
            = <code>∀x (¬S(x) ∨ ¬C(x))</code><br/>
            = <code>∀x (S(x) → ¬C(x))</code></p>
            <p>"Har student ne cheat nahi kiya" = "No student cheated" ✅ (2.5 Pattern 3 ka proof).</p>
          </div>
          <div class="mini-card">
            <h4>Worked 3: nested ¬∀x∃y</h4>
            <p><code>¬∀x ∃y L(x, y)</code><br/>
            = <code>∃x ¬∃y L(x, y)</code> (pehla quantifier flip)<br/>
            = <code>∃x ∀y ¬L(x, y)</code> (doosra flip)</p>
            <p>"Har koi kisi ko pyaar karta hai" galat hai ⇔ "Koi ek aisa hai jo kisi ko pyaar nahi karta". Grid mein: koi ek row poori F.</p>
          </div>
        </div>

        <div class="walkthrough-card">
          <h4>📖 Worked 4: ¬∀x∃y (P(x, y) → Q(x, y))</h4>
          <div class="walkthrough-step"><code>¬∀x ∃y (P(x, y) → Q(x, y))</code></div>
          <div class="walkthrough-step">= <code>∃x ¬∃y (P(x, y) → Q(x, y))</code></div>
          <div class="walkthrough-step">= <code>∃x ∀y ¬(P(x, y) → Q(x, y))</code></div>
          <div class="walkthrough-step">= <code>∃x ∀y (P(x, y) ∧ ¬Q(x, y))</code></div>
          <div class="walkthrough-step">MCQ mein options aate hain jaise <code>∃x ∀y (¬P → ¬Q)</code> (galat: implication negate nahi hota aise), <code>∀x ∃y (P ∧ ¬Q)</code> (galat: quantifiers flip nahi kiye), <code>∃x ∃y (P ∧ ¬Q)</code> (galat: sirf ek flip kiya). Sahi: <strong>∃x ∀y (P ∧ ¬Q)</strong>.</div>
        </div>

        <div class="walkthrough-card">
          <h4>📖 Worked 5: guard wala nested — "Every student likes some teacher" ka negation</h4>
          <div class="walkthrough-step"><code>¬∀x (S(x) → ∃y (T(y) ∧ Likes(x, y)))</code></div>
          <div class="walkthrough-step">= <code>∃x ¬(S(x) → ∃y (T(y) ∧ Likes(x, y)))</code> (¬∀ → ∃¬)</div>
          <div class="walkthrough-step">= <code>∃x (S(x) ∧ ¬∃y (T(y) ∧ Likes(x, y)))</code> (¬(A → B) ≡ A ∧ ¬B)</div>
          <div class="walkthrough-step">= <code>∃x (S(x) ∧ ∀y ¬(T(y) ∧ Likes(x, y)))</code> (¬∃ → ∀¬)</div>
          <div class="walkthrough-step">= <code>∃x (S(x) ∧ ∀y (T(y) → ¬Likes(x, y)))</code> (¬(A ∧ B) ≡ A → ¬B)</div>
          <div class="walkthrough-step"><strong>English:</strong> "Koi ek student hai jo kisi bhi teacher ko like nahi karta." ✅</div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>Worked 6: "Nobody likes everyone"</h4>
            <p><code>¬∃x ∀y Likes(x, y)</code><br/>
            = <code>∀x ¬∀y Likes(x, y)</code><br/>
            = <code>∀x ∃y ¬Likes(x, y)</code></p>
            <p>"Har insaan ke liye koi na koi hai jise woh like nahi karta." Grid: har row mein kam se kam ek F.</p>
          </div>
          <div class="mini-card">
            <h4>2026 Q.14 (B) dobara</h4>
            <p><code>¬∃x ¬Likes(x, Icecream)</code> = <code>∀x ¬¬Likes(x, Icecream)</code> = <code>∀x Likes(x, Icecream)</code>. Isliye option (B) "P ⇒ P" ban gaya aur True tha.</p>
          </div>
        </div>

        <div class="mini-card">
          <h4>⚠️ "Every A is B" ka negation: galat options pehchano</h4>
          <p>Sahi negation: <code>∃x (A(x) ∧ ¬B(x))</code>. World lo: D = {a1, a2} dono A hain; a1 B hai, a2 B nahi. Yahan "Every A is B" <strong>jhooth</strong> hai, toh uska negation <strong>sach</strong> aana chahiye.</p>
          <div class="table-wrap"><table>
            <thead><tr><th>Candidate</th><th>Is world mein</th><th>Verdict</th></tr></thead>
            <tbody>
              <tr><td><code>∃x (A(x) ∧ ¬B(x))</code></td><td>a2: T ∧ T = T ⇒ T</td><td class="t-true">Sahi negation</td></tr>
              <tr><td><code>∀x (A(x) → ¬B(x))</code> ("Every A is not B")</td><td>a1: T → F = F ⇒ F</td><td class="t-false">Galat (ye "No A is B" hai, zyada strong claim)</td></tr>
              <tr><td><code>∃x (A(x) → ¬B(x))</code></td><td>Kisi bhi non-A object se True ho jaata; ∃ + → wala trap</td><td class="t-false">Galat</td></tr>
              <tr><td><code>∀x (¬A(x) → ¬B(x))</code></td><td>Non-A ke baare mein claim hai, A ke baare mein nahi</td><td class="t-false">Galat</td></tr>
            </tbody>
          </table></div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>⚠️ Common mistakes</h4>
            <ul>
              <li>Sirf pehla quantifier flip karna, baaki bhool jaana.</li>
              <li>¬ andar le jaate waqt <code>¬(A → B)</code> ko <code>¬A → ¬B</code> likhna.</li>
              <li>Guard ko bhi negate kar dena: <code>∃x (¬S(x) ∧ ¬P(x))</code>.</li>
              <li>English mein "All students are not lazy" ambiguous hai; logic mein hamesha formula likh kar negate karo.</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>🎯 Takeaway</h4>
            <p>¬ ko ek-ek quantifier ke paar le jaao, har baar ∀ ↔ ∃ flip. Aakhir mein Module 1 laws. "Every A is B" ka negation = "Koi A hai jo B nahi" = <code>∃x (A(x) ∧ ¬B(x))</code>.</p>
          </div>
        </div>
      `,
      trap: `Negation mein <strong>har</strong> quantifier flip hota hai (sirf pehla nahi), aur <code>¬(A → B) = A ∧ ¬B</code> (implication ∧ mein badal jaata hai). "Every A is B" ka negation "Every A is not B" NAHI hai.`
    },
    {
      title: '2.9 Validity & Satisfiability in FOL: Interpretations and Counter-Models',
      lec: 'Lectures 32–34',
      beginner: `<strong>🌱 Zero-to-Hero:</strong> Module 1 mein tautology check karna aasaan tha: saari rows ki truth table banao. FOL mein "row" ka matlab hai ek poori duniya: kaunsa domain, kaun kis predicate ko satisfy karta hai. Aisi duniyaon ki ginti infinite hai, toh table nahi bana sakte. Isliye do skills chahiye: <strong>invalid prove karne ke liye ek chhoti counter-duniya banao</strong>, aur <strong>valid prove karne ke liye general argument do</strong>.`,
      hinglish: `<strong>Interpretation</strong> = ek "duniya" jo teen cheezein fix karti hai:<ul class="point-list"><li>(1) ek non-empty domain D,</li><li>(2) har predicate ke liye kaunse objects/tuples pe woh True hai,</li><li>(3) har constant kis object ka naam hai.</li></ul>Interpretation fix hote hi har closed formula T ya F ho jaata hai. <strong>Valid</strong> = har interpretation mein True (FOL ka "tautology"). <strong>Satisfiable</strong> = kam se kam ek interpretation mein True. <strong>Unsatisfiable</strong> = kisi mein True nahi. <strong>Invalid</strong> = valid nahi = kam se kam ek interpretation mein False.`,
      html: `
        <div class="grid-2">
          <div class="mini-card">
            <h4>Module 1 se comparison</h4>
            <div class="table-wrap"><table>
              <thead><tr><th>Propositional</th><th>FOL</th></tr></thead>
              <tbody>
                <tr><td>Truth table ki ek row</td><td>Ek interpretation</td></tr>
                <tr><td>Tautology</td><td>Valid</td></tr>
                <tr><td>Satisfiable</td><td>Satisfiable</td></tr>
                <tr><td>Contradiction</td><td>Unsatisfiable</td></tr>
                <tr><td>Rows finite (2ⁿ)</td><td>Interpretations infinite</td></tr>
              </tbody>
            </table></div>
          </div>
          <div class="mini-card">
            <h4>Examples</h4>
            <ul>
              <li><code>∀x P(x) ∨ ¬∀x P(x)</code>: <strong>valid</strong> (A ∨ ¬A form).</li>
              <li><code>∃x P(x)</code>: <strong>satisfiable, not valid</strong> (D = {1}, P(1) = T pe True; P(1) = F pe False).</li>
              <li><code>∃x (P(x) ∧ ¬P(x))</code>: <strong>unsatisfiable</strong> (kisi object pe P aur ¬P dono T nahi).</li>
              <li><code>∀x P(x) ∧ ∃x ¬P(x)</code>: <strong>unsatisfiable</strong> (sab pe P aur ek pe ¬P, ek saath nahi).</li>
            </ul>
            <p>Rishta: α valid ⇔ ¬α unsatisfiable (Module 1 jaisa).</p>
          </div>
        </div>

        <div class="walkthrough-card">
          <h4>📖 Invalid prove karna: {1, 2} counter-model recipe</h4>
          <div class="walkthrough-step"><strong>Goal:</strong> Ek interpretation dhoondho jahan formula False ho. Implication <code>A → B</code> ke liye: A = T aur B = F wali duniya chahiye (Module 1 ka by-case method).</div>
          <div class="walkthrough-step"><strong>Recipe:</strong> D = {1, 2} lo. Predicate ko "mixed" rakho (ek jagah T, ek jagah F), kyunki ∀ aur ∃ ka farq tabhi dikhta hai. Do predicates ho toh 2 × 2 values choose karo jo LHS ko T aur RHS ko F banaye.</div>
          <div class="walkthrough-step"><strong>Example:</strong> <code>∃x P(x) → ∀x P(x)</code>. P(1) = T, P(2) = F lo. ∃x P(x) = T ∨ F = T. ∀x P(x) = T ∧ F = F. T → F = <strong>F</strong> ⇒ invalid ✅.</div>
          <div class="walkthrough-step"><strong>Note:</strong> GATE level ke lagbhag sabhi sawal 1–2 element domain se nipat jaate hain. Kuch rare formulas ke liye 3+ objects chahiye; agar {1, 2} pe counter-model na mile toh pehle valid hone ka argument try karo.</div>
        </div>

        <div class="walkthrough-card">
          <h4>📖 Valid prove karna: "LHS T, RHS F ho sakta hai?" argument</h4>
          <div class="walkthrough-step"><strong>Method:</strong> Ek <em>arbitrary</em> interpretation lo (koi specific nahi). Maano LHS True hai. Dikhao ki RHS bhi True hona hi padega. (Ya ulta: RHS False maano, dikhao LHS False hona padega.) Agar T → F impossible hai, formula valid.</div>
          <div class="walkthrough-step"><strong>Example:</strong> <code>∀x P(x) → ∃x P(x)</code>. LHS T ⇒ har object pe P. Domain non-empty ⇒ koi object a hai ⇒ P(a) = T ⇒ ∃x P(x) = T. Valid ✅ (2.4).</div>
        </div>

        <div class="walkthrough-card">
          <h4>🎯 GATE DA 2026 Q.48 (2 marks, MSQ) — Solved</h4>
          <div class="walkthrough-step"><strong>Sawal (apne shabdon mein):</strong> P(x) ek predicate hai. FOL mein kaunse statements <strong>valid NAHI</strong> hain?<br/>
          (A) <code>∀x P(x) ⇒ ∃x P(x)</code> (B) <code>∃x P(x) ⇒ ∀x P(x)</code> (C) <code>∃x P(x) ⇔ ∀x P(x)</code> (D) <code>∀x P(x) ⇒ ∃x ¬P(x)</code></div>
          <div class="walkthrough-step"><strong>(A):</strong> Upar prove kiya: non-empty domain ⇒ valid. Toh (A) "not valid" list mein <strong>nahi</strong> aayega.</div>
          <div class="walkthrough-step"><strong>(B):</strong> D = {1, 2}, P(1) = T, P(2) = F. LHS = T, RHS = F ⇒ T ⇒ F = F. <strong>Not valid</strong> ✓.</div>
          <div class="walkthrough-step"><strong>(C):</strong> ⇔ = (⇒ dono taraf). Same model mein ∃x P(x) = T, ∀x P(x) = F ⇒ T ⇔ F = F. <strong>Not valid</strong> ✓.</div>
          <div class="walkthrough-step"><strong>(D):</strong> Woh model lo jahan P sab pe True: D = {1}, P(1) = T. LHS ∀x P(x) = T. RHS ∃x ¬P(x) = ¬P(1) = F. T ⇒ F = F. <strong>Not valid</strong> ✓. (Asal mein RHS = ¬∀x P(x), toh (D) = "A ⇒ ¬A", jo A = T pe False.)</div>
          <div class="walkthrough-step"><strong>Answer: (B), (C), (D)</strong></div>
        </div>

        <div class="mini-card">
          <h4>Implications ke saath validity (L34) — sabse important set</h4>
          <p>Neeche saare P, Q unary predicates hain. Counter-models mein D = {1, 2}, aur "P = (T, F)" ka matlab P(1) = T, P(2) = F.</p>
          <div class="table-wrap"><table>
            <thead><tr><th>#</th><th>Formula</th><th>Status</th><th>Reason / counter-model</th></tr></thead>
            <tbody>
              <tr><td>1</td><td><code>∀x (P(x) → Q(x)) → (∀x P(x) → ∀x Q(x))</code></td><td class="t-true">Valid</td><td>Neeche proof</td></tr>
              <tr><td>2</td><td><code>(∀x P(x) → ∀x Q(x)) → ∀x (P(x) → Q(x))</code></td><td class="t-false">Invalid</td><td>P = (T, F), Q = (F, F): ∀x P = F ⇒ LHS = T; x = 1: T → F ⇒ RHS = F</td></tr>
              <tr><td>3</td><td><code>∀x (P(x) → Q(x)) → (∃x P(x) → ∃x Q(x))</code></td><td class="t-true">Valid</td><td>Witness a of P; P(a) → Q(a) se Q(a); toh ∃x Q</td></tr>
              <tr><td>4</td><td><code>(∃x P(x) → ∃x Q(x)) → ∀x (P(x) → Q(x))</code></td><td class="t-false">Invalid</td><td>P = (F, T), Q = (T, F): LHS = T → T = T; x = 2: T → F ⇒ RHS = F</td></tr>
              <tr><td>5</td><td><code>∃x (P(x) → Q(x)) → (∃x P(x) → ∃x Q(x))</code></td><td class="t-false">Invalid</td><td>P = (F, T), Q = (F, F): x = 1: F → F = T ⇒ LHS = T; ∃x P = T, ∃x Q = F ⇒ RHS = F</td></tr>
              <tr><td>6</td><td><code>(∀x P(x) → ∀x Q(x)) → ∃x (P(x) → Q(x))</code></td><td class="t-true">Valid</td><td>Neeche proof (by-case)</td></tr>
            </tbody>
          </table></div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>Proof of #1</h4>
            <p>Maano LHS <code>∀x (P(x) → Q(x))</code> True hai. Ab RHS <code>∀x P(x) → ∀x Q(x)</code> check karo: agar ∀x P(x) False hai toh RHS apne aap True. Agar ∀x P(x) True hai: koi bhi object a lo; P(a) = T aur P(a) → Q(a) = T ⇒ Q(a) = T (Modus Ponens). Har a pe Q ⇒ ∀x Q(x) = T ⇒ RHS True. Dono cases mein RHS True ⇒ <strong>valid</strong>.</p>
            <p><strong>Intuition:</strong> "Har object pe P se Q nikalta hai" + "sab pe P" ⇒ "sab pe Q". Ulta (#2) isliye fail hota hai ki "sab pe P" jhooth ho toh LHS khaali-khaali True ho jaata hai, par kisi ek object pe P → Q toot sakta hai.</p>
          </div>
          <div class="mini-card">
            <h4>Proof of #6 (by-case)</h4>
            <p>RHS False maano: <code>∃x (P(x) → Q(x))</code> = F ⇒ har object pe <code>P(x) → Q(x)</code> = F ⇒ har object pe P = T aur Q = F.</p>
            <p>Toh ∀x P(x) = T aur ∀x Q(x) = F ⇒ LHS = T → F = F.</p>
            <p>Matlab jab bhi RHS F hai, LHS bhi F hai; LHS T aur RHS F kabhi nahi ⇒ <strong>valid</strong>. (Non-empty domain ka use hua: "har object pe Q = F" se ∀x Q(x) = F tabhi nikalta hai jab koi object ho.)</p>
          </div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>⚠️ Common mistakes</h4>
            <ul>
              <li>Ek interpretation mein True dekh kar "valid" bolna. Valid = <em>har</em> interpretation.</li>
              <li>Counter-model mein predicate ko sab jagah T ya sab jagah F rakhna; mixed values se hi ∀/∃ ka farq dikhta hai.</li>
              <li>Empty domain le lena (allowed nahi).</li>
              <li>"Not valid" aur "unsatisfiable" ko same samajhna. ∃x P(x) not valid hai par satisfiable hai.</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>🎯 Takeaway</h4>
            <p>Invalid ⇒ ek counter-model kaafi ({1, 2}, mixed values, LHS T aur RHS F). Valid ⇒ arbitrary interpretation pe argument (LHS T ⇒ RHS T). <code>∀x(P → Q) → (∀xP → ∀xQ)</code> valid, converse nahi.</p>
          </div>
        </div>
      `,
      trap: `<strong>∀x P(x) ⇒ ∃x P(x) valid</strong> (non-empty domain), par <strong>∃ ⇒ ∀</strong> aur <strong>∀x P(x) ⇒ ∃x ¬P(x)</strong> invalid (2026 Q.48). L34 set mein "∀ andar ka implication ⇒ quantifiers bahar ka implication" valid hai, ulta nahi.`
    },
    {
      title: '2.10 Equivalence of FOL Formulas & Distributive Properties',
      lec: 'Lectures 35–36',
      beginner: `<strong>🌱 Zero-to-Hero:</strong> "Har student smart aur mehnati hai" aur "Har student smart hai, aur har student mehnati hai" — ek hi baat hai. Par "Har number even ya odd hai" aur "Har number even hai, ya har number odd hai" — pehla sach, doosra jhooth! Kab quantifier ko ∧ / ∨ ke andar-bahar kar sakte hain, yahi is section ka topic hai.`,
      hinglish: `<strong>Definition:</strong> Do formulas α aur β <strong>equivalent</strong> (α ≡ β) hain agar <em>har</em> interpretation mein dono ki truth value same ho. Equivalently, <code>α ↔ β</code> valid ho. Equivalent nahi hain, ye dikhane ke liye ek interpretation kaafi hai jahan ek T aur doosra F ho.`,
      html: `
        <div class="walkthrough-card">
          <h4>📖 ∀ distributes over ∧ (dono taraf) — expansion se dekho</h4>
          <div class="walkthrough-step">D = {a, b}. <code>∀x (P(x) ∧ Q(x)) = (P(a) ∧ Q(a)) ∧ (P(b) ∧ Q(b))</code></div>
          <div class="walkthrough-step">∧ ko kisi bhi order mein rakh sakte hain (commutative, associative): <code>= (P(a) ∧ P(b)) ∧ (Q(a) ∧ Q(b)) = ∀x P(x) ∧ ∀x Q(x)</code></div>
          <div class="walkthrough-step"><span class="formula-pill">∀x (P(x) ∧ Q(x)) ≡ ∀x P(x) ∧ ∀x Q(x)</span> ✅ Same reasoning se <span class="formula-pill">∃x (P(x) ∨ Q(x)) ≡ ∃x P(x) ∨ ∃x Q(x)</span> ✅ (sab ∨ hain, rearrange kar lo).</div>
          <div class="walkthrough-step"><strong>Yaad rakhne ka tarika:</strong> ∀ khud ek big ∧ hai, toh ∧ ke saath milta hai. ∃ khud ek big ∨ hai, toh ∨ ke saath milta hai. <strong>Same-same distributes.</strong></div>
        </div>

        <div class="walkthrough-card">
          <h4>📖 ∀ over ∨: sirf ek direction</h4>
          <div class="walkthrough-step"><strong>Expansion (D = {a, b}):</strong> <code>∀x (P(x) ∨ Q(x)) = (P(a) ∨ Q(a)) ∧ (P(b) ∨ Q(b))</code>, jabki <code>∀x P(x) ∨ ∀x Q(x) = (P(a) ∧ P(b)) ∨ (Q(a) ∧ Q(b))</code>. Ye dono alag shapes hain.</div>
          <div class="walkthrough-step"><strong>Counter-model (natural numbers):</strong> P = Even, Q = Odd. LHS: "har number even ya odd hai" = <strong>T</strong>. RHS: "sab even hain" (F) ∨ "sab odd hain" (F) = <strong>F</strong>. Alag ⇒ not equivalent.</div>
          <div class="walkthrough-step"><strong>{1, 2} version:</strong> P = (T, F), Q = (F, T). LHS = (T ∨ F) ∧ (F ∨ T) = T. RHS = (T ∧ F) ∨ (F ∧ T) = F.</div>
          <div class="walkthrough-step"><strong>Kaunsi direction valid?</strong> <span class="formula-pill">∀x P(x) ∨ ∀x Q(x) → ∀x (P(x) ∨ Q(x))</span> ✅. Agar sab pe P hai, toh har object pe "P ya Q" bhi hai; same agar sab pe Q. Ulta (LHS → RHS) upar wale even/odd se toot gaya.</div>
        </div>

        <div class="walkthrough-card">
          <h4>📖 ∃ over ∧: sirf ek direction</h4>
          <div class="walkthrough-step"><strong>Counter-model (natural numbers):</strong> P = Even, Q = Odd. <code>∃x P(x) ∧ ∃x Q(x)</code> = "koi even hai" (T) ∧ "koi odd hai" (T) = <strong>T</strong>. <code>∃x (P(x) ∧ Q(x))</code> = "koi number even bhi aur odd bhi" = <strong>F</strong>.</div>
          <div class="walkthrough-step"><strong>{1, 2} version:</strong> P = (T, F), Q = (F, T). ∃x P ∧ ∃x Q = T ∧ T = T. ∃x (P ∧ Q) = (T ∧ F) ∨ (F ∧ T) = F.</div>
          <div class="walkthrough-step"><strong>Valid direction:</strong> <span class="formula-pill">∃x (P(x) ∧ Q(x)) → ∃x P(x) ∧ ∃x Q(x)</span> ✅. Ek object jismein dono hain, wahi P ka witness aur Q ka witness. Ulta nahi: do <em>alag</em> witnesses ek object nahi bante.</div>
        </div>

        <div class="mini-card">
          <h4>Distributive summary</h4>
          <div class="table-wrap"><table>
            <thead><tr><th>Pair</th><th>Status</th><th>Valid direction</th><th>Counter-model for the other</th></tr></thead>
            <tbody>
              <tr><td><code>∀x (P ∧ Q)</code> vs <code>∀x P ∧ ∀x Q</code></td><td class="t-true">≡</td><td>Dono</td><td>—</td></tr>
              <tr><td><code>∃x (P ∨ Q)</code> vs <code>∃x P ∨ ∃x Q</code></td><td class="t-true">≡</td><td>Dono</td><td>—</td></tr>
              <tr><td><code>∀x (P ∨ Q)</code> vs <code>∀x P ∨ ∀x Q</code></td><td class="t-false">Not ≡</td><td><code>∀x P ∨ ∀x Q → ∀x (P ∨ Q)</code></td><td>Even / Odd</td></tr>
              <tr><td><code>∃x (P ∧ Q)</code> vs <code>∃x P ∧ ∃x Q</code></td><td class="t-false">Not ≡</td><td><code>∃x (P ∧ Q) → ∃x P ∧ ∃x Q</code></td><td>Even / Odd</td></tr>
            </tbody>
          </table></div>
          <p><strong>Direction yaad rakhne ka trick:</strong> Jis side ka claim "zyada strong" hai, woh weak side ko imply karta hai. "Sab P" ya "sab Q" (strong) ⇒ "har ek P ya Q" (weak). "Ek object mein dono" (strong) ⇒ "P wala koi hai aur Q wala koi hai" (weak).</p>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>Aur useful equivalences</h4>
            <ul>
              <li><code>∀x ∀y P(x, y) ≡ ∀y ∀x P(x, y)</code>, <code>∃x ∃y ≡ ∃y ∃x</code> (2.7)</li>
              <li><code>¬∀x P(x) ≡ ∃x ¬P(x)</code>, <code>¬∃x P(x) ≡ ∀x ¬P(x)</code> (2.8)</li>
              <li><code>∀x (P(x) → Q(x)) ≡ ∀x (¬Q(x) → ¬P(x))</code> (contrapositive andar)</li>
              <li><code>¬∃x (P(x) ∧ Q(x)) ≡ ∀x (P(x) → ¬Q(x))</code></li>
              <li><code>∀x P(x) ≡ ∀y P(y)</code> (renaming, 2.6)</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>Not equivalent (sirf ek direction)</h4>
            <ul>
              <li><code>∀x (P → Q)</code> vs <code>∀x P → ∀x Q</code>: sirf left ⇒ right (2.9 #1, #2)</li>
              <li><code>∀x (P ↔ Q)</code> vs <code>∀x P ↔ ∀x Q</code>: sirf left ⇒ right. Counter for ulta: P = (F, F), Q = (F, T): ∀x P = F, ∀x Q = F ⇒ RHS T; x = 2: F ↔ T = F ⇒ LHS F.</li>
              <li><code>∃y ∀x</code> vs <code>∀x ∃y</code>: sirf left ⇒ right (2.7)</li>
            </ul>
          </div>
        </div>

        <div class="mini-card">
          <h4>✍️ Practice: equivalent hai ya nahi?</h4>
          <div class="table-wrap"><table>
            <thead><tr><th>#</th><th>Pair</th><th>Answer</th></tr></thead>
            <tbody>
              <tr><td>1</td><td><code>∃x (Rich(x) ∨ Famous(x))</code> vs <code>∃x Rich(x) ∨ ∃x Famous(x)</code></td><td class="t-true">≡ (∃ over ∨)</td></tr>
              <tr><td>2</td><td><code>∀x (Pass(x) ∨ Fail(x))</code> vs <code>∀x Pass(x) ∨ ∀x Fail(x)</code></td><td class="t-false">Not ≡ (class mein kuch pass, kuch fail)</td></tr>
              <tr><td>3</td><td><code>¬∀x (P(x) ∧ Q(x))</code> vs <code>∃x ¬P(x) ∨ ∃x ¬Q(x)</code></td><td class="t-true">≡ (¬∀ → ∃¬, De Morgan, ∃ over ∨)</td></tr>
              <tr><td>4</td><td><code>∃x (Tall(x) ∧ Short(x))</code> vs <code>∃x Tall(x) ∧ ∃x Short(x)</code></td><td class="t-false">Not ≡ (ek tall banda, ek short banda)</td></tr>
            </tbody>
          </table></div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>⚠️ Common mistakes</h4>
            <ul>
              <li>Saare quantifiers ko har connective pe freely distribute kar dena.</li>
              <li>Valid direction ulti yaad rakhna. Doubt ho toh even/odd test turant lagao.</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>🎯 Takeaway</h4>
            <p>∀ ∧ pe aur ∃ ∨ pe dono taraf distribute. Mixed (∀ over ∨, ∃ over ∧) sirf "strong ⇒ weak" direction mein; counter-model hamesha even/odd.</p>
          </div>
        </div>
      `,
      trap: `<code>∀x (P(x) ∨ Q(x)) ≢ ∀x P(x) ∨ ∀x Q(x)</code> aur <code>∃x (P(x) ∧ Q(x)) ≢ ∃x P(x) ∧ ∃x Q(x)</code>. MSQ mein "ALWAYS TRUE / equivalent" poocha ho toh in dono ko reject karo; sirf ek direction wala implication valid hai.`
    },
    {
      title: '2.11 Null Quantification Rules & Mixed Practice',
      lec: 'Lectures 37–38',
      beginner: `<strong>🌱 Zero-to-Hero:</strong> Sentence: "Har student x ke liye: agar x cheat kare, toh exam cancel hoga." Yahan "exam cancel hoga" mein x hai hi nahi. Ye sentence asal mein bol raha hai "Agar <em>koi bhi</em> student cheat kare, toh exam cancel." Dhyan do: shuru mein "har" tha, ab "koi bhi (kam se kam ek)" ho gaya! Yahi ∀ → ∃ flip is section ka main point hai.`,
      hinglish: `<strong>Setup:</strong> "x is not free in Q" ka matlab hai Q mein x ki koi free occurrence nahi (jaise Q ek proposition hai, ya Q(y)). Aisa Q har x ke liye same value rakhta hai, toh use quantifier ke bahar nikaal sakte hain. ∧ aur ∨ ke saath quantifier same rehta hai. → ke saath: Q right mein ho toh same; <strong>P(x) left mein ho toh flip (∀ ↔ ∃)</strong>.`,
      html: `
        <div class="grid-2">
          <div class="mini-card">
            <h4>Rules with ∧ and ∨ (no flip)</h4>
            <ul>
              <li><code>∀x (P(x) ∧ Q) ≡ ∀x P(x) ∧ Q</code></li>
              <li><code>∀x (P(x) ∨ Q) ≡ ∀x P(x) ∨ Q</code></li>
              <li><code>∃x (P(x) ∧ Q) ≡ ∃x P(x) ∧ Q</code></li>
              <li><code>∃x (P(x) ∨ Q) ≡ ∃x P(x) ∨ Q</code></li>
            </ul>
            <p><strong>Kyun (D = {a, b}):</strong> <code>(P(a) ∨ Q) ∧ (P(b) ∨ Q) = (P(a) ∧ P(b)) ∨ Q</code> (Module 1 distributive law). Q constant hai, isliye ∀x P ∨ Q chalta hai, jabki 2.10 mein Q(x) ke saath nahi chala tha.</p>
          </div>
          <div class="mini-card">
            <h4>Rules with → </h4>
            <div class="table-wrap"><table>
              <thead><tr><th>Formula</th><th>≡</th><th>Flip?</th></tr></thead>
              <tbody>
                <tr><td><code>∀x (Q → P(x))</code></td><td><code>Q → ∀x P(x)</code></td><td>Nahi</td></tr>
                <tr><td><code>∃x (Q → P(x))</code></td><td><code>Q → ∃x P(x)</code></td><td>Nahi</td></tr>
                <tr><td><code>∀x (P(x) → Q)</code></td><td><code>∃x P(x) → Q</code></td><td class="t-false">Haan ∀ → ∃</td></tr>
                <tr><td><code>∃x (P(x) → Q)</code></td><td><code>∀x P(x) → Q</code></td><td class="t-false">Haan ∃ → ∀</td></tr>
              </tbody>
            </table></div>
          </div>
        </div>

        <div class="walkthrough-card">
          <h4>📖 ∀ left side pe ∃ kyun ban jaata hai? (do tarike se)</h4>
          <div class="walkthrough-step"><strong>Tarika 1 (laws):</strong><br/>
          <code>∀x (P(x) → Q)</code><br/>
          = <code>∀x (¬P(x) ∨ Q)</code> (A → B ≡ ¬A ∨ B)<br/>
          = <code>(∀x ¬P(x)) ∨ Q</code> (upar wala ∨ rule, Q mein x nahi)<br/>
          = <code>¬∃x P(x) ∨ Q</code> (∀x ¬P ≡ ¬∃x P)<br/>
          = <code>∃x P(x) → Q</code> (¬A ∨ B ≡ A → B)<br/>
          Flip ka asli reason: implication ka left part chhupa hua <strong>¬</strong> hai (¬A ∨ B), aur ¬ ke paar jaate hi quantifier flip hota hai.</div>
          <div class="walkthrough-step"><strong>Tarika 2 (expansion, D = {a, b}):</strong> <code>∀x (P(x) → Q) = (P(a) → Q) ∧ (P(b) → Q)</code>. Law: <code>(p → r) ∧ (q → r) ≡ (p ∨ q) → r</code> (check: <code>(¬p ∨ r) ∧ (¬q ∨ r) = (¬p ∧ ¬q) ∨ r = ¬(p ∨ q) ∨ r</code>, distributive + De Morgan). Toh <code>= (P(a) ∨ P(b)) → Q = ∃x P(x) → Q</code>.</div>
          <div class="walkthrough-step"><strong>∃ wala:</strong> <code>∃x (P(x) → Q) = (P(a) → Q) ∨ (P(b) → Q) ≡ (P(a) ∧ P(b)) → Q = ∀x P(x) → Q</code> (law: <code>(p → r) ∨ (q → r) ≡ (p ∧ q) → r</code>, kyunki <code>(¬p ∨ r) ∨ (¬q ∨ r) = ¬p ∨ ¬q ∨ r = ¬(p ∧ q) ∨ r</code>).</div>
          <div class="walkthrough-step"><strong>English check:</strong> "Har student ke liye: agar woh cheat kare toh exam cancel" = "Agar koi student cheat kare toh exam cancel." Dono same sach/jhooth. (2.5 Pattern 1 wala "if any student cheats" yahi tha.)</div>
          <div class="walkthrough-step"><strong>Right side pe flip kyun nahi?</strong> <code>∀x (Q → P(x)) = (Q → P(a)) ∧ (Q → P(b)) ≡ Q → (P(a) ∧ P(b)) = Q → ∀x P(x)</code> (law <code>(r → p) ∧ (r → q) ≡ r → (p ∧ q)</code>, kyunki <code>(¬r ∨ p) ∧ (¬r ∨ q) = ¬r ∨ (p ∧ q)</code>). Right part pe koi chhupa ¬ nahi, toh flip nahi.</div>
        </div>

        <div class="mini-card">
          <h4>⚠️ Classic galat rule</h4>
          <p><code>∀x (P(x) → Q) ≡ ∀x P(x) → Q</code> ❌. Counter-model: D = {1, 2}, P = (T, F), Q = F.<br/>
          LHS: x = 1: T → F = F ⇒ LHS = <strong>F</strong>. RHS: ∀x P(x) = F ⇒ F → F = <strong>T</strong>. Alag ⇒ not equivalent.</p>
          <p><strong>Note:</strong> In rules mein non-empty domain chahiye (jaise <code>∀x Q ≡ Q</code> tabhi sahi hai jab domain mein koi object ho).</p>
        </div>

        <div class="mini-card">
          <h4>✍️ Mixed practice (L37–38)</h4>
          <div class="table-wrap"><table>
            <thead><tr><th>#</th><th>Question</th><th>Answer with reason</th></tr></thead>
            <tbody>
              <tr><td>1</td><td><code>∃x (P(x) → Q) ≡ ∀x P(x) → Q</code>? (x not free in Q)</td><td class="t-true">Haan — null quantification, left side flip</td></tr>
              <tr><td>2</td><td><code>∀x (P(x) ∧ Q) ≡ ∀x P(x) ∧ Q</code>?</td><td class="t-true">Haan — ∧ ke saath no flip</td></tr>
              <tr><td>3</td><td><code>∀x (P(x) ∨ Q(x)) ≡ ∀x P(x) ∨ ∀x Q(x)</code>?</td><td class="t-false">Nahi — yahan Q(x) mein x free hai, null rule laagu nahi; 2.10 even/odd</td></tr>
              <tr><td>4</td><td><code>∃x (P(x) ∨ Q(x)) ≡ ∃x P(x) ∨ ∃x Q(x)</code>?</td><td class="t-true">Haan — ∃ over ∨</td></tr>
              <tr><td>5</td><td>Simplify <code>∀x (P(x) → ∀y Q(y))</code></td><td><code>∃x P(x) → ∀y Q(y)</code> (∀y Q(y) mein x free nahi, left side flip)</td></tr>
              <tr><td>6</td><td><code>∀x ∃y (P(x) ∧ Q(y)) ≡ ∀x P(x) ∧ ∃y Q(y)</code>?</td><td class="t-true">Haan — andar: ∃y (P(x) ∧ Q(y)) ≡ P(x) ∧ ∃y Q(y) (P(x) mein y nahi); phir ∀x (P(x) ∧ ∃y Q(y)) ≡ ∀x P(x) ∧ ∃y Q(y)</td></tr>
              <tr><td>7</td><td>"If anyone in the class is sick, the class is cancelled" (Sick(x), C)</td><td><code>∃x Sick(x) → C</code> ≡ <code>∀x (Sick(x) → C)</code> (domain = class)</td></tr>
            </tbody>
          </table></div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>⚠️ Common mistakes</h4>
            <ul>
              <li>Left side pe flip bhool jaana (sabse common).</li>
              <li>Right side pe bhi flip kar dena.</li>
              <li>Null rule wahan lagana jahan Q mein x free hai (Q(x)).</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>🎯 Takeaway</h4>
            <p>Q mein x nahi ⇒ quantifier ko Q ke paas se hata sakte ho. ∧, ∨ aur → ke right side pe quantifier same; → ke left side pe flip, kyunki <code>A → B = ¬A ∨ B</code> mein A ke saath chhupa ¬ hai.</p>
          </div>
        </div>
      `,
      trap: `<code>∀x (P(x) → Q) ≡ ∃x P(x) → Q</code> (∀ <strong>∃</strong> ban gaya!) aur <code>∃x (P(x) → Q) ≡ ∀x P(x) → Q</code>. Option mein quantifier same rakh ke likha ho (∀x(P(x) → Q) ≡ ∀x P(x) → Q) toh woh galat hai.`
    },
    {
      title: '2.12 Arguments in FOL: UI, UG, EI, EG & Full Proofs',
      lec: 'Lecture 39',
      beginner: `<strong>🌱 Zero-to-Hero:</strong> Module 1 mein arguments ko Modus Ponens, Modus Tollens jaise rules se prove kiya tha. FOL mein quantifiers bhi hain, toh 4 naye rules chahiye: quantifier <strong>hatane</strong> ke do (∀ hatao, ∃ hatao) aur quantifier <strong>lagane</strong> ke do (∀ lagao, ∃ lagao). Quantifier hata do, propositional rules lagao, phir quantifier wapas laga do — yahi poori strategy hai.`,
      hinglish: `<strong>Valid argument (FOL):</strong> Premises se conclusion valid tab nikalta hai jab <em>har</em> interpretation jismein saare premises True hain, usme conclusion bhi True ho. Proof = premises se shuru karke rules lagate hue conclusion tak pahunchna. Invalid prove karna ho toh ek counter-model do jahan premises True aur conclusion False ho.`,
      html: `
        <div class="table-wrap">
          <table>
            <thead><tr><th>Rule</th><th>Form</th><th>Matlab</th><th>Condition</th></tr></thead>
            <tbody>
              <tr><td><strong>Universal Instantiation (UI)</strong></td><td><code>∀x P(x) ⊢ P(c)</code></td><td>Sab pe sach hai toh kisi bhi specific object c pe sach hai</td><td>c koi bhi constant (pehle se use hua bhi chalega)</td></tr>
              <tr><td><strong>Universal Generalisation (UG)</strong></td><td><code>P(c) ⊢ ∀x P(x)</code></td><td>Agar c ek "arbitrary" object tha, toh result sab pe laagu</td><td>c ke baare mein koi special assumption nahi; c EI se nahi aaya</td></tr>
              <tr><td><strong>Existential Instantiation (EI)</strong></td><td><code>∃x P(x) ⊢ P(a)</code></td><td>Koi object hai jismein P hai; use naam a de do</td><td>a <strong>bilkul naya</strong> constant ho (proof mein pehle kahin nahi)</td></tr>
              <tr><td><strong>Existential Generalisation (EG)</strong></td><td><code>P(c) ⊢ ∃x P(x)</code></td><td>Ek specific object mein P mila toh "koi hai jismein P"</td><td>Koi restriction nahi</td></tr>
            </tbody>
          </table>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>⚠️ EI mein naya constant kyun?</h4>
            <p>Galat proof: premises <code>∃x Even(x)</code>, <code>∃x Odd(x)</code> (natural numbers mein dono sach).</p>
            <ul>
              <li>EI: <code>Even(a)</code></li>
              <li>EI (galti se phir a): <code>Odd(a)</code></li>
              <li>Conjunction + EG: <code>∃x (Even(x) ∧ Odd(x))</code> ❌ jhooth!</li>
            </ul>
            <p>Doosre EI ko naya naam b milna chahiye tha: <code>Odd(b)</code>. "Koi even hai" aur "koi odd hai" ka matlab ye nahi ki dono same object hain.</p>
          </div>
          <div class="mini-card">
            <h4>⚠️ UG pe restriction kyun?</h4>
            <p>Galat proof: <code>Even(2)</code> se UG: <code>∀x Even(x)</code> ❌. 2 ek specific object tha, arbitrary nahi.</p>
            <p>UG tabhi sahi hai jab c ko UI se "koi bhi object" ki tarah liya ho aur uske baare mein kuch special use na kiya ho. EI se aaye constant pe UG kabhi nahi (woh ek specific, unknown object hai).</p>
            <p><strong>Practical tip:</strong> Proof mein pehle EI lagao (naya constant mile), phir UI usi constant pe. Ulta kiya toh EI ko naya naam dena padega aur UI wasted ho jaayega.</p>
          </div>
        </div>

        <div class="walkthrough-card">
          <h4>📖 Proof 1: Socrates</h4>
          <div class="walkthrough-step"><strong>Premises:</strong><ul class="point-list"><li>(1) <code>∀x (Human(x) → Mortal(x))</code></li><li>(2) <code>Human(Socrates)</code>.</li></ul><strong>Conclusion:</strong> <code>Mortal(Socrates)</code>.</div>
          <div class="walkthrough-step">
            <div class="table-wrap"><table>
              <thead><tr><th>Step</th><th>Statement</th><th>Reason</th></tr></thead>
              <tbody>
                <tr><td>1</td><td><code>∀x (Human(x) → Mortal(x))</code></td><td>Premise</td></tr>
                <tr><td>2</td><td><code>Human(Socrates) → Mortal(Socrates)</code></td><td>UI on 1 (c = Socrates)</td></tr>
                <tr><td>3</td><td><code>Human(Socrates)</code></td><td>Premise</td></tr>
                <tr><td>4</td><td><code>Mortal(Socrates)</code></td><td>Modus Ponens (2, 3)</td></tr>
              </tbody>
            </table></div>
          </div>
        </div>

        <div class="walkthrough-card">
          <h4>📖 Proof 2 (harder, EI + UI + EG)</h4>
          <div class="walkthrough-step"><strong>Premises:</strong> (P1) <code>∀x (Topper(x) → Practices(x))</code> "Har topper practice karta hai". (P2) <code>∀x (Practices(x) → ¬Bored(x))</code> "Jo practice karta hai woh bored nahi hota". (P3) <code>∃x (Student(x) ∧ Topper(x))</code> "Koi student topper hai".<br/>
          <strong>Conclusion:</strong> <code>∃x (Student(x) ∧ ¬Bored(x))</code> "Koi student bored nahi hai".</div>
          <div class="walkthrough-step">
            <div class="table-wrap"><table>
              <thead><tr><th>Step</th><th>Statement</th><th>Reason</th></tr></thead>
              <tbody>
                <tr><td>1</td><td><code>Student(a) ∧ Topper(a)</code></td><td>EI on P3 (a naya constant) — pehle EI!</td></tr>
                <tr><td>2</td><td><code>Student(a)</code></td><td>Simplification (1)</td></tr>
                <tr><td>3</td><td><code>Topper(a)</code></td><td>Simplification (1)</td></tr>
                <tr><td>4</td><td><code>Topper(a) → Practices(a)</code></td><td>UI on P1 (c = a)</td></tr>
                <tr><td>5</td><td><code>Practices(a)</code></td><td>Modus Ponens (4, 3)</td></tr>
                <tr><td>6</td><td><code>Practices(a) → ¬Bored(a)</code></td><td>UI on P2 (c = a)</td></tr>
                <tr><td>7</td><td><code>¬Bored(a)</code></td><td>Modus Ponens (6, 5)</td></tr>
                <tr><td>8</td><td><code>Student(a) ∧ ¬Bored(a)</code></td><td>Conjunction (2, 7)</td></tr>
                <tr><td>9</td><td><code>∃x (Student(x) ∧ ¬Bored(x))</code></td><td>EG on 8</td></tr>
              </tbody>
            </table></div>
          </div>
        </div>

        <div class="walkthrough-card">
          <h4>📖 Proof 3 (UG ka sahi use)</h4>
          <div class="walkthrough-step"><strong>Premises:</strong> <code>∀x (P(x) → Q(x))</code>, <code>∀x (Q(x) → R(x))</code>. <strong>Conclusion:</strong> <code>∀x (P(x) → R(x))</code>.</div>
          <div class="walkthrough-step">Ek arbitrary object c lo. UI: <code>P(c) → Q(c)</code> aur <code>Q(c) → R(c)</code>. Hypothetical Syllogism (Module 1): <code>P(c) → R(c)</code>. c ke baare mein kuch special assume nahi kiya, toh UG: <code>∀x (P(x) → R(x))</code> ✅.</div>
        </div>

        <div class="walkthrough-card">
          <h4>📖 Invalid argument pakadna (counter-model)</h4>
          <div class="walkthrough-step"><strong>Argument:</strong> "Har topper practice karta hai. Ram practice karta hai. Isliye Ram topper hai." <code>∀x (T(x) → Pr(x))</code>, <code>Pr(Ram)</code> ⊢ <code>T(Ram)</code>?</div>
          <div class="walkthrough-step">Ye "affirming the consequent" naam ki galti hai: <code>p → q</code> aur <code>q</code> se <code>p</code> nahi nikalta. <strong>Counter-model:</strong> D = {Ram}, Pr(Ram) = T, T(Ram) = F. Premise 1: F → T = T ✓. Premise 2: T ✓. Conclusion: F. Premises True, conclusion False ⇒ <strong>invalid</strong>.</div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>⚠️ Common mistakes</h4>
            <ul>
              <li>Do alag ∃ premises pe EI mein same constant use karna.</li>
              <li>Specific constant (ya EI wale constant) pe UG lagana.</li>
              <li>UI pehle kar dena aur phir EI mein wahi naam use karna.</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>🎯 Takeaway</h4>
            <p>Strategy: EI (naya constant) → UI (usi constant pe) → propositional rules → EG/UG. EI = hamesha naya naam; UG = sirf arbitrary object pe.</p>
          </div>
        </div>
      `
    },
    {
      title: '2.13 Optional Topics: Model, Uniqueness Quantifier ∃!, Tautology in FOL',
      lec: 'Optional Lectures',
      hinglish: `<span class="badge warn">OPTIONAL</span> Ye teen topics low-yield hain. Concepts upar ke sections mein aa chuke hain; yahan sirf naam aur ek-ek line ka clarity.`,
      html: `
        <div class="grid-2">
          <div class="mini-card">
            <h4>Interpretation &amp; Model <span class="badge warn">OPTIONAL</span></h4>
            <p><strong>Interpretation</strong> (2.9) = domain + predicates ka matlab + constants ka matlab. Jis interpretation mein formula α True ho, use α ka <strong>model</strong> kehte hain.</p>
            <ul>
              <li>α satisfiable ⇔ α ka kam se kam ek model hai.</li>
              <li>α valid ⇔ har interpretation α ka model hai.</li>
              <li>KB ⊨ α (entailment) ⇔ KB ka har model α ka bhi model hai.</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>Uniqueness quantifier ∃! <span class="badge warn">OPTIONAL</span></h4>
            <p><code>∃!x P(x)</code> = "exactly one x hai jismein P hai". Ye naya symbol nahi, shorthand hai (2.5 Pattern 9):</p>
            <p><span class="formula-pill">∃!x P(x) ≡ ∃x (P(x) ∧ ∀y (P(y) → y = x))</span></p>
            <p>Example D = {1, 2, 3}, P = "x is even": sirf 2 ⇒ ∃!x P(x) = T. P = "x is odd": 1 aur 3 ⇒ F.</p>
          </div>
        </div>
        <div class="mini-card">
          <h4>Tautology in FOL <span class="badge warn">OPTIONAL</span></h4>
          <p>Ek propositional tautology (jaise <code>A ∨ ¬A</code>, <code>A → A</code>) mein letters ki jagah koi bhi FOL formulas daal do, result FOL ka <strong>tautology</strong> kehlata hai, e.g. <code>∀x P(x) ∨ ¬∀x P(x)</code>. Har tautology valid hai. Par har valid formula tautology nahi: <code>∀x P(x) → ∃x P(x)</code> valid hai, par propositional shape <code>A → B</code> tautology nahi; iski validity quantifiers ke matlab (aur non-empty domain) se aati hai.</p>
        </div>
      `
    },
    {
      title: '2.14 Summary & Revision Sheet',
      lec: 'Revision',
      hinglish: `<strong>Exam se pehle 10 minute:</strong> Neeche saare rules ek jagah. Har rule ka "kyun" upar ke sections mein hai (section number bracket mein).`,
      html: `
        <div class="mini-card">
          <h4>English → FOL patterns (2.5)</h4>
          <div class="table-wrap"><table>
            <thead><tr><th>English</th><th>FOL</th><th>Yaad rakho</th></tr></thead>
            <tbody>
              <tr><td>All / Every / Each A is B</td><td><span class="formula-pill">∀x (A(x) → B(x))</span></td><td>∀ ke saath →</td></tr>
              <tr><td>Some A is B / Some A is not B</td><td><span class="formula-pill">∃x (A(x) ∧ B(x))</span> / <span class="formula-pill">∃x (A(x) ∧ ¬B(x))</span></td><td>∃ ke saath ∧</td></tr>
              <tr><td>No A is B</td><td><span class="formula-pill">∀x (A(x) → ¬B(x))</span> ≡ <span class="formula-pill">¬∃x (A(x) ∧ B(x))</span></td><td>Contrapositive bhi chalega</td></tr>
              <tr><td>Not every A is B</td><td><span class="formula-pill">∃x (A(x) ∧ ¬B(x))</span></td><td>"No A is B" se alag</td></tr>
              <tr><td>Only A are B</td><td><span class="formula-pill">∀x (B(x) → A(x))</span></td><td>Arrow ulta</td></tr>
              <tr><td>Every A who is B is C</td><td><span class="formula-pill">∀x ((A(x) ∧ B(x)) → C(x))</span></td><td>Guard mein ∧</td></tr>
              <tr><td>All A except E are B</td><td><span class="formula-pill">∀x ((A(x) ∧ ¬E(x)) → B(x)) ∧ ∀x ((A(x) ∧ E(x)) → ¬B(x))</span></td><td>Do hisse (2024 Q.54)</td></tr>
              <tr><td>At least two A</td><td><span class="formula-pill">∃x ∃y (x ≠ y ∧ A(x) ∧ A(y))</span></td><td>x ≠ y zaroori</td></tr>
              <tr><td>At most one A</td><td><span class="formula-pill">∀x ∀y ((A(x) ∧ A(y)) → x = y)</span></td><td>Zero pe bhi T</td></tr>
              <tr><td>Exactly one A</td><td><span class="formula-pill">∃x (A(x) ∧ ∀y (A(y) → y = x))</span></td><td>At least + at most</td></tr>
              <tr><td>Everyone likes someone / Someone is liked by everyone</td><td><span class="formula-pill">∀x ∃y L(x, y)</span> / <span class="formula-pill">∃y ∀x L(x, y)</span></td><td>Order matters</td></tr>
              <tr><td>Nobody likes everyone</td><td><span class="formula-pill">¬∃x ∀y L(x, y)</span> ≡ <span class="formula-pill">∀x ∃y ¬L(x, y)</span></td><td>Negation push</td></tr>
            </tbody>
          </table></div>
        </div>

        <div class="mini-card">
          <h4>Laws and status (2.4, 2.7–2.11)</h4>
          <div class="table-wrap"><table>
            <thead><tr><th>Rule / Formula</th><th>Status</th><th>Note</th></tr></thead>
            <tbody>
              <tr><td><span class="formula-pill">¬∀x P(x) ≡ ∃x ¬P(x)</span> &nbsp; <span class="formula-pill">¬∃x P(x) ≡ ∀x ¬P(x)</span></td><td class="t-true">≡</td><td>De Morgan for quantifiers (2.8)</td></tr>
              <tr><td><span class="formula-pill">∀x P(x) ≡ ¬∃x ¬P(x)</span></td><td class="t-true">≡</td><td>2026 Q.14 (B)</td></tr>
              <tr><td><span class="formula-pill">∀x (P ∧ Q) ≡ ∀x P ∧ ∀x Q</span></td><td class="t-true">≡</td><td>Same-same (2.10)</td></tr>
              <tr><td><span class="formula-pill">∃x (P ∨ Q) ≡ ∃x P ∨ ∃x Q</span></td><td class="t-true">≡</td><td>Same-same (2.10)</td></tr>
              <tr><td><span class="formula-pill">∀x P ∨ ∀x Q → ∀x (P ∨ Q)</span></td><td class="t-true">Valid (ulta nahi)</td><td>Even/Odd counter for ulta</td></tr>
              <tr><td><span class="formula-pill">∃x (P ∧ Q) → ∃x P ∧ ∃x Q</span></td><td class="t-true">Valid (ulta nahi)</td><td>Even/Odd counter for ulta</td></tr>
              <tr><td><span class="formula-pill">∀x P(x) → ∃x P(x)</span></td><td class="t-true">Valid</td><td>Non-empty domain (2026 Q.48 A)</td></tr>
              <tr><td><span class="formula-pill">∃x P(x) → ∀x P(x)</span>, <span class="formula-pill">∀x P(x) → ∃x ¬P(x)</span></td><td class="t-false">Invalid</td><td>2026 Q.48 B, D</td></tr>
              <tr><td><span class="formula-pill">∀x (A → B) → ∃x (A ∧ B)</span></td><td class="t-false">Invalid</td><td>Vacuous truth (2.4)</td></tr>
              <tr><td><span class="formula-pill">∀x (P → Q) → (∀x P → ∀x Q)</span></td><td class="t-true">Valid (ulta nahi)</td><td>2.9 #1, #2</td></tr>
              <tr><td><span class="formula-pill">∀x (P → Q) → (∃x P → ∃x Q)</span></td><td class="t-true">Valid</td><td>2.9 #3</td></tr>
              <tr><td><span class="formula-pill">∃y ∀x L(x, y) → ∀x ∃y L(x, y)</span></td><td class="t-true">Valid (ulta nahi)</td><td>Superstar argument (2.7)</td></tr>
              <tr><td><span class="formula-pill">∀x ∀y ≡ ∀y ∀x</span>, <span class="formula-pill">∃x ∃y ≡ ∃y ∃x</span></td><td class="t-true">≡</td><td>Mixed swap nahi</td></tr>
              <tr><td>Null: <span class="formula-pill">∀x (P(x) → Q) ≡ ∃x P(x) → Q</span> &nbsp; <span class="formula-pill">∃x (P(x) → Q) ≡ ∀x P(x) → Q</span></td><td class="t-true">≡</td><td>x not free in Q; left side flip (2.11)</td></tr>
              <tr><td>Null: <span class="formula-pill">∀x (Q → P(x)) ≡ Q → ∀x P(x)</span>, ∧ / ∨ wale bhi</td><td class="t-true">≡</td><td>No flip</td></tr>
            </tbody>
          </table></div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>Nested quantifier grid (2.7)</h4>
            <ul>
              <li>∀x∀y: saare cells T &nbsp;|&nbsp; ∃x∃y: koi cell T</li>
              <li>∀x∃y: har row mein T &nbsp;|&nbsp; ∃x∀y: ek row poori T</li>
              <li>∀y∃x: har column mein T &nbsp;|&nbsp; ∃y∀x: ek column poora T</li>
              <li>Chain: ∀x∀y → ∃y∀x → ∀x∃y → ∃x∃y</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>Free / bound (2.6)</h4>
            <ul>
              <li>Scope = quantifier ke baad wala bracket (ya agla predicate).</li>
              <li>Scope ke andar = bound (nearest quantifier); bahar = free.</li>
              <li>Closed (sentence) = koi free occurrence nahi.</li>
              <li>Rename bound variable sirf naye naam se (capture se bacho).</li>
            </ul>
          </div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>Validity checklist (2.9)</h4>
            <ul>
              <li>Invalid: D = {1, 2}, mixed values, LHS = T aur RHS = F banao.</li>
              <li>Valid: arbitrary interpretation, "LHS T ⇒ RHS T" argument.</li>
              <li>Valid ⇔ negation unsatisfiable.</li>
              <li>Domain hamesha non-empty.</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>Inference rules (2.12)</h4>
            <ul>
              <li>UI: ∀x P(x) ⊢ P(c), koi bhi c</li>
              <li>UG: P(c) ⊢ ∀x P(x), c arbitrary ho</li>
              <li>EI: ∃x P(x) ⊢ P(a), a naya ho</li>
              <li>EG: P(c) ⊢ ∃x P(x)</li>
              <li>Order: pehle EI, phir UI</li>
            </ul>
          </div>
        </div>
      `
    }
  ]
};
