export default {
  id: 'mod1',
  shortTitle: '1. Propositional Logic',
  title: 'Module 1: Propositional Logic (Complete L1–L37)',
  color: '#4f46e5',
  lectures: 'GO Classes L1–L37 • GATE DA Sec 7',
  pyqWeight: 'Marks: 2024 → 1 · 2025 → 1 · 2026 → 3',
  intuition: `Propositional Logic computers ki "True / False" bhasha hai. Har statement ya toh 100% True (T) hoga ya 100% False (F) — koi beech ka "shayad" nahi! Is module mein hum bilkul zero se shuru karke seekhenge: statement ko symbols mein kaise likhein, uski truth value kaise nikaalein, aur kisi argument ko 100% pakka (valid) kaise prove karein.`,
  memoryTrick: `<em>(Revision ke liye — pehli baar padh rahe ho toh yeh card module khatam karke dekhna.)</em> "T → F = False" (implication ka sirf 1 False case!), "S → N" (Sufficient → Necessary), "Unless = OR (∨)", "p only if q = p → q". Precedence: ¬ > ∧ > ∨ > → > ↔, aur → right-associative.`,
  examApproach: `Truth table mein time waste mat karo! Pehle <strong>By-Case Method</strong> lagao: A → B ko False banane ke liye A = True, B = False try karo. Koi consistent assignment mil gaya toh woh counterexample hai (Tautology NAHI); har koshish contradiction pe atki toh 100% Tautology. Satisfiable check karna ho toh ulta: formula ko True banane ki koshish karo.`,
  labId: 'lab-truth-table',
  sections: [
    {
      title: '1.1 Mathematical Logic Ka Intro: Proposition, Truth Value, Atomic vs Compound & Connective',
      lec: 'Lectures 1–3',
      beginner: `<strong>🌱 Zero-to-Hero (Logic Kyun Chahiye?):</strong> English (ya Hindi) mein ek hi sentence ke kai matlab nikal sakte hain. "Main chai ya coffee lunga" — kya dono le sakte ho? Kisi ko pata nahi! Ek AI agent ko aise facts se <strong>pakka</strong> nateeja nikaalna hota hai, jaise "Agar alarm baja aur khidki tooti hai, toh chor aaya hai". Isliye hum ek <strong>exact bhasha</strong> banate hain jismein har statement ka ek hi matlab ho aur har statement ya toh True ho ya False. Isi bhasha ko <strong>Mathematical Logic</strong> kehte hain, aur uska sabse simple roop hai <strong>Propositional Logic</strong>. Iski sabse chhoti eent (building block) hai <strong>Proposition</strong>.`,
      hinglish: `<strong>Definition (simple words):</strong> <strong>Proposition</strong> ek aisa <em>declarative sentence</em> hai (jo kisi baat ka daawa/claim karta hai) jo ya toh <strong>True</strong> ho ya <strong>False</strong> — dono ek saath nahi, aur beech ka koi "shayad" nahi. Proposition ki yeh value (True ya False) uski <strong>Truth Value</strong> kehlaati hai. True ko <strong>T</strong> (ya 1) aur False ko <strong>F</strong> (ya 0) likhte hain.`,
      html: `
        <div class="grid-2">
          <div class="mini-card">
            <h4>📘 Pehle 3 Basic Terms</h4>
            <ul>
              <li><strong>Proposition:</strong> claim karne wala sentence jiski truth value exactly T ya F ho. Jaise "2 + 2 = 4".</li>
              <li><strong>Truth Value:</strong> proposition T hai ya F, wahi uski truth value hai. "2 + 2 = 4" ki truth value T hai.</li>
              <li><strong>Propositional Variable:</strong> chhota letter (p, q, r, s…) jo kisi proposition ki jagah likha jaata hai, jaise maths mein x kisi number ki jagah. Iski value T ya F ho sakti hai. Jaise p = "Aaj barish ho rahi hai".</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>🔑 Dhyan Do: "False" bhi Proposition Hai!</h4>
            <p>Proposition hone ke liye sentence ka <strong>sach hona zaroori nahi</strong>. Zaroori sirf itna hai ki uski truth value <strong>fixed</strong> ho. "Delhi MP mein hai" galat hai, par uski truth value fixed hai (F), isliye yeh proposition hai.</p>
            <p>Aur agar humein truth value <strong>pata nahi</strong> (jaise "Mars pe life hai"), tab bhi yeh proposition hai — kyunki sach mein ya toh hai ya nahi hai. Humari jaankari ki kami se proposition hona nahi badalta.</p>
          </div>
        </div>

        <div class="diagram-box">
          <svg viewBox="0 0 680 250" width="680" xmlns="http://www.w3.org/2000/svg">
            <defs><marker id="m1a" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#334155"/></marker></defs>
            <rect x="10" y="95" width="115" height="60" rx="10" fill="#f1f5f9" stroke="#334155" stroke-width="2"/>
            <text x="67" y="122" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">Koi bhi</text>
            <text x="67" y="140" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">Sentence</text>
            <line x1="125" y1="125" x2="158" y2="125" stroke="#334155" stroke-width="2" marker-end="url(#m1a)"/>
            <rect x="160" y="85" width="175" height="80" rx="10" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
            <text x="247" y="112" text-anchor="middle" font-size="12.5" font-weight="700" fill="#312e81">Q1: Kya yeh kuch claim</text>
            <text x="247" y="130" text-anchor="middle" font-size="12.5" font-weight="700" fill="#312e81">karta hai? (declarative)</text>
            <text x="247" y="150" text-anchor="middle" font-size="11" fill="#4338ca">question/command nahi</text>
            <line x1="335" y1="125" x2="368" y2="125" stroke="#334155" stroke-width="2" marker-end="url(#m1a)"/>
            <text x="351" y="117" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">Haan</text>
            <rect x="370" y="85" width="180" height="80" rx="10" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
            <text x="460" y="112" text-anchor="middle" font-size="12.5" font-weight="700" fill="#312e81">Q2: Truth value exactly</text>
            <text x="460" y="130" text-anchor="middle" font-size="12.5" font-weight="700" fill="#312e81">T ya F fixed hai?</text>
            <text x="460" y="150" text-anchor="middle" font-size="11" fill="#4338ca">unknown x nahi, paradox nahi</text>
            <line x1="550" y1="125" x2="573" y2="125" stroke="#334155" stroke-width="2" marker-end="url(#m1a)"/>
            <text x="561" y="117" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">Haan</text>
            <rect x="575" y="95" width="100" height="60" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
            <text x="625" y="122" text-anchor="middle" font-size="13" font-weight="800" fill="#065f46">Proposition</text>
            <text x="625" y="140" text-anchor="middle" font-size="12" fill="#047857">(T ya F)</text>
            <line x1="247" y1="165" x2="247" y2="193" stroke="#334155" stroke-width="2" marker-end="url(#m1a)"/>
            <text x="262" y="184" font-size="11" font-weight="700" fill="#dc2626">Nahi</text>
            <rect x="160" y="195" width="175" height="48" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>
            <text x="247" y="215" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">NAHI: question, command,</text>
            <text x="247" y="232" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">exclamation</text>
            <line x1="460" y1="165" x2="460" y2="193" stroke="#334155" stroke-width="2" marker-end="url(#m1a)"/>
            <text x="475" y="184" font-size="11" font-weight="700" fill="#dc2626">Nahi</text>
            <rect x="370" y="195" width="180" height="48" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>
            <text x="460" y="215" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">NAHI: open sentence,</text>
            <text x="460" y="232" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">paradox</text>
            <text x="340" y="40" text-anchor="middle" font-size="14" font-weight="800" fill="#334155">"Kya yeh Proposition hai?" — 2 sawaal poochho</text>
          </svg>
          <div class="diagram-caption">Kisi bhi sentence pe bas 2 sawaal:<ul class="point-list"><li>(1) kya yeh kuch claim karta hai?</li><li>(2) kya iski truth value exactly T ya F fixed hai?</li></ul>Dono ka jawab "Haan" ho tabhi proposition.</div>
        </div>

        <div class="walkthrough-card">
          <h4>📖 Teacher's Slow Walkthrough: 10 Sentences, Ek-Ek Karke Check Karo</h4>
          <div class="walkthrough-step">Har sentence pe upar wale dono sawaal lagao. Neeche table mein har ek ka <strong>kyun</strong> likha hai.</div>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>#</th><th>Sentence</th><th>Proposition?</th><th>Kyun?</th></tr></thead>
            <tbody>
              <tr><td>1</td><td>"2 + 2 = 4"</td><td class="t-true">Haan (T)</td><td>Claim hai, aur sach hai.</td></tr>
              <tr><td>2</td><td>"Delhi Madhya Pradesh mein hai"</td><td class="t-true">Haan (F)</td><td>Claim hai, galat hai — par truth value fixed (F) hai.</td></tr>
              <tr><td>3</td><td>"Mars pe life hai"</td><td class="t-true">Haan</td><td>Humein abhi pata nahi, par sach mein ya toh hai ya nahi. Value fixed hai, bas unknown hai.</td></tr>
              <tr><td>4</td><td>"Har even number (&gt; 2) do primes ka sum hai"</td><td class="t-true">Haan</td><td>Aaj tak koi prove nahi kar paaya (Goldbach), phir bhi yeh ya toh T hai ya F.</td></tr>
              <tr><td>5</td><td>"Tumhari GATE rank kya hai?"</td><td class="t-false">Nahi</td><td>Question hai, koi claim nahi karta. Q1 fail.</td></tr>
              <tr><td>6</td><td>"Darwaza band karo."</td><td class="t-false">Nahi</td><td>Command (hukm) hai. Command na sach hota hai na jhooth. Q1 fail.</td></tr>
              <tr><td>7</td><td>"Wah, kya match tha!"</td><td class="t-false">Nahi</td><td>Exclamation (bhaavna) hai. Q1 fail.</td></tr>
              <tr><td>8</td><td>"x + 2 = 5"</td><td class="t-false">Nahi</td><td><strong>Open sentence:</strong> x ki value di hi nahi. x = 3 pe T, x = 4 pe F. Value fixed nahi, Q2 fail. (x = 3 de do toh "3 + 2 = 5" proposition ban jaata hai. Aise sentences Module 2 — Predicate Logic — mein padhenge.)</td></tr>
              <tr><td>9</td><td>"Woh lamba hai"</td><td class="t-false">Nahi</td><td>"Woh" kaun? Pata hi nahi kiske baare mein baat ho rahi hai — yeh bhi open sentence jaisa hai. Q2 fail.</td></tr>
              <tr><td>10</td><td>"Yeh sentence jhootha hai."</td><td class="t-false">Nahi</td><td><strong>Paradox:</strong> maano T hai ⇒ jo yeh keh raha hai woh sach ⇒ yeh jhootha (F) hai. Maano F hai ⇒ "yeh jhootha hai" galat ⇒ yeh sach (T) hai. Dono taraf contradiction, koi fixed value nahi. Q2 fail.</td></tr>
            </tbody>
          </table>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>⚛️ Atomic Proposition</h4>
            <p>Woh proposition jise aur chhote propositions mein <strong>toda nahi ja sakta</strong>. Iske andar koi "aur", "ya", "nahi", "agar…toh" jaisa jodne wala shabd nahi hota.</p>
            <ul>
              <li>"Aaj Monday hai" → atomic</li>
              <li>"7 ek prime number hai" → atomic</li>
            </ul>
            <p>Atomic propositions ko hum ek letter dete hain: p, q, r…</p>
          </div>
          <div class="mini-card">
            <h4>🧱 Compound Proposition</h4>
            <p>Ek ya zyada atomic propositions ko <strong>jodne wale shabdon</strong> ("nahi", "aur", "ya", "agar…toh"…) se jodkar bana proposition.</p>
            <ul>
              <li>"Aaj Monday hai <strong>aur</strong> barish ho rahi hai" → do atomic (p, q) + "aur"</li>
              <li>"Aaj Monday <strong>nahi</strong> hai" → ek atomic (p) + "nahi"</li>
            </ul>
            <p>Compound ki truth value uske atomic hisson ki truth values se nikalti hai.</p>
          </div>
        </div>

        <div class="walkthrough-card">
          <h4>📖 Worked Example: Compound Sentence ko Todna</h4>
          <div class="walkthrough-step"><strong>Sentence:</strong> "Ram tall hai aur Shyam tall nahi hai."</div>
          <div class="walkthrough-step"><strong>Step 1 — Atomic hisse dhoondo:</strong> "Ram tall hai" = <code>p</code>, "Shyam tall hai" = <code>q</code>. (Dhyan do: atomic hamesha <em>positive</em> roop mein likhte hain; "nahi" alag se lagega.)</div>
          <div class="walkthrough-step"><strong>Step 2 — Jodne wale shabd dhoondo:</strong> "aur" (do hisson ko jodta hai) aur "nahi" (q ko ulta karta hai).</div>
          <div class="walkthrough-step"><strong>Step 3 — Symbols mein:</strong> "p aur (q nahi)" = <code>p ∧ ¬q</code>. Yahan ∧ = "aur", ¬ = "nahi" (yeh symbols neeche table mein aur agle section mein detail mein).</div>
          <div class="walkthrough-step"><strong>Trap wala example:</strong> "Ram aur Shyam bhai hain." Yeh "Ram bhai hai" aur "Shyam bhai hai" mein nahi tootta — "bhai hona" do logon ke beech ka <em>rishta</em> hai. Isliye yeh poora sentence ek <strong>atomic</strong> proposition hai, bhale "aur" shabd dikh raha ho.</div>
        </div>

        <div class="mini-card">
          <h4>🔗 Connective Kya Hai?</h4>
          <p><strong>Connective</strong> (ya logical operator) woh symbol hai jo ek ya do propositions ko lekar ek naya proposition banata hai. Sabse important baat: naye proposition ki truth value <strong>sirf</strong> hisson ki truth values se tay hoti hai — sentence ka matlab ya topic koi farak nahi daalta.</p>
          <ul>
            <li><strong>Unary connective:</strong> sirf <em>ek</em> proposition pe lagta hai. Sirf ek hai: NOT (¬).</li>
            <li><strong>Binary connective:</strong> <em>do</em> propositions ko jodta hai. Jaise AND (∧), OR (∨).</li>
          </ul>
          <p>Is module mein yeh 8 connectives aayenge. Abhi sirf naam aur symbol dekh lo; har ek ka poora rule apne section mein, ek-ek karke:</p>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Symbol</th><th>Naam</th><th>Kaise padhein</th><th>Kahan seekhenge</th></tr></thead>
            <tbody>
              <tr><td><code>¬p</code></td><td>NOT (Negation)</td><td>"not p" / "p nahi"</td><td>1.2</td></tr>
              <tr><td><code>p ∧ q</code></td><td>AND (Conjunction)</td><td>"p and q"</td><td>1.2</td></tr>
              <tr><td><code>p ∨ q</code></td><td>OR (Disjunction)</td><td>"p or q"</td><td>1.2</td></tr>
              <tr><td><code>p ⊕ q</code></td><td>XOR (Exclusive OR)</td><td>"p xor q"</td><td>1.2</td></tr>
              <tr><td><code>p ↑ q</code></td><td>NAND</td><td>"p nand q"</td><td>1.2</td></tr>
              <tr><td><code>p ↓ q</code></td><td>NOR</td><td>"p nor q"</td><td>1.2</td></tr>
              <tr><td><code>p → q</code></td><td>Implication (Conditional)</td><td>"if p then q"</td><td>1.3</td></tr>
              <tr><td><code>p ↔ q</code></td><td>Bi-implication (Biconditional)</td><td>"p if and only if q"</td><td>1.4</td></tr>
            </tbody>
          </table>
        </div>
        <p style="margin:8px 0;"><strong>Notation note:</strong> GATE DA papers mein implication ko <code>⇒</code> ya <code>⟹</code> se, aur bi-implication ko <code>⇔</code> se bhi likhte hain. Matlab bilkul same: <code>⇒</code> = <code>→</code>, <code>⇔</code> = <code>↔</code>. (In notes ke normal text mein "⇒" ko "isliye / toh" ke matlab mein bhi likha hai, jaise "p = T ⇒ q = T". Formula ke andar woh hamesha → hi hai.)</p>

        <div class="mini-card">
          <h4>⚠️ Common Mistakes</h4>
          <ul>
            <li>"Galat statement proposition nahi hota" — <strong>galat soch</strong>. False bhi ek truth value hai.</li>
            <li>"Jiska jawab pata nahi woh proposition nahi" — <strong>galat</strong>. Value fixed honi chahiye, pata hona zaroori nahi.</li>
            <li>Open sentence ("x &gt; 5") ko proposition maan lena — jab tak x ki value na mile, yeh proposition nahi.</li>
            <li>"aur" dikha toh compound maan lena — "Ram aur Shyam bhai hain" atomic hai.</li>
          </ul>
        </div>

        <div class="walkthrough-card">
          <h4>🎯 GATE-Style Practice (Solved)</h4>
          <div class="walkthrough-step"><strong>Q.</strong> Inmein se kaun-kaun proposition hain? (A) "Kripya shant rahiye." (B) "1 + 1 = 3" (C) "x² ≥ 0, jahan x = 5" (D) "y + 1 = 7"</div>
          <div class="walkthrough-step"><strong>Solution:</strong> (A) Request/command hai → nahi. (B) Claim hai, value F fixed → <strong>haan</strong>. (C) x = 5 diya hai, toh "25 ≥ 0" → value T fixed → <strong>haan</strong>. (D) y unknown → open sentence → nahi. <strong>Answer: (B), (C).</strong></div>
        </div>
        <p style="margin:8px 0;"><strong>🧠 One-line takeaway:</strong> Proposition = claim + exactly ek fixed truth value (T ya F); atomic ko connectives se jodkar compound bante hain.</p>
      `,
      trap: `"Delhi is in MP" proposition <strong>hai</strong> (value F). "x + 2 = 5" proposition <strong>nahi</strong> hai (x unknown). Galat hona ≠ proposition na hona!`
    },
    {
      title: '1.2 Basic Connectives: NOT, AND, OR, XOR, NAND, NOR (Ek-Ek Karke)',
      lec: 'Lectures 4–8',
      beginner: `<strong>🌱 Zero-to-Hero (Truth Table Kya Hai?):</strong> Compound proposition ki truth value nikaalne ke liye har connective ka ek <strong>rule</strong> chahiye: "agar p aisa ho aur q waisa, toh answer kya?". Yeh rule hum ek table mein likhte hain jismein inputs ke <strong>saare possible combinations</strong> ki rows hoti hain aur har row mein output. Isi table ko <strong>Truth Table</strong> kehte hain. Ek variable ke 2 combinations (T, F) hote hain; do variables ke 2 × 2 = 4.`,
      hinglish: `<strong>Standard row order (hamesha yahi use karenge):</strong> 2 variables ke liye rows ka order (p, q) = (T,T), (T,F), (F,T), (F,F). Pehle p = T wali do rows, phir p = F wali do rows; q har row mein T, F, T, F badalta hai. Sab log yahi order use karte hain, isliye columns compare karna aasaan hota hai.`,
      html: `
        <div class="walkthrough-card">
          <h4>📖 Teacher's Slow Walkthrough: Har Connective Ki Value Kaise Nikalti Hai? (Ek-Ek Karke)</h4>
          <div class="walkthrough-step"><strong>Setup:</strong> 2 variables (p, q) hain aur har ek T ya F ho sakta hai ⇒ total <strong>2 × 2 = 4 combinations</strong>: (T,T), (T,F), (F,T), (F,F). Har connective ek <em>rule</em> hai jo in 4 inputs ko dekhkar output deta hai. Neeche har rule ko real-life example ke saath row-by-row dekhte hain. Last mein sab ek <strong>Summary Table</strong> mein milenge.</div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>1️⃣ ¬p (NOT): "Ulta kar do"</h4>
            <p><strong>Example:</strong> p = "Aaj barish ho rahi hai". ¬p = "Aaj barish NAHI ho rahi".<br/>
            Agar p sach hai toh ¬p jhooth, aur ulta. NOT ko sirf <strong>ek</strong> variable chahiye, q se koi lena-dena nahi.</p>
            <div class="table-wrap"><table>
              <thead><tr><th>p</th><th>¬p</th><th>Kyun?</th></tr></thead>
              <tbody>
                <tr><td>T</td><td class="t-false">F</td><td>Barish ho rahi hai ⇒ "nahi ho rahi" jhooth</td></tr>
                <tr><td>F</td><td class="t-true">T</td><td>Barish nahi ho rahi ⇒ "nahi ho rahi" sach</td></tr>
              </tbody>
            </table></div>
            <p>⚠️ Summary table mein ¬p ka column <strong>F, F, T, T</strong> hai kyunki pehli 2 rows mein p = T aur last 2 mein p = F hai. q ko ignore karo.</p>
            <p>🎯 <strong>Rule:</strong> ¬p hamesha p ka <strong>ulta</strong>. Do baar ulta karo toh wapas p (¬¬p ki value = p ki value).</p>
          </div>

          <div class="mini-card">
            <h4>2️⃣ p ∧ q (AND): "Dono chahiye"</h4>
            <p><strong>Example:</strong> "Exam pass hoga agar Theory pass (p) <strong>AND</strong> Practical pass (q)". Ek bhi fail hua toh poora fail.</p>
            <div class="table-wrap"><table>
              <thead><tr><th>p</th><th>q</th><th>p ∧ q</th><th>Kyun?</th></tr></thead>
              <tbody>
                <tr><td>T</td><td>T</td><td class="t-true">T</td><td>Dono pass ⇒ Exam pass</td></tr>
                <tr><td>T</td><td>F</td><td class="t-false">F</td><td>Practical fail ⇒ Exam fail</td></tr>
                <tr><td>F</td><td>T</td><td class="t-false">F</td><td>Theory fail ⇒ Exam fail</td></tr>
                <tr><td>F</td><td>F</td><td class="t-false">F</td><td>Dono fail ⇒ Exam fail</td></tr>
              </tbody>
            </table></div>
            <p>🎯 <strong>Rule:</strong> TRUE sirf tab jab <strong>dono T</strong> (1 baar T). Binary mein yeh multiplication hai: 1·1 = 1, baaki sab 0.</p>
          </div>

          <div class="mini-card">
            <h4>3️⃣ p ∨ q (OR): "Kam se kam ek"</h4>
            <p><strong>Example:</strong> "Entry milegi agar ID Card (p) <strong>OR</strong> Admit Card (q) ho". Dono ho toh bhi entry milegi (yeh <em>Inclusive</em> OR hai).</p>
            <div class="table-wrap"><table>
              <thead><tr><th>p</th><th>q</th><th>p ∨ q</th><th>Kyun?</th></tr></thead>
              <tbody>
                <tr><td>T</td><td>T</td><td class="t-true">T</td><td>Dono hain ⇒ Entry ✅ (dono hona problem nahi)</td></tr>
                <tr><td>T</td><td>F</td><td class="t-true">T</td><td>ID Card hai ⇒ Entry ✅</td></tr>
                <tr><td>F</td><td>T</td><td class="t-true">T</td><td>Admit Card hai ⇒ Entry ✅</td></tr>
                <tr><td>F</td><td>F</td><td class="t-false">F</td><td>Kuch nahi hai ⇒ Entry ❌</td></tr>
              </tbody>
            </table></div>
            <p>🎯 <strong>Rule:</strong> FALSE sirf tab jab <strong>dono F</strong> (3 baar T). AND ka bilkul ulta pattern.</p>
          </div>

          <div class="mini-card">
            <h4>4️⃣ p ⊕ q (XOR): "Exactly ek, dono nahi"</h4>
            <p><strong>Example:</strong> "Combo mein Coke (p) <strong>ya</strong> Pepsi (q) milegi, dono nahi". Yeh <em>Exclusive</em> OR hai: dono maang liye toh rule toota.</p>
            <div class="table-wrap"><table>
              <thead><tr><th>p</th><th>q</th><th>p ⊕ q</th><th>Kyun?</th></tr></thead>
              <tbody>
                <tr><td>T</td><td>T</td><td class="t-false">F</td><td>Dono le liye ⇒ rule toota</td></tr>
                <tr><td>T</td><td>F</td><td class="t-true">T</td><td>Sirf Coke ⇒ sahi</td></tr>
                <tr><td>F</td><td>T</td><td class="t-true">T</td><td>Sirf Pepsi ⇒ sahi</td></tr>
                <tr><td>F</td><td>F</td><td class="t-false">F</td><td>Kuch nahi liya ⇒ "ek" wali condition fail</td></tr>
              </tbody>
            </table></div>
            <p>🎯 <strong>Rule:</strong> TRUE jab p aur q <strong>alag-alag</strong> hon. Binary addition bina carry ke: 1+1 = 0, 1+0 = 1.</p>
            <p>🔍 <strong>OR se farak sirf pehli row mein:</strong> OR ka column T, T, T, F hai aur XOR ka F, T, T, F. Dono T hon toh OR = T par XOR = F.</p>
          </div>

          <div class="mini-card">
            <h4>5️⃣ p ↑ q (NAND): "NOT of AND"</h4>
            <p><strong>Kaise nikaalein:</strong> Naam mein hi recipe hai: <strong>N</strong>ot + <strong>AND</strong>. Do steps:</p>
            <ul>
              <li><strong>Step 1:</strong> pehle p ∧ q ka column nikaalo (AND card se).</li>
              <li><strong>Step 2:</strong> us column ki har value ulta kar do (NOT).</li>
            </ul>
            <div class="table-wrap"><table>
              <thead><tr><th>p</th><th>q</th><th>Step 1: p ∧ q</th><th>Step 2: p ↑ q</th></tr></thead>
              <tbody>
                <tr><td>T</td><td>T</td><td class="t-true">T</td><td class="t-false">F</td></tr>
                <tr><td>T</td><td>F</td><td class="t-false">F</td><td class="t-true">T</td></tr>
                <tr><td>F</td><td>T</td><td class="t-false">F</td><td class="t-true">T</td></tr>
                <tr><td>F</td><td>F</td><td class="t-false">F</td><td class="t-true">T</td></tr>
              </tbody>
            </table></div>
            <p>🎯 <strong>Rule:</strong> FALSE sirf tab jab <strong>dono T</strong>. Matlab "dono ek saath True nahi ho sakte".</p>
          </div>

          <div class="mini-card">
            <h4>6️⃣ p ↓ q (NOR): "NOT of OR"</h4>
            <p><strong>Kaise nikaalein:</strong> <strong>N</strong>ot + <strong>OR</strong>. Do steps:</p>
            <ul>
              <li><strong>Step 1:</strong> pehle p ∨ q ka column nikaalo (OR card se).</li>
              <li><strong>Step 2:</strong> us column ki har value ulta kar do (NOT).</li>
            </ul>
            <div class="table-wrap"><table>
              <thead><tr><th>p</th><th>q</th><th>Step 1: p ∨ q</th><th>Step 2: p ↓ q</th></tr></thead>
              <tbody>
                <tr><td>T</td><td>T</td><td class="t-true">T</td><td class="t-false">F</td></tr>
                <tr><td>T</td><td>F</td><td class="t-true">T</td><td class="t-false">F</td></tr>
                <tr><td>F</td><td>T</td><td class="t-true">T</td><td class="t-false">F</td></tr>
                <tr><td>F</td><td>F</td><td class="t-false">F</td><td class="t-true">T</td></tr>
              </tbody>
            </table></div>
            <p>🎯 <strong>Rule:</strong> TRUE sirf tab jab <strong>dono F</strong>. Matlab "na p, na q" (neither p nor q).</p>
          </div>
        </div>

        <div class="walkthrough-card">
          <h4>📋 Summary Table: Yeh 6 Connectives Ek Saath</h4>
          <div class="walkthrough-step">Upar wale saare columns ek jagah. <strong>Jaldi yaad rakhne ka tareeka:</strong> har column mein kitni baar T aata hai, woh gino:<br/>
          • <strong>1 baar T:</strong> AND (sirf T,T pe) aur NOR (sirf F,F pe)<br/>
          • <strong>2 baar T:</strong> ¬p aur XOR (jab p, q alag-alag)<br/>
          • <strong>3 baar T (sirf ek F):</strong> OR (F sirf F,F pe) aur NAND (F sirf T,T pe)<br/>
          Jodiyan jinke columns har row mein ulte hain: <strong>AND ⟷ NAND</strong>, <strong>OR ⟷ NOR</strong>. (Implication aur Bi-implication jodkar poori 8-connective table section 1.12 mein milegi.)</div>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>p</th><th>q</th><th>¬p</th><th>p ∧ q</th><th>p ∨ q</th><th>p ⊕ q</th><th>p ↑ q</th><th>p ↓ q</th></tr></thead>
            <tbody>
              <tr><td>T</td><td>T</td><td class="t-false">F</td><td class="t-true">T</td><td class="t-true">T</td><td class="t-false">F</td><td class="t-false">F</td><td class="t-false">F</td></tr>
              <tr><td>T</td><td>F</td><td class="t-false">F</td><td class="t-false">F</td><td class="t-true">T</td><td class="t-true">T</td><td class="t-true">T</td><td class="t-false">F</td></tr>
              <tr><td>F</td><td>T</td><td class="t-true">T</td><td class="t-false">F</td><td class="t-true">T</td><td class="t-true">T</td><td class="t-true">T</td><td class="t-false">F</td></tr>
              <tr><td>F</td><td>F</td><td class="t-true">T</td><td class="t-false">F</td><td class="t-false">F</td><td class="t-false">F</td><td class="t-true">T</td><td class="t-true">T</td></tr>
            </tbody>
          </table>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>🔄 Commutative Kya Hota Hai?</h4>
            <p>Ek binary connective (maano ∘) <strong>commutative</strong> hai agar p aur q ki <em>jagah badalne</em> se answer na badle: <code>p ∘ q</code> aur <code>q ∘ p</code> ki value <strong>har row mein same</strong>.</p>
            <p>Kaise check karein? Truth table mein (T,F) row aur (F,T) row ka output same hona chahiye (T,T aur F,F mein swap karne se kuch badalta hi nahi).</p>
            <p>AND, OR, XOR, NAND, NOR — sab ki (T,F) aur (F,T) rows ka output same hai ⇒ <strong>sab commutative</strong>.</p>
          </div>
          <div class="mini-card">
            <h4>🧩 Associative Kya Hota Hai?</h4>
            <p>Connective ∘ <strong>associative</strong> hai agar teen variables pe <em>bracket ki jagah badalne</em> se answer na badle: <code>(p ∘ q) ∘ r</code> aur <code>p ∘ (q ∘ r)</code> ki value <strong>har row mein same</strong>.</p>
            <ul>
              <li><strong>AND, OR, XOR:</strong> associative ✅. Isliye <code>p ∧ q ∧ r</code> bina bracket ke likh sakte ho (T sirf jab teeno T). <code>p ⊕ q ⊕ r</code> = T jab odd number of variables T hon.</li>
              <li><strong>NAND, NOR:</strong> associative <strong>NAHI</strong> ❌ — neeche proof.</li>
            </ul>
          </div>
        </div>

        <div class="walkthrough-card">
          <h4>📖 Worked Counter-Example: NAND Associative Kyun Nahi?</h4>
          <div class="walkthrough-step"><strong>Idea:</strong> "Associative nahi" prove karne ke liye bas <strong>ek row</strong> chahiye jismein dono groupings alag answer dein. Is ek row ko <strong>counter-example</strong> kehte hain.</div>
          <div class="walkthrough-step"><strong>Try karo p = T, q = T, r = F.</strong><br/>
          • Left grouping <code>(p ↑ q) ↑ r</code>: pehle bracket, <code>T ↑ T = F</code> (NAND sirf dono T pe F). Phir <code>F ↑ F = T</code>. ⇒ <strong>T</strong><br/>
          • Right grouping <code>p ↑ (q ↑ r)</code>: pehle bracket, <code>T ↑ F = T</code>. Phir <code>T ↑ T = F</code>. ⇒ <strong>F</strong></div>
          <div class="walkthrough-step"><strong>Nateeja:</strong> Ek hi input pe ek grouping T aur doosri F deti hai ⇒ NAND <strong>associative nahi</strong>. Isliye <code>p ↑ q ↑ r</code> bina bracket ke likhna <em>ambiguous</em> (do matlab wala) hai.</div>
          <div class="walkthrough-step"><strong>NOR ke liye (p = F, q = F, r = T):</strong><br/>
          • <code>(p ↓ q) ↓ r</code>: <code>F ↓ F = T</code>, phir <code>T ↓ T = F</code> ⇒ <strong>F</strong><br/>
          • <code>p ↓ (q ↓ r)</code>: <code>F ↓ T = F</code>, phir <code>F ↓ F = T</code> ⇒ <strong>T</strong><br/>
          Alag answer ⇒ NOR bhi <strong>associative nahi</strong>.</div>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>p</th><th>q</th><th>r</th><th>p ↑ q</th><th>(p ↑ q) ↑ r</th><th>q ↑ r</th><th>p ↑ (q ↑ r)</th><th>Same?</th></tr></thead>
            <tbody>
              <tr><td>T</td><td>T</td><td>T</td><td class="t-false">F</td><td class="t-true">T</td><td class="t-false">F</td><td class="t-true">T</td><td>✅</td></tr>
              <tr><td>T</td><td>T</td><td>F</td><td class="t-false">F</td><td class="t-true">T</td><td class="t-true">T</td><td class="t-false">F</td><td>❌</td></tr>
              <tr><td>T</td><td>F</td><td>T</td><td class="t-true">T</td><td class="t-false">F</td><td class="t-true">T</td><td class="t-false">F</td><td>✅</td></tr>
              <tr><td>T</td><td>F</td><td>F</td><td class="t-true">T</td><td class="t-true">T</td><td class="t-true">T</td><td class="t-false">F</td><td>❌</td></tr>
              <tr><td>F</td><td>T</td><td>T</td><td class="t-true">T</td><td class="t-false">F</td><td class="t-false">F</td><td class="t-true">T</td><td>❌</td></tr>
              <tr><td>F</td><td>T</td><td>F</td><td class="t-true">T</td><td class="t-true">T</td><td class="t-true">T</td><td class="t-true">T</td><td>✅</td></tr>
              <tr><td>F</td><td>F</td><td>T</td><td class="t-true">T</td><td class="t-false">F</td><td class="t-true">T</td><td class="t-true">T</td><td>❌</td></tr>
              <tr><td>F</td><td>F</td><td>F</td><td class="t-true">T</td><td class="t-true">T</td><td class="t-true">T</td><td class="t-true">T</td><td>✅</td></tr>
            </tbody>
          </table>
        </div>
        <p style="margin:8px 0;">3 variables ke liye 2 × 2 × 2 = 8 rows hoti hain (p ke 4 T phir 4 F; q do-do mein; r har row mein badalta hai). NAND ki 8 mein se 4 rows mein dono groupings alag hain — ek hi kaafi tha.</p>

        <div class="mini-card">
          <h4>⚠️ Common Mistakes</h4>
          <ul>
            <li><strong>Logic ka OR inclusive hai:</strong> dono T hon toh bhi T. Rozmarra ki "ya" (Coke ya Pepsi) aksar exclusive hoti hai — use XOR (⊕) tabhi jab sentence mein "dono nahi" (but not both) ka matlab ho.</li>
            <li><strong>NAND ≠ "dono NOT":</strong> <code>¬p ∧ ¬q</code> ka column (F, F, F, T) hai — yeh NOR ka column hai, NAND ka nahi! NAND ka column (F, T, T, T) hai.</li>
            <li><strong>NOT sirf apne turant baad wale pe lagta hai:</strong> <code>¬p ∧ q</code> ka matlab "(¬p) aur q" hai, "¬(p ∧ q)" nahi. (Precedence section 1.5 mein.)</li>
            <li>NAND/NOR ko associative maan lena — ek counter-example se galat sabit hota hai.</li>
          </ul>
        </div>

        <div class="walkthrough-card">
          <h4>🎯 GATE-Style Practice (Solved)</h4>
          <div class="walkthrough-step"><strong>Q1 (MSQ).</strong> Kaun-se binary connectives commutative <em>aur</em> associative dono hain? (A) ∧ (B) ⊕ (C) ↑ (D) ↓<br/>
          <strong>Solution:</strong> Chaaron commutative hain. Associative sirf ∧ aur ⊕ (NAND, NOR ke counter-examples upar). <strong>Answer: (A), (B).</strong></div>
          <div class="walkthrough-step"><strong>Q2.</strong> <code>((T ↑ F) ↓ F) ⊕ T</code> ki value?<br/>
          <strong>Solution:</strong> Andar se bahar: <code>T ↑ F = T</code> (NAND F sirf dono T pe) → <code>T ↓ F = F</code> (NOR T sirf dono F pe) → <code>F ⊕ T = T</code> (alag-alag). <strong>Answer: T.</strong></div>
        </div>
        <p style="margin:8px 0;"><strong>🧠 One-line takeaway:</strong> Har connective ek 4-row rule hai — AND "dono", OR "kam se kam ek", XOR "exactly ek", NAND/NOR inke ulte; NAND/NOR commutative hain par associative nahi.</p>
      `,
      trap: `NAND (↑) aur NOR (↓) <strong>commutative hain par associative NAHI</strong>. Counter-example: p=T, q=T, r=F pe <code>(p↑q)↑r = T</code> par <code>p↑(q↑r) = F</code>.`
    },
    {
      title: '1.3 Implication (p → q): Promise, Vacuous Truth, Necessary/Sufficient & Saare English Translations',
      lec: 'Lectures 9–13',
      beginner: `<strong>🌱 Zero-to-Hero (p → q Kyun Confusing Lagta Hai?):</strong> Reasoning ke zyaadatar rules "<strong>agar … toh …</strong>" wale hote hain: "Agar barish hui toh match cancel", "Agar GATE crack kiya toh IIT". Inhe likhne ke liye connective hai <strong>Implication (→)</strong>. Isko ek <strong>Promise (Vaada)</strong> samjho! Papa ne vaada kiya: <em>"Agar tum GATE crack karoge (p), toh main tumhe iPhone dunga (q)."</em> Papa ka vaada kab TOOTEGA (False)? Sirf tab jab tumne GATE crack kiya (p=T) aur iPhone NAHI mila (q=F)! Agar tumne GATE crack nahi kiya (p=F), toh chahe Papa iPhone dein ya na dein, unka vaada toota nahi (True)!`,
      hinglish: `<strong>Definition:</strong> <code>p → q</code> padhte hain "if p then q" ya "p implies q". Pehle hisse <strong>p</strong> ko <strong>hypothesis / antecedent / premise</strong> (shart) kehte hain, doosre hisse <strong>q</strong> ko <strong>conclusion / consequent</strong> (nateeja). <strong>Rule:</strong> <code>p → q</code> sirf ek case mein False hai — jab p = T aur q = F. Baaki teeno cases mein True.`,
      html: `
        <div class="grid-2">
          <div class="mini-card">
            <h4>7️⃣ p → q (IMPLICATION): "Vaada (Promise)"</h4>
            <p><strong>Example:</strong> Papa: "Agar 90% laoge (p), toh laptop milega (q)". Sawaal: Papa ne vaada <strong>toda</strong> ya nahi?</p>
            <div class="table-wrap"><table>
              <thead><tr><th>p</th><th>q</th><th>p → q</th><th>Kyun?</th></tr></thead>
              <tbody>
                <tr><td>T</td><td>T</td><td class="t-true">T</td><td>90% laye, laptop mila ⇒ vaada nibhaya</td></tr>
                <tr><td>T</td><td>F</td><td class="t-false">F</td><td>90% laye, laptop NAHI mila ⇒ <strong>Dhokha!</strong></td></tr>
                <tr><td>F</td><td>T</td><td class="t-true">T</td><td>90% nahi laye, phir bhi laptop mila ⇒ vaada toota nahi (bonus!)</td></tr>
                <tr><td>F</td><td>F</td><td class="t-true">T</td><td>90% nahi laye, laptop nahi mila ⇒ vaada toota nahi</td></tr>
              </tbody>
            </table></div>
            <p>🎯 <strong>Rule:</strong> FALSE sirf <strong>T → F</strong> mein. p = F ho toh hamesha True (<em>Vacuous Truth</em>: shart hi poori nahi hui, toh vaada tootne ka sawaal hi nahi).</p>
          </div>
          <div class="mini-card">
            <h4>🤔 "F → kuch bhi = T" Kyun? (3 Tareeke Se Samjho)</h4>
            <ul>
              <li><strong>1. Promise:</strong> vaada sirf tab toot sakta hai jab shart poori ho. 90% aaye hi nahi, toh Papa ne kuch bhi kiya, vaada nahi toota.</li>
              <li><strong>2. Maths ka rule:</strong> "Agar n, 4 se divisible hai (p), toh n even hai (q)". Yeh rule <em>har</em> n ke liye sach maana jaata hai. n = 8: T → T. n = 6: F → T. n = 3: F → F. Agar F → T ya F → F ko False maante, toh yeh bilkul sahi rule n = 6 aur n = 3 pe "galat" ho jaata — jo bakwaas hai. Isliye dono True.</li>
              <li><strong>3. Vacuous Truth (khaali sach):</strong> "Is class ke jo students Mars pe paida hue, woh sab toppers hain." Aisa koi student hai hi nahi, toh claim ko galat sabit karne wala ek bhi example nahi milta ⇒ claim True. Rule ko sirf woh case tod sakta hai jismein shart poori ho aur nateeja na aaye.</li>
            </ul>
          </div>
        </div>

        <div class="walkthrough-card">
          <h4>📖 Teacher's Slow Walkthrough: p → q ke Important Points</h4>
          <div class="walkthrough-step"><strong>Point 1 — Sirf ek False row:</strong> p → q False hai <em>sirf</em> jab p = T aur q = F. Toh "p → q False hai" bolna aur "p True hai AND q False hai" bolna ek hi baat hai. By-case method (section 1.6) ki poori jaan yahi point hai.</div>
          <div class="walkthrough-step"><strong>Point 2 — Cause-effect zaroori nahi:</strong> "Agar 2 + 2 = 4, toh Delhi India mein hai" = T → T = <strong>True</strong>. Dono baaton ka koi lena-dena nahi, phir bhi True. Logic sirf truth values dekhta hai, matlab ka connection nahi.</div>
          <div class="walkthrough-step"><strong>Point 3 — Direction matter karti hai (commutative NAHI):</strong> p = F, q = T lo. <code>p → q</code> = F → T = T, par <code>q → p</code> = T → F = F. Ek hi row pe alag answer ⇒ <code>p → q</code> aur <code>q → p</code> alag cheezein hain.</div>
          <div class="walkthrough-step"><strong>Point 4 — Shortcut values (yaad kar lo, by-case mein bahut kaam aayengi):</strong><br/>
          • Hypothesis T ho: <code>T → q</code> ki value = q ki value (T → T = T, T → F = F).<br/>
          • Hypothesis F ho: <code>F → q</code> = hamesha T.<br/>
          • Conclusion T ho: <code>p → T</code> = hamesha T.<br/>
          • Conclusion F ho: <code>p → F</code> ki value = ¬p ki value (T → F = F, F → F = T).</div>
          <div class="walkthrough-step"><strong>Point 5 — Ek aur nazariya:</strong> p → q True hai jab "p False hai, ya q True hai" (kam se kam ek). Kyunki inke alawa bacha ek hi case — p = T, q = F — wahi False wala hai. Is baat ko section 1.7 mein truth table se pakka karenge (GATE DA 2025 Q.15 exactly yahi poochhta hai).</div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>🧭 Sufficient Condition (Kaafi Hai)</h4>
            <p>p, q ke liye <strong>sufficient</strong> hai agar <em>p ho jaaye toh q ki guarantee</em> ho jaaye. Yaani jab bhi p True, q bhi True ⇒ yahi <code>p → q</code> hai.</p>
            <p>Example: "100/100 laana pass hone ke liye sufficient hai" ⇒ <code>Hundred → Pass</code>. (Pass hone ke aur bhi raaste hain — 40 marks bhi chalega. Sufficient ka matlab "akela raasta" nahi.)</p>
          </div>
          <div class="mini-card">
            <h4>🧭 Necessary Condition (Zaroori Hai)</h4>
            <p>q, p ke liye <strong>necessary</strong> hai agar <em>q ke bina p ho hi na sake</em>. Yaani q False ⇒ p False. Jab p hua hai toh q zaroor hua hoga ⇒ yeh bhi <code>p → q</code> hai.</p>
            <p>Example: "Aag ke liye oxygen necessary hai" ⇒ <code>Fire → Oxygen</code>. (Oxygen hone se aag ki guarantee nahi — kamre mein oxygen hai par aag nahi.)</p>
          </div>
        </div>

        <div class="diagram-box">
          <svg viewBox="0 0 680 260" width="680" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="215" cy="135" rx="195" ry="115" fill="#ecfdf5" stroke="#059669" stroke-width="2.5"/>
            <text x="215" y="45" text-anchor="middle" font-size="14" font-weight="800" fill="#065f46">q = "Banda India mein hai"</text>
            <circle cx="175" cy="150" r="62" fill="#eef2ff" stroke="#4f46e5" stroke-width="2.5"/>
            <text x="175" y="145" text-anchor="middle" font-size="13" font-weight="800" fill="#312e81">p = "Banda</text>
            <text x="175" y="163" text-anchor="middle" font-size="13" font-weight="800" fill="#312e81">Delhi mein hai"</text>
            <circle cx="320" cy="120" r="6" fill="#d97706"/>
            <text x="332" y="124" font-size="12" font-weight="700" fill="#b45309">Mumbai</text>
            <text x="445" y="70" font-size="13" font-weight="800" fill="#334155">p → q : p ka gola q ke andar</text>
            <text x="445" y="102" font-size="12.5" fill="#4338ca">• p hai ⇒ q pakka</text>
            <text x="457" y="120" font-size="12" fill="#4338ca">(p, q ke liye SUFFICIENT)</text>
            <text x="445" y="150" font-size="12.5" fill="#047857">• q nahi ⇒ p nahi</text>
            <text x="457" y="168" font-size="12" fill="#047857">(q, p ke liye NECESSARY)</text>
            <text x="445" y="198" font-size="12.5" fill="#b45309">• q hai ⇒ p pakka nahi</text>
            <text x="457" y="216" font-size="12" fill="#b45309">(Mumbai wala India mein hai,</text>
            <text x="457" y="232" font-size="12" fill="#b45309">Delhi mein nahi)</text>
          </svg>
          <div class="diagram-caption">p → q ko aise socho: p ki duniya q ki duniya ke andar hai. Chhote gole (p) mein ho toh bade (q) mein pakka ho — isliye p sufficient. Bade gole se bahar ho toh chhote mein ho hi nahi sakte — isliye q necessary.</div>
        </div>

        <div class="walkthrough-card">
          <h4>📖 "p only if q" ka matlab p → q kyun hai? (Sabse bada confusion)</h4>
          <div class="walkthrough-step"><strong>Sentence:</strong> "Tum exam de sakte ho (E) <strong>only if</strong> tumhare paas admit card hai (A)."</div>
          <div class="walkthrough-step"><strong>Step 1 — Seedhi bhasha:</strong> "E tabhi ho sakta hai jab A ho" = "A nahi toh E nahi". Yaani admit card <strong>necessary</strong> hai.</div>
          <div class="walkthrough-step"><strong>Step 2 — Kaunsi situation yeh sentence mana karta hai?</strong> Sirf ek: tumne exam diya (E = T) par admit card nahi tha (A = F). Baaki sab allowed hai — card hai aur exam diya; card hai par bimaar the toh exam nahi diya; card nahi aur exam nahi diya.</div>
          <div class="walkthrough-step"><strong>Step 3 — Match karo:</strong> Mana kiya hua case E = T, A = F hai. Implication ka akela False case "hypothesis T, conclusion F" hota hai. Toh hypothesis = E, conclusion = A ⇒ <strong>E → A</strong>.</div>
          <div class="walkthrough-step"><strong>Step 4 — Ulta kyun nahi (A → E)?</strong> A → E ka matlab "card hai toh exam pakka dega" — sentence ne yeh guarantee kabhi nahi di (bimaar ho sakte ho). Isliye "p only if q" = <code>p → q</code>, aur "p if q" = <code>q → p</code>. Sirf ek "only" lagne se direction palat jaati hai!</div>
        </div>

        <div class="mini-card">
          <h4>🗝️ "Kaun LEFT mein jaayega?" — Ek Rule</h4>
          <ul>
            <li>"<strong>if / whenever / when / provided (that) / given that</strong>" ke turant baad wala hissa → <strong>LEFT</strong> (hypothesis).</li>
            <li>"<strong>only if</strong>" ke turant baad wala hissa → <strong>RIGHT</strong> (conclusion).</li>
            <li>"<strong>sufficient</strong>" wala hissa → LEFT. "<strong>necessary</strong>" wala hissa → RIGHT. (<strong>S → N</strong>: Sufficient → Necessary.)</li>
          </ul>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>English mein kehne ke tareeke</th><th>Logic</th><th>Hinglish Memory Tip</th></tr></thead>
            <tbody>
              <tr><td>If p, then q / If p, q</td><td><span class="formula-pill">p → q</span></td><td>Seedha: "if" ke baad p ⇒ p LEFT</td></tr>
              <tr><td>q if p</td><td><span class="formula-pill">p → q</span></td><td>"if" ke baad p hai, bhale sentence ke end mein ho</td></tr>
              <tr><td>p implies q</td><td><span class="formula-pill">p → q</span></td><td>Definition hi yahi</td></tr>
              <tr><td>q whenever p / q when p</td><td><span class="formula-pill">p → q</span></td><td>"jab bhi p, tab q"</td></tr>
              <tr><td>q provided (that) p / q given that p</td><td><span class="formula-pill">p → q</span></td><td>"provided" ke baad wala shart hai ⇒ LEFT</td></tr>
              <tr><td><strong>p only if q</strong></td><td><span class="formula-pill">p → q</span></td><td>p tabhi hoga jab q ho — q zaroori hai (q RIGHT mein)!</td></tr>
              <tr><td>p is sufficient for q / a sufficient condition for q is p</td><td><span class="formula-pill">p → q</span></td><td>Sufficient LEFT</td></tr>
              <tr><td>q is necessary for p / a necessary condition for p is q</td><td><span class="formula-pill">p → q</span></td><td>Necessary RIGHT</td></tr>
              <tr><td>q follows from p / q is a consequence of p</td><td><span class="formula-pill">p → q</span></td><td>q, p se "nikalta" hai ⇒ p pehle</td></tr>
            </tbody>
          </table>
        </div>

        <div class="walkthrough-card">
          <h4>📖 10 Worked Translations (Har ek ka reason)</h4>
          <div class="walkthrough-step">Har sentence mein pehle atomic hisson ko letter do, phir upar wala "kaun LEFT" rule lagao.</div>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>#</th><th>Sentence</th><th>Letters</th><th>Formula</th><th>Reason</th></tr></thead>
            <tbody>
              <tr><td>1</td><td>If it rains, the match is cancelled.</td><td>R, C</td><td><code>R → C</code></td><td>"if" ke baad R</td></tr>
              <tr><td>2</td><td>The match is cancelled if it rains.</td><td>R, C</td><td><code>R → C</code></td><td>Same as #1, sirf order badla</td></tr>
              <tr><td>3</td><td>The match is cancelled only if it rains.</td><td>R, C</td><td><code>C → R</code></td><td>"only if" ke baad R ⇒ R RIGHT</td></tr>
              <tr><td>4</td><td>You get a job whenever you crack GATE.</td><td>J, G</td><td><code>G → J</code></td><td>"whenever" ke baad G</td></tr>
              <tr><td>5</td><td>I will come provided you call me.</td><td>Come, Call</td><td><code>Call → Come</code></td><td>"provided" ke baad Call</td></tr>
              <tr><td>6</td><td>Being a square is sufficient for being a rectangle.</td><td>S, R</td><td><code>S → R</code></td><td>Sufficient = S</td></tr>
              <tr><td>7</td><td>Being connected is necessary for a graph to be a tree.</td><td>C, T</td><td><code>T → C</code></td><td>Necessary = C ⇒ RIGHT</td></tr>
              <tr><td>8</td><td>A necessary condition for winning is participating.</td><td>W, P</td><td><code>W → P</code></td><td>Necessary = P ⇒ RIGHT</td></tr>
              <tr><td>9</td><td>You can vote only if you are 18 or older.</td><td>V, A</td><td><code>V → A</code></td><td>"only if" ke baad A</td></tr>
              <tr><td>10</td><td>Hard work is sufficient but not necessary for success.</td><td>H, S</td><td><code>(H → S) ∧ ¬(S → H)</code></td><td>"Sufficient" = H → S. "Necessary" hota toh S → H; "not necessary" = ¬(S → H). "but" = AND.</td></tr>
            </tbody>
          </table>
        </div>

        <div class="mini-card">
          <h4>⚠️ Common Mistakes</h4>
          <ul>
            <li><strong>"q if p" aur "p only if q" ko ulta likhna</strong> — dono <code>p → q</code> hain. "if" ke baad wala LEFT, "only if" ke baad wala RIGHT.</li>
            <li><strong>F → F ko False samajhna</strong> — yeh True hai (vacuous truth).</li>
            <li><strong>p → q mein cause-effect dhoondhna</strong> — logic mein zaroori nahi.</li>
            <li><strong>p → q aur q → p ko same samajhna</strong> — p = F, q = T pe alag hain.</li>
            <li><strong>Sufficient ko "akela raasta" samajhna</strong> — sufficient = guarantee; doosre raaste bhi ho sakte hain.</li>
          </ul>
        </div>

        <div class="walkthrough-card">
          <h4>🎯 GATE-Style Practice (Solved)</h4>
          <div class="walkthrough-step"><strong>Q1.</strong> "A student can appear for GATE only if the student has a degree." (G = appear for GATE, D = has degree). Sahi translation? (A) D → G (B) G → D (C) G ∧ D (D) G ∨ D<br/>
          <strong>Solution:</strong> "only if" ke baad D ⇒ D RIGHT ⇒ <code>G → D</code>. Degree necessary hai, guarantee nahi. <strong>Answer: (B).</strong></div>
          <div class="walkthrough-step"><strong>Q2 (MSQ).</strong> Inmein se kaun-se propositions True hain?<br/>
          (A) "If 2 + 2 = 5, then I am the Prime Minister."<br/>
          (B) "If 2 + 2 = 4, then 3 + 3 = 7."<br/>
          (C) "2 is odd only if 3 is even."<br/>
          (D) "5 is prime if 4 is odd."<br/>
          <strong>Solution:</strong> (A) F → F = <strong>T</strong>. (B) T → F = <strong>F</strong>. (C) "only if" ⇒ (2 odd) → (3 even) = F → F = <strong>T</strong>. (D) "if" ke baad "4 odd" ⇒ (4 odd) → (5 prime) = F → T = <strong>T</strong>. <strong>Answer: (A), (C), (D).</strong></div>
        </div>
        <p style="margin:8px 0;"><strong>🧠 One-line takeaway:</strong> p → q sirf "p = T, q = F" pe False hai; "if" ke baad wala LEFT, "only if" ke baad wala RIGHT, Sufficient → Necessary.</p>
      `,
      trap: `<strong>"p only if q"</strong> ka matlab <code>q → p</code> NAHI hota! Iska exact matlab <code>p → q</code> hai. Aur <strong>"p if q"</strong> = <code>q → p</code>. Ek "only" se direction palat jaati hai.`
    },
    {
      title: '1.4 Bi-implication (p ↔ q) & Property vs Definition',
      lec: 'Lectures 14–15',
      beginner: `<strong>🌱 Zero-to-Hero (Bi-implication Kyun?):</strong> Implication ek taraf ka rule hai: "p hai toh q". Par kabhi rule <strong>dono taraf</strong> chahiye: "Bulb ON hai <em>jab aur sirf jab</em> switch ON hai" — switch ON ⇒ bulb ON, aur bulb ON ⇒ switch ON. Dono direction ek saath likhne ke liye connective hai <strong>Bi-implication (↔)</strong>.`,
      hinglish: `<strong>Definition:</strong> <code>p ↔ q</code> padhte hain "p if and only if q" (short mein "p iff q"). Yeh True hai jab p aur q ki value <strong>same</strong> ho (dono T ya dono F), aur False jab alag ho. Matlab: <code>p ↔ q</code> = "p → q <strong>aur</strong> q → p", dono ek saath.`,
      html: `
        <div class="grid-2">
          <div class="mini-card">
            <h4>8️⃣ p ↔ q (BI-IMPLICATION): "Dono same hone chahiye"</h4>
            <p><strong>Example:</strong> "Bulb ON hai (p) <strong>if and only if</strong> Switch ON hai (q)". Dono saath ON ya saath OFF hon toh wiring sahi hai.</p>
            <div class="table-wrap"><table>
              <thead><tr><th>p</th><th>q</th><th>p ↔ q</th><th>Kyun?</th></tr></thead>
              <tbody>
                <tr><td>T</td><td>T</td><td class="t-true">T</td><td>Switch ON, Bulb ON ⇒ sahi</td></tr>
                <tr><td>T</td><td>F</td><td class="t-false">F</td><td>Bulb ON par Switch OFF ⇒ gadbad</td></tr>
                <tr><td>F</td><td>T</td><td class="t-false">F</td><td>Switch ON par Bulb OFF ⇒ gadbad</td></tr>
                <tr><td>F</td><td>F</td><td class="t-true">T</td><td>Dono OFF ⇒ sahi</td></tr>
              </tbody>
            </table></div>
            <p>🎯 <strong>Rule:</strong> TRUE jab <strong>dono same</strong> (T,T ya F,F).</p>
            <p>🔍 <strong>XOR se rishta (columns dekho):</strong> XOR ka column F, T, T, F hai aur BI-IMP ka T, F, F, T — har row mein ulta. Isliye XOR aur BI-IMP ek-doosre ke opposite hain.</p>
          </div>
          <div class="mini-card">
            <h4>🏗️ Column-by-Column: "p → q aur q → p" banake dekho</h4>
            <p>Har row mein pehle p → q, phir q → p nikaalo (1.3 ka rule: F sirf "T → F" pe), phir dono ka AND.</p>
            <div class="table-wrap"><table>
              <thead><tr><th>p</th><th>q</th><th>p → q</th><th>q → p</th><th>(p → q) ∧ (q → p)</th></tr></thead>
              <tbody>
                <tr><td>T</td><td>T</td><td class="t-true">T</td><td class="t-true">T</td><td class="t-true">T</td></tr>
                <tr><td>T</td><td>F</td><td class="t-false">F</td><td class="t-true">T</td><td class="t-false">F</td></tr>
                <tr><td>F</td><td>T</td><td class="t-true">T</td><td class="t-false">F</td><td class="t-false">F</td></tr>
                <tr><td>F</td><td>F</td><td class="t-true">T</td><td class="t-true">T</td><td class="t-true">T</td></tr>
              </tbody>
            </table></div>
            <p>Last column = T, F, F, T — bilkul p ↔ q wala column. Isliye "if and only if" = "if" + "only if" = dono direction.</p>
          </div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>🗣️ English mein p ↔ q kehne ke tareeke</h4>
            <ul>
              <li>p if and only if q / p iff q</li>
              <li>p is necessary and sufficient for q</li>
              <li>p exactly when q</li>
              <li>If p then q, and conversely</li>
              <li><strong>q if p, and not otherwise</strong> (neeche detail)</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>🔧 Properties</h4>
            <ul>
              <li><strong>Commutative ✅:</strong> (T,F) aur (F,T) rows dono F ⇒ p ↔ q aur q ↔ p same.</li>
              <li><strong>Associative ✅:</strong> <code>(p ↔ q) ↔ r</code> aur <code>p ↔ (q ↔ r)</code> ki 8 rows mein value same aati hai (truth table banake check kar sakte ho). Isliye grouping se farak nahi padta.</li>
              <li>Implication (→) dono mein se kuch nahi: na commutative, na associative.</li>
            </ul>
          </div>
        </div>

        <div class="walkthrough-card">
          <h4>📖 "q if p, and not otherwise" = ↔ kyun? (GATE favourite pattern)</h4>
          <div class="walkthrough-step"><strong>Sentence:</strong> "Tumhe bonus milega (B) agar target poora karo (T), aur nahi toh nahi (not otherwise)."</div>
          <div class="walkthrough-step"><strong>Step 1:</strong> "Bonus milega agar target poora" ⇒ "if" ke baad T ⇒ <code>T → B</code>.</div>
          <div class="walkthrough-step"><strong>Step 2:</strong> "not otherwise" = "target poora nahi toh bonus nahi" ⇒ <code>¬T → ¬B</code>.</div>
          <div class="walkthrough-step"><strong>Step 3:</strong> <code>¬T → ¬B</code> kab False hai? Jab hypothesis ¬T = T (yaani T = F) aur conclusion ¬B = F (yaani B = T). Yeh exactly wahi single row hai jismein <code>B → T</code> False hota hai (B = T, T = F). Dono ka column same ⇒ <code>¬T → ¬B</code> ka matlab hai <code>B → T</code>.</div>
          <div class="walkthrough-step"><strong>Step 4:</strong> Toh sentence = <code>(T → B) ∧ (B → T)</code> = <strong>T ↔ B</strong>. GATE DA 2026 Q.38 isi pattern pe hai — section 1.9 mein poora solve karenge.</div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>🏷️ Property (→, ek taraf)</h4>
            <p>Property batati hai ki kisi cheez mein kya <em>hota hai</em>, par ulta zaroori nahi.</p>
            <ul>
              <li>"Agar number 4 se divisible hai toh even hai" ⇒ <code>Div4 → Even</code>. Ulta galat: 6 even hai par 4 se divisible nahi.</li>
              <li>"Har square ek rectangle hai" ⇒ <code>Square → Rectangle</code>. Ulta galat: 2×3 rectangle square nahi.</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>📕 Definition (↔, dono taraf)</h4>
            <p>Definition kisi naam ko <em>exactly</em> tay karti hai, isliye dono direction sach hoti hain.</p>
            <ul>
              <li>"Number even hai iff 2 se divisible hai" ⇒ <code>Even ↔ Div2</code>.</li>
              <li>"Square = rectangle jiski saari sides barabar hon" ⇒ <code>Square ↔ (Rectangle ∧ EqualSides)</code>.</li>
            </ul>
            <p><strong>Dhyan do:</strong> Maths books mein definitions aksar sirf "if" se likhi hoti hain ("A triangle is called equilateral if all its sides are equal"), par definition mein woh "if" asal mein <strong>iff</strong> hota hai. Normal (non-definition) sentences mein "if" ko sirf → hi lo.</p>
          </div>
        </div>

        <div class="mini-card">
          <h4>⚠️ Common Mistakes</h4>
          <ul>
            <li>"if" wale har sentence ko ↔ bana dena — sirf definition ya "and not otherwise / conversely / iff" ho tab ↔.</li>
            <li>Property ko definition samajhna: "4 se divisible ⇒ even" ko ↔ likhna galat hai.</li>
            <li>↔ ko → jaisa sirf ek False row wala samajhna — ↔ ki <strong>do</strong> False rows hain: (T,F) aur (F,T).</li>
          </ul>
        </div>

        <div class="walkthrough-card">
          <h4>🎯 GATE-Style Practice (Solved)</h4>
          <div class="walkthrough-step"><strong>Q1.</strong> "You can enter the club if and only if you are a member" (E, M). ⇒ <code>E ↔ M</code>. Aur "Being a member is necessary and sufficient for entry" bhi <code>M ↔ E</code> — same baat (↔ commutative).</div>
          <div class="walkthrough-step"><strong>Q2 (MSQ).</strong> Inmein se kiska column p ↔ q jaisa (T, F, F, T) hai? (A) <code>(p → q) ∧ (¬p → ¬q)</code> (B) <code>(p → q) ∨ (q → p)</code> (C) <code>(p ∧ q) ∨ (¬p ∧ ¬q)</code> (D) <code>¬(p ⊕ q)</code><br/>
          <strong>Solution (row by row, order TT, TF, FT, FF):</strong><br/>
          (A) p → q = T,F,T,T; ¬p → ¬q = T,T,F,T (upar Step 3 jaisa, yeh q → p ka column hai); AND = <strong>T,F,F,T</strong> ✅<br/>
          (B) p → q = T,F,T,T; q → p = T,T,F,T; OR = <strong>T,T,T,T</strong> ❌ (hamesha True!)<br/>
          (C) p ∧ q = T,F,F,F; ¬p ∧ ¬q = F,F,F,T; OR = <strong>T,F,F,T</strong> ✅<br/>
          (D) p ⊕ q = F,T,T,F; NOT = <strong>T,F,F,T</strong> ✅<br/>
          <strong>Answer: (A), (C), (D).</strong></div>
        </div>
        <p style="margin:8px 0;"><strong>🧠 One-line takeaway:</strong> p ↔ q = "dono same" = (p → q) aur (q → p); property ek taraf (→), definition dono taraf (↔).</p>
      `,
      trap: `"Creative person will succeed <strong>if</strong> disciplined, <strong>but not otherwise</strong>" — "not otherwise" dikha toh ↔ socho (if + only if). Sirf "if" ho toh sirf →.`
    },
    {
      title: '1.5 Propositional Formula, Well-Formed Formula, Precedence & Truth Table Banana',
      lec: 'Lectures 16–18',
      beginner: `<strong>🌱 Zero-to-Hero (Precedence Kyun?):</strong> Ab hum connectives ko jodkar bade expressions banayenge, jaise <code>¬p ∨ q ∧ r → s</code>. Maths mein <code>2 + 3 × 4</code> ka answer 14 hai (20 nahi), kyunki BODMAS kehta hai × pehle. Waise hi logic mein bhi ek fixed order chahiye, warna ek hi expression ke do matlab nikal aayenge. Is section mein: formula kya hai, sahi likha formula (WFF) kaun sa hai, kaunsa connective pehle lagta hai, aur kisi bhi formula ki truth table step-by-step kaise banaate hain.`,
      hinglish: `<strong>Teen alag cheezein:</strong><ul class="point-list"><li>(1) <strong>Propositional variable</strong> (p, q…) — ek khaali jagah jismein T ya F bhara ja sakta hai.</li><li>(2) <strong>Propositional formula</strong> — variables, connectives aur brackets se bana expression, jaise <code>(p ∧ q) → ¬r</code>. Formula ki apni koi fixed truth value nahi hoti.</li><li>(3) Jab har variable ko ek value (T/F) de dete hain, tab formula ki ek truth value nikalti hai. Har variable ko value dene ke ek tareeke ko <strong>assignment</strong> (ya <strong>interpretation</strong>) kehte hain — truth table ki <strong>ek row = ek assignment</strong>.</li></ul>`,
      html: `
        <div class="grid-2">
          <div class="mini-card">
            <h4>🔤 Variable vs Formula</h4>
            <ul>
              <li><code>p</code> akela: variable (aur sabse chhota formula bhi).</li>
              <li><code>p ∧ ¬q</code>: formula. Iski value tab tak nahi pata jab tak p, q ki values na mile.</li>
              <li>Assignment p = T, q = F diya ⇒ <code>T ∧ ¬F</code> = <code>T ∧ T</code> = <strong>T</strong>.</li>
              <li>Assignment p = T, q = T ⇒ <code>T ∧ F</code> = <strong>F</strong>.</li>
            </ul>
            <p>Ek hi formula alag assignments pe alag value de sakta hai — isiliye truth table banate hain.</p>
          </div>
          <div class="mini-card">
            <h4>📐 Well-Formed Formula (WFF) ke Rules</h4>
            <p>WFF = grammar ke hisaab se <em>sahi likha</em> formula. Rules:</p>
            <ul>
              <li><strong>R1:</strong> Har variable (p, q, r…) aur constants T, F khud WFF hain.</li>
              <li><strong>R2:</strong> Agar A ek WFF hai toh <code>¬A</code> bhi WFF.</li>
              <li><strong>R3:</strong> Agar A, B WFF hain toh <code>(A ∧ B)</code>, <code>(A ∨ B)</code>, <code>(A → B)</code>, <code>(A ↔ B)</code> (aur ⊕, ↑, ↓ wale) bhi WFF.</li>
              <li><strong>R4:</strong> Inke alawa kuch bhi WFF nahi.</li>
            </ul>
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Expression</th><th>WFF?</th><th>Kyun?</th></tr></thead>
            <tbody>
              <tr><td><code>(p ∧ q) → ¬r</code></td><td class="t-true">Haan</td><td>p ∧ q (R3), ¬r (R2), dono ko → se joda (R3)</td></tr>
              <tr><td><code>¬¬p</code></td><td class="t-true">Haan</td><td>p WFF ⇒ ¬p WFF ⇒ ¬¬p WFF (R2 do baar)</td></tr>
              <tr><td><code>p ∧ ∨ q</code></td><td class="t-false">Nahi</td><td>∧ aur ∨ ke beech koi formula nahi — binary connective ko dono taraf formula chahiye</td></tr>
              <tr><td><code>(p ∧ q</code></td><td class="t-false">Nahi</td><td>Bracket band hi nahi hua</td></tr>
              <tr><td><code>p ¬ q</code></td><td class="t-false">Nahi</td><td>¬ unary hai, do formulas ko jod nahi sakta</td></tr>
              <tr><td><code>→ p q</code></td><td class="t-false">Nahi</td><td>Connective beech mein aana chahiye: p → q</td></tr>
            </tbody>
          </table>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>🏆 Precedence (Kaun Pehle Lagega)</h4>
            <div class="table-wrap"><table>
              <thead><tr><th>Rank</th><th>Connective</th><th>Maths jaisa</th></tr></thead>
              <tbody>
                <tr><td>1 (sabse pehle)</td><td>¬</td><td>minus sign (−x)</td></tr>
                <tr><td>2</td><td>∧</td><td>× (multiply)</td></tr>
                <tr><td>3</td><td>∨</td><td>+ (add)</td></tr>
                <tr><td>4</td><td>→</td><td>—</td></tr>
                <tr><td>5 (sabse baad)</td><td>↔</td><td>—</td></tr>
              </tbody>
            </table></div>
            <p>Yaad rakho: <strong>¬ &gt; ∧ &gt; ∨ &gt; → &gt; ↔</strong>. (⊕, ↑, ↓ ke liye koi universal rule nahi — GATE inke saath hamesha bracket deta hai.)</p>
          </div>
          <div class="mini-card">
            <h4>➡️ Associativity (Same connective baar-baar)</h4>
            <ul>
              <li><strong>∧, ∨:</strong> associative hain (1.2), toh <code>p ∧ q ∧ r</code> mein grouping se farak nahi.</li>
              <li><strong>↔:</strong> associative hai (1.4), grouping se farak nahi.</li>
              <li><strong>→ : RIGHT-associative</strong> (convention). <code>p → q → r</code> ka matlab <code>p → (q → r)</code>, NOT <code>(p → q) → r</code>.</li>
            </ul>
            <p><strong>Kyun zaroori hai?</strong> Kyunki → associative nahi hai. p = F, q = T, r = F lo:<br/>
            • <code>p → (q → r)</code> = F → (T → F) = F → F = <strong>T</strong><br/>
            • <code>(p → q) → r</code> = (F → T) → F = T → F = <strong>F</strong><br/>
            Alag answer ⇒ bracket ki jagah se farak padta hai.</p>
          </div>
        </div>

        <div class="diagram-box">
          <svg viewBox="0 0 680 270" width="680" xmlns="http://www.w3.org/2000/svg">
            <line x1="250" y1="40" x2="160" y2="105" stroke="#334155" stroke-width="2"/>
            <line x1="250" y1="40" x2="360" y2="105" stroke="#334155" stroke-width="2"/>
            <line x1="160" y1="105" x2="90" y2="170" stroke="#334155" stroke-width="2"/>
            <line x1="160" y1="105" x2="230" y2="170" stroke="#334155" stroke-width="2"/>
            <line x1="90" y1="170" x2="90" y2="235" stroke="#334155" stroke-width="2"/>
            <line x1="230" y1="170" x2="190" y2="235" stroke="#334155" stroke-width="2"/>
            <line x1="230" y1="170" x2="270" y2="235" stroke="#334155" stroke-width="2"/>
            <circle cx="250" cy="40" r="21" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
            <text x="250" y="46" text-anchor="middle" font-size="17" font-weight="800" fill="#92400e">→</text>
            <circle cx="160" cy="105" r="21" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
            <text x="160" y="111" text-anchor="middle" font-size="17" font-weight="800" fill="#312e81">∨</text>
            <circle cx="360" cy="105" r="21" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
            <text x="360" y="111" text-anchor="middle" font-size="16" font-weight="800" fill="#065f46">s</text>
            <circle cx="90" cy="170" r="21" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>
            <text x="90" y="176" text-anchor="middle" font-size="17" font-weight="800" fill="#991b1b">¬</text>
            <circle cx="230" cy="170" r="21" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
            <text x="230" y="176" text-anchor="middle" font-size="17" font-weight="800" fill="#312e81">∧</text>
            <circle cx="90" cy="235" r="21" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
            <text x="90" y="241" text-anchor="middle" font-size="16" font-weight="800" fill="#065f46">p</text>
            <circle cx="190" cy="235" r="21" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
            <text x="190" y="241" text-anchor="middle" font-size="16" font-weight="800" fill="#065f46">q</text>
            <circle cx="270" cy="235" r="21" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
            <text x="270" y="241" text-anchor="middle" font-size="16" font-weight="800" fill="#065f46">r</text>
            <text x="420" y="60" font-size="14" font-weight="800" fill="#334155">Formula: ¬p ∨ q ∧ r → s</text>
            <text x="420" y="95" font-size="12.5" fill="#334155">1. ¬ sabse pehle: ¬p</text>
            <text x="420" y="118" font-size="12.5" fill="#334155">2. phir ∧: q ∧ r</text>
            <text x="420" y="141" font-size="12.5" fill="#334155">3. phir ∨: (¬p) ∨ (q ∧ r)</text>
            <text x="420" y="164" font-size="12.5" fill="#334155">4. sabse baad →</text>
            <text x="420" y="200" font-size="12.5" font-weight="700" fill="#b45309">Root (sabse upar) = sabse</text>
            <text x="420" y="218" font-size="12.5" font-weight="700" fill="#b45309">baad lagne wala connective</text>
            <text x="420" y="246" font-size="12.5" font-weight="700" fill="#4f46e5">((¬p) ∨ (q ∧ r)) → s</text>
          </svg>
          <div class="diagram-caption">Parse tree: neeche (leaves) variables, upar connectives. Evaluate hamesha neeche se upar karte hain. Root wala connective (yahan →) poore formula ka "main connective" hai.</div>
        </div>

        <div class="table-wrap">
          <table>
            <thead><tr><th>Bina bracket</th><th>Poore brackets ke saath (sahi matlab)</th><th>Rule jo laga</th></tr></thead>
            <tbody>
              <tr><td><code>p ∨ q ∧ r</code></td><td><code>p ∨ (q ∧ r)</code></td><td>∧ pehle, ∨ baad</td></tr>
              <tr><td><code>¬p ∧ q</code></td><td><code>(¬p) ∧ q</code> — NOT <code>¬(p ∧ q)</code></td><td>¬ sirf turant baad wale pe</td></tr>
              <tr><td><code>p → q ∨ r</code></td><td><code>p → (q ∨ r)</code></td><td>∨ pehle, → baad</td></tr>
              <tr><td><code>p ∧ q → r ↔ s</code></td><td><code>((p ∧ q) → r) ↔ s</code></td><td>∧, phir →, phir ↔</td></tr>
              <tr><td><code>p → q → r</code></td><td><code>p → (q → r)</code></td><td>→ right-associative</td></tr>
              <tr><td><code>C ∧ S ↔ D</code></td><td><code>(C ∧ S) ↔ D</code></td><td>∧ pehle (GATE DA 2026 Q.38 ka option (i)!)</td></tr>
            </tbody>
          </table>
        </div>

        <div class="walkthrough-card">
          <h4>📖 Worked Example: 3-Variable Truth Table, Column by Column</h4>
          <div class="walkthrough-step"><strong>Formula:</strong> <code>F = (p ∨ ¬q) → (q ∧ r)</code>. Main connective → hai (precedence se sabse baad).</div>
          <div class="walkthrough-step"><strong>Step 1 — Rows gino:</strong> 3 variables, har ek ke 2 choices ⇒ 2 × 2 × 2 = <strong>8 rows</strong>.</div>
          <div class="walkthrough-step"><strong>Step 2 — Variable columns bharo (standard order):</strong> p: 4 T phir 4 F. q: 2 T, 2 F, 2 T, 2 F. r: T, F har row mein badalta hai. Isse saare 8 combinations bina chhoote aa jaate hain.</div>
          <div class="walkthrough-step"><strong>Step 3 — Andar se bahar sub-formulas:</strong> pehle <code>¬q</code> (q ka ulta), phir <code>p ∨ ¬q</code> (F sirf jab dono F), phir <code>q ∧ r</code> (T sirf jab dono T).</div>
          <div class="walkthrough-step"><strong>Step 4 — Main connective:</strong> <code>(p ∨ ¬q) → (q ∧ r)</code> — F sirf jab left T aur right F.</div>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>p</th><th>q</th><th>r</th><th>¬q</th><th>p ∨ ¬q</th><th>q ∧ r</th><th>F = (p ∨ ¬q) → (q ∧ r)</th><th>Reason (last column)</th></tr></thead>
            <tbody>
              <tr><td>T</td><td>T</td><td>T</td><td class="t-false">F</td><td class="t-true">T</td><td class="t-true">T</td><td class="t-true">T</td><td>T → T</td></tr>
              <tr><td>T</td><td>T</td><td>F</td><td class="t-false">F</td><td class="t-true">T</td><td class="t-false">F</td><td class="t-false">F</td><td>T → F</td></tr>
              <tr><td>T</td><td>F</td><td>T</td><td class="t-true">T</td><td class="t-true">T</td><td class="t-false">F</td><td class="t-false">F</td><td>T → F</td></tr>
              <tr><td>T</td><td>F</td><td>F</td><td class="t-true">T</td><td class="t-true">T</td><td class="t-false">F</td><td class="t-false">F</td><td>T → F</td></tr>
              <tr><td>F</td><td>T</td><td>T</td><td class="t-false">F</td><td class="t-false">F</td><td class="t-true">T</td><td class="t-true">T</td><td>F → T</td></tr>
              <tr><td>F</td><td>T</td><td>F</td><td class="t-false">F</td><td class="t-false">F</td><td class="t-false">F</td><td class="t-true">T</td><td>F → F</td></tr>
              <tr><td>F</td><td>F</td><td>T</td><td class="t-true">T</td><td class="t-true">T</td><td class="t-false">F</td><td class="t-false">F</td><td>T → F</td></tr>
              <tr><td>F</td><td>F</td><td>F</td><td class="t-true">T</td><td class="t-true">T</td><td class="t-false">F</td><td class="t-false">F</td><td>T → F</td></tr>
            </tbody>
          </table>
        </div>
        <p style="margin:8px 0;"><strong>Observation:</strong> F kuch rows mein T (rows 1, 5, 6) aur kuch mein F hai. Aise formula ko <em>contingency</em> kehte hain — agle section mein iska naam aur matlab.</p>

        <div class="grid-2">
          <div class="mini-card">
            <h4>🔢 Rows Kitni: 2<sup>n</sup></h4>
            <p>n variables, har ek ke 2 options (T/F). Multiplication rule se total combinations = 2 × 2 × … (n baar) = <strong>2<sup>n</sup></strong>.</p>
            <p>n = 2 ⇒ 4 rows, n = 3 ⇒ 8, n = 5 ⇒ 32, n = 10 ⇒ 1024. Isliye bade formulas pe truth table slow hai, aur hum by-case method (1.6) seekhenge.</p>
          </div>
          <div class="mini-card">
            <h4>🔢 Alag Boolean Functions Kitne: 2<sup>2<sup>n</sup></sup></h4>
            <p><strong>Boolean function</strong> = truth table ka output column (har row ko T/F dene ka ek tareeka). 2<sup>n</sup> rows hain aur har row ka output independently T ya F ⇒ total <strong>2<sup>(2<sup>n</sup>)</sup></strong> alag columns.</p>
            <p>Formulas toh infinite likh sakte ho (p, p ∧ p, p ∧ p ∧ p…), par n variables pe <strong>alag truth-table columns</strong> sirf 2<sup>2<sup>n</sup></sup> hain. GATE mein "distinct / non-equivalent formulas kitne?" ka matlab yahi.</p>
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>n (variables)</th><th>Rows = 2<sup>n</sup></th><th>Distinct functions = 2<sup>2<sup>n</sup></sup></th></tr></thead>
            <tbody>
              <tr><td>1</td><td>2</td><td>2<sup>2</sup> = 4 (hamesha T, hamesha F, p, ¬p)</td></tr>
              <tr><td>2</td><td>4</td><td>2<sup>4</sup> = 16 (neeche poori list)</td></tr>
              <tr><td>3</td><td>8</td><td>2<sup>8</sup> = 256</td></tr>
              <tr><td>4</td><td>16</td><td>2<sup>16</sup> = 65,536</td></tr>
            </tbody>
          </table>
        </div>

        <div class="walkthrough-card">
          <h4>📋 n = 2 ke saare 16 Functions (Connectives kahan se aate hain)</h4>
          <div class="walkthrough-step">Output column ko rows (p,q) = (T,T), (T,F), (F,T), (F,F) ke order mein likha hai. Dekho, humare saare connectives isi list mein hain — 16 mein se kuch ko hi naam mila hai.</div>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Output (TT, TF, FT, FF)</th><th>Formula / Naam</th><th>Output (TT, TF, FT, FF)</th><th>Formula / Naam</th></tr></thead>
            <tbody>
              <tr><td>F F F F</td><td>Hamesha False</td><td>T F F F</td><td><code>p ∧ q</code> (AND)</td></tr>
              <tr><td>F F F T</td><td><code>p ↓ q</code> (NOR)</td><td>T F F T</td><td><code>p ↔ q</code></td></tr>
              <tr><td>F F T F</td><td><code>¬p ∧ q</code></td><td>T F T F</td><td><code>q</code></td></tr>
              <tr><td>F F T T</td><td><code>¬p</code></td><td>T F T T</td><td><code>p → q</code></td></tr>
              <tr><td>F T F F</td><td><code>p ∧ ¬q</code></td><td>T T F F</td><td><code>p</code></td></tr>
              <tr><td>F T F T</td><td><code>¬q</code></td><td>T T F T</td><td><code>q → p</code></td></tr>
              <tr><td>F T T F</td><td><code>p ⊕ q</code> (XOR)</td><td>T T T F</td><td><code>p ∨ q</code> (OR)</td></tr>
              <tr><td>F T T T</td><td><code>p ↑ q</code> (NAND)</td><td>T T T T</td><td>Hamesha True</td></tr>
            </tbody>
          </table>
        </div>

        <div class="mini-card">
          <h4>⚠️ Common Mistakes</h4>
          <ul>
            <li><code>¬p ∧ q</code> ko <code>¬(p ∧ q)</code> padhna.</li>
            <li><code>p → q → r</code> ko left se group karna — → right-associative hai.</li>
            <li>Rows (2<sup>n</sup>) aur distinct functions (2<sup>2<sup>n</sup></sup>) mein confuse hona.</li>
            <li>Variable columns galat order mein bharna — koi combination chhoot jaata hai ya repeat ho jaata hai.</li>
          </ul>
        </div>

        <div class="walkthrough-card">
          <h4>🎯 GATE-Style Practice (Solved)</h4>
          <div class="walkthrough-step"><strong>Q1 (NAT).</strong> 2 variables wale kitne distinct Boolean functions exactly 2 rows mein True hain?<br/>
          <strong>Solution:</strong> 4 rows mein se kaunsi 2 rows T hongi, yeh choose karna hai: C(4, 2) = 4!/(2!·2!) = <strong>6</strong>. (Upar list mein check karo: ¬p, ¬q, p, q, ⊕, ↔ — exactly 6.)</div>
          <div class="walkthrough-step"><strong>Q2 (NAT).</strong> 3 variables wale kitne Boolean functions row (T,T,T) pe True dete hain?<br/>
          <strong>Solution:</strong> 8 rows hain; ek row (TTT) ka output fixed = T. Baaki 7 rows free ⇒ 2<sup>7</sup> = <strong>128</strong>.</div>
          <div class="walkthrough-step"><strong>Q3.</strong> <code>p → q → r</code> ki value p = F, q = T, r = F pe?<br/>
          <strong>Solution:</strong> Right-associative ⇒ <code>F → (T → F)</code> = <code>F → F</code> = <strong>T</strong>. (Left se group karte toh galti se F aata.)</div>
        </div>
        <p style="margin:8px 0;"><strong>🧠 One-line takeaway:</strong> Precedence ¬ &gt; ∧ &gt; ∨ &gt; → &gt; ↔, → right-associative; truth table andar se bahar banao; n variables ⇒ 2<sup>n</sup> rows, 2<sup>2<sup>n</sup></sup> distinct functions.</p>
      `,
      trap: `Precedence Order: <strong>¬ (highest) &gt; ∧ &gt; ∨ &gt; → &gt; ↔ (lowest)</strong>. Implication <strong>right-associative</strong> hai: <code>p → q → r</code> means <code>p → (q → r)</code>, NOT <code>(p → q) → r</code>!`
    },
    {
      title: '1.6 Tautology, Contradiction, Contingency; Valid/Satisfiable & By-Case (Counterexample) Method',
      lec: 'Lectures 19–21',
      beginner: `<strong>🌱 Zero-to-Hero (Tautology Kyun Padhte Hain?):</strong> Jaise Maths mein <code>(a+b)<sup>2</sup> = a<sup>2</sup> + 2ab + b<sup>2</sup></code> har number ke liye sach hai, waise hi logic mein kuch formulas <strong>har assignment</strong> pe True aate hain — duniya kaisi bhi ho. Yahi "hamesha sach" formulas reasoning ke pakke rules bante hain. Kuch formulas kabhi True nahi hote, aur kuch kabhi-kabhi. Is section mein inke naam seekhenge aur ek tez tareeka — <strong>By-Case Method</strong> — jisse 2<sup>n</sup> rows banaye bina pata chal jaata hai ki formula hamesha True hai ya nahi.`,
      hinglish: `<strong>Definitions:</strong> <strong>Tautology</strong> = har row (har assignment) mein True. <strong>Contradiction</strong> = har row mein False. <strong>Contingency</strong> = kuch rows mein True, kuch mein False. Har formula in teeno mein se <em>exactly ek</em> hota hai.`,
      html: `
        <div class="grid-3">
          <div class="mini-card"><h4>🟢 Tautology</h4><p>Har row mein <strong>True</strong>. Example: <code>p ∨ ¬p</code> ("barish ho rahi hai ya nahi ho rahi").</p></div>
          <div class="mini-card"><h4>🔴 Contradiction</h4><p>Har row mein <strong>False</strong>. Example: <code>p ∧ ¬p</code> ("barish ho rahi hai aur nahi ho rahi").</p></div>
          <div class="mini-card"><h4>🟡 Contingency</h4><p>Kuch rows T, kuch F. Example: <code>p → q</code>, <code>p ∧ q</code>.</p></div>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>p</th><th>¬p</th><th>p ∨ ¬p (Tautology)</th><th>p ∧ ¬p (Contradiction)</th></tr></thead>
            <tbody>
              <tr><td>T</td><td class="t-false">F</td><td class="t-true">T</td><td class="t-false">F</td></tr>
              <tr><td>F</td><td class="t-true">T</td><td class="t-true">T</td><td class="t-false">F</td></tr>
            </tbody>
          </table>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>📘 Naye Words: Model, Valid, Satisfiable</h4>
            <ul>
              <li><strong>Model:</strong> woh assignment (row) jismein formula True ho. Jaise p ∧ q ka sirf ek model hai: p = T, q = T.</li>
              <li><strong>Valid:</strong> har assignment model hai = <strong>Tautology</strong>.</li>
              <li><strong>Satisfiable:</strong> kam se kam ek model hai (kam se kam ek row T).</li>
              <li><strong>Unsatisfiable:</strong> koi model nahi = <strong>Contradiction</strong>.</li>
              <li><strong>Falsifiable:</strong> kam se kam ek row F (yaani valid nahi).</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>🔗 Important Rishte</h4>
            <ul>
              <li>Har tautology satisfiable bhi hai (saari rows T, toh ek toh T hai hi).</li>
              <li>"Tautology nahi" ≠ "Contradiction". Tautology nahi ka matlab bas <em>ek</em> F row hai — baaki T ho sakti hain (contingency).</li>
              <li>A tautology hai <strong>jab aur sirf jab</strong> ¬A contradiction hai (har row ulti ho jaati hai).</li>
              <li>A satisfiable hai <strong>jab aur sirf jab</strong> ¬A tautology nahi hai (A ki T row = ¬A ki F row).</li>
            </ul>
          </div>
        </div>

        <div class="diagram-box">
          <svg viewBox="0 0 680 210" width="680" xmlns="http://www.w3.org/2000/svg">
            <path d="M240 64 L240 52 L660 52 L660 64" fill="none" stroke="#0d9488" stroke-width="2.5"/>
            <text x="450" y="40" text-anchor="middle" font-size="13" font-weight="800" fill="#0f766e">SATISFIABLE (kam se kam ek T row / model)</text>
            <rect x="20" y="72" width="200" height="72" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>
            <text x="120" y="98" text-anchor="middle" font-size="14" font-weight="800" fill="#991b1b">Contradiction</text>
            <text x="120" y="116" text-anchor="middle" font-size="12" fill="#991b1b">saari rows F</text>
            <text x="120" y="134" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">= UNSATISFIABLE</text>
            <rect x="240" y="72" width="200" height="72" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
            <text x="340" y="98" text-anchor="middle" font-size="14" font-weight="800" fill="#92400e">Contingency</text>
            <text x="340" y="116" text-anchor="middle" font-size="12" fill="#92400e">kuch T, kuch F</text>
            <text x="340" y="134" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">satisfiable + falsifiable</text>
            <rect x="460" y="72" width="200" height="72" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
            <text x="560" y="98" text-anchor="middle" font-size="14" font-weight="800" fill="#065f46">Tautology</text>
            <text x="560" y="116" text-anchor="middle" font-size="12" fill="#065f46">saari rows T</text>
            <text x="560" y="134" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">= VALID</text>
            <path d="M20 152 L20 164 L440 164 L440 152" fill="none" stroke="#d97706" stroke-width="2.5"/>
            <text x="230" y="186" text-anchor="middle" font-size="13" font-weight="800" fill="#b45309">FALSIFIABLE (kam se kam ek F row)</text>
          </svg>
          <div class="diagram-caption">Saare formulas teen dabbon mein bante hain. Upar ka bracket: satisfiable = contingency + tautology. Neeche ka bracket: falsifiable = contradiction + contingency.</div>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Category</th><th>Valid?</th><th>Satisfiable?</th><th>Unsatisfiable?</th><th>Falsifiable?</th></tr></thead>
            <tbody>
              <tr><td>Tautology</td><td class="t-true">Haan</td><td class="t-true">Haan</td><td class="t-false">Nahi</td><td class="t-false">Nahi</td></tr>
              <tr><td>Contingency</td><td class="t-false">Nahi</td><td class="t-true">Haan</td><td class="t-false">Nahi</td><td class="t-true">Haan</td></tr>
              <tr><td>Contradiction</td><td class="t-false">Nahi</td><td class="t-false">Nahi</td><td class="t-true">Haan</td><td class="t-true">Haan</td></tr>
            </tbody>
          </table>
        </div>

        <div class="walkthrough-card">
          <h4>📖 By-Case (Counterexample) Method: Idea</h4>
          <div class="walkthrough-step"><strong>Problem:</strong> Tautology check karne ke liye truth table mein 2<sup>n</sup> rows. 4 variables = 16 rows — exam mein time nahi.</div>
          <div class="walkthrough-step"><strong>Idea:</strong> Tautology = "kabhi False nahi". Toh seedha <strong>formula ko False banane ki koshish karo</strong>. Jo values forced hoti hain woh bharte jao.<br/>
          • Agar koi variable ko ek saath T aur F dono hona pade (<strong>contradiction</strong>) ⇒ False banana impossible ⇒ <strong>Tautology</strong>.<br/>
          • Agar ek consistent assignment mil gaya jo formula ko False karta hai ⇒ woh <strong>counterexample</strong> hai ⇒ Tautology <strong>nahi</strong> (falsifiable).</div>
          <div class="walkthrough-step"><strong>Satisfiable check:</strong> ulta karo — formula ko <strong>True</strong> banane ki koshish. Assignment mil gaya ⇒ satisfiable; har raasta contradiction pe ruka ⇒ unsatisfiable.</div>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Agar chahiye…</th><th>Toh forced hoga…</th><th>Cases</th></tr></thead>
            <tbody>
              <tr><td><code>A → B</code> = F</td><td>A = T aur B = F</td><td>1 (sabse useful!)</td></tr>
              <tr><td><code>A ∨ B</code> = F</td><td>A = F aur B = F</td><td>1</td></tr>
              <tr><td><code>A ∧ B</code> = T</td><td>A = T aur B = T</td><td>1</td></tr>
              <tr><td><code>¬A</code> = F (ya T)</td><td>A = T (ya F)</td><td>1</td></tr>
              <tr><td><code>A ∧ B</code> = F</td><td>A = F, ya B = F</td><td>2 — branch karna padega</td></tr>
              <tr><td><code>A ∨ B</code> = T, <code>A → B</code> = T</td><td>kai possibilities</td><td>branch</td></tr>
              <tr><td><code>A ↔ B</code> = F</td><td>(A=T, B=F) ya (A=F, B=T)</td><td>2</td></tr>
            </tbody>
          </table>
        </div>
        <p style="margin:8px 0;"><strong>Strategy:</strong> hamesha us hisse se shuru karo jahan sirf <strong>1 case</strong> banta hai. Isliye implication sabse aasaan hai: <code>A → B</code> ko F karne ke liye A = T, B = F — bas.</p>

        <div class="walkthrough-card">
          <h4>📖 Worked Example 1: <code>((p → q) ∧ p) → q</code> — Tautology?</h4>
          <div class="walkthrough-step"><strong>Step 1:</strong> Main connective →. False banane ke liye: left <code>(p → q) ∧ p</code> = T aur right <code>q</code> = F.</div>
          <div class="walkthrough-step"><strong>Step 2:</strong> Left ∧ = T ⇒ <code>p → q</code> = T aur <code>p</code> = T.</div>
          <div class="walkthrough-step"><strong>Step 3:</strong> Ab p = T, q = F ⇒ <code>p → q</code> = T → F = F. Par Step 2 mein isse T chahiye tha. <strong>Contradiction!</strong></div>
          <div class="walkthrough-step"><strong>Nateeja:</strong> Formula ko False karna impossible ⇒ <strong>Tautology</strong>. (Yeh "Modus Ponens" rule hai — section 1.11.)</div>
        </div>

        <div class="walkthrough-card">
          <h4>📖 Worked Example 2: <code>((p → q) ∧ q) → p</code> — Tautology?</h4>
          <div class="walkthrough-step"><strong>Step 1:</strong> False ke liye: left <code>(p → q) ∧ q</code> = T, right <code>p</code> = F.</div>
          <div class="walkthrough-step"><strong>Step 2:</strong> Left = T ⇒ <code>p → q</code> = T aur q = T.</div>
          <div class="walkthrough-step"><strong>Step 3:</strong> p = F, q = T ⇒ <code>p → q</code> = F → T = T ✓. Koi contradiction nahi!</div>
          <div class="walkthrough-step"><strong>Nateeja:</strong> Counterexample mila: <strong>p = F, q = T</strong> pe formula False ⇒ Tautology <strong>nahi</strong>. Aur p = T, q = T pe yeh True hai (T → T), toh yeh <strong>contingency</strong> hai. (Yeh ek famous galti hai — "affirming the consequent" — 1.11 mein.)</div>
        </div>

        <div class="walkthrough-card">
          <h4>📖 Worked Example 3 (3 variables, 8 rows bachao): <code>((p → q) ∧ (q → r)) → (p → r)</code></h4>
          <div class="walkthrough-step"><strong>Step 1:</strong> False ke liye: right <code>p → r</code> = F ⇒ <strong>p = T, r = F</strong>. Left <code>(p → q) ∧ (q → r)</code> = T ⇒ dono T.</div>
          <div class="walkthrough-step"><strong>Step 2:</strong> <code>p → q</code> = T aur p = T ⇒ q = T hona padega (T → F hota toh F aata).</div>
          <div class="walkthrough-step"><strong>Step 3:</strong> <code>q → r</code> = T → F = F. Par isse T chahiye tha. <strong>Contradiction!</strong></div>
          <div class="walkthrough-step"><strong>Nateeja:</strong> <strong>Tautology</strong> — 3 lines mein, 8 rows ke bina. (Yeh "chain rule" / Hypothetical Syllogism hai.)</div>
        </div>

        <div class="walkthrough-card">
          <h4>📖 Worked Example 4: <code>(p → q) ∨ (q → p)</code> — Tautology?</h4>
          <div class="walkthrough-step"><strong>Step 1:</strong> ∨ ko False karne ke liye dono hisse F: <code>p → q</code> = F ⇒ p = T, q = F. <code>q → p</code> = F ⇒ q = T, p = F.</div>
          <div class="walkthrough-step"><strong>Step 2:</strong> p ko ek saath T aur F hona pad raha hai. <strong>Contradiction!</strong> ⇒ <strong>Tautology</strong>. (Section 1.4 ke Q2 option (B) mein yahi column T,T,T,T aaya tha.)</div>
        </div>

        <div class="walkthrough-card">
          <h4>📖 Worked Example 5 (Branching wala, Satisfiability): <code>(p ∨ q) ∧ (¬p ∨ q) ∧ (p ∨ ¬q) ∧ (¬p ∨ ¬q)</code></h4>
          <div class="walkthrough-step"><strong>Sawaal:</strong> Kya yeh satisfiable hai? ⇒ True banane ki koshish. ∧ True ⇒ chaaron brackets True. Kisi ek variable pe <strong>do cases</strong> banao.</div>
          <div class="walkthrough-step"><strong>Case p = T:</strong> <code>¬p ∨ q</code> = F ∨ q ⇒ q = T chahiye. <code>¬p ∨ ¬q</code> = F ∨ ¬q ⇒ q = F chahiye. q dono nahi ho sakta ⇒ fail.</div>
          <div class="walkthrough-step"><strong>Case p = F:</strong> <code>p ∨ q</code> = F ∨ q ⇒ q = T chahiye. <code>p ∨ ¬q</code> = F ∨ ¬q ⇒ q = F chahiye. Phir fail.</div>
          <div class="walkthrough-step"><strong>Nateeja:</strong> Dono cases fail ⇒ koi model nahi ⇒ <strong>Unsatisfiable (Contradiction)</strong>.</div>
        </div>

        <div class="walkthrough-card">
          <h4>🎯 GATE DA 2024 Q.29 (1 mark, MSQ) — Fully Solved</h4>
          <div class="walkthrough-step"><strong>Question (apne shabdon mein):</strong> x aur y propositions hain. Kaun-se formulas tautology hain?<br/>
          (A) <code>(¬x ∧ y) ⇒ (y ⇒ x)</code> &nbsp; (B) <code>(x ∧ ¬y) ⇒ (¬x ⇒ y)</code> &nbsp; (C) <code>(¬x ∧ y) ⇒ (¬x ⇒ y)</code> &nbsp; (D) <code>(x ∧ ¬y) ⇒ (y ⇒ x)</code><br/>
          (Yaad rakho: ⇒ = →.)</div>
          <div class="walkthrough-step"><strong>Plan:</strong> Har option ka main connective ⇒ hai. False sirf tab jab left T aur right F. Left ek AND hai, jo sirf <strong>ek</strong> assignment pe T hota hai — toh bas wahi ek assignment check karna hai!</div>
          <div class="walkthrough-step"><strong>(A):</strong> Left <code>¬x ∧ y</code> = T ⇒ x = F, y = T. Right <code>y ⇒ x</code> = T ⇒ F = <strong>F</strong>. Left T, right F ⇒ formula False ⇒ counterexample ⇒ <strong>Tautology nahi</strong> ❌.</div>
          <div class="walkthrough-step"><strong>(B):</strong> Left <code>x ∧ ¬y</code> = T ⇒ x = T, y = F. Right <code>¬x ⇒ y</code> = F ⇒ F = <strong>T</strong> (hypothesis F ⇒ vacuously True). Right False nahi ho saka ⇒ <strong>Tautology</strong> ✅.</div>
          <div class="walkthrough-step"><strong>(C):</strong> Left T ⇒ x = F, y = T. Right <code>¬x ⇒ y</code> = T ⇒ T = <strong>T</strong> ⇒ <strong>Tautology</strong> ✅.</div>
          <div class="walkthrough-step"><strong>(D):</strong> Left T ⇒ x = T, y = F. Right <code>y ⇒ x</code> = F ⇒ T = <strong>T</strong> ⇒ <strong>Tautology</strong> ✅.</div>
          <div class="walkthrough-step"><strong>Cross-check (A) poori truth table se</strong> (rows x,y = TT, TF, FT, FF): left = F, F, T, F; right <code>y ⇒ x</code> = T, T, F, T; formula = T, T, <strong>F</strong>, T. Sirf row (F,T) pe False — wahi jo by-case ne pakda. <strong>Answer: (B), (C), (D).</strong></div>
        </div>

        <div class="mini-card">
          <h4>⚠️ Common Mistakes</h4>
          <ul>
            <li>Ek row pe True mil gaya toh "tautology" bol dena — tautology ke liye <em>har</em> row True chahiye. Ek row pe False dikhaana kaafi hai "nahi" bolne ke liye.</li>
            <li>"Tautology nahi" ko "contradiction" samajhna.</li>
            <li>By-case mein 2-case wale hisse (∧ = F, ↔ = F) se shuru karna — pehle 1-case wale hisse (→ = F, ∨ = F, ∧ = T) se shuru karo.</li>
            <li>Counterexample milne ke baad bhi check na karna ki baaki saari forced values consistent hain.</li>
          </ul>
        </div>
        <p style="margin:8px 0;"><strong>🧠 One-line takeaway:</strong> Tautology = valid = kabhi F nahi; check karne ke liye formula ko F banane ki koshish karo — contradiction aaye toh tautology, consistent assignment mile toh woh counterexample.</p>
      `,
      trap: `<strong>Tautology = Valid</strong>, <strong>Contradiction = Unsatisfiable</strong>. "Satisfiable" mein tautology bhi aati hai! Aur "not a tautology" ka matlab contradiction NAHI — bas ek F row.`
    },
    {
      title: '1.7 Logical Equivalence (≡): Definition, Kaise Test Karein & Practice',
      lec: 'Lectures 22–23',
      beginner: `<strong>🌱 Zero-to-Hero (Equivalence Kyun?):</strong> "Agar main nahi padhunga toh fail ho jaunga" aur "Main padhunga ya fail ho jaunga" — shabd alag, par matlab ek hi! Logic mein bhi do alag dikhne wale formulas ka matlab same ho sakta hai. Jab yeh pakka ho jaaye, toh bade/mushkil formula ko chhote/aasaan formula se <strong>replace</strong> kar sakte hain — jaise maths mein <code>2(x + 3)</code> ki jagah <code>2x + 6</code> likh dete ho. "Matlab same hai" ko exact karne wala concept hai <strong>Logical Equivalence</strong>.`,
      hinglish: `<strong>Definition:</strong> Do formulas A aur B <strong>logically equivalent</strong> hain, likhte hain <code>A ≡ B</code>, agar <strong>har assignment (har row) pe A aur B ki value same</strong> ho — yaani unke truth table ke columns bilkul ek jaise hon. <strong>Formal roop:</strong> <code>A ≡ B</code> tabhi jab <code>A ↔ B</code> ek <strong>tautology</strong> ho (kyunki ↔ True hai exactly jab dono same hon; har row mein same ⇒ ↔ ka column saara T).`,
      html: `
        <div class="grid-2">
          <div class="mini-card">
            <h4>⚖️ ≡ vs ↔ (Dono alag cheezein)</h4>
            <ul>
              <li><strong>↔ ek connective hai:</strong> formula ke <em>andar</em> aata hai. <code>p ↔ q</code> khud ek formula hai jo kisi row mein T, kisi mein F ho sakta hai.</li>
              <li><strong>≡ ek statement hai formulas ke baare mein:</strong> formula ke <em>bahar</em> se bolte hain "in dono ke columns same hain". <code>A ≡ B</code> ya toh sach hai ya jhooth — rows pe depend nahi karta.</li>
              <li><code>A ≢ B</code> = A aur B equivalent <strong>nahi</strong> (kam se kam ek row mein alag).</li>
              <li>Rishta: <code>A ≡ B</code> sach hai <strong>jab aur sirf jab</strong> <code>A ↔ B</code> tautology hai.</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>🧪 Equivalence Test Karne ke 3 Tareeke</h4>
            <ul>
              <li><strong>1. Truth table:</strong> dono ke columns banao, har row compare karo. Pakka par slow.</li>
              <li><strong>2. By-case:</strong> ek row dhoondo jahan dono alag hon (A = T, B = F ya ulta). Mil gayi ⇒ equivalent <strong>nahi</strong>. Aur agar dikha do ki dono <em>exactly same rows</em> mein False hote hain ⇒ equivalent.</li>
              <li><strong>3. Laws:</strong> algebra ki tarah ek ko doosre mein badlo (section 1.10).</li>
            </ul>
            <p>Constants: <strong>T</strong> = hamesha True formula, <strong>F</strong> = hamesha False. Har tautology ≡ T, har contradiction ≡ F.</p>
          </div>
        </div>

        <div class="walkthrough-card">
          <h4>📖 Worked Example 1: <code>p → q ≡ ¬p ∨ q</code> (Implication ko OR mein badlo)</h4>
          <div class="walkthrough-step"><strong>Truth table banao</strong> — intermediate column ¬p ke saath. Phir last do columns row-by-row compare karo.</div>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>p</th><th>q</th><th>¬p</th><th>¬p ∨ q</th><th>p → q</th><th>Match?</th></tr></thead>
            <tbody>
              <tr><td>T</td><td>T</td><td class="t-false">F</td><td class="t-true">T</td><td class="t-true">T</td><td>✅ (F ∨ T = T; T → T = T)</td></tr>
              <tr><td>T</td><td>F</td><td class="t-false">F</td><td class="t-false">F</td><td class="t-false">F</td><td>✅ (F ∨ F = F; T → F = F)</td></tr>
              <tr><td>F</td><td>T</td><td class="t-true">T</td><td class="t-true">T</td><td class="t-true">T</td><td>✅ (T ∨ T = T; F → T = T)</td></tr>
              <tr><td>F</td><td>F</td><td class="t-true">T</td><td class="t-true">T</td><td class="t-true">T</td><td>✅ (T ∨ F = T; F → F = T)</td></tr>
            </tbody>
          </table>
        </div>
        <div class="walkthrough-card">
          <div class="walkthrough-step"><strong>Words mein kyun:</strong> <code>p → q</code> sirf tab False jab p = T, q = F. <code>¬p ∨ q</code> bhi sirf tab False jab ¬p = F (yaani p = T) aur q = F — <strong>same single case</strong>. Dono ek hi row mein False, baaki sab mein True ⇒ columns same ⇒ <strong>p → q ≡ ¬p ∨ q</strong>.</div>
          <div class="walkthrough-step"><strong>Bonus (isi se):</strong> <code>¬(p → q)</code> sirf p = T, q = F pe True hai, aur <code>p ∧ ¬q</code> bhi sirf wahin True ⇒ <strong>¬(p → q) ≡ p ∧ ¬q</strong>. "Vaada toota" = "shart poori hui AND nateeja nahi aaya".</div>
          <div class="walkthrough-step"><strong>GATE DA 2025 Q.15 exactly yahi test karta hai</strong> — neeche solve kiya hai.</div>
        </div>

        <div class="walkthrough-card">
          <h4>📖 Worked Example 2: <code>p ⊕ q ≡ ¬(p ↔ q)</code></h4>
          <div class="walkthrough-step">Section 1.4 mein dekha tha ki XOR aur BI-IMP ke columns har row mein ulte hain. Ab ise ≡ ki bhasha mein pakka karte hain.</div>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>p</th><th>q</th><th>p ↔ q</th><th>¬(p ↔ q)</th><th>p ⊕ q</th><th>Match?</th></tr></thead>
            <tbody>
              <tr><td>T</td><td>T</td><td class="t-true">T</td><td class="t-false">F</td><td class="t-false">F</td><td>✅ (same ⇒ ↔ T ⇒ NOT F; XOR same pe F)</td></tr>
              <tr><td>T</td><td>F</td><td class="t-false">F</td><td class="t-true">T</td><td class="t-true">T</td><td>✅ (alag ⇒ ↔ F ⇒ NOT T; XOR alag pe T)</td></tr>
              <tr><td>F</td><td>T</td><td class="t-false">F</td><td class="t-true">T</td><td class="t-true">T</td><td>✅</td></tr>
              <tr><td>F</td><td>F</td><td class="t-true">T</td><td class="t-false">F</td><td class="t-false">F</td><td>✅</td></tr>
            </tbody>
          </table>
        </div>
        <div class="walkthrough-card">
          <div class="walkthrough-step"><strong>Words mein kyun:</strong> <code>p ↔ q</code> True jab p, q <em>same</em>; uska NOT True jab p, q <em>alag</em>. XOR ka rule bhi yahi hai: True jab alag. Same rule ⇒ <strong>p ⊕ q ≡ ¬(p ↔ q)</strong>.</div>
        </div>

        <div class="walkthrough-card">
          <h4>📖 Worked Example 3: <code>p ↔ q ≡ (p ∧ q) ∨ (¬p ∧ ¬q)</code></h4>
          <div class="walkthrough-step">Rows TT, TF, FT, FF: <code>p ∧ q</code> = T, F, F, F. <code>¬p ∧ ¬q</code> = F, F, F, T. OR = <strong>T, F, F, T</strong> = p ↔ q ka column ✅. Words mein: "dono T hain, ya dono F hain" = "dono same hain".</div>
          <div class="walkthrough-step">Section 1.4 mein dekha tha <code>(p → q) ∧ (q → p)</code> ka column bhi T, F, F, T hai ⇒ <strong>p ↔ q ≡ (p → q) ∧ (q → p)</strong>.</div>
        </div>

        <div class="walkthrough-card">
          <h4>📖 Worked Example 4 (By-case, 3 variables): <code>p → (q → r)</code> vs <code>(p ∧ q) → r</code></h4>
          <div class="walkthrough-step"><strong>Left kab False?</strong> <code>p → (q → r)</code> = F ⇒ p = T aur <code>q → r</code> = F ⇒ q = T, r = F. Sirf <strong>ek row: (T, T, F)</strong>.</div>
          <div class="walkthrough-step"><strong>Right kab False?</strong> <code>(p ∧ q) → r</code> = F ⇒ <code>p ∧ q</code> = T (p = T, q = T) aur r = F. Sirf <strong>wahi row: (T, T, F)</strong>.</div>
          <div class="walkthrough-step"><strong>Nateeja:</strong> Dono exactly same row mein False, baaki 7 rows mein dono True ⇒ <strong>Equivalent</strong>. (Is law ka naam <em>Exportation</em> hai — 1.10.) 8 rows ki table nahi banani padi!</div>
        </div>

        <div class="walkthrough-card">
          <h4>📖 Worked Example 5 (Equivalent NAHI): <code>(p → q) → r</code> vs <code>p → (q → r)</code></h4>
          <div class="walkthrough-step"><strong>Ek row dhoondo jahan alag hon.</strong> Right wala p = F hote hi True ho jaata hai. Left ko False karna hai: <code>p → q</code> = T aur r = F. p = F lo (toh p → q = T apne aap). Row: <strong>p = F, q = T, r = F</strong>.</div>
          <div class="walkthrough-step">Left = (F → T) → F = T → F = <strong>F</strong>. Right = F → (T → F) = <strong>T</strong>. Alag ⇒ <strong>Equivalent nahi</strong>. Isiliye → associative nahi hai aur bracket ki jagah matter karti hai.</div>
        </div>

        <div class="walkthrough-card">
          <h4>🎯 GATE DA 2025 Q.15 (1 mark, MCQ) — Fully Solved</h4>
          <div class="walkthrough-step"><strong>Question (apne shabdon mein):</strong> p, q propositions hain. S1: <code>p → q</code>, S2: <code>¬p ∧ q</code>, S3: <code>¬p ∨ q</code>, S4: <code>¬p ∨ ¬q</code>. Kaunsa sahi hai? (A) S1 ≡ S3 (B) S2 ≡ S3 (C) S2 ≡ S4 (D) S1 ≡ S4</div>
          <div class="walkthrough-step"><strong>Step 1 — Saare columns banao</strong> (neeche table).</div>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>p</th><th>q</th><th>¬p</th><th>¬q</th><th>S1: p → q</th><th>S2: ¬p ∧ q</th><th>S3: ¬p ∨ q</th><th>S4: ¬p ∨ ¬q</th></tr></thead>
            <tbody>
              <tr><td>T</td><td>T</td><td class="t-false">F</td><td class="t-false">F</td><td class="t-true">T</td><td class="t-false">F</td><td class="t-true">T</td><td class="t-false">F</td></tr>
              <tr><td>T</td><td>F</td><td class="t-false">F</td><td class="t-true">T</td><td class="t-false">F</td><td class="t-false">F</td><td class="t-false">F</td><td class="t-true">T</td></tr>
              <tr><td>F</td><td>T</td><td class="t-true">T</td><td class="t-false">F</td><td class="t-true">T</td><td class="t-true">T</td><td class="t-true">T</td><td class="t-true">T</td></tr>
              <tr><td>F</td><td>F</td><td class="t-true">T</td><td class="t-true">T</td><td class="t-true">T</td><td class="t-false">F</td><td class="t-true">T</td><td class="t-true">T</td></tr>
            </tbody>
          </table>
        </div>
        <div class="walkthrough-card">
          <div class="walkthrough-step"><strong>Step 2 — Har option check:</strong><br/>
          (A) S1 = T,F,T,T aur S3 = T,F,T,T — har row same ✅<br/>
          (B) S2 vs S3: row (T,T) pe S2 = F, S3 = T — alag ❌<br/>
          (C) S2 vs S4: row (T,F) pe S2 = F, S4 = T — alag ❌<br/>
          (D) S1 vs S4: row (T,T) pe S1 = T, S4 = F — alag ❌</div>
          <div class="walkthrough-step"><strong>Shortcut:</strong> Worked Example 1 yaad tha toh 5 second ka sawaal: <code>p → q ≡ ¬p ∨ q</code>. <strong>Answer: (A).</strong></div>
        </div>

        <div class="mini-card">
          <h4>⚠️ Common Mistakes</h4>
          <ul>
            <li>Sirf 2–3 rows check karke "equivalent" bol dena — <em>har</em> row match honi chahiye. (Ek row ka mismatch "nahi" bolne ke liye kaafi hai.)</li>
            <li>"Dono satisfiable hain" ya "dono kabhi-kabhi True" ko equivalent samajhna.</li>
            <li>≡ aur ↔ ko mix karna: ↔ formula ke andar ka connective, ≡ formulas ke baare mein statement.</li>
            <li><code>¬(p → q)</code> ko <code>¬p → ¬q</code> likh dena — galat! Sahi: <code>p ∧ ¬q</code>.</li>
          </ul>
        </div>

        <div class="walkthrough-card">
          <h4>🎯 Practice (Solved, MSQ)</h4>
          <div class="walkthrough-step"><strong>Q.</strong> Inmein se kaun <code>¬(p ↔ q)</code> ke equivalent hain? (A) <code>p ⊕ q</code> (B) <code>¬p ↔ q</code> (C) <code>p ↔ ¬q</code> (D) <code>¬p ↔ ¬q</code></div>
          <div class="walkthrough-step"><strong>Solution:</strong> <code>¬(p ↔ q)</code> = F, T, T, F (rows TT, TF, FT, FF).<br/>
          (A) XOR = F, T, T, F ✅ (Worked Example 2).<br/>
          (B) <code>¬p ↔ q</code>: ¬p = F,F,T,T; q = T,F,T,F; same? ⇒ F, T, T, F ✅.<br/>
          (C) <code>p ↔ ¬q</code>: p = T,T,F,F; ¬q = F,T,F,T; same? ⇒ F, T, T, F ✅.<br/>
          (D) <code>¬p ↔ ¬q</code>: ¬p = F,F,T,T; ¬q = F,T,F,T; same? ⇒ T, F, F, T ❌ (yeh toh p ↔ q hai).<br/>
          <strong>Answer: (A), (B), (C).</strong> Trick: ↔ ke ek side pe NOT lagao toh poora ulta; dono side lagao toh wapas same.</div>
        </div>
        <p style="margin:8px 0;"><strong>🧠 One-line takeaway:</strong> A ≡ B = har row mein same value = A ↔ B tautology; sabse important pair: <code>p → q ≡ ¬p ∨ q</code>.</p>
      `,
      trap: `<code>¬(p → q)</code> ≢ <code>¬p → ¬q</code>! Sahi: <code>¬(p → q) ≡ p ∧ ¬q</code>. Aur ≡ (formulas ke baare mein statement) ko ↔ (connective) se mix mat karo.`
    },
    {
      title: '1.8 Converse, Inverse & Contrapositive',
      lec: 'Lecture 24',
      beginner: `<strong>🌱 Zero-to-Hero (Kyun?):</strong> Ek "agar p toh q" statement ko log aksar ulat-palat kar bolte hain: "agar q toh p", "agar p nahi toh q nahi"… Inmein se kaunsa original jaisa hi sach hai aur kaunsa nahi? Yahi galti debates, ads aur exams mein sabse zyaada hoti hai. Is section mein p → q ke teen "rishtedaar" dekhenge aur truth table se pakka karenge kaun equivalent hai.`,
      hinglish: `<strong>Definitions (original: <code>p → q</code>):</strong> <strong>Converse</strong> = dono hisse swap: <code>q → p</code>. <strong>Inverse</strong> = dono pe NOT: <code>¬p → ¬q</code>. <strong>Contrapositive</strong> = swap + dono pe NOT: <code>¬q → ¬p</code>. <strong>Result:</strong> Original ≡ Contrapositive, aur Converse ≡ Inverse. Original aur Converse equivalent <strong>nahi</strong>.`,
      html: `
        <div class="walkthrough-card">
          <h4>📖 Example se Samjho: p = "n, 4 se divisible hai", q = "n even hai"</h4>
          <div class="walkthrough-step"><strong>Original (p → q):</strong> "Agar n, 4 se divisible hai toh even hai." — <strong>Hamesha sach</strong>.</div>
          <div class="walkthrough-step"><strong>Converse (q → p):</strong> "Agar n even hai toh 4 se divisible hai." — <strong>Galat</strong>: n = 6 (even, par 4 se divisible nahi).</div>
          <div class="walkthrough-step"><strong>Inverse (¬p → ¬q):</strong> "Agar n, 4 se divisible nahi toh even nahi." — <strong>Galat</strong>: phir n = 6 (4 se divisible nahi, par even hai).</div>
          <div class="walkthrough-step"><strong>Contrapositive (¬q → ¬p):</strong> "Agar n even nahi toh 4 se divisible nahi." — <strong>Hamesha sach</strong> (odd number 4 se kaise divisible hoga?).</div>
          <div class="walkthrough-step">Dhyan do: n = 6 ne converse aur inverse <em>dono</em> ko ek saath toda — kyunki woh dono equivalent hain.</div>
        </div>

        <div class="table-wrap">
          <table>
            <thead><tr><th>p</th><th>q</th><th>¬p</th><th>¬q</th><th>Original p → q</th><th>Converse q → p</th><th>Inverse ¬p → ¬q</th><th>Contrapositive ¬q → ¬p</th></tr></thead>
            <tbody>
              <tr><td>T</td><td>T</td><td class="t-false">F</td><td class="t-false">F</td><td class="t-true">T</td><td class="t-true">T</td><td class="t-true">T</td><td class="t-true">T</td></tr>
              <tr><td>T</td><td>F</td><td class="t-false">F</td><td class="t-true">T</td><td class="t-false">F</td><td class="t-true">T</td><td class="t-true">T</td><td class="t-false">F</td></tr>
              <tr><td>F</td><td>T</td><td class="t-true">T</td><td class="t-false">F</td><td class="t-true">T</td><td class="t-false">F</td><td class="t-false">F</td><td class="t-true">T</td></tr>
              <tr><td>F</td><td>F</td><td class="t-true">T</td><td class="t-true">T</td><td class="t-true">T</td><td class="t-true">T</td><td class="t-true">T</td><td class="t-true">T</td></tr>
            </tbody>
          </table>
        </div>
        <div class="walkthrough-card">
          <div class="walkthrough-step"><strong>Row-by-row padho:</strong> Original = T,F,T,T aur Contrapositive = T,F,T,T ⇒ same ⇒ <strong>p → q ≡ ¬q → ¬p</strong>. Converse = T,T,F,T aur Inverse = T,T,F,T ⇒ same ⇒ <strong>q → p ≡ ¬p → ¬q</strong>. Original vs Converse: row (T,F) aur (F,T) pe alag ⇒ equivalent nahi.</div>
          <div class="walkthrough-step"><strong>Words mein kyun:</strong> <code>¬q → ¬p</code> sirf tab False jab ¬q = T aur ¬p = F, yaani q = F aur p = T — bilkul wahi single row jahan <code>p → q</code> False hai. Intuition: q, p ke liye necessary hai; necessary cheez hi nahi hai (¬q) toh p ho hi nahi sakta (¬p).</div>
          <div class="walkthrough-step"><strong>Loop band:</strong> 1.3 mein "p only if q" ko "q nahi toh p nahi" padha tha. Woh <code>¬q → ¬p</code> hai = contrapositive = <code>p → q</code> ✅.</div>
        </div>

        <div class="diagram-box">
          <svg viewBox="0 0 700 215" width="680" xmlns="http://www.w3.org/2000/svg">
            <rect x="20" y="18" width="205" height="68" rx="12" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
            <text x="122" y="45" text-anchor="middle" font-weight="800" font-size="14" fill="#312e81">ORIGINAL: p → q</text>
            <text x="122" y="67" text-anchor="middle" font-size="12" fill="#4338ca">p = Sufficient | q = Necessary</text>

            <rect x="475" y="18" width="205" height="68" rx="12" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
            <text x="577" y="45" text-anchor="middle" font-weight="800" font-size="14" fill="#065f46">CONTRAPOSITIVE</text>
            <text x="577" y="67" text-anchor="middle" font-size="13" font-weight="700" fill="#047857">¬q → ¬p (≡ p → q)</text>

            <rect x="20" y="130" width="205" height="68" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
            <text x="122" y="157" text-anchor="middle" font-weight="800" font-size="14" fill="#92400e">INVERSE</text>
            <text x="122" y="179" text-anchor="middle" font-size="13" font-weight="700" fill="#b45309">¬p → ¬q</text>

            <rect x="475" y="130" width="205" height="68" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
            <text x="577" y="157" text-anchor="middle" font-weight="800" font-size="14" fill="#92400e">CONVERSE</text>
            <text x="577" y="179" text-anchor="middle" font-size="13" font-weight="700" fill="#b45309">q → p (≡ Inverse)</text>

            <line x1="225" y1="52" x2="475" y2="52" stroke="#059669" stroke-width="2.5"/>
            <rect x="285" y="37" width="130" height="28" rx="6" fill="#059669"/>
            <text x="350" y="55" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">ALWAYS EQUIVALENT</text>

            <line x1="225" y1="164" x2="475" y2="164" stroke="#d97706" stroke-width="2.5"/>
            <rect x="285" y="149" width="130" height="28" rx="6" fill="#d97706"/>
            <text x="350" y="167" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">ALWAYS EQUIVALENT</text>
          </svg>
          <div class="diagram-caption">Upar wali jodi (Original–Contrapositive) hamesha equivalent; neeche wali jodi (Inverse–Converse) bhi aapas mein equivalent. Upar aur neeche ke beech koi equivalence nahi.</div>
        </div>

        <div class="mini-card">
          <h4>⚠️ Common Mistakes</h4>
          <ul>
            <li><strong>Converse ko original jaisa sach maan lena</strong> ("Saare toppers mehnat karte hain ⇒ jo mehnat karta hai woh topper hai" — galat).</li>
            <li><strong>Inverse ko negation samajhna:</strong> <code>p → q</code> ka <em>negation</em> (ulta) <code>p ∧ ¬q</code> hai (1.7), inverse <code>¬p → ¬q</code> nahi. Inverse aur original row (F,F) aur (T,T) pe dono T hain — ek doosre ke ulte nahi.</li>
            <li>Contrapositive banate waqt swap bhool jaana: <code>¬p → ¬q</code> (inverse) likh dena.</li>
          </ul>
        </div>

        <div class="walkthrough-card">
          <h4>🎯 GATE-Style Practice (Solved, MSQ)</h4>
          <div class="walkthrough-step"><strong>Q.</strong> "If a graph is a tree, then it is connected." Inmein se kaun iske equivalent hain?<br/>
          (A) If a graph is connected, then it is a tree. (B) If a graph is not connected, then it is not a tree. (C) If a graph is not a tree, then it is not connected. (D) A graph is not a tree or it is connected.</div>
          <div class="walkthrough-step"><strong>Solution:</strong> T = tree, C = connected. Original <code>T → C</code>.<br/>
          (A) <code>C → T</code> = converse ❌. (B) <code>¬C → ¬T</code> = contrapositive ✅. (C) <code>¬T → ¬C</code> = inverse ❌. (D) <code>¬T ∨ C</code> ≡ <code>T → C</code> (1.7, Worked Example 1) ✅.<br/>
          <strong>Answer: (B), (D).</strong></div>
        </div>
        <p style="margin:8px 0;"><strong>🧠 One-line takeaway:</strong> p → q ≡ ¬q → ¬p (contrapositive); converse q → p sirf inverse ¬p → ¬q ke equivalent hai, original ke nahi.</p>
      `,
      trap: `Contrapositive mein <strong>swap bhi aur NOT bhi</strong>: <code>¬q → ¬p</code>. Sirf NOT lagaya (<code>¬p → ¬q</code>) toh woh inverse hai — original ke equivalent NAHI.`
    },
    {
      title: '1.9 English → Logic Translation & "Unless" Ka Asli Matlab',
      lec: 'Lectures 25–26',
      beginner: `<strong>🌱 Zero-to-Hero (Kyun?):</strong> GATE mein aksar English sentence diya hota hai aur poochha jaata hai "iska sahi logical form kaunsa hai?". Isme do kaam hain:<ul class="point-list"><li>(1) sentence ko atomic hisson mein todna,</li><li>(2) har jodne wale shabd ka sahi connective lagana.</li></ul>"and", "or", "if" toh aasaan hain — sabse zyada galti <strong>"unless"</strong>, "only if" aur "not otherwise" mein hoti hai.`,
      hinglish: `<strong>"Unless" ka rule:</strong> "<strong>p unless q</strong>" ka matlab hai "<strong>agar q nahi, toh p</strong>" ⇒ <code>¬q → p</code> ≡ <code>q ∨ p</code> ≡ <code>p ∨ q</code>. Yaani <strong>unless = OR</strong>. (Yahan <code>¬q → p ≡ ¬¬q ∨ p</code> 1.7 ke rule <code>A → B ≡ ¬A ∨ B</code> se aaya, aur ¬¬q = q.)`,
      html: `
        <div class="walkthrough-card">
          <h4>📖 Translation ke 4 Steps</h4>
          <div class="walkthrough-step"><strong>Step 1:</strong> Atomic hisse dhoondo aur har ek ko letter do — hamesha <em>positive</em> roop mein ("Ram aaya" = R; "Ram nahi aaya" = ¬R).</div>
          <div class="walkthrough-step"><strong>Step 2:</strong> Jodne wale shabd dhoondo (neeche table).</div>
          <div class="walkthrough-step"><strong>Step 3:</strong> Main connective pehchaano (sentence ka sabse bada "tod" kahan hai), phir brackets lagao.</div>
          <div class="walkthrough-step"><strong>Step 4:</strong> Check karo: kaunsi situation sentence <em>mana</em> karta hai? Tumhara formula exactly usi row mein False hona chahiye.</div>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>English shabd</th><th>Connective</th><th>Example</th></tr></thead>
            <tbody>
              <tr><td>and, but, although, yet, moreover, however</td><td><code>∧</code></td><td>"Ram smart hai <strong>but</strong> lazy hai" = <code>S ∧ L</code></td></tr>
              <tr><td>or (inclusive, default)</td><td><code>∨</code></td><td>"Chai ya coffee milegi" = <code>C ∨ K</code></td></tr>
              <tr><td>either … or … but not both</td><td><code>⊕</code></td><td>"Tea or coffee, but not both" = <code>T ⊕ C</code></td></tr>
              <tr><td>not, it is not the case that</td><td><code>¬</code></td><td>"It is not the case that it rains" = <code>¬R</code></td></tr>
              <tr><td>neither p nor q</td><td><code>¬p ∧ ¬q</code></td><td>"Na Ram aaya na Shyam" = <code>¬R ∧ ¬S</code></td></tr>
              <tr><td>not both p and q</td><td><code>¬(p ∧ q)</code></td><td>"Ram aur Shyam dono nahi aaye" (dono saath nahi) = <code>¬(R ∧ S)</code></td></tr>
              <tr><td>if, when, whenever, provided, only if, sufficient, necessary</td><td><code>→</code></td><td>Section 1.3 ki table</td></tr>
              <tr><td>if and only if, iff, necessary and sufficient, exactly when, … and not otherwise</td><td><code>↔</code></td><td>Section 1.4</td></tr>
              <tr><td><strong>unless</strong></td><td><code>∨</code> (= <code>¬q → p</code>)</td><td>Neeche detail</td></tr>
            </tbody>
          </table>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>☔ "Unless" ko Samjho</h4>
            <p><strong>Sentence:</strong> "Main match dekhunga (M) <strong>unless</strong> light chali jaaye (L)."</p>
            <ul>
              <li>Light nahi gayi ⇒ main match pakka dekhunga. ⇒ <code>¬L → M</code>.</li>
              <li>Light chali gayi ⇒ sentence <strong>kuch nahi kehta</strong>. Shayad phone pe dekh loon, shayad nahi.</li>
              <li>Mana sirf ek situation hai: light nahi gayi <strong>aur</strong> maine match nahi dekha (L = F, M = F).</li>
              <li>Jo formula sirf (F, F) pe False ho, woh OR hai ⇒ <code>M ∨ L</code>.</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>🧾 Truth Table Proof: <code>¬q → p ≡ p ∨ q</code></h4>
            <div class="table-wrap"><table>
              <thead><tr><th>p</th><th>q</th><th>¬q</th><th>¬q → p</th><th>p ∨ q</th></tr></thead>
              <tbody>
                <tr><td>T</td><td>T</td><td class="t-false">F</td><td class="t-true">T</td><td class="t-true">T</td></tr>
                <tr><td>T</td><td>F</td><td class="t-true">T</td><td class="t-true">T</td><td class="t-true">T</td></tr>
                <tr><td>F</td><td>T</td><td class="t-false">F</td><td class="t-true">T</td><td class="t-true">T</td></tr>
                <tr><td>F</td><td>F</td><td class="t-true">T</td><td class="t-false">F</td><td class="t-false">F</td></tr>
              </tbody>
            </table></div>
            <p>Columns same (T, T, T, F) ⇒ <strong>p unless q ≡ p ∨ q</strong>. "Unless q, p" ka bhi yahi matlab (order se farak nahi).</p>
          </div>
        </div>

        <div class="walkthrough-card">
          <h4>📖 12 Worked Translations</h4>
          <div class="walkthrough-step">Har ek mein letters pehle tay kiye hain; "Reason" column mein dekho kaunsa rule laga.</div>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>#</th><th>Sentence</th><th>Formula</th><th>Reason</th></tr></thead>
            <tbody>
              <tr><td>1</td><td>I will go out (G) unless it rains (R).</td><td><code>¬R → G</code> ≡ <code>G ∨ R</code></td><td>p unless q = ¬q → p</td></tr>
              <tr><td>2</td><td>You will fail (F) unless you study (S).</td><td><code>¬S → F</code> ≡ <code>F ∨ S</code></td><td>Padhai nahi ⇒ fail; padhai ki toh sentence chup hai</td></tr>
              <tr><td>3</td><td>You cannot enter (E) unless you have a ticket (T).</td><td><code>¬T → ¬E</code> ≡ <code>E → T</code></td><td>p = ¬E. Contrapositive se E → T = "enter only if ticket"</td></tr>
              <tr><td>4</td><td>Unless it is sunny (S), we play indoors (I).</td><td><code>¬S → I</code> ≡ <code>I ∨ S</code></td><td>"Unless q, p" = "p unless q"</td></tr>
              <tr><td>5</td><td>Ram is smart (S) but lazy (L).</td><td><code>S ∧ L</code></td><td>"but" = AND</td></tr>
              <tr><td>6</td><td>Neither Ram (R) nor Shyam (S) came.</td><td><code>¬R ∧ ¬S</code></td><td>neither…nor</td></tr>
              <tr><td>7</td><td>Ram and Shyam did not both come.</td><td><code>¬(R ∧ S)</code></td><td>"not both" — ek aaya ho sakta hai</td></tr>
              <tr><td>8</td><td>Either tea (T) or coffee (C) is served, but not both.</td><td><code>T ⊕ C</code></td><td>"but not both" = XOR</td></tr>
              <tr><td>9</td><td>If it rains (R) and I have no umbrella (U), I get wet (W).</td><td><code>(R ∧ ¬U) → W</code></td><td>"if" ke baad poora "R and not U"</td></tr>
              <tr><td>10</td><td>You can use campus Wi-Fi (W) only if you are a CS student (C) or not a first-year (Y).</td><td><code>W → (C ∨ ¬Y)</code></td><td>"only if" ke baad wala RIGHT</td></tr>
              <tr><td>11</td><td>The alarm rings (A) if and only if there is smoke (S).</td><td><code>A ↔ S</code></td><td>iff</td></tr>
              <tr><td>12</td><td>Scoring 90+ (N) is necessary and sufficient for the scholarship (H).</td><td><code>N ↔ H</code></td><td>necessary and sufficient = ↔</td></tr>
            </tbody>
          </table>
        </div>

        <div class="walkthrough-card">
          <h4>🎯 GATE DA 2026 Q.38 (2 marks, MCQ) — Fully Solved</h4>
          <div class="walkthrough-step"><strong>Question (apne shabdon mein):</strong> Ek Creative (C) insaan Succeed (S) karega agar woh Disciplined (D) bhi ho, warna succeed nahi karega. Statements:<ul class="point-list"><li>(i) <code>C ∧ S ⇔ D</code></li><li>(ii) <code>C ⇒ (S ⇔ D)</code></li><li>(iii) <code>C ⇔ ((D ⇒ S) ∨ ¬S)</code>.</li></ul>Kaunsa sahi hai? (A) (i) aur (ii) dono (B) sirf (ii) (C) (ii) aur (iii) dono (D) sirf (iii). (Yaad: ⇒ = →, ⇔ = ↔.)</div>
          <div class="walkthrough-step"><strong>Step 1 — Sentence ko todo:</strong> Poori baat <em>sirf creative insaan</em> ke baare mein hai ⇒ main connective: <code>C → (…)</code>.<br/>
          • "succeed karega agar disciplined" ⇒ "if" ke baad D ⇒ <code>D → S</code>.<br/>
          • "warna succeed nahi karega" (not otherwise) ⇒ <code>¬D → ¬S</code>, jo 1.8 ke contrapositive se <code>S → D</code> hai.<br/>
          • Dono ka AND = <code>(D → S) ∧ (S → D)</code> ≡ <code>S ↔ D</code> (1.7).<br/>
          ⇒ Sahi translation: <strong>C → (S ↔ D)</strong> = statement (ii) ✅.</div>
          <div class="walkthrough-step"><strong>Step 2 — (i) check:</strong> Precedence se <code>C ∧ S ⇔ D</code> = <code>(C ∧ S) ↔ D</code> (1.5). Ek non-creative disciplined banda lo: C = F, S = T, D = T. (ii) = F → … = <strong>T</strong> (sentence non-creative logon ke baare mein kuch nahi kehta). (i) = (F ∧ T) ↔ T = F ↔ T = <strong>F</strong>. Alag ⇒ (i) sahi translation nahi ❌. (i) asal mein yeh kehta hai ki "har disciplined insaan creative aur successful hai" — sentence ne aisa kabhi nahi kaha.</div>
          <div class="walkthrough-step"><strong>Step 3 — (iii) check (by-case):</strong> Andar ka hissa <code>(D → S) ∨ ¬S</code>. Case S = T: <code>D → T</code> = T ⇒ poora OR = T. Case S = F: <code>¬S</code> = T ⇒ OR = T. Dono cases mein T ⇒ yeh hissa <strong>tautology</strong> hai (≡ T). Toh (iii) = <code>C ↔ T</code>, jiski value bas C ki value hai (T ↔ T = T, F ↔ T = F). Matlab (iii) sirf itna kehta hai "insaan creative hai" ❌. Jaise C = T, S = T, D = F pe (ii) = T → (T ↔ F) = <strong>F</strong> par (iii) = <strong>T</strong>.</div>
          <div class="walkthrough-step"><strong>Algebra se (iii) (1.7 ke rule ke saath):</strong> <code>(D → S) ∨ ¬S ≡ ¬D ∨ S ∨ ¬S</code>, aur <code>S ∨ ¬S</code> ≡ T, toh poora ≡ T.</div>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>C</th><th>S</th><th>D</th><th>(i) (C∧S)↔D</th><th>(ii) C→(S↔D)</th><th>(iii) C↔((D→S)∨¬S)</th></tr></thead>
            <tbody>
              <tr><td>T</td><td>T</td><td>T</td><td class="t-true">T</td><td class="t-true">T</td><td class="t-true">T</td></tr>
              <tr><td>T</td><td>T</td><td>F</td><td class="t-false">F</td><td class="t-false">F</td><td class="t-true">T</td></tr>
              <tr><td>T</td><td>F</td><td>T</td><td class="t-false">F</td><td class="t-false">F</td><td class="t-true">T</td></tr>
              <tr><td>T</td><td>F</td><td>F</td><td class="t-true">T</td><td class="t-true">T</td><td class="t-true">T</td></tr>
              <tr><td>F</td><td>T</td><td>T</td><td class="t-false">F</td><td class="t-true">T</td><td class="t-false">F</td></tr>
              <tr><td>F</td><td>T</td><td>F</td><td class="t-true">T</td><td class="t-true">T</td><td class="t-false">F</td></tr>
              <tr><td>F</td><td>F</td><td>T</td><td class="t-false">F</td><td class="t-true">T</td><td class="t-false">F</td></tr>
              <tr><td>F</td><td>F</td><td>F</td><td class="t-true">T</td><td class="t-true">T</td><td class="t-false">F</td></tr>
            </tbody>
          </table>
        </div>
        <p style="margin:8px 0;">Poori table se bhi: (ii) ka column baaki dono se alag hai, aur (ii) hi sentence ka matlab pakadta hai (C = F wali saari rows T — sentence non-creative logon ko kuch nahi kehta; C = T pe T sirf jab S, D same). <strong>Answer: (B) Only (ii).</strong></p>

        <div class="mini-card">
          <h4>⚠️ Common Mistakes</h4>
          <ul>
            <li><strong>"Unless" ko ↔ ya XOR samajhna:</strong> "Main jaaunga unless barish ho" ka matlab yeh <em>nahi</em> ki barish hui toh pakka nahi jaaunga. GATE standard: unless = ∨.</li>
            <li><strong>"but" ko kuch special samajhna</strong> — logic mein "but" = ∧.</li>
            <li><strong>"neither…nor" ko <code>¬(p ∧ q)</code> likhna</strong> — sahi <code>¬p ∧ ¬q</code>.</li>
            <li><strong>Q.38 type mein shart (C) bhool jaana</strong> — "Creative person will…" ka matlab poora rule C pe conditional hai.</li>
          </ul>
        </div>
        <p style="margin:8px 0;"><strong>🧠 One-line takeaway:</strong> p unless q = ¬q → p = p ∨ q; translation ke baad hamesha check karo ki formula exactly "mana kiye hue" case mein False hai.</p>
      `,
      trap: `"<strong>p unless q</strong>" = <code>¬q → p</code> = <code>p ∨ q</code>. "You cannot enter unless you have a ticket" = <code>¬T → ¬E</code> = <code>E → T</code> (ticket <strong>necessary</strong> hai), <code>T → E</code> NAHI.`
    },
    {
      title: '1.10 Logical Laws, Simplification, Analysis of Implication & Functional Completeness',
      lec: 'Lectures 27–34',
      beginner: `<strong>🌱 Zero-to-Hero (Laws Kyun?):</strong> Truth table 2<sup>n</sup> rows ki hoti hai — 5 variables = 32 rows. Maths mein hum <code>(a + b)(a − b)</code> ko har baar numbers daal ke check nahi karte; ek baar formula <code>a² − b²</code> prove kiya aur phir use karte rahe. Logic ke <strong>Laws</strong> bhi yahi hain: har law ek equivalence (≡) hai jo truth table se <em>ek baar</em> check ho chuki hai. Ab inhe algebra ki tarah lagakar bade formula ko chhota (simplify) kar sakte ho, ya prove kar sakte ho ki do formulas equivalent hain — bina table ke.`,
      hinglish: `<strong>Kaise use karein:</strong> Kisi formula ke kisi bhi hisse ko uske equivalent se badal sakte ho — poore formula ki value nahi badlegi (jaise maths mein <code>2 × 3</code> ki jagah 6 likh dena). Har step pe law ka naam likho, taaki galti na ho. Constants yaad rakho: <strong>T</strong> = hamesha True, <strong>F</strong> = hamesha False.`,
      html: `
        <div class="walkthrough-card">
          <h4>📖 Laws Ek-Ek Karke (har ek ka "kyun" ke saath)</h4>
          <div class="walkthrough-step">Laws aksar <strong>jodi</strong> mein aate hain: ek ∧ wala, ek ∨ wala. Ek se doosra paane ke liye ∧ ↔ ∨ aur T ↔ F swap karo (isse <em>duality</em> kehte hain).</div>
        </div>
        <div class="grid-2">
          <div class="mini-card">
            <h4>1. Identity Law</h4>
            <p><span class="formula-pill">p ∧ T ≡ p</span> <span class="formula-pill">p ∨ F ≡ p</span></p>
            <p><strong>Kyun:</strong> AND mein T jodna = "aur yeh bhi sach hai" — kuch nahi badla. OR mein F jodna = "ya yeh jhooth" — kuch nahi badla.</p>
          </div>
          <div class="mini-card">
            <h4>2. Domination Law</h4>
            <p><span class="formula-pill">p ∨ T ≡ T</span> <span class="formula-pill">p ∧ F ≡ F</span></p>
            <p><strong>Kyun:</strong> OR mein ek bhi T ho toh T. AND mein ek bhi F ho toh F. p ki value se farak hi nahi.</p>
          </div>
          <div class="mini-card">
            <h4>3. Idempotent Law</h4>
            <p><span class="formula-pill">p ∧ p ≡ p</span> <span class="formula-pill">p ∨ p ≡ p</span></p>
            <p><strong>Kyun:</strong> "p aur p" ya "p ya p" = bas p. <strong>Dhyan:</strong> baaki connectives ke saath aisa nahi: p ⊕ p ≡ F, p → p ≡ T, p ↔ p ≡ T, p ↑ p ≡ ¬p.</p>
          </div>
          <div class="mini-card">
            <h4>4. Double Negation</h4>
            <p><span class="formula-pill">¬¬p ≡ p</span></p>
            <p><strong>Kyun:</strong> Do baar ulta = seedha. "Aisa nahi hai ki barish nahi ho rahi" = "barish ho rahi hai".</p>
          </div>
          <div class="mini-card">
            <h4>5. Complement (Negation) Law</h4>
            <p><span class="formula-pill">p ∨ ¬p ≡ T</span> <span class="formula-pill">p ∧ ¬p ≡ F</span></p>
            <p><strong>Kyun:</strong> p aur ¬p mein se ek hamesha T hai (toh OR = T), aur dono kabhi saath T nahi (toh AND = F). (1.6 ki tautology/contradiction.)</p>
          </div>
          <div class="mini-card">
            <h4>6. Commutative Law</h4>
            <p><span class="formula-pill">p ∧ q ≡ q ∧ p</span> <span class="formula-pill">p ∨ q ≡ q ∨ p</span></p>
            <p>⊕, ↔, ↑, ↓ bhi commutative. <strong>→ NAHI:</strong> p → q ≢ q → p (row p = F, q = T).</p>
          </div>
          <div class="mini-card">
            <h4>7. Associative Law</h4>
            <p><span class="formula-pill">(p ∧ q) ∧ r ≡ p ∧ (q ∧ r)</span> <span class="formula-pill">(p ∨ q) ∨ r ≡ p ∨ (q ∨ r)</span></p>
            <p>⊕ aur ↔ bhi associative ✅.<br/><strong>Associative NAHI ❌:</strong></p>
            <ul>
              <li><strong>→</strong>: p = F, q = T, r = F pe <code>(p → q) → r</code> = F, <code>p → (q → r)</code> = T (1.7).</li>
              <li><strong>↑ (NAND)</strong>: p = T, q = T, r = F pe alag (1.2).</li>
              <li><strong>↓ (NOR)</strong>: p = F, q = F, r = T pe alag (1.2).</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>8. Distributive Law</h4>
            <p><span class="formula-pill">p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r)</span></p>
            <p><span class="formula-pill">p ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r)</span></p>
            <p><strong>Kyun:</strong> Pehla maths jaisa hai: a × (b + c) = ab + ac. Doosra maths mein galat hota (a + bc ≠ (a+b)(a+c)) par logic mein sahi hai! Check: p = T ⇒ dono side T. p = F ⇒ dono side <code>q ∧ r</code>. ✅</p>
          </div>
          <div class="mini-card">
            <h4>9. De Morgan's Law</h4>
            <p><span class="formula-pill">¬(p ∧ q) ≡ ¬p ∨ ¬q</span> <span class="formula-pill">¬(p ∨ q) ≡ ¬p ∧ ¬q</span></p>
            <p><strong>Kyun (words):</strong> "Ram amir aur mashhoor dono hai — yeh galat hai" = "Ram amir nahi, ya mashhoor nahi (ya dono nahi)". "Na chai na coffee" = "chai nahi aur coffee nahi".</p>
            <p><strong>Rule:</strong> ¬ bracket ke andar ghuse toh har variable pe ¬ lagta hai aur <strong>∧ ↔ ∨ flip</strong>. Zyada variables pe bhi: <code>¬(p ∧ q ∧ r) ≡ ¬p ∨ ¬q ∨ ¬r</code>.</p>
          </div>
          <div class="mini-card">
            <h4>9a. De Morgan Truth Table Check</h4>
            <div class="table-wrap"><table>
              <thead><tr><th>p</th><th>q</th><th>p ∧ q</th><th>¬(p ∧ q)</th><th>¬p</th><th>¬q</th><th>¬p ∨ ¬q</th></tr></thead>
              <tbody>
                <tr><td>T</td><td>T</td><td class="t-true">T</td><td class="t-false">F</td><td class="t-false">F</td><td class="t-false">F</td><td class="t-false">F</td></tr>
                <tr><td>T</td><td>F</td><td class="t-false">F</td><td class="t-true">T</td><td class="t-false">F</td><td class="t-true">T</td><td class="t-true">T</td></tr>
                <tr><td>F</td><td>T</td><td class="t-false">F</td><td class="t-true">T</td><td class="t-true">T</td><td class="t-false">F</td><td class="t-true">T</td></tr>
                <tr><td>F</td><td>F</td><td class="t-false">F</td><td class="t-true">T</td><td class="t-true">T</td><td class="t-true">T</td><td class="t-true">T</td></tr>
              </tbody>
            </table></div>
            <p>4th aur last column same (F, T, T, T) ✅. Yeh NAND ka column hai — isliye NAND = "NOT of AND" = "¬p ∨ ¬q".</p>
          </div>
          <div class="mini-card">
            <h4>10. Absorption Law</h4>
            <p><span class="formula-pill">p ∨ (p ∧ q) ≡ p</span> <span class="formula-pill">p ∧ (p ∨ q) ≡ p</span></p>
            <p><strong>Kyun:</strong> p = T ⇒ dono side T. p = F ⇒ <code>p ∧ q</code> = F toh pehla F; aur <code>p ∧ (…)</code> = F. Dono cases mein answer = p. q "absorb" ho gaya (gayab)!</p>
          </div>
          <div class="mini-card">
            <h4>11. Implication Laws</h4>
            <ul>
              <li><span class="formula-pill">p → q ≡ ¬p ∨ q</span> (1.7) — sabse important</li>
              <li><span class="formula-pill">p → q ≡ ¬q → ¬p</span> (contrapositive, 1.8)</li>
              <li><span class="formula-pill">¬(p → q) ≡ p ∧ ¬q</span> (1.7)</li>
              <li><span class="formula-pill">p ∨ q ≡ ¬p → q</span> (pehle law mein p ki jagah ¬p rakho, ¬¬p = p)</li>
              <li><span class="formula-pill">p ∧ q ≡ ¬(p → ¬q)</span> (p → ¬q ≡ ¬p ∨ ¬q; uska NOT De Morgan se p ∧ q)</li>
              <li>Shortcuts: T → p ≡ p, F → p ≡ T, p → T ≡ T, p → F ≡ ¬p, p → p ≡ T</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>12. Bi-implication Laws</h4>
            <ul>
              <li><span class="formula-pill">p ↔ q ≡ (p → q) ∧ (q → p)</span></li>
              <li><span class="formula-pill">p ↔ q ≡ (p ∧ q) ∨ (¬p ∧ ¬q)</span></li>
              <li><span class="formula-pill">p ↔ q ≡ ¬p ↔ ¬q</span></li>
              <li><span class="formula-pill">¬(p ↔ q) ≡ p ↔ ¬q ≡ ¬p ↔ q ≡ p ⊕ q</span></li>
            </ul>
            <p>Sab 1.4 aur 1.7 mein truth table se check ho chuke.</p>
          </div>
          <div class="mini-card">
            <h4>13. Exportation Law</h4>
            <p><span class="formula-pill">(p ∧ q) → r ≡ p → (q → r)</span></p>
            <p><strong>Words:</strong> "Agar barish ho <em>aur</em> chhata na ho, toh bheegoge" = "Agar barish ho, toh (agar chhata na ho toh bheegoge)".</p>
            <p><strong>Laws se proof:</strong> <code>(p ∧ q) → r</code> ≡ <code>¬(p ∧ q) ∨ r</code> [Impl] ≡ <code>¬p ∨ ¬q ∨ r</code> [De Morgan] ≡ <code>¬p ∨ (q → r)</code> [Impl] ≡ <code>p → (q → r)</code> [Impl]. (By-case proof 1.7 mein.)</p>
          </div>
        </div>

        <div class="walkthrough-card">
          <h4>🧮 Simplification 1: <code>¬(p ∨ (¬p ∧ q))</code></h4>
          <div class="walkthrough-step"><code>¬(p ∨ (¬p ∧ q))</code></div>
          <div class="walkthrough-step">≡ <code>¬p ∧ ¬(¬p ∧ q)</code> &nbsp; [De Morgan: ¬(A ∨ B) ≡ ¬A ∧ ¬B]</div>
          <div class="walkthrough-step">≡ <code>¬p ∧ (¬¬p ∨ ¬q)</code> ≡ <code>¬p ∧ (p ∨ ¬q)</code> &nbsp; [De Morgan, Double Negation]</div>
          <div class="walkthrough-step">≡ <code>(¬p ∧ p) ∨ (¬p ∧ ¬q)</code> &nbsp; [Distributive]</div>
          <div class="walkthrough-step">≡ <code>F ∨ (¬p ∧ ¬q)</code> ≡ <strong><code>¬p ∧ ¬q</code></strong> &nbsp; [Complement, Identity]</div>
        </div>
        <div class="grid-2">
          <div class="walkthrough-card">
            <h4>🧮 Simplification 2: <code>(p ∧ q) ∨ (p ∧ ¬q)</code></h4>
            <div class="walkthrough-step">≡ <code>p ∧ (q ∨ ¬q)</code> &nbsp; [Distributive, ulta lagaya — p "common" nikaala]</div>
            <div class="walkthrough-step">≡ <code>p ∧ T</code> &nbsp; [Complement]</div>
            <div class="walkthrough-step">≡ <strong><code>p</code></strong> &nbsp; [Identity]</div>
          </div>
          <div class="walkthrough-card">
            <h4>🧮 Simplification 3: <code>(p → q) ∧ (p → ¬q)</code></h4>
            <div class="walkthrough-step">≡ <code>(¬p ∨ q) ∧ (¬p ∨ ¬q)</code> &nbsp; [Implication]</div>
            <div class="walkthrough-step">≡ <code>¬p ∨ (q ∧ ¬q)</code> &nbsp; [Distributive, ¬p common]</div>
            <div class="walkthrough-step">≡ <code>¬p ∨ F</code> ≡ <strong><code>¬p</code></strong> &nbsp; [Complement, Identity]</div>
            <div class="walkthrough-step"><strong>Matlab:</strong> agar p se q bhi nikle aur ¬q bhi, toh p jhootha hi hoga.</div>
          </div>
          <div class="walkthrough-card">
            <h4>🧮 Simplification 4: <code>¬(¬p ∧ q) ∧ (p ∨ q)</code></h4>
            <div class="walkthrough-step">≡ <code>(p ∨ ¬q) ∧ (p ∨ q)</code> &nbsp; [De Morgan + Double Negation]</div>
            <div class="walkthrough-step">≡ <code>p ∨ (¬q ∧ q)</code> &nbsp; [Distributive, p common]</div>
            <div class="walkthrough-step">≡ <code>p ∨ F</code> ≡ <strong><code>p</code></strong> &nbsp; [Complement, Identity]</div>
          </div>
          <div class="walkthrough-card">
            <h4>🧮 Simplification 5: <code>(p → q) → p</code></h4>
            <div class="walkthrough-step">≡ <code>¬(¬p ∨ q) ∨ p</code> &nbsp; [Implication do baar]</div>
            <div class="walkthrough-step">≡ <code>(p ∧ ¬q) ∨ p</code> &nbsp; [De Morgan + Double Negation]</div>
            <div class="walkthrough-step">≡ <strong><code>p</code></strong> &nbsp; [Absorption: p ∨ (p ∧ ¬q) ≡ p]</div>
            <div class="walkthrough-step"><strong>Bonus:</strong> isse <code>((p → q) → p) → p</code> ≡ <code>p → p</code> ≡ T — tautology (Peirce's Law).</div>
          </div>
        </div>
        <div class="walkthrough-card">
          <h4>🧮 Simplification 6: Laws se Tautology Prove Karo — <code>(p ∧ (p → q)) → q</code></h4>
          <div class="walkthrough-step">≡ <code>(p ∧ (¬p ∨ q)) → q</code> &nbsp; [Implication]</div>
          <div class="walkthrough-step">≡ <code>((p ∧ ¬p) ∨ (p ∧ q)) → q</code> ≡ <code>(F ∨ (p ∧ q)) → q</code> ≡ <code>(p ∧ q) → q</code> &nbsp; [Distributive, Complement, Identity]</div>
          <div class="walkthrough-step">≡ <code>¬(p ∧ q) ∨ q</code> ≡ <code>¬p ∨ ¬q ∨ q</code> &nbsp; [Implication, De Morgan]</div>
          <div class="walkthrough-step">≡ <code>¬p ∨ T</code> ≡ <strong>T</strong> &nbsp; [Complement, Domination] ⇒ Tautology ✅ (1.6 Worked Example 1 wala hi formula — ab algebra se.)</div>
        </div>

        <div class="walkthrough-card">
          <h4>📖 Analysis of Implication: Jab → ke ek taraf ∧ ya ∨ ho</h4>
          <div class="walkthrough-step"><strong>Problem:</strong> <code>(p ∨ q) → r</code> jaise formulas ko chhote implications mein todna. Har ek ko <code>A → B ≡ ¬A ∨ B</code> se derive karte hain.</div>
          <div class="walkthrough-step"><strong>Rule 1:</strong> <span class="formula-pill">(p ∨ q) → r ≡ (p → r) ∧ (q → r)</span><br/>
          Proof: <code>¬(p ∨ q) ∨ r</code> ≡ <code>(¬p ∧ ¬q) ∨ r</code> ≡ <code>(¬p ∨ r) ∧ (¬q ∨ r)</code> [Distributive] ≡ <code>(p → r) ∧ (q → r)</code>.<br/>
          Words: "Barish ho <em>ya</em> toofan, match cancel" = "barish ho toh cancel" <strong>AND</strong> "toofan ho toh cancel".</div>
          <div class="walkthrough-step"><strong>Rule 2 (counter-intuitive!):</strong> <span class="formula-pill">(p ∧ q) → r ≡ (p → r) ∨ (q → r)</span><br/>
          Proof: <code>¬(p ∧ q) ∨ r</code> ≡ <code>¬p ∨ ¬q ∨ r</code> ≡ <code>(¬p ∨ r) ∨ (¬q ∨ r)</code> [Idempotent: r ∨ r ≡ r] ≡ <code>(p → r) ∨ (q → r)</code>.</div>
          <div class="walkthrough-step"><strong>Rule 3:</strong> <span class="formula-pill">p → (q ∧ r) ≡ (p → q) ∧ (p → r)</span><br/>
          Proof: <code>¬p ∨ (q ∧ r)</code> ≡ <code>(¬p ∨ q) ∧ (¬p ∨ r)</code> [Distributive].</div>
          <div class="walkthrough-step"><strong>Rule 4:</strong> <span class="formula-pill">p → (q ∨ r) ≡ (p → q) ∨ (p → r)</span><br/>
          Proof: <code>¬p ∨ q ∨ r</code> ≡ <code>(¬p ∨ q) ∨ (¬p ∨ r)</code> [Idempotent: ¬p ∨ ¬p ≡ ¬p].</div>
          <div class="walkthrough-step"><strong>Memory trick:</strong> Hypothesis (LEFT) side ka ∧/∨ bahar aate hi <strong>flip</strong> ho jaata hai (Rule 1, 2). Conclusion (RIGHT) side ka ∧/∨ <strong>same</strong> rehta hai (Rule 3, 4). Kyunki left side pe ¬ lagta hai (De Morgan), right pe nahi.</div>
          <div class="walkthrough-step"><strong>Galat version ka counter-example:</strong> <code>(p ∧ q) → r</code> ≢ <code>(p → r) ∧ (q → r)</code>. Row p = T, q = F, r = F: left = (T ∧ F) → F = F → F = <strong>T</strong>; right = (T → F) ∧ (F → F) = F ∧ T = <strong>F</strong>. Alag! Isi tarah <code>(p ∨ q) → r</code> ≢ <code>(p → r) ∨ (q → r)</code> (wahi row: left F, right T).</div>
        </div>

        <div class="walkthrough-card">
          <h4>🔌 Functional Completeness</h4>
          <div class="walkthrough-step"><strong>Kyun chahiye:</strong> Circuit banane wale ko jaanna hai: kya kuch hi gates se <em>har</em> possible truth table ban sakti hai? Agar haan, toh baaki gates ki zaroorat nahi.</div>
          <div class="walkthrough-step"><strong>Definition:</strong> Connectives ka ek set <strong>functionally complete</strong> hai agar <em>har</em> Boolean function (1.5 ke 2<sup>2<sup>n</sup></sup> mein se har ek) sirf un connectives se likha ja sake.</div>
          <div class="walkthrough-step"><strong>Step 1 — {¬, ∧, ∨} complete hai:</strong> Kisi bhi truth table ki har T wali row ke liye un variables ka AND likho (T variable seedha, F variable pe ¬) — aise piece ko <em>literal</em> ka AND kehte hain (literal = variable ya uska ¬). Phir in sab ka OR. Example XOR (T rows: (T,F) aur (F,T)): <code>p ⊕ q ≡ (p ∧ ¬q) ∨ (¬p ∧ q)</code>. Koi T row na ho toh <code>p ∧ ¬p</code> likh do.</div>
          <div class="walkthrough-step"><strong>Step 2 — Chhote sets:</strong><br/>
          • <strong>{¬, ∧}</strong> ✅: ∨ banao De Morgan se — <code>p ∨ q ≡ ¬(¬p ∧ ¬q)</code>.<br/>
          • <strong>{¬, ∨}</strong> ✅: <code>p ∧ q ≡ ¬(¬p ∨ ¬q)</code>.<br/>
          • <strong>{¬, →}</strong> ✅: <code>p ∨ q ≡ ¬p → q</code>, toh {¬, ∨} ban gaya.</div>
          <div class="walkthrough-step"><strong>Step 3 — Akela NAND {↑} ✅:</strong> <code>¬p ≡ p ↑ p</code> (¬(p ∧ p) = ¬p). <code>p ∧ q ≡ ¬(p ↑ q) ≡ (p ↑ q) ↑ (p ↑ q)</code>. ¬ aur ∧ dono ban gaye ⇒ complete.<br/>
          <strong>Akela NOR {↓} ✅:</strong> <code>¬p ≡ p ↓ p</code>. <code>p ∨ q ≡ (p ↓ q) ↓ (p ↓ q)</code>. ¬ aur ∨ ban gaye ⇒ complete.</div>
          <div class="walkthrough-step"><strong>Step 4 — Incomplete sets (kyun?):</strong> {∧, ∨}, {→}, {∧, ∨, →, ↔} — inme har connective "T in, T out" hai: saare inputs T hon toh output T hi aata hai (T ∧ T = T, T ∨ T = T, T → T = T, T ↔ T = T). Toh in se bana koi bhi formula, saare variables T hone pe, T hi dega. Par ¬p ko p = T pe F dena chahiye ⇒ ¬ kabhi nahi ban sakta ⇒ <strong>incomplete</strong>. Aur {¬} akela unary hai, do variables ko jod hi nahi sakta.</div>
        </div>

        <div class="mini-card">
          <h4>⚠️ Common Mistakes</h4>
          <ul>
            <li>De Morgan mein ∧ ↔ ∨ flip bhoolna: <code>¬(p ∧ q)</code> ko <code>¬p ∧ ¬q</code> likhna (yeh NOR hai!).</li>
            <li>→ ko commutative/associative maan ke rearrange karna.</li>
            <li><code>(p ∧ q) → r</code> ko <code>(p → r) ∧ (q → r)</code> likhna — sahi hai <strong>∨</strong>.</li>
            <li>Distributive ka sirf maths wala version yaad rakhna — logic mein ∨ bhi ∧ pe distribute hota hai.</li>
          </ul>
        </div>

        <div class="walkthrough-card">
          <h4>🎯 GATE-Style Practice (Solved)</h4>
          <div class="walkthrough-step"><strong>Q1 (MSQ).</strong> Kaun-se sets functionally complete hain? (A) {↑} (B) {∧, →} (C) {¬, ∨} (D) {∨, ↔}<br/>
          <strong>Solution:</strong> (A) ✅ NAND akela. (B) ∧ aur → dono "T in, T out" ⇒ ¬ nahi banta ❌. (C) ✅. (D) ∨ aur ↔ dono "T in, T out" ❌. <strong>Answer: (A), (C).</strong></div>
          <div class="walkthrough-step"><strong>Q2.</strong> <code>(p ∧ q) → (p ∨ q)</code> kya hai?<br/>
          <strong>Solution:</strong> ≡ <code>¬(p ∧ q) ∨ p ∨ q</code> ≡ <code>¬p ∨ ¬q ∨ p ∨ q</code> ≡ <code>(¬p ∨ p) ∨ (¬q ∨ q)</code> ≡ T ∨ T ≡ T ⇒ <strong>Tautology</strong>. (By-case: right F ⇒ p = q = F ⇒ left F ⇒ contradiction ✅.)</div>
          <div class="walkthrough-step"><strong>Q3.</strong> <code>¬(p → (q → r))</code> ko simplify karo.<br/>
          <strong>Solution:</strong> Exportation: <code>p → (q → r) ≡ (p ∧ q) → r</code>. Negation of implication: <code>¬(A → B) ≡ A ∧ ¬B</code> ⇒ <strong><code>p ∧ q ∧ ¬r</code></strong>.</div>
        </div>
        <p style="margin:8px 0;"><strong>🧠 One-line takeaway:</strong> Laws = pehle se check ki hui equivalences; implication ko <code>¬p ∨ q</code> mein badlo, phir De Morgan + Distributive + Complement se simplify karo.</p>
      `,
      trap: `<code>(p ∧ q) → r ≡ (p → r) <strong>∨</strong> (q → r)</code> (∧ nahi!) aur <code>(p ∨ q) → r ≡ (p → r) <strong>∧</strong> (q → r)</code>. Left side ka connective bahar aate hi flip hota hai.`
    },
    {
      title: '1.11 Logical Arguments, Rules of Inference, Fallacies & The Inference Symbols (→ vs ⊨ vs ⊢)',
      lec: 'Lectures 35–37',
      beginner: `<strong>🌱 Zero-to-Hero (Logical Argument Kya Hota Hai?):</strong> Socho tum Detective ho! Tumhare paas kuch pakke saboot (<strong>Premises</strong>) hain — e.g. "Agar chor aaya hota toh alarm bajta" aur "Alarm nahi baja". In sabooton se tum jo nateeja (<strong>Conclusion</strong>) nikalte ho ("Chor nahi aaya"), wahi Logical Argument hai! Sawaal yeh: kya nateeja <em>pakka</em> sabooton se nikalta hai, ya tumne andaaza lagaya? <strong>Rules of Inference</strong> wahi valid detective steps hain jinse 100% pakka conclusion nikalta hai. Yahi AI ke knowledge-based agents ka base hai.`,
      hinglish: `<strong>Definitions:</strong> <strong>Argument</strong> = kuch premises P1, P2, …, Pn aur ek conclusion C (likhte hain "P1, P2, …, Pn ∴ C", ∴ = "isliye"). Argument <strong>valid</strong> hai agar <em>jab bhi saare premises True hon, conclusion bhi True ho</em>. Formal test: argument valid hai <strong>jab aur sirf jab</strong> <code>(P1 ∧ P2 ∧ … ∧ Pn) → C</code> ek <strong>tautology</strong> hai.`,
      html: `
        <div class="grid-2">
          <div class="mini-card">
            <h4>🔎 Valid ka Matlab (aur kya NAHI)</h4>
            <ul>
              <li>Valid = <strong>structure</strong> sahi hai: premises sach hon toh conclusion sach hona hi padega.</li>
              <li>Valid argument ka conclusion False ho sakta hai — agar koi premise False ho! Example: "Agar 2 + 2 = 5 toh chaand cheese ka hai. 2 + 2 = 5. ∴ Chaand cheese ka hai." Structure valid hai, par premise galat hai.</li>
              <li>Valid + saare premises sach = <strong>sound</strong> argument — tab conclusion pakka sach.</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>🧪 Validity Kaise Check Karein</h4>
            <ul>
              <li><strong>Truth table:</strong> sirf woh rows dekho jahan saare premises T hain ("critical rows"). Har critical row mein C bhi T ⇒ valid.</li>
              <li><strong>By-case (tez):</strong> maano saare premises T aur C = F. Contradiction aaye ⇒ <strong>valid</strong>. Consistent assignment mile ⇒ woh counterexample ⇒ <strong>invalid</strong>. (Yeh 1.6 ka hi method hai, <code>(P1 ∧ … ∧ Pn) → C</code> pe.)</li>
              <li><strong>Rules of inference:</strong> premises se step-by-step C derive karo (neeche).</li>
            </ul>
          </div>
        </div>

        <div class="walkthrough-card">
          <h4>📖 Worked Example 1 (Truth table, critical rows): p → q, p ∴ q</h4>
          <div class="walkthrough-step">Rows (p,q) = TT, TF, FT, FF. Premise <code>p → q</code> = T, F, T, T. Premise <code>p</code> = T, T, F, F. Dono T sirf row <strong>TT</strong> mein (critical row). Wahan C = q = <strong>T</strong> ✅ ⇒ <strong>Valid</strong>. (Is rule ka naam <strong>Modus Ponens</strong>.)</div>
        </div>
        <div class="walkthrough-card">
          <h4>📖 Worked Example 2 (By-case, 3 variables): p → q, q → r, ¬r ∴ ¬p</h4>
          <div class="walkthrough-step"><strong>Maano</strong> premises T aur conclusion F. ¬p = F ⇒ <strong>p = T</strong>. ¬r = T ⇒ <strong>r = F</strong>.</div>
          <div class="walkthrough-step"><code>p → q</code> = T aur p = T ⇒ <strong>q = T</strong>. Ab <code>q → r</code> = T → F = F, par isse T hona tha. <strong>Contradiction</strong> ⇒ <strong>Valid</strong>.</div>
          <div class="walkthrough-step"><strong>English mein:</strong> "Barish ⇒ sadak geeli. Sadak geeli ⇒ match cancel. Match cancel nahi hua. ∴ Barish nahi hui." ✅</div>
        </div>
        <div class="walkthrough-card">
          <h4>📖 Worked Example 3 (Invalid): p ∨ q, p → r ∴ r</h4>
          <div class="walkthrough-step"><strong>Maano</strong> conclusion F: <strong>r = F</strong>. <code>p → r</code> = T aur r = F ⇒ <strong>p = F</strong>. <code>p ∨ q</code> = T aur p = F ⇒ <strong>q = T</strong>.</div>
          <div class="walkthrough-step">Check: p ∨ q = F ∨ T = T ✓, p → r = F → F = T ✓, r = F. Saare premises T, conclusion F — consistent! ⇒ Counterexample <strong>p = F, q = T, r = F</strong> ⇒ <strong>Invalid</strong>.</div>
        </div>

        <p style="margin:8px 0;"><strong>Rules of Inference:</strong> chhote, pehle se valid argument-patterns jinhe step-by-step jodkar bade arguments prove karte hain. Table mein <code>⊢</code> ko padho "se derive hota hai" (poori detail neeche "Teen Symbols" mein).</p>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Rule of Inference</th><th>Premises ⊢ Conclusion</th><th>Tautology roop</th><th>Hinglish Example</th></tr></thead>
            <tbody>
              <tr><td><strong>Modus Ponens (MP)</strong></td><td><span class="formula-pill">p → q, p ⊢ q</span></td><td><code>((p → q) ∧ p) → q</code></td><td>Barish → geela; barish hui ⇒ geela pakka</td></tr>
              <tr><td><strong>Modus Tollens (MT)</strong></td><td><span class="formula-pill">p → q, ¬q ⊢ ¬p</span></td><td><code>((p → q) ∧ ¬q) → ¬p</code></td><td>Sadak geeli nahi ⇒ barish nahi hui</td></tr>
              <tr><td><strong>Hypothetical Syllogism (HS)</strong></td><td><span class="formula-pill">p → q, q → r ⊢ p → r</span></td><td><code>((p → q) ∧ (q → r)) → (p → r)</code></td><td>Chain of arrows</td></tr>
              <tr><td><strong>Disjunctive Syllogism (DS)</strong></td><td><span class="formula-pill">p ∨ q, ¬p ⊢ q</span></td><td><code>((p ∨ q) ∧ ¬p) → q</code></td><td>Chai ya coffee; chai nahi ⇒ coffee</td></tr>
              <tr><td><strong>Addition</strong></td><td><span class="formula-pill">p ⊢ p ∨ q</span></td><td><code>p → (p ∨ q)</code></td><td>Ram aaya ⇒ "Ram ya Shyam aaya" bhi sach</td></tr>
              <tr><td><strong>Simplification</strong></td><td><span class="formula-pill">p ∧ q ⊢ p</span></td><td><code>(p ∧ q) → p</code></td><td>Dono aaye ⇒ Ram aaya</td></tr>
              <tr><td><strong>Conjunction</strong></td><td><span class="formula-pill">p, q ⊢ p ∧ q</span></td><td><code>(p ∧ q) → (p ∧ q)</code></td><td>Do alag facts ko jod do</td></tr>
              <tr><td><strong>Resolution</strong></td><td><span class="formula-pill">p ∨ q, ¬p ∨ r ⊢ q ∨ r</span></td><td><code>((p ∨ q) ∧ (¬p ∨ r)) → (q ∨ r)</code></td><td>p aur ¬p cancel ho gaye (AI mein bahut use)</td></tr>
            </tbody>
          </table>
        </div>
        <p style="margin:8px 0;">Har "Tautology roop" ko 1.6 ke by-case se check kar sakte ho (MP aur HS wahan already kiye).</p>

        <div class="walkthrough-card">
          <h4>📖 Worked Example 4 (Rules se derivation): Premises (1) p ∨ q, (2) ¬p ∨ r, (3) ¬r. Prove: q</h4>
          <div class="walkthrough-step">(4) <code>q ∨ r</code> — Resolution on (1), (2) [p aur ¬p cancel]</div>
          <div class="walkthrough-step">(5) <code>q</code> — Disjunctive Syllogism on (4), (3) [r nahi ⇒ q] ✅</div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>❌ Fallacy 1: Affirming the Consequent</h4>
            <p><strong>Form:</strong> p → q, q ∴ p &nbsp; (INVALID)</p>
            <p><strong>Example:</strong> "Barish hui toh sadak geeli. Sadak geeli hai. ∴ Barish hui." — Galat! Tanker se bhi geeli ho sakti hai.</p>
            <p><strong>Counterexample row:</strong> p = F, q = T ⇒ p → q = T, q = T (premises T), par p = F. (1.6 Worked Example 2.) Yeh converse wali galti hai.</p>
          </div>
          <div class="mini-card">
            <h4>❌ Fallacy 2: Denying the Antecedent</h4>
            <p><strong>Form:</strong> p → q, ¬p ∴ ¬q &nbsp; (INVALID)</p>
            <p><strong>Example:</strong> "Barish hui toh sadak geeli. Barish nahi hui. ∴ Sadak geeli nahi." — Galat! Phir tanker.</p>
            <p><strong>Counterexample row:</strong> p = F, q = T ⇒ p → q = T, ¬p = T (premises T), par ¬q = F. Yeh inverse wali galti hai.</p>
          </div>
        </div>

        <div class="walkthrough-card">
          <h4>📖 Teen Symbols: → vs ⊨ vs ⊢ (aur ⇒)</h4>
          <div class="walkthrough-step"><strong>→ (Implication connective):</strong> formula ke <em>andar</em> ka symbol. <code>p → q</code> ek formula hai — kisi row mein T, kisi mein F.</div>
          <div class="walkthrough-step"><strong>⊨ (Semantic entailment, "entails"):</strong> <code>X ⊨ Y</code> ka matlab: <em>har</em> assignment jismein X True hai, usme Y bhi True hai (X ka har model, Y ka bhi model hai). Yeh formulas ke <em>baare mein</em> statement hai, truth tables (meanings) se check hota hai. <code>⊨ A</code> (left khaali) = A tautology hai. Argument valid hai = premises ⊨ conclusion.</div>
          <div class="walkthrough-step"><strong>⊢ (Syntactic derivation, "proves"):</strong> <code>X ⊢ Y</code> ka matlab: rules of inference laga ke X se Y <em>derive</em> kiya ja sakta hai (Worked Example 4 jaisa). Yeh symbols ke saath "khel" hai, truth table nahi.</div>
          <div class="walkthrough-step"><strong>⇒:</strong> Kai textbooks ⇒ ko "logically implies" (⊨ jaisa meta-symbol) ke liye use karte hain. Par <strong>GATE DA papers mein ⇒ ko seedha → connective ki tarah</strong> use kiya gaya hai (2024 Q.29, 2026 Q.24, Q.38). Question ke context se padho.</div>
          <div class="walkthrough-step"><span class="badge warn">OPTIONAL</span> Propositional logic mein ek sahi (sound aur complete) rule-set ke saath <code>X ⊢ Y</code> aur <code>X ⊨ Y</code> hamesha saath sach hote hain — jo derive ho sakta hai woh sach mein entail hota hai, aur ulta.</div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>🔑 Entailment ke 3 Equivalent Roop</h4>
            <p>Yeh teeno <strong>ek hi baat</strong> hain:</p>
            <ul>
              <li><strong>(a)</strong> <code>X ⊨ Y</code></li>
              <li><strong>(b)</strong> <code>X → Y</code> ek <strong>tautology</strong> (valid) hai</li>
              <li><strong>(c)</strong> <code>X ∧ ¬Y</code> <strong>unsatisfiable</strong> (har row mein False) hai</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>🤔 Kyun ek hi baat?</h4>
            <ul>
              <li><strong>(a) aur (b) same kyun:</strong> <code>X → Y</code> sirf us row mein False hota hai jahan X = T, Y = F. "Kabhi aisi row nahi" = "X true ho toh Y true" = entailment.</li>
              <li><strong>(b) aur (c) same kyun:</strong> <code>X → Y ≡ ¬X ∨ Y</code>, aur uska negation <code>X ∧ ¬Y</code> (1.7). A tautology hai jab ¬A contradiction ho (1.6).</li>
              <li>(c) ko <strong>proof by refutation</strong> kehte hain: "maan lo X sach aur Y jhooth — agar contradiction aaye toh X ⊨ Y". By-case method yahi karta hai!</li>
              <li>Bonus: <code>A ≡ B</code> tabhi jab <code>A ⊨ B</code> aur <code>B ⊨ A</code> dono.</li>
            </ul>
          </div>
        </div>

        <div class="walkthrough-card">
          <h4>🎯 GATE DA 2026 Q.24 (1 mark, MSQ) — Fully Solved</h4>
          <div class="walkthrough-step"><strong>Question (apne shabdon mein):</strong> Sentence X, sentence Y ko <em>entail</em> karta hai agar jab bhi X True ho, Y bhi True ho. Agar X entails Y, toh kaunse statements sahi hain? (A) X ⇒ Y (B) X ∧ ¬Y is FALSE (C) if X then Y (D) if Y then X</div>
          <div class="walkthrough-step"><strong>(A) X ⇒ Y:</strong> Entailment ka roop (b): <code>X → Y</code> har assignment pe True (valid) hai ⇒ <strong>sahi</strong> ✅.</div>
          <div class="walkthrough-step"><strong>(B) X ∧ ¬Y is FALSE:</strong> Roop (c): <code>X ∧ ¬Y</code> har assignment pe False (unsatisfiable) ⇒ <strong>sahi</strong> ✅.</div>
          <div class="walkthrough-step"><strong>(C) if X then Y:</strong> Yeh (A) ka hi English roop hai ("if X then Y" = X → Y) ⇒ <strong>sahi</strong> ✅.</div>
          <div class="walkthrough-step"><strong>(D) if Y then X:</strong> Yeh converse hai — follow nahi karta. Counterexample: X = <code>p ∧ q</code>, Y = <code>p</code>. X True ⇒ p True ⇒ Y True, toh X ⊨ Y ✅. Par p = T, q = F pe Y = T aur X = F ⇒ <code>Y → X</code> = T → F = F. Toh "if Y then X" hamesha sach nahi ❌.</div>
          <div class="walkthrough-step"><strong>Answer: (A), (B), (C).</strong></div>
        </div>

        <div class="mini-card">
          <h4>⚠️ Common Mistakes</h4>
          <ul>
            <li><strong>Valid ko "conclusion sach hai" samajhna</strong> — valid sirf structure ki baat hai.</li>
            <li><strong>Affirming the consequent / denying the antecedent</strong> ko valid samajhna — dono ka counterexample p = F, q = T.</li>
            <li><strong>p ∨ q, p ∴ ¬q</strong> ko valid maan lena — logic ka OR inclusive hai; p = T, q = T pe premises T par ¬q = F ⇒ invalid.</li>
            <li><strong>→ aur ⊨ mix karna:</strong> <code>X → Y</code> ek formula hai (kabhi T kabhi F); <code>X ⊨ Y</code> kehta hai ki woh formula <em>hamesha</em> T hai.</li>
          </ul>
        </div>

        <div class="walkthrough-card">
          <h4>🎯 Practice (Solved, MSQ)</h4>
          <div class="walkthrough-step"><strong>Q.</strong> Kaunse arguments valid hain? (A) p → q, ¬q ∴ ¬p (B) p ∨ q, p ∴ ¬q (C) p → q, p → r ∴ p → (q ∧ r) (D) p → q ∴ q → p</div>
          <div class="walkthrough-step"><strong>Solution:</strong> (A) Modus Tollens ✅. (B) p = T, q = T: premises T, ¬q = F ⇒ invalid ❌. (C) Conclusion F ⇒ p = T aur <code>q ∧ r</code> = F; premises T aur p = T ⇒ q = T, r = T ⇒ <code>q ∧ r</code> = T — contradiction ⇒ valid ✅ (Analysis of Implication Rule 3). (D) Converse; p = F, q = T pe premise T, conclusion F ❌. <strong>Answer: (A), (C).</strong></div>
        </div>
        <p style="margin:8px 0;"><strong>🧠 One-line takeaway:</strong> Argument valid = (premises ka AND) → conclusion tautology = premises ∧ ¬conclusion unsatisfiable; X ⊨ Y ka matlab bhi exactly yahi.</p>
      `,
      trap: `<strong>Entailment X ⊨ Y</strong> = <code>X → Y</code> <strong>valid</strong> = <code>X ∧ ¬Y</code> <strong>unsatisfiable</strong> (teeno ek hi baat). "If Y then X" (converse) entailment se follow NAHI karta.`
    },
    {
      title: '1.12 Summary & Revision Sheet (Module 1)',
      lec: 'Revision • L1–L37',
      hinglish: `<strong>Yeh section revision ke liye hai.</strong> Saari tables aur formulas jo upar ek-ek karke samjhaaye gaye, yahan ek jagah hain. Koi cheez samajh na aaye toh brackets mein diye section number pe wapas jaao.`,
      html: `
        <div class="walkthrough-card">
          <h4>📋 Summary Table: Sab 8 Connectives Ek Saath</h4>
          <div class="walkthrough-step"><strong>Jaldi yaad rakhne ka tareeka:</strong> har column mein kitni baar T aata hai, woh gino:<br/>
          • <strong>1 baar T:</strong> AND (sirf T,T) aur NOR (sirf F,F)<br/>
          • <strong>2 baar T:</strong> ¬p, XOR (alag-alag) aur BI-IMP (same-same)<br/>
          • <strong>3 baar T (sirf ek F):</strong> OR (F sirf F,F pe), IMP (F sirf T,F pe), NAND (F sirf T,T pe)<br/>
          Jodiyan jo ek-doosre ki ulti hain: <strong>AND ⟷ NAND</strong>, <strong>OR ⟷ NOR</strong>, <strong>XOR ⟷ BI-IMP</strong>.</div>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>p</th><th>q</th>
                <th>¬p (NOT)</th><th>p ∧ q (AND)</th><th>p ∨ q (OR)</th><th>p ⊕ q (XOR)</th>
                <th>p → q (IMP)</th><th>p ↔ q (BI-IMP)</th><th>p ↑ q (NAND)</th><th>p ↓ q (NOR)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>T</td><td>T</td><td class="t-false">F</td><td class="t-true">T</td><td class="t-true">T</td><td class="t-false">F</td><td class="t-true">T</td><td class="t-true">T</td><td class="t-false">F</td><td class="t-false">F</td></tr>
              <tr><td>T</td><td>F</td><td class="t-false">F</td><td class="t-false">F</td><td class="t-true">T</td><td class="t-true">T</td><td class="t-false">F</td><td class="t-false">F</td><td class="t-true">T</td><td class="t-false">F</td></tr>
              <tr><td>F</td><td>T</td><td class="t-true">T</td><td class="t-false">F</td><td class="t-true">T</td><td class="t-true">T</td><td class="t-true">T</td><td class="t-false">F</td><td class="t-true">T</td><td class="t-false">F</td></tr>
              <tr><td>F</td><td>F</td><td class="t-true">T</td><td class="t-false">F</td><td class="t-false">F</td><td class="t-false">F</td><td class="t-true">T</td><td class="t-true">T</td><td class="t-true">T</td><td class="t-true">T</td></tr>
            </tbody>
          </table>
        </div>
        <div class="grid-3">
          <div class="mini-card"><h4>⚡ Implication (p → q)</h4><p>Sirf <strong>T → F = False</strong>! p False ho toh <em>Vacuously True</em>. (1.3)</p></div>
          <div class="mini-card"><h4>🔁 Bi-implication (p ↔ q)</h4><p>Dono <strong>same</strong> toh True. <span class="formula-pill">(p→q)∧(q→p)</span> (1.4)</p></div>
          <div class="mini-card"><h4>🔌 NAND (↑) &amp; NOR (↓)</h4><p>Commutative ✅, Associative <strong>❌</strong>, akele Functionally Complete ✅. (1.2, 1.10)</p></div>
        </div>

        <div class="table-wrap">
          <table>
            <thead><tr><th>Connective</th><th>Commutative?</th><th>Associative?</th><th>Akela functionally complete?</th></tr></thead>
            <tbody>
              <tr><td>∧, ∨</td><td class="t-true">Haan</td><td class="t-true">Haan</td><td class="t-false">Nahi</td></tr>
              <tr><td>⊕, ↔</td><td class="t-true">Haan</td><td class="t-true">Haan</td><td class="t-false">Nahi</td></tr>
              <tr><td>↑ (NAND), ↓ (NOR)</td><td class="t-true">Haan</td><td class="t-false">Nahi</td><td class="t-true">Haan</td></tr>
              <tr><td>→</td><td class="t-false">Nahi</td><td class="t-false">Nahi (right-assoc convention)</td><td class="t-false">Nahi</td></tr>
            </tbody>
          </table>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>🏆 Precedence &amp; Counting (1.5)</h4>
            <ul>
              <li><strong>¬ &gt; ∧ &gt; ∨ &gt; → &gt; ↔</strong>; → right-associative: <code>p → q → r = p → (q → r)</code></li>
              <li>n variables ⇒ <strong>2<sup>n</sup></strong> rows</li>
              <li>Distinct Boolean functions ⇒ <strong>2<sup>2<sup>n</sup></sup></strong> (n = 2: 16, n = 3: 256)</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>🟢🟡🔴 Categories (1.6)</h4>
            <ul>
              <li>Tautology = Valid (saari rows T)</li>
              <li>Contradiction = Unsatisfiable (saari rows F)</li>
              <li>Contingency = Satisfiable + Falsifiable</li>
              <li>Satisfiable = Tautology ya Contingency</li>
              <li>A valid hai jab ¬A unsatisfiable ho (aur ulta)</li>
            </ul>
          </div>
        </div>

        <div class="table-wrap">
          <table>
            <thead><tr><th>English (1.3, 1.4, 1.9)</th><th>Logic</th><th>Tip</th></tr></thead>
            <tbody>
              <tr><td>If p then q / q if p / q whenever p / q provided p</td><td><span class="formula-pill">p → q</span></td><td>"if / whenever / provided" ke baad wala LEFT</td></tr>
              <tr><td><strong>p only if q</strong></td><td><span class="formula-pill">p → q</span></td><td>"only if" ke baad wala RIGHT</td></tr>
              <tr><td>p is sufficient for q / q is necessary for p</td><td><span class="formula-pill">p → q</span></td><td><strong>S → N</strong></td></tr>
              <tr><td>p iff q / necessary and sufficient / q if p, and not otherwise</td><td><span class="formula-pill">p ↔ q</span></td><td>Dono direction</td></tr>
              <tr><td><strong>p unless q</strong></td><td><span class="formula-pill">¬q → p ≡ p ∨ q</span></td><td>Unless = OR</td></tr>
              <tr><td>neither p nor q / not both p and q</td><td><span class="formula-pill">¬p ∧ ¬q</span> / <span class="formula-pill">¬(p ∧ q)</span></td><td>—</td></tr>
              <tr><td>Property vs Definition</td><td>Property: <code>→</code> | Definition: <code>↔</code></td><td>"Div by 4 → Even" vs "Even ↔ Div by 2"</td></tr>
            </tbody>
          </table>
        </div>

        <div class="table-wrap">
          <table>
            <thead><tr><th>p → q ke rishtedaar (1.8)</th><th>Formula</th><th>p → q ke equivalent?</th></tr></thead>
            <tbody>
              <tr><td>Converse</td><td><code>q → p</code></td><td class="t-false">Nahi (≡ Inverse)</td></tr>
              <tr><td>Inverse</td><td><code>¬p → ¬q</code></td><td class="t-false">Nahi (≡ Converse)</td></tr>
              <tr><td>Contrapositive</td><td><code>¬q → ¬p</code></td><td class="t-true">Haan</td></tr>
              <tr><td>Negation</td><td><code>p ∧ ¬q</code></td><td>Ulta (har row mein)</td></tr>
            </tbody>
          </table>
        </div>

        <div class="table-wrap">
          <table>
            <thead><tr><th>Master Logical Laws (1.10)</th><th>Formula</th><th>Exam Shortcut</th></tr></thead>
            <tbody>
              <tr><td>Identity / Domination</td><td><span class="formula-pill">p ∧ T ≡ p, p ∨ F ≡ p</span> <span class="formula-pill">p ∨ T ≡ T, p ∧ F ≡ F</span></td><td>—</td></tr>
              <tr><td>Idempotent / Double Negation / Complement</td><td><span class="formula-pill">p ∧ p ≡ p</span> <span class="formula-pill">¬¬p ≡ p</span> <span class="formula-pill">p ∨ ¬p ≡ T, p ∧ ¬p ≡ F</span></td><td>—</td></tr>
              <tr><td><strong>Implication Elimination</strong></td><td><span class="formula-pill">p → q ≡ ¬p ∨ q</span></td><td>GATE DA 2025 Q.15!</td></tr>
              <tr><td><strong>Negation of Implication</strong></td><td><span class="formula-pill">¬(p → q) ≡ p ∧ ¬q</span></td><td>Implication sirf T→F pe fail hota hai!</td></tr>
              <tr><td><strong>XOR / Bi-implication</strong></td><td><span class="formula-pill">p ⊕ q ≡ ¬(p ↔ q)</span> <span class="formula-pill">p ↔ q ≡ (p∧q) ∨ (¬p∧¬q)</span></td><td>XOR = "alag", ↔ = "same"</td></tr>
              <tr><td><strong>De Morgan's Laws</strong></td><td><span class="formula-pill">¬(p∧q) ≡ ¬p∨¬q</span> <span class="formula-pill">¬(p∨q) ≡ ¬p∧¬q</span></td><td>¬ andar jaate hi ∧ ↔ ∨ flip!</td></tr>
              <tr><td><strong>Distributive &amp; Absorption</strong></td><td><span class="formula-pill">p∨(q∧r) ≡ (p∨q)∧(p∨r)</span> <span class="formula-pill">p∧(q∨r) ≡ (p∧q)∨(p∧r)</span> <span class="formula-pill">p∨(p∧q) ≡ p</span></td><td>Absorption mein bada bracket gayab!</td></tr>
              <tr><td><strong>Exportation Law</strong></td><td><span class="formula-pill">(p ∧ q) → r ≡ p → (q → r)</span></td><td>Nested arrow simplify karne ka best tool!</td></tr>
              <tr><td><strong>Analysis of Implication</strong></td><td><span class="formula-pill">(p∨q)→r ≡ (p→r)∧(q→r)</span> <span class="formula-pill">(p∧q)→r ≡ (p→r)∨(q→r)</span> <span class="formula-pill">p→(q∧r) ≡ (p→q)∧(p→r)</span> <span class="formula-pill">p→(q∨r) ≡ (p→q)∨(p→r)</span></td><td>LEFT side ka ∧/∨ flip, RIGHT side ka same!</td></tr>
            </tbody>
          </table>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>🔌 Functional Completeness (1.10)</h4>
            <ul>
              <li>✅ Complete: <code>{¬, ∧, ∨}</code>, <code>{¬, ∧}</code>, <code>{¬, ∨}</code>, <code>{¬, →}</code>, <code>{↑}</code>, <code>{↓}</code></li>
              <li>❌ Incomplete: <code>{∧, ∨}</code>, <code>{→}</code>, <code>{∧, ∨, →, ↔}</code> ("T in, T out" ⇒ ¬ nahi banta), <code>{¬}</code> (unary)</li>
              <li><code>¬p ≡ p ↑ p ≡ p ↓ p</code></li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>⊨ Entailment &amp; Validity (1.11)</h4>
            <ul>
              <li>X ⊨ Y = <code>X → Y</code> valid = <code>X ∧ ¬Y</code> unsatisfiable (2026 Q.24)</li>
              <li>Argument valid = <code>(P1 ∧ … ∧ Pn) → C</code> tautology</li>
              <li>→ connective; ⊨ semantic (truth tables); ⊢ syntactic (rules)</li>
              <li>GATE papers mein ⇒ = →</li>
            </ul>
          </div>
        </div>

        <div class="table-wrap">
          <table>
            <thead><tr><th>Rule of Inference (1.11)</th><th>Premises ⊢ Conclusion</th><th>Hinglish Intuition</th></tr></thead>
            <tbody>
              <tr><td><strong>Modus Ponens (MP)</strong></td><td><span class="formula-pill">p → q, p ⊢ q</span></td><td>Barish hui + Barish → Geela ⇒ Geela pakka!</td></tr>
              <tr><td><strong>Modus Tollens (MT)</strong></td><td><span class="formula-pill">p → q, ¬q ⊢ ¬p</span></td><td>Sadak geeli nahi ⇒ Barish nahi hui!</td></tr>
              <tr><td><strong>Hypothetical Syllogism</strong></td><td><span class="formula-pill">p → q, q → r ⊢ p → r</span></td><td>Chain rule of arrows.</td></tr>
              <tr><td><strong>Disjunctive Syllogism</strong></td><td><span class="formula-pill">p ∨ q, ¬p ⊢ q</span></td><td>Chai ya Coffee; Chai nahi ⇒ Coffee!</td></tr>
              <tr><td><strong>Resolution</strong></td><td><span class="formula-pill">p ∨ q, ¬p ∨ r ⊢ q ∨ r</span></td><td>p aur ¬p cancel ho gaye!</td></tr>
              <tr><td><strong>Addition / Simplification</strong></td><td><span class="formula-pill">p ⊢ p ∨ q</span> &nbsp;|&nbsp; <span class="formula-pill">p ∧ q ⊢ p</span></td><td>OR add kar sakte ho, AND tod sakte ho.</td></tr>
              <tr><td>❌ Affirming the Consequent</td><td>p → q, q ∴ p</td><td>INVALID (p = F, q = T)</td></tr>
              <tr><td>❌ Denying the Antecedent</td><td>p → q, ¬p ∴ ¬q</td><td>INVALID (p = F, q = T)</td></tr>
            </tbody>
          </table>
        </div>

        <div class="table-wrap">
          <table>
            <thead><tr><th>GATE DA PYQ</th><th>Concept</th><th>Kahan solve kiya</th></tr></thead>
            <tbody>
              <tr><td>2024 Q.29</td><td>Kaunse implications tautology hain (by-case)</td><td>1.6</td></tr>
              <tr><td>2025 Q.15</td><td><code>p → q ≡ ¬p ∨ q</code></td><td>1.7</td></tr>
              <tr><td>2026 Q.38</td><td>English → <code>C ⇒ (S ⇔ D)</code>; option jo tautology mein collapse hota hai</td><td>1.9</td></tr>
              <tr><td>2026 Q.24</td><td>Entailment: X ⇒ Y valid, X ∧ ¬Y unsatisfiable</td><td>1.11</td></tr>
            </tbody>
          </table>
        </div>
      `,
      trap: `Exam se pehle 5 cheezein:<ul class="point-list"><li>(1) <code>p → q</code> sirf T→F pe False.</li><li>(2) "p only if q" = p → q.</li><li>(3) Unless = OR.</li><li>(4) NAND/NOR associative nahi.</li><li>(5) <code>(p ∧ q) → r ≡ (p → r) ∨ (q → r)</code>.</li></ul>`
    }
  ]
};
