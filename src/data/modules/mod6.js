export default {
  id: 'mod6',
  shortTitle: '6. BN Inference',
  title: 'Module 6: Inference in Bayesian Networks: Exact & Approximate (Complete L26–L29)',
  color: '#059669',
  lectures: 'GO Classes L26–L29 • GATE DA Sec 7',
  pyqWeight: 'Marks: 2024 → 0 · 2025 → 1 · 2026 → 0',
  intuition: `Network ban gaya (Module 3) — ab usse sawal puchna hai: "Evidence E = e dekh liya, ab Query Q ki probability kya hai?" Yani P(Q | e). Exact answer chahiye toh <strong>Enumeration</strong> (seedha formula) ya <strong>Variable Elimination</strong> (smart, tables store karke). Network bahut bada ho toh <strong>Sampling</strong> (simulation chala ke count karo) — Prior, Rejection, Likelihood Weighting, Gibbs. Is module mein EK hi network aur EK hi query pe saare methods chalayenge: exact answer 0.708, aur sampling ke estimates usi ke paas aate dikhenge.`,
  memoryTrick: `Inference formula: <strong>"α × Sum over Hidden × Product of CPTs"</strong>. VE = <strong>R-M-S-N</strong>: Restrict → Multiply → Sum-out → Normalize. Sampling = <strong>P-R-L-G</strong>: Prior → Rejection (phenko) → Likelihood Weighting (weight do) → Gibbs (Markov Blanket se ek-ek badlo). Exact = sirf <strong>Enumeration + VE</strong>; baaki sab Approximate.`,
  examApproach: `MSQ mein pehle Exact vs Approximate alag karo (Enumeration &amp; VE exact; saare sampling methods approximate). Numerical mein:<ul class="point-list"><li>(1) Q, E, H likho,</li><li>(2) jo variables Q/E ke ancestor nahi hain unhe hata do,</li><li>(3) har hidden combination ka product of CPTs nikalo ya VE se factors banao,</li><li>(4) end mein <strong>normalize</strong> karna mat bhoolo.</li></ul>Sampling numerical mein: Rejection = kept samples mein ratio; Likelihood Weighting = weights ka ratio; Gibbs = P(X | Markov Blanket) ∝ P(X | parents) × Π P(child | uske parents).`,
  sections: [
    {
      title: '6.1 Inference Kya Hai? Query, Evidence, Hidden Variables & Normalisation (α)',
      lec: 'Intro (start of Lecture 26)',
      beginner: `<strong>🌱 Zero-to-Hero (Inference Matlab Kya?):</strong> Module 3 mein humne Bayesian Network (BN) <em>banaya</em> — ek DAG (directed graph jisme koi cycle nahi) aur har node ke saath uski CPT (Conditional Probability Table: P(node | parents)). Lekin network banana sirf aadha kaam hai. Asli fayda tab hai jab hum usse <strong>sawal puchte hain</strong>: <em>"Subah dekha ghaas geeli hai — toh raat ko barish hui hogi, iski probability kya hai?"</em> Kuch cheezein humne dekh li (evidence), ek cheez ke baare mein jaanna hai (query), aur baaki cheezein humein pata hi nahi (hidden). Is sawal ka jawab nikalne ko hi <strong>Inference</strong> kehte hain.`,
      hinglish: `<strong>3 tarah ke variables:</strong> Network ke saare variables ko teen groups mein baanto — <strong>Query Q</strong> (jiski probability chahiye), <strong>Evidence E</strong> (jinki value humne dekh li, observed value ko chhote <code>e</code> se likhte hain), aur <strong>Hidden H</strong> (baaki sab — na pucha, na dekha). Inference ka kaam hai <strong>P(Q | E = e)</strong> nikalna. Iska master formula hai: <span class="math-block">P(Q | e) = α <span class="math-op"><span class="op-sym">∑</span><span class="op-sub">h</span></span> P(Q, e, h)</span> — yani har hidden combination <code>h</code> pe joint probability jodo, phir α se normalise karo. Is module ke saare methods isi formula ko alag-alag tarike se (exact ya approximate) calculate karte hain.`,
      html: `
        <div class="mini-card" style="margin-bottom:12px;">
          <h4>🔁 Module 3 se yaad karo (yeh 3 cheezein baar-baar lagengi)</h4>
          <ul>
            <li><strong>Conditional probability:</strong> <span class="math-block">P(A | B) = <span class="math-frac"><span class="frac-num">P(A, B)</span><span class="frac-den">P(B)</span></span></span></li>
            <li><strong>Marginalisation (sum-out):</strong> kisi variable ko hatana ho toh uski har value pe jod do: <span class="math-block">P(A) = <span class="math-op"><span class="op-sym">∑</span><span class="op-sub">b</span></span> P(A, B = b)</span></li>
            <li><strong>BN factorisation:</strong> poori joint probability = har node ki CPT entry ka product: <span class="math-block">P(X<sub>1</sub>, …, X<sub>n</sub>) = <span class="math-op"><span class="op-sym">∏</span><span class="op-sub">i</span></span> P(X<sub>i</sub> | Parents(X<sub>i</sub>))</span></li>
          </ul>
        </div>

        <div class="walkthrough-card">
          <h4>📖 Master Formula Kahan Se Aaya? (3 lines ka derivation)</h4>
          <div class="walkthrough-step"><strong>Line 1 (conditional probability ki definition):</strong> <span class="math-block">P(Q | e) = <span class="math-frac"><span class="frac-num">P(Q, e)</span><span class="frac-den">P(e)</span></span></span></div>
          <div class="walkthrough-step"><strong>Line 2 (numerator mein hidden variables marginalise karo):</strong> <code>P(Q, e)</code> mein hidden variables H nahi dikh rahe, par woh network mein hain. Unki har possible value <code>h</code> pe jod do: <span class="math-block">P(Q, e) = <span class="math-op"><span class="op-sym">∑</span><span class="op-sub">h</span></span> P(Q, e, h)</span> Ab <code>P(Q, e, h)</code> mein <em>har</em> variable ki value fixed hai — yeh full joint ki ek entry hai, jo BN factorisation se CPTs ka product ban jaati hai.</div>
          <div class="walkthrough-step"><strong>Line 3 (denominator ko α bana do):</strong> <code>P(e)</code> ek fixed number hai — Q ki value T ho ya F, denominator wahi rehta hai. Isliye use ek constant <strong>α = 1 / P(e)</strong> likh dete hain (α = "alpha", <em>normalisation constant</em>). Aur trick yeh hai ki P(e) alag se nikalna hi nahi padta: Q ki saari values ke numerators nikalo, unka total hi P(e) hai! Kyunki answer ki probabilities ka sum 1 hona chahiye.</div>
          <div class="walkthrough-step"><strong>Result:</strong> <span class="formula-pill">P(Q | e) = α ∑<sub>h</sub> P(Q, e, h),  α = 1 / (sab unnormalised values ka sum)</span></div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>🧮 α (Normalisation) — Do Numbers Wala Example</h4>
            <p>Maan lo Q binary hai aur calculation ke baad mila:</p>
            <div class="table-wrap"><table>
              <thead><tr><th>Q</th><th>∑<sub>h</sub> P(Q, e, h) (unnormalised)</th><th>× α</th><th>P(Q | e)</th></tr></thead>
              <tbody>
                <tr><td>T</td><td>0.12</td><td>0.12 / 0.16</td><td><strong>0.75</strong></td></tr>
                <tr><td>F</td><td>0.04</td><td>0.04 / 0.16</td><td><strong>0.25</strong></td></tr>
                <tr><td colspan="2">Total = 0.16 = P(e)</td><td colspan="2">α = 1 / 0.16 = 6.25</td></tr>
              </tbody>
            </table></div>
            <p>Bas: dono numbers ko unke total se divide karo. Ratio 0.12 : 0.04 = 3 : 1 hi rehta hai, sirf scale badalta hai taaki sum = 1 ho.</p>
          </div>
          <div class="mini-card">
            <h4>📝 Notation jo poore module mein use hoga</h4>
            <ul>
              <li>Capital letter (R) = variable; small/value (R = T) = uski ek value.</li>
              <li><code>P(R)</code> bina value ke = poori distribution (dono values ki list), jaise ⟨0.7, 0.3⟩.</li>
              <li><code>e</code> = evidence ki observed values (jaise W = T).</li>
              <li><code>h</code> = hidden variables ka ek combination (jaise C = T, S = F).</li>
              <li>∑<sub>c</sub> = "C ki har value (T, F) pe jodo".</li>
              <li>Saare variables binary (T/F) hain jab tak alag se na bola jaaye.</li>
            </ul>
          </div>
        </div>

        <h4 style="margin:16px 0 8px;">🌧️ Running Example: Is Module Ka EK Network (har method isi pe chalega)</h4>
        <div class="diagram-box">
          <svg viewBox="0 0 680 300" width="660" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <marker id="m6net" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                <path d="M0,0 L10,5 L0,10 z" fill="#334155"/>
              </marker>
            </defs>
            <line x1="292" y1="66" x2="214" y2="130" stroke="#334155" stroke-width="2" marker-end="url(#m6net)"/>
            <line x1="388" y1="66" x2="466" y2="130" stroke="#334155" stroke-width="2" marker-end="url(#m6net)"/>
            <line x1="205" y1="172" x2="296" y2="232" stroke="#334155" stroke-width="2" marker-end="url(#m6net)"/>
            <line x1="475" y1="172" x2="384" y2="232" stroke="#334155" stroke-width="2" marker-end="url(#m6net)"/>
            <ellipse cx="340" cy="48" rx="66" ry="24" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
            <text x="340" y="53" text-anchor="middle" font-weight="800" font-size="13" fill="#312e81">Cloudy (C)</text>
            <ellipse cx="170" cy="150" rx="70" ry="24" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
            <text x="170" y="155" text-anchor="middle" font-weight="800" font-size="13" fill="#92400e">Sprinkler (S)</text>
            <ellipse cx="510" cy="150" rx="62" ry="24" fill="#f0fdfa" stroke="#0d9488" stroke-width="2.5"/>
            <text x="510" y="155" text-anchor="middle" font-weight="800" font-size="13" fill="#115e59">Rain (R) ?</text>
            <ellipse cx="340" cy="252" rx="74" ry="24" fill="#059669" stroke="#065f46" stroke-width="2"/>
            <text x="340" y="257" text-anchor="middle" font-weight="800" font-size="13" fill="#ffffff">WetGrass (W) = T</text>
            <text x="420" y="30" font-size="12" fill="#312e81" font-weight="700">P(C=T) = 0.5</text>
            <text x="20" y="192" font-size="11.5" fill="#92400e">P(S=T | C=T) = 0.1</text>
            <text x="20" y="208" font-size="11.5" fill="#92400e">P(S=T | C=F) = 0.5</text>
            <text x="540" y="192" font-size="11.5" fill="#115e59">P(R=T | C=T) = 0.8</text>
            <text x="540" y="208" font-size="11.5" fill="#115e59">P(R=T | C=F) = 0.2</text>
            <text x="20" y="236" font-size="11.5" fill="#065f46" font-weight="700">P(W=T | S, R):</text>
            <text x="20" y="252" font-size="11" fill="#065f46">S=T, R=T: 0.99</text>
            <text x="20" y="267" font-size="11" fill="#065f46">S=T, R=F: 0.90</text>
            <text x="130" y="252" font-size="11" fill="#065f46">S=F, R=T: 0.90</text>
            <text x="130" y="267" font-size="11" fill="#065f46">S=F, R=F: 0.00</text>
            <text x="440" y="244" font-size="11.5" fill="#334155">Query Q = R (teal)</text>
            <text x="440" y="260" font-size="11.5" fill="#334155">Evidence: W = T (green, observed)</text>
            <text x="440" y="276" font-size="11.5" fill="#334155">Hidden H = {C, S}</text>
          </svg>
          <div class="diagram-caption">Cloudy din pe Sprinkler kam chalta hai aur Barish zyada hoti hai; Sprinkler ya Barish ghaas ko geela karte hain. Sawal: ghaas geeli dikhi (W = T) — barish hui iski probability P(R = T | W = T) kya hai?</div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>CPTs of C, S, R</h4>
            <div class="table-wrap"><table>
              <thead><tr><th>C</th><th>P(C)</th></tr></thead>
              <tbody><tr><td>T</td><td>0.5</td></tr><tr><td>F</td><td>0.5</td></tr></tbody>
            </table></div>
            <div class="table-wrap"><table>
              <thead><tr><th>C</th><th>P(S=T | C)</th><th>P(S=F | C)</th><th>P(R=T | C)</th><th>P(R=F | C)</th></tr></thead>
              <tbody>
                <tr><td>T</td><td>0.1</td><td>0.9</td><td>0.8</td><td>0.2</td></tr>
                <tr><td>F</td><td>0.5</td><td>0.5</td><td>0.2</td><td>0.8</td></tr>
              </tbody>
            </table></div>
          </div>
          <div class="mini-card">
            <h4>CPT of W (parents S, R)</h4>
            <div class="table-wrap"><table>
              <thead><tr><th>S</th><th>R</th><th>P(W=T | S, R)</th><th>P(W=F | S, R)</th></tr></thead>
              <tbody>
                <tr><td>T</td><td>T</td><td>0.99</td><td>0.01</td></tr>
                <tr><td>T</td><td>F</td><td>0.90</td><td>0.10</td></tr>
                <tr><td>F</td><td>T</td><td>0.90</td><td>0.10</td></tr>
                <tr><td>F</td><td>F</td><td>0.00</td><td>1.00</td></tr>
              </tbody>
            </table></div>
            <p>Na sprinkler, na barish ⇒ ghaas kabhi geeli nahi (probability 0).</p>
          </div>
        </div>

        <div class="hinglish-box">
          <strong>Running query:</strong> <code>P(R | W = T)</code>. Yahan <strong>Q = R</strong>, <strong>E = {W}</strong> with <strong>e: W = T</strong>, aur <strong>H = {C, S}</strong>. Master formula lagao:
          <span class="math-block">P(R | W=T) = α <span class="math-op"><span class="op-sym">∑</span><span class="op-sub">c</span></span> <span class="math-op"><span class="op-sym">∑</span><span class="op-sub">s</span></span> P(C=c, S=s, R, W=T)</span>
          Final answer (jo hum 6.2 aur 6.3 mein exactly nikalenge): <strong>P(R = T | W = T) ≈ 0.708</strong>. Phir 6.4–6.5 mein sampling se estimate karenge aur dekhenge ki estimates 0.708 ke kitne paas aate hain.
        </div>

        <div class="table-wrap">
          <table>
            <thead><tr><th>Section</th><th>Method</th><th>Type</th><th>Is query pe kya milega</th></tr></thead>
            <tbody>
              <tr><td>6.2</td><td>Enumeration</td><td>Exact</td><td>0.708 (seedha sum)</td></tr>
              <tr><td>6.3</td><td>Variable Elimination</td><td>Exact</td><td>0.708 (kam kaam karke)</td></tr>
              <tr><td>6.4</td><td>Prior + Rejection Sampling</td><td>Approximate</td><td>10 samples se 5/7 ≈ 0.714</td></tr>
              <tr><td>6.5</td><td>Likelihood Weighting, Gibbs</td><td>Approximate</td><td>≈ 0.718 (8 samples), Gibbs 6 states se 0.833; bahut samples pe ≈ 0.71</td></tr>
            </tbody>
          </table>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>⚠️ Common Confusions</h4>
            <ul>
              <li><strong>P(Q | e) ≠ P(Q, e).</strong> ∑<sub>h</sub> P(Q, e, h) sirf numerator hai; normalise kiye bina answer galat (aur sum 1 nahi hoga).</li>
              <li><strong>Evidence variables pe sum nahi hota</strong> — unki value fixed hai. Sum sirf hidden variables pe.</li>
              <li><strong>Hidden ≠ irrelevant.</strong> Hidden variable ko ignore nahi kar sakte; use sum-out karna padta hai (6.3 mein dekhenge ki kuch hidden variables genuinely irrelevant hote hain aur unhe drop kar sakte hain).</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>✍️ Practice (GATE-style NAT)</h4>
            <p>Kisi query ke liye unnormalised values mili: Q = T → 0.03, Q = F → 0.09. P(Q = T | e) = ?</p>
            <p><strong>Solution:</strong> Total = 0.03 + 0.09 = 0.12 = P(e), α = 1/0.12. P(Q=T | e) = 0.03 / 0.12 = <strong>0.25</strong> (aur Q = F ke liye 0.75).</p>
          </div>
        </div>

        <div class="hinglish-box"><strong>🎯 Takeaway:</strong> Inference = "evidence dekh ke query ki probability" = α × (hidden variables pe sum) × (CPTs ka product). α ka matlab bas itna: end mein sab numbers ko unke total se divide karo.</div>
      `,
      trap: `Question mein agar "P(Q = T, e)" (joint) pucha hai toh normalise MAT karna; agar "P(Q = T | e)" (conditional) pucha hai toh normalise karna ZAROORI hai. Aur α koi CPT ka number nahi hai — yeh hamesha 1 / P(e) hota hai, jo saari unnormalised values ka sum hai.`
    },
    {
      title: '6.2 Exact Inference by Enumeration (Lecture 26)',
      lec: 'Lecture 26',
      beginner: `<strong>🌱 Zero-to-Hero (Enumeration = Sab Kuch Gin Lo):</strong> Enumeration ka matlab hai "har possibility ko ek-ek karke likh do". Master formula mein hidden variables ki har combination ke liye ek term hai; har term CPTs ka product hai. Toh bas saare terms calculate karo, jodo, aur normalise karo. Simple hai, galti ki gunjaish kam hai — par variables badhte hi terms exponentially badh jaate hain (2 hidden binary variables = 4 terms, 30 hidden = 1 billion+ terms!).`,
      hinglish: `<strong>Recipe (4 steps):</strong><ul class="point-list"><li>(1) Master formula likho: <code>P(Q | e) = α ∑<sub>h</sub> P(Q, e, h)</code>.</li><li>(2) BN factorisation se har <code>P(Q, e, h)</code> ko CPT entries ke product mein todo.</li><li>(3) Q ki har value ke liye har hidden combination ka product ek table mein nikalo aur jodo.</li><li>(4) Normalise karo.</li></ul>Yeh method <strong>exact</strong> hai — jo answer aata hai woh bilkul sahi probability hai, koi approximation nahi.`,
      html: `
        <div class="walkthrough-card">
          <h4>📖 Step 1 &amp; 2: Running Query Ka Formula Likho aur Factorise Karo</h4>
          <div class="walkthrough-step"><strong>Step 1:</strong> Q = R, e: W = T, H = {C, S}. <span class="math-block">P(R | W=T) = α <span class="math-op"><span class="op-sym">∑</span><span class="op-sub">c</span></span> <span class="math-op"><span class="op-sym">∑</span><span class="op-sub">s</span></span> P(c, s, R, W=T)</span></div>
          <div class="walkthrough-step"><strong>Step 2:</strong> Network ke parents dekho: C ka koi parent nahi, S aur R ka parent C, W ke parents S aur R. Factorisation: <span class="math-block">P(c, s, R, W=T) = P(c) · P(s | c) · P(R | c) · P(W=T | s, R)</span> Toh <span class="math-block">P(R | W=T) = α <span class="math-op"><span class="op-sym">∑</span><span class="op-sub">c</span></span> <span class="math-op"><span class="op-sym">∑</span><span class="op-sub">s</span></span> P(c) P(s | c) P(R | c) P(W=T | s, R)</span></div>
          <div class="walkthrough-step"><strong>Kitne terms?</strong> R ki 2 values × C ki 2 × S ki 2 = <strong>8 terms</strong>. Har term mein 4 numbers multiply = 3 multiplications.</div>
        </div>

        <h4 style="margin:16px 0 8px;">📊 Step 3: Har Term Ki Table (CPT se numbers uthao, multiply karo)</h4>
        <div class="table-wrap">
          <table>
            <thead><tr><th>R</th><th>C</th><th>S</th><th>P(c)</th><th>P(s | c)</th><th>P(R | c)</th><th>P(W=T | s, R)</th><th>P(c)·P(s|c)</th><th>Term = product of all 4</th></tr></thead>
            <tbody>
              <tr><td class="t-true">T</td><td>T</td><td>T</td><td>0.5</td><td>0.1</td><td>0.8</td><td>0.99</td><td>0.05</td><td>0.05 × 0.8 × 0.99 = <strong>0.0396</strong></td></tr>
              <tr><td class="t-true">T</td><td>T</td><td>F</td><td>0.5</td><td>0.9</td><td>0.8</td><td>0.90</td><td>0.45</td><td>0.45 × 0.8 × 0.90 = <strong>0.3240</strong></td></tr>
              <tr><td class="t-true">T</td><td>F</td><td>T</td><td>0.5</td><td>0.5</td><td>0.2</td><td>0.99</td><td>0.25</td><td>0.25 × 0.2 × 0.99 = <strong>0.0495</strong></td></tr>
              <tr><td class="t-true">T</td><td>F</td><td>F</td><td>0.5</td><td>0.5</td><td>0.2</td><td>0.90</td><td>0.25</td><td>0.25 × 0.2 × 0.90 = <strong>0.0450</strong></td></tr>
              <tr><td colspan="8"><strong>Sum for R = T</strong> = 0.0396 + 0.3240 + 0.0495 + 0.0450</td><td><strong>0.4581</strong></td></tr>
              <tr><td class="t-false">F</td><td>T</td><td>T</td><td>0.5</td><td>0.1</td><td>0.2</td><td>0.90</td><td>0.05</td><td>0.05 × 0.2 × 0.90 = <strong>0.0090</strong></td></tr>
              <tr><td class="t-false">F</td><td>T</td><td>F</td><td>0.5</td><td>0.9</td><td>0.2</td><td>0.00</td><td>0.45</td><td>0.45 × 0.2 × 0 = <strong>0</strong></td></tr>
              <tr><td class="t-false">F</td><td>F</td><td>T</td><td>0.5</td><td>0.5</td><td>0.8</td><td>0.90</td><td>0.25</td><td>0.25 × 0.8 × 0.90 = <strong>0.1800</strong></td></tr>
              <tr><td class="t-false">F</td><td>F</td><td>F</td><td>0.5</td><td>0.5</td><td>0.8</td><td>0.00</td><td>0.25</td><td>0.25 × 0.8 × 0 = <strong>0</strong></td></tr>
              <tr><td colspan="8"><strong>Sum for R = F</strong> = 0.0090 + 0 + 0.1800 + 0</td><td><strong>0.1890</strong></td></tr>
            </tbody>
          </table>
        </div>
        <p><strong>Dhyan do:</strong> R = F rows mein <code>P(R | c)</code> column mein <code>P(R=F | c)</code> = 1 − P(R=T | c) likha hai (C=T pe 0.2, C=F pe 0.8). Aur S = F, R = F wali rows 0 aa gayi kyunki P(W=T | S=F, R=F) = 0.</p>

        <div class="walkthrough-card">
          <h4>📖 Step 4: Normalise</h4>
          <div class="walkthrough-step">Unnormalised: R = T → 0.4581, R = F → 0.1890. Total = 0.6471 (yeh P(W = T) hai — ghaas geeli hone ki overall probability).</div>
          <div class="walkthrough-step">α = 1 / 0.6471 ≈ 1.5454</div>
          <div class="walkthrough-step"><span class="formula-pill">P(R = T | W = T) = 0.4581 / 0.6471 ≈ 0.708</span> &nbsp; aur &nbsp; <span class="formula-pill">P(R = F | W = T) = 0.1890 / 0.6471 ≈ 0.292</span></div>
          <div class="walkthrough-step"><strong>Matlab:</strong> Bina kuch dekhe barish ki probability P(R=T) = 0.5×0.8 + 0.5×0.2 = 0.5 thi. Geeli ghaas dekhne ke baad woh 0.708 ho gayi — evidence ne barish ka belief badha diya (yeh diagnostic reasoning hai: effect dekh ke cause ka andaza).</div>
        </div>

        <h4 style="margin:16px 0 8px;">🐢 Enumeration Slow Kyun Hai? Repeated Kaam Dekho</h4>
        <div class="grid-2">
          <div class="mini-card">
            <h4>Repeat #1: P(c)·P(s|c) do baar</h4>
            <p>Table ka <strong>"P(c)·P(s|c)" column</strong> dekho: values 0.05, 0.45, 0.25, 0.25 R = T ke liye bani, aur <em>bilkul wahi</em> 0.05, 0.45, 0.25, 0.25 R = F ke liye dobara bani. Kyunki P(c)·P(s|c) mein R aata hi nahi! Enumeration har query value ke liye sab kuch shuru se karta hai.</p>
          </div>
          <div class="mini-card">
            <h4>Repeat #2: P(c)·P(R|c) har s ke liye</h4>
            <p>R = T, C = T wali do rows (S = T aur S = F) dono mein 0.5 × 0.8 = 0.4 calculate hua — kyunki P(c)·P(R|c) mein S nahi hai. Bade networks mein yeh repeat ek number nahi, poore ke poore sub-sums ka hota hai.</p>
          </div>
        </div>

        <div class="walkthrough-card">
          <h4>📖 Fix: Factors Ko Sum Ke Bahar Nikalo ("Pulling Out")</h4>
          <div class="walkthrough-step"><strong>Rule (distributive law):</strong> <code>a·b + a·c = a·(b + c)</code>. Jo factor summation variable pe depend nahi karta, use us ∑ ke bahar likh sakte ho. <code>P(c)</code> aur <code>P(R | c)</code> mein S nahi hai ⇒ ∑<sub>s</sub> ke bahar:
          <span class="math-block">P(R, W=T) = <span class="math-op"><span class="op-sym">∑</span><span class="op-sub">c</span></span> P(c) P(R | c) <span class="math-op"><span class="op-sym">∑</span><span class="op-sub">s</span></span> P(s | c) P(W=T | s, R)</span></div>
          <div class="walkthrough-step"><strong>R = T:</strong> C = T: inner ∑<sub>s</sub> = 0.1×0.99 + 0.9×0.90 = 0.099 + 0.810 = 0.909; outer = 0.5 × 0.8 × 0.909 = <strong>0.3636</strong>. C = F: inner = 0.5×0.99 + 0.5×0.90 = 0.945; outer = 0.5 × 0.2 × 0.945 = <strong>0.0945</strong>. Total = <strong>0.4581</strong> ✅ (same as table)</div>
          <div class="walkthrough-step"><strong>R = F:</strong> C = T: inner = 0.1×0.90 + 0.9×0 = 0.09; outer = 0.5 × 0.2 × 0.09 = <strong>0.009</strong>. C = F: inner = 0.5×0.90 + 0.5×0 = 0.45; outer = 0.5 × 0.8 × 0.45 = <strong>0.18</strong>. Total = <strong>0.189</strong> ✅</div>
          <div class="walkthrough-step"><strong>Kaam ginti:</strong> Seedhe 8 terms = 8 × 3 = <strong>24 multiplications</strong>. Pulled-out form: har (R, c) pair pe inner ke 2 + outer ke 2 = 4 multiplications, 4 pairs ⇒ <strong>16 multiplications</strong>. Chhote network mein farq chhota, bade network mein bahut bada.</div>
        </div>

        <div class="diagram-box">
          <svg viewBox="0 0 680 250" width="660" xmlns="http://www.w3.org/2000/svg">
            <rect x="250" y="8" width="180" height="30" rx="8" fill="#059669"/>
            <text x="340" y="28" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">P(R=T, W=T) = 0.4581</text>
            <line x1="300" y1="38" x2="180" y2="78" stroke="#334155" stroke-width="2"/>
            <line x1="380" y1="38" x2="500" y2="78" stroke="#334155" stroke-width="2"/>
            <rect x="85" y="78" width="190" height="38" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.8"/>
            <text x="180" y="94" text-anchor="middle" font-size="11.5" font-weight="700" fill="#312e81">C = T: P(c)·P(R=T|c)</text>
            <text x="180" y="109" text-anchor="middle" font-size="11" fill="#312e81">0.5 × 0.8 = 0.4 → × 0.909</text>
            <rect x="405" y="78" width="190" height="38" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.8"/>
            <text x="500" y="94" text-anchor="middle" font-size="11.5" font-weight="700" fill="#312e81">C = F: P(c)·P(R=T|c)</text>
            <text x="500" y="109" text-anchor="middle" font-size="11" fill="#312e81">0.5 × 0.2 = 0.1 → × 0.945</text>
            <line x1="150" y1="116" x2="95" y2="150" stroke="#334155" stroke-width="1.6"/>
            <line x1="210" y1="116" x2="265" y2="150" stroke="#334155" stroke-width="1.6"/>
            <line x1="470" y1="116" x2="415" y2="150" stroke="#334155" stroke-width="1.6"/>
            <line x1="530" y1="116" x2="585" y2="150" stroke="#334155" stroke-width="1.6"/>
            <text x="95" y="166" text-anchor="middle" font-size="11" fill="#92400e">S=T: P(s|c)=0.1</text>
            <text x="265" y="166" text-anchor="middle" font-size="11" fill="#92400e">S=F: P(s|c)=0.9</text>
            <text x="415" y="166" text-anchor="middle" font-size="11" fill="#92400e">S=T: P(s|c)=0.5</text>
            <text x="585" y="166" text-anchor="middle" font-size="11" fill="#92400e">S=F: P(s|c)=0.5</text>
            <line x1="95" y1="172" x2="95" y2="190" stroke="#334155" stroke-width="1.4"/>
            <line x1="265" y1="172" x2="265" y2="190" stroke="#334155" stroke-width="1.4"/>
            <line x1="415" y1="172" x2="415" y2="190" stroke="#334155" stroke-width="1.4"/>
            <line x1="585" y1="172" x2="585" y2="190" stroke="#334155" stroke-width="1.4"/>
            <rect x="30" y="190" width="130" height="26" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
            <text x="95" y="207" text-anchor="middle" font-size="11" fill="#92400e">P(W=T|S=T,R=T)=0.99</text>
            <rect x="200" y="190" width="130" height="26" rx="6" fill="#fde68a" stroke="#d97706" stroke-width="1.8"/>
            <text x="265" y="207" text-anchor="middle" font-size="11" fill="#92400e">P(W=T|S=F,R=T)=0.90</text>
            <rect x="350" y="190" width="130" height="26" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
            <text x="415" y="207" text-anchor="middle" font-size="11" fill="#92400e">P(W=T|S=T,R=T)=0.99</text>
            <rect x="520" y="190" width="130" height="26" rx="6" fill="#fde68a" stroke="#d97706" stroke-width="1.8"/>
            <text x="585" y="207" text-anchor="middle" font-size="11" fill="#92400e">P(W=T|S=F,R=T)=0.90</text>
            <text x="340" y="240" text-anchor="middle" font-size="11.5" fill="#dc2626" font-weight="700">Amber leaves dono C-branches mein repeat: C se lena-dena nahi, phir bhi dobara evaluate.</text>
          </svg>
          <div class="diagram-caption">Enumeration tree (R = T ke liye): har path ek term hai. Upar se neeche multiply, branches pe add. Jo hissa kisi upar wale variable pe depend nahi karta, woh har branch mein copy hota hai — yahi waste VE hatata hai.</div>
        </div>

        <div class="mini-card" style="margin-bottom:12px;">
          <h4>⏱️ Complexity of Enumeration</h4>
          <ul>
            <li>n Boolean variables ho toh hidden combinations lagbhag <strong>2<sup>n</sup></strong>, har term mein ~n multiplications ⇒ seedha method <strong>O(n · 2<sup>n</sup>)</strong> time.</li>
            <li>Factors pull out karke tree ki tarah depth-first evaluate karo toh time <strong>O(2<sup>n</sup>)</strong>, aur memory sirf <strong>O(n)</strong> (ek time pe ek hi path yaad rakhna hai).</li>
            <li>Bottom line: <strong>exponential time</strong>. Exact hai, par bade network pe practical nahi.</li>
          </ul>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>⚠️ Common Mistakes</h4>
            <ul>
              <li>Q = F wali rows mein <code>P(R=T | c)</code> hi likh dena — wahan <code>1 − P(R=T | c)</code> chahiye.</li>
              <li>Evidence W pe bhi sum kar dena (W = T aur W = F dono) — W fixed hai, sirf W = T wali CPT entry use hogi.</li>
              <li>Sirf Q = T ka term nikal ke ruk jaana. Normalise karne ke liye Q = F ka term bhi chahiye (ya P(e) alag se).</li>
              <li>Factor pull out karte waqt galti: P(s | c) ko ∑<sub>c</sub> ke bahar nahi nikal sakte, kyunki usme c hai.</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>✍️ Practice (NAT): P(C = T | W = T) = ?</h4>
            <p>Ab query C hai, hidden {S, R}. <strong>Trick:</strong> upar ke wahi 8 terms hain (har term ek (c, s, r) combination ka P(c, s, r, W=T) hai) — bas inhe C ke hisaab se group karo.</p>
            <ul>
              <li>C = T rows: 0.0396 + 0.3240 + 0.0090 + 0 = <strong>0.3726</strong></li>
              <li>C = F rows: 0.0495 + 0.0450 + 0.1800 + 0 = <strong>0.2745</strong></li>
              <li>Total = 0.6471 ✅ (wahi P(W=T)). Answer = 0.3726 / 0.6471 ≈ <strong>0.576</strong></li>
            </ul>
          </div>
        </div>

        <div class="hinglish-box"><strong>🎯 Takeaway:</strong> Enumeration = master formula ko seedha lagao: har hidden combination ka CPT-product, jodo, normalise. Hamesha sahi answer, par exponential time aur bahut saara repeated kaam.</div>
      `,
      trap: `CPT mein sirf P(X = T | parents) diya ho toh P(X = F | parents) = 1 − woh value — yeh step bhoolne se poora answer galat. Aur jis row mein koi CPT entry 0 hai (jaise P(W=T | S=F, R=F) = 0), woh poora term 0 ho jaata hai — use calculate karne mein time waste mat karo.`
    },
    {
      title: '6.3 Variable Elimination: Factors, Restrict, Product, Sum-Out & Complexity (Lecture 27)',
      lec: 'Lecture 27',
      beginner: `<strong>🌱 Zero-to-Hero (VE = Enumeration + Yaaddasht):</strong> Enumeration mein dikha ki same multiplications baar-baar ho rahi thi. <strong>Variable Elimination (VE)</strong> ka idea simple hai: jo calculation ek baar ho gayi, uska result ek chhoti table mein <em>save</em> kar lo aur baad mein reuse karo (Dynamic Programming jaisa). VE hidden variables ko <strong>ek-ek karke</strong> hatata hai: ek hidden variable lo, jin tables mein woh hai unhe multiply karo, phir us variable ko sum karke gayab kar do. Answer bilkul exact (enumeration jaisa), par kaam kaafi kam.`,
      hinglish: `<strong>VE ki bhasha:</strong> Har CPT ek <strong>factor</strong> (table) hai. Teen operations hain: <strong>Restrict</strong> (evidence ki value fix karke baaki rows hatao), <strong>Pointwise Product</strong> (do factors ko jodo, matching rows multiply), <strong>Sum-Out</strong> (ek variable pe jod ke use table se hata do). Algorithm: evidence restrict karo → har hidden variable ke liye "multiply all factors containing it, then sum it out" → bache factors multiply → normalise. Yaad rakho <strong>R-M-S-N</strong>. Kitna kaam hoga, yeh sabse bade factor ke size pe depend karta hai, jo <strong>elimination order</strong> pe depend karta hai.`,
      html: `
        <div class="mini-card" style="margin-bottom:12px;">
          <h4>📦 Factor Kya Hai? (Definition)</h4>
          <p><strong>Plain words:</strong> Factor ek table hai jisme kuch variables ki har combination ke saamne ek non-negative number likha hai. Notation: <code>f(C, S)</code> = variables C aur S ka factor.</p>
          <ul>
            <li>Har CPT ek factor hai: <code>P(S | C)</code> = factor <code>f(C, S)</code> with 4 rows.</li>
            <li><strong>Factor ke numbers ka sum 1 hona zaroori NAHI.</strong> Yeh probabilities ke "tukde" hain; sahi probability end mein normalise karke milti hai.</li>
            <li><strong>Size:</strong> k binary variables ka factor = 2<sup>k</sup> rows. (Agar har variable ki d values ho toh d<sup>k</sup>.) VE ka poora kharcha in sizes se aata hai.</li>
          </ul>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>Operation 1: RESTRICT (Evidence ko fix karo)</h4>
            <p><strong>Kyun:</strong> Evidence W = T pata hai, toh W = F wali rows kabhi kaam nahi aayengi. <strong>Kaise:</strong> factor mein jo rows evidence se match nahi karti unhe hata do, aur evidence variable ka column hata do (woh ab constant hai).</p>
            <div class="table-wrap"><table>
              <thead><tr><th>S</th><th>R</th><th>W</th><th>P(W | S, R)</th><th>Restrict W=T?</th></tr></thead>
              <tbody>
                <tr><td>T</td><td>T</td><td>T</td><td>0.99</td><td class="t-true">rakho</td></tr>
                <tr><td>T</td><td>T</td><td>F</td><td>0.01</td><td class="t-false">hatao</td></tr>
                <tr><td>T</td><td>F</td><td>T</td><td>0.90</td><td class="t-true">rakho</td></tr>
                <tr><td>T</td><td>F</td><td>F</td><td>0.10</td><td class="t-false">hatao</td></tr>
                <tr><td>F</td><td>T</td><td>T</td><td>0.90</td><td class="t-true">rakho</td></tr>
                <tr><td>F</td><td>T</td><td>F</td><td>0.10</td><td class="t-false">hatao</td></tr>
                <tr><td>F</td><td>F</td><td>T</td><td>0.00</td><td class="t-true">rakho</td></tr>
                <tr><td>F</td><td>F</td><td>F</td><td>1.00</td><td class="t-false">hatao</td></tr>
              </tbody>
            </table></div>
            <p>Result: <code>f<sub>4</sub>(S, R)</code> = (T,T) 0.99, (T,F) 0.90, (F,T) 0.90, (F,F) 0.00 — 3 variables ka factor 2 variables ka ban gaya. Iska sum 2.79 hai, 1 nahi — bilkul theek hai.</p>
          </div>
          <div class="mini-card">
            <h4>Operation 2: POINTWISE PRODUCT (Join)</h4>
            <p><strong>Rule:</strong> <code>f<sub>a</sub>(A, B) × f<sub>b</sub>(B, C) = g(A, B, C)</code>. Result ke variables = dono ka <strong>union</strong>. Har row (a, b, c) ke liye: f<sub>a</sub> ki (a, b) row × f<sub>b</sub> ki (b, c) row — common variable B ki value dono mein same honi chahiye.</p>
            <div class="table-wrap"><table>
              <thead><tr><th>A</th><th>B</th><th>f<sub>a</sub></th></tr></thead>
              <tbody><tr><td>T</td><td>T</td><td>0.4</td></tr><tr><td>T</td><td>F</td><td>0.6</td></tr><tr><td>F</td><td>T</td><td>0.7</td></tr><tr><td>F</td><td>F</td><td>0.3</td></tr></tbody>
            </table></div>
            <div class="table-wrap"><table>
              <thead><tr><th>B</th><th>C</th><th>f<sub>b</sub></th></tr></thead>
              <tbody><tr><td>T</td><td>T</td><td>0.5</td></tr><tr><td>T</td><td>F</td><td>0.5</td></tr><tr><td>F</td><td>T</td><td>0.2</td></tr><tr><td>F</td><td>F</td><td>0.8</td></tr></tbody>
            </table></div>
          </div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>Product Result g(A, B, C) = f<sub>a</sub>(A,B) × f<sub>b</sub>(B,C)</h4>
            <div class="table-wrap"><table>
              <thead><tr><th>A</th><th>B</th><th>C</th><th>Calculation</th><th>g</th></tr></thead>
              <tbody>
                <tr><td>T</td><td>T</td><td>T</td><td>f<sub>a</sub>(T,T)·f<sub>b</sub>(T,T) = 0.4 × 0.5</td><td>0.20</td></tr>
                <tr><td>T</td><td>T</td><td>F</td><td>0.4 × 0.5</td><td>0.20</td></tr>
                <tr><td>T</td><td>F</td><td>T</td><td>f<sub>a</sub>(T,F)·f<sub>b</sub>(F,T) = 0.6 × 0.2</td><td>0.12</td></tr>
                <tr><td>T</td><td>F</td><td>F</td><td>0.6 × 0.8</td><td>0.48</td></tr>
                <tr><td>F</td><td>T</td><td>T</td><td>0.7 × 0.5</td><td>0.35</td></tr>
                <tr><td>F</td><td>T</td><td>F</td><td>0.7 × 0.5</td><td>0.35</td></tr>
                <tr><td>F</td><td>F</td><td>T</td><td>0.3 × 0.2</td><td>0.06</td></tr>
                <tr><td>F</td><td>F</td><td>F</td><td>0.3 × 0.8</td><td>0.24</td></tr>
              </tbody>
            </table></div>
            <p>Do 4-row factors se ek <strong>8-row</strong> factor bana. Product hamesha factor ko bada karta hai — isliye VE mein dhyan rakhte hain ki zyada bade factors na banein.</p>
          </div>
          <div class="mini-card">
            <h4>Operation 3: SUM-OUT (Variable ko hatao)</h4>
            <p><strong>Rule:</strong> <code>(∑<sub>B</sub> g)(A, C) = g(A, B=T, C) + g(A, B=F, C)</code>. Jin rows mein baaki variables (A, C) same hain, unhe jod do; B ka column gayab. Yeh wahi marginalisation hai jo Module 3 mein seekha.</p>
            <div class="table-wrap"><table>
              <thead><tr><th>A</th><th>C</th><th>Calculation</th><th>k(A, C)</th></tr></thead>
              <tbody>
                <tr><td>T</td><td>T</td><td>g(T,T,T) + g(T,F,T) = 0.20 + 0.12</td><td>0.32</td></tr>
                <tr><td>T</td><td>F</td><td>0.20 + 0.48</td><td>0.68</td></tr>
                <tr><td>F</td><td>T</td><td>0.35 + 0.06</td><td>0.41</td></tr>
                <tr><td>F</td><td>F</td><td>0.35 + 0.24</td><td>0.59</td></tr>
              </tbody>
            </table></div>
            <p>8 rows → 4 rows. <strong>Normalise</strong> (4th step) sirf end mein, jab ek hi factor bache jo sirf query variable pe ho.</p>
          </div>
        </div>

        <div class="walkthrough-card">
          <h4>📖 The VE Algorithm (step by step)</h4>
          <div class="walkthrough-step"><strong>Step 1 — Factors banao + Restrict:</strong> har CPT ko factor banao; jis factor mein evidence variable hai use restrict karo.</div>
          <div class="walkthrough-step"><strong>Step 2 — Order chuno:</strong> hidden variables ka ek elimination order decide karo (jaise S, phir C).</div>
          <div class="walkthrough-step"><strong>Step 3 — Har hidden variable H ke liye (order mein):</strong><ul class="point-list"><li>(a) jitne factors mein H hai, sab ko <em>multiply</em> karo;</li><li>(b) result se H ko <em>sum-out</em> karo;</li><li>(c) purane factors hata ke naya factor list mein daal do.</li></ul>Jin factors mein H nahi hai unhe chhuo mat.</div>
          <div class="walkthrough-step"><strong>Step 4 — Bache factors multiply:</strong> ab saare factors sirf query variable pe hain; unhe multiply karo.</div>
          <div class="walkthrough-step"><strong>Step 5 — Normalise:</strong> total se divide karo ⇒ P(Q | e).</div>
        </div>

        <div class="diagram-box">
          <svg viewBox="0 0 680 120" width="660" xmlns="http://www.w3.org/2000/svg">
            <rect x="10" y="28" width="140" height="64" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
            <text x="80" y="54" text-anchor="middle" font-weight="800" font-size="12" fill="#065f46">1. RESTRICT</text>
            <text x="80" y="74" text-anchor="middle" font-size="11" fill="#047857">Evidence E = e fix</text>
            <line x1="150" y1="60" x2="178" y2="60" stroke="#059669" stroke-width="2.5"/>
            <polygon points="175,55 184,60 175,65" fill="#059669"/>
            <rect x="184" y="28" width="145" height="64" rx="10" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
            <text x="256" y="54" text-anchor="middle" font-weight="800" font-size="12" fill="#312e81">2. MULTIPLY (×)</text>
            <text x="256" y="74" text-anchor="middle" font-size="11" fill="#4338ca">Factors having H</text>
            <line x1="329" y1="60" x2="357" y2="60" stroke="#4f46e5" stroke-width="2.5"/>
            <polygon points="354,55 363,60 354,65" fill="#4f46e5"/>
            <rect x="363" y="28" width="145" height="64" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
            <text x="435" y="54" text-anchor="middle" font-weight="800" font-size="12" fill="#92400e">3. SUM-OUT (∑)</text>
            <text x="435" y="74" text-anchor="middle" font-size="11" fill="#b45309">Eliminate hidden H</text>
            <line x1="508" y1="60" x2="536" y2="60" stroke="#d97706" stroke-width="2.5"/>
            <polygon points="533,55 542,60 533,65" fill="#d97706"/>
            <rect x="542" y="28" width="128" height="64" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <text x="606" y="54" text-anchor="middle" font-weight="800" font-size="12" fill="#0c4a6e">4. NORMALIZE</text>
            <text x="606" y="74" text-anchor="middle" font-size="11" fill="#0369a1">Sum to 1 → P(Q|e)</text>
            <text x="340" y="112" text-anchor="middle" font-size="11" fill="#334155">Steps 2–3 har hidden variable ke liye repeat hote hain (loop).</text>
          </svg>
        </div>

        <h4 style="margin:16px 0 8px;">🔥 Warm-up: Chain A → B → C, find P(A | C = T)</h4>
        <div class="hinglish-box">
          <strong>CPTs:</strong> P(A=T) = 0.2 | P(B=T | A=T) = 0.8, P(B=T | A=F) = 0.1 | P(C=T | B=T) = 0.9, P(C=T | B=F) = 0.2. <strong>Q = A</strong>, <strong>e: C = T</strong>, <strong>H = {B}</strong>.
        </div>
        <div class="grid-2">
          <div class="mini-card">
            <h4>Step 1: Factors + Restrict (C = T)</h4>
            <div class="table-wrap"><table>
              <thead><tr><th>Factor</th><th>Rows</th></tr></thead>
              <tbody>
                <tr><td>f<sub>1</sub>(A) = P(A)</td><td>T: 0.2, F: 0.8</td></tr>
                <tr><td>f<sub>2</sub>(A, B) = P(B | A)</td><td>(T,T) 0.8, (T,F) 0.2, (F,T) 0.1, (F,F) 0.9</td></tr>
                <tr><td>f<sub>3</sub>(B) = P(C=T | B)</td><td>B=T: 0.9, B=F: 0.2</td></tr>
              </tbody>
            </table></div>
          </div>
          <div class="mini-card">
            <h4>Step 2–3: Eliminate B (multiply f<sub>2</sub>, f<sub>3</sub>, then sum out B)</h4>
            <div class="table-wrap"><table>
              <thead><tr><th>A</th><th>B</th><th>f<sub>4</sub> = f<sub>2</sub> × f<sub>3</sub></th></tr></thead>
              <tbody>
                <tr><td>T</td><td>T</td><td>0.8 × 0.9 = 0.72</td></tr>
                <tr><td>T</td><td>F</td><td>0.2 × 0.2 = 0.04</td></tr>
                <tr><td>F</td><td>T</td><td>0.1 × 0.9 = 0.09</td></tr>
                <tr><td>F</td><td>F</td><td>0.9 × 0.2 = 0.18</td></tr>
              </tbody>
            </table></div>
            <p>Sum out B: <code>f<sub>5</sub>(A)</code>: A=T → 0.72 + 0.04 = <strong>0.76</strong>; A=F → 0.09 + 0.18 = <strong>0.27</strong>.</p>
          </div>
        </div>
        <div class="mini-card" style="margin-bottom:12px;">
          <h4>Step 4–5: Multiply with f<sub>1</sub>(A) and Normalise</h4>
          <p>A=T: 0.2 × 0.76 = 0.152 | A=F: 0.8 × 0.27 = 0.216 | Total = 0.368 (= P(C=T)).<br/>
          <span class="formula-pill">P(A=T | C=T) = 0.152 / 0.368 ≈ 0.413</span> &nbsp; P(A=F | C=T) ≈ 0.587.</p>
        </div>

        <h4 style="margin:16px 0 8px;">🌧️ Full VE on the Running Query P(R | W = T) — order: eliminate S, then C</h4>
        <div class="grid-2">
          <div class="mini-card">
            <h4>Step 1: Initial factors (W restricted to T)</h4>
            <div class="table-wrap"><table>
              <thead><tr><th>Factor</th><th>Variables</th><th>Rows</th></tr></thead>
              <tbody>
                <tr><td>f<sub>1</sub> = P(C)</td><td>C</td><td>T 0.5, F 0.5</td></tr>
                <tr><td>f<sub>2</sub> = P(S | C)</td><td>C, S</td><td>(T,T) 0.1, (T,F) 0.9, (F,T) 0.5, (F,F) 0.5</td></tr>
                <tr><td>f<sub>3</sub> = P(R | C)</td><td>C, R</td><td>(T,T) 0.8, (T,F) 0.2, (F,T) 0.2, (F,F) 0.8</td></tr>
                <tr><td>f<sub>4</sub> = P(W=T | S, R)</td><td>S, R</td><td>(T,T) 0.99, (T,F) 0.90, (F,T) 0.90, (F,F) 0</td></tr>
              </tbody>
            </table></div>
          </div>
          <div class="mini-card">
            <h4>Step 3a: Eliminate S — factors with S: f<sub>2</sub>, f<sub>4</sub></h4>
            <div class="table-wrap"><table>
              <thead><tr><th>C</th><th>S</th><th>R</th><th>g<sub>1</sub> = f<sub>2</sub>(C,S) × f<sub>4</sub>(S,R)</th></tr></thead>
              <tbody>
                <tr><td>T</td><td>T</td><td>T</td><td>0.1 × 0.99 = 0.099</td></tr>
                <tr><td>T</td><td>T</td><td>F</td><td>0.1 × 0.90 = 0.090</td></tr>
                <tr><td>T</td><td>F</td><td>T</td><td>0.9 × 0.90 = 0.810</td></tr>
                <tr><td>T</td><td>F</td><td>F</td><td>0.9 × 0 = 0</td></tr>
                <tr><td>F</td><td>T</td><td>T</td><td>0.5 × 0.99 = 0.495</td></tr>
                <tr><td>F</td><td>T</td><td>F</td><td>0.5 × 0.90 = 0.450</td></tr>
                <tr><td>F</td><td>F</td><td>T</td><td>0.5 × 0.90 = 0.450</td></tr>
                <tr><td>F</td><td>F</td><td>F</td><td>0.5 × 0 = 0</td></tr>
              </tbody>
            </table></div>
          </div>
        </div>
        <div class="grid-2">
          <div class="mini-card">
            <h4>Step 3a (contd.): Sum out S → f<sub>5</sub>(C, R)</h4>
            <div class="table-wrap"><table>
              <thead><tr><th>C</th><th>R</th><th>g<sub>1</sub>(C,S=T,R) + g<sub>1</sub>(C,S=F,R)</th><th>f<sub>5</sub></th></tr></thead>
              <tbody>
                <tr><td>T</td><td>T</td><td>0.099 + 0.810</td><td>0.909</td></tr>
                <tr><td>T</td><td>F</td><td>0.090 + 0</td><td>0.090</td></tr>
                <tr><td>F</td><td>T</td><td>0.495 + 0.450</td><td>0.945</td></tr>
                <tr><td>F</td><td>F</td><td>0.450 + 0</td><td>0.450</td></tr>
              </tbody>
            </table></div>
            <p>Yeh wahi "inner sums" hain jo enumeration ke pulled-out form mein nikle the (0.909, 0.945, 0.09, 0.45) — VE ne unhe ek table mein save kar liya. Factor list ab: f<sub>1</sub>(C), f<sub>3</sub>(C,R), f<sub>5</sub>(C,R).</p>
          </div>
          <div class="mini-card">
            <h4>Step 3b: Eliminate C — factors with C: f<sub>1</sub>, f<sub>3</sub>, f<sub>5</sub></h4>
            <div class="table-wrap"><table>
              <thead><tr><th>C</th><th>R</th><th>g<sub>2</sub> = f<sub>1</sub> × f<sub>3</sub> × f<sub>5</sub></th></tr></thead>
              <tbody>
                <tr><td>T</td><td>T</td><td>0.5 × 0.8 × 0.909 = 0.3636</td></tr>
                <tr><td>T</td><td>F</td><td>0.5 × 0.2 × 0.090 = 0.0090</td></tr>
                <tr><td>F</td><td>T</td><td>0.5 × 0.2 × 0.945 = 0.0945</td></tr>
                <tr><td>F</td><td>F</td><td>0.5 × 0.8 × 0.450 = 0.1800</td></tr>
              </tbody>
            </table></div>
            <p>Sum out C → <code>f<sub>6</sub>(R)</code>: R=T → 0.3636 + 0.0945 = <strong>0.4581</strong>; R=F → 0.0090 + 0.1800 = <strong>0.1890</strong>.</p>
          </div>
        </div>
        <div class="mini-card" style="margin-bottom:12px;">
          <h4>Step 4–5: Normalise</h4>
          <p>Sirf ek factor f<sub>6</sub>(R) bacha. Total = 0.6471. <span class="formula-pill">P(R = T | W = T) = 0.4581 / 0.6471 ≈ 0.708</span> — enumeration jaisa bilkul same ✅. VE exact hai; sirf kaam ka tareeka alag hai.</p>
        </div>

        <h4 style="margin:16px 0 8px;">🔀 Elimination Order Matters</h4>
        <div class="grid-2">
          <div class="mini-card">
            <h4>Order 2 on the same query: eliminate C first, then S</h4>
            <p><strong>Eliminate C:</strong> factors with C = f<sub>1</sub>, f<sub>2</sub>, f<sub>3</sub> ⇒ product over (C, S, R), 8 rows:</p>
            <div class="table-wrap"><table>
              <thead><tr><th>C</th><th>S</th><th>R</th><th>f<sub>1</sub>·f<sub>2</sub>·f<sub>3</sub></th></tr></thead>
              <tbody>
                <tr><td>T</td><td>T</td><td>T</td><td>0.5×0.1×0.8 = 0.04</td></tr>
                <tr><td>T</td><td>T</td><td>F</td><td>0.5×0.1×0.2 = 0.01</td></tr>
                <tr><td>T</td><td>F</td><td>T</td><td>0.5×0.9×0.8 = 0.36</td></tr>
                <tr><td>T</td><td>F</td><td>F</td><td>0.5×0.9×0.2 = 0.09</td></tr>
                <tr><td>F</td><td>T</td><td>T</td><td>0.5×0.5×0.2 = 0.05</td></tr>
                <tr><td>F</td><td>T</td><td>F</td><td>0.5×0.5×0.8 = 0.20</td></tr>
                <tr><td>F</td><td>F</td><td>T</td><td>0.5×0.5×0.2 = 0.05</td></tr>
                <tr><td>F</td><td>F</td><td>F</td><td>0.5×0.5×0.8 = 0.20</td></tr>
              </tbody>
            </table></div>
            <p>Sum out C → f<sub>5</sub>'(S, R): (T,T) 0.09, (T,F) 0.21, (F,T) 0.41, (F,F) 0.29.</p>
          </div>
          <div class="mini-card">
            <h4>…then eliminate S</h4>
            <p>Factors with S: f<sub>5</sub>'(S,R), f<sub>4</sub>(S,R) ⇒ product:</p>
            <div class="table-wrap"><table>
              <thead><tr><th>S</th><th>R</th><th>f<sub>5</sub>' × f<sub>4</sub></th></tr></thead>
              <tbody>
                <tr><td>T</td><td>T</td><td>0.09 × 0.99 = 0.0891</td></tr>
                <tr><td>T</td><td>F</td><td>0.21 × 0.90 = 0.1890</td></tr>
                <tr><td>F</td><td>T</td><td>0.41 × 0.90 = 0.3690</td></tr>
                <tr><td>F</td><td>F</td><td>0.29 × 0 = 0</td></tr>
              </tbody>
            </table></div>
            <p>Sum out S: R=T → 0.0891 + 0.3690 = 0.4581; R=F → 0.1890 + 0 = 0.1890. Same answer 0.708 ✅.</p>
            <p><strong>Largest factor:</strong> Order (S, C) → 3 variables (8 rows). Order (C, S) → 3 variables (8 rows). Is chhote network mein dono orders barabar hain. Lekin hamesha aisa nahi hota — neeche dekho.</p>
          </div>
        </div>

        <div class="diagram-box">
          <svg viewBox="0 0 680 230" width="660" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <marker id="m6star" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                <path d="M0,0 L10,5 L0,10 z" fill="#334155"/>
              </marker>
            </defs>
            <line x1="325" y1="52" x2="140" y2="102" stroke="#334155" stroke-width="1.8" marker-end="url(#m6star)"/>
            <line x1="332" y1="56" x2="276" y2="100" stroke="#334155" stroke-width="1.8" marker-end="url(#m6star)"/>
            <line x1="348" y1="56" x2="404" y2="100" stroke="#334155" stroke-width="1.8" marker-end="url(#m6star)"/>
            <line x1="355" y1="52" x2="540" y2="102" stroke="#334155" stroke-width="1.8" marker-end="url(#m6star)"/>
            <line x1="270" y1="138" x2="270" y2="168" stroke="#334155" stroke-width="1.8" marker-end="url(#m6star)"/>
            <line x1="410" y1="138" x2="410" y2="168" stroke="#334155" stroke-width="1.8" marker-end="url(#m6star)"/>
            <line x1="550" y1="138" x2="550" y2="168" stroke="#334155" stroke-width="1.8" marker-end="url(#m6star)"/>
            <circle cx="340" cy="38" r="20" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
            <text x="340" y="43" text-anchor="middle" font-weight="800" font-size="13" fill="#312e81">H</text>
            <circle cx="130" cy="120" r="19" fill="#f0fdfa" stroke="#0d9488" stroke-width="2.5"/>
            <text x="130" y="125" text-anchor="middle" font-weight="800" font-size="12" fill="#115e59">X1 ?</text>
            <circle cx="270" cy="120" r="18" fill="#ffffff" stroke="#334155" stroke-width="1.8"/>
            <text x="270" y="125" text-anchor="middle" font-weight="700" font-size="12" fill="#334155">X2</text>
            <circle cx="410" cy="120" r="18" fill="#ffffff" stroke="#334155" stroke-width="1.8"/>
            <text x="410" y="125" text-anchor="middle" font-weight="700" font-size="12" fill="#334155">X3</text>
            <circle cx="550" cy="120" r="18" fill="#ffffff" stroke="#334155" stroke-width="1.8"/>
            <text x="550" y="125" text-anchor="middle" font-weight="700" font-size="12" fill="#334155">X4</text>
            <circle cx="270" cy="190" r="18" fill="#059669"/>
            <text x="270" y="195" text-anchor="middle" font-weight="700" font-size="12" fill="#ffffff">Y2</text>
            <circle cx="410" cy="190" r="18" fill="#059669"/>
            <text x="410" y="195" text-anchor="middle" font-weight="700" font-size="12" fill="#ffffff">Y3</text>
            <circle cx="550" cy="190" r="18" fill="#059669"/>
            <text x="550" y="195" text-anchor="middle" font-weight="700" font-size="12" fill="#ffffff">Y4</text>
            <text x="20" y="180" font-size="11.5" fill="#334155">Query: X1</text>
            <text x="20" y="196" font-size="11.5" fill="#334155">Evidence: Y2 = Y3 = Y4 = T</text>
            <text x="20" y="212" font-size="11.5" fill="#334155">Hidden: H, X2, X3, X4</text>
          </svg>
          <div class="diagram-caption">Hub network: H ke 4 children; X2–X4 ka ek-ek observed child. Kis order mein eliminate karte ho, usse factor size 4 rows bhi ho sakta hai aur 32 rows bhi.</div>
        </div>
        <div class="grid-2">
          <div class="mini-card">
            <h4>❌ Bad order: H first</h4>
            <p>H wale factors: P(H), P(X1|H), P(X2|H), P(X3|H), P(X4|H). Inka product variables {H, X1, X2, X3, X4} pe ⇒ <strong>2<sup>5</sup> = 32 rows</strong>. Sum out H ke baad bhi f(X1, X2, X3, X4) = 16 rows. Phir X2, X3, X4 ek-ek karke hatenge (16 → 8 → 4 → 2 rows).</p>
            <p>Agar H ke 20 children hote toh 2<sup>21</sup> ≈ 21 lakh rows!</p>
          </div>
          <div class="mini-card">
            <h4>✅ Good order: X2, X3, X4, then H</h4>
            <p>X2 wale factors: P(X2|H), P(Y2=T|X2) ⇒ product (H, X2) = <strong>4 rows</strong> ⇒ sum out X2 ⇒ m<sub>2</sub>(H), 2 rows. Same X3, X4 ke liye. Phir H: P(H)·P(X1|H)·m<sub>2</sub>·m<sub>3</sub>·m<sub>4</sub> ⇒ (H, X1) = 4 rows ⇒ f(X1).</p>
            <p>Largest factor sirf <strong>4 rows</strong>, chahe H ke kitne bhi children hon.</p>
          </div>
        </div>
        <div class="hinglish-box"><strong>Order ka rule of thumb:</strong> Jis variable ko eliminate karne se sabse chhota naya factor bane, use pehle hatao (yeh greedy heuristic hai, jaise "min-degree" ya "min-fill"). Jo variable bahut saare doosre variables se juda hai (hub), use jaldi mat hatao. Sabse best order dhoondhna khud ek NP-hard problem hai, isliye practice mein heuristics use hote hain.</div>

        <h4 style="margin:16px 0 8px;">✂️ Irrelevant Variables: Kuch Variables Ko Seedha Drop Karo</h4>
        <div class="mini-card" style="margin-bottom:12px;">
          <h4>Rule</h4>
          <p>Jo variable na query ka <strong>ancestor</strong> hai na kisi evidence variable ka (aur khud query/evidence nahi hai), woh answer pe koi asar nahi daalta — use network se hata do. <strong>Ancestor</strong> = parent, parent ka parent, aur upar tak.</p>
          <p><strong>Kyun:</strong> Aisa variable Y kisi ka parent nahi (jo hamare kaam ka ho), toh sum-out karte waqt uska factor akela hota hai: <code>∑<sub>y</sub> P(y | parents(Y)) = 1</code>. Ek CPT row ki saari values ka sum hamesha 1 hota hai, toh woh factor "× 1" ban ke gayab ho jaata hai.</p>
        </div>
        <div class="grid-2">
          <div class="mini-card">
            <h4>Example: P(R | C = T)</h4>
            <ul>
              <li>Query R ke ancestors: {C}. Evidence C ke ancestors: koi nahi. Toh relevant = {R, C}.</li>
              <li><strong>W</strong> R ya C ka ancestor nahi ⇒ drop. (Check: ∑<sub>w</sub> P(w | s, R) = 1.)</li>
              <li>W hatne ke baad <strong>S</strong> bhi kisi ka ancestor nahi ⇒ drop. (∑<sub>s</sub> P(s | C=T) = 0.1 + 0.9 = 1.)</li>
              <li>Bacha: P(C=T)·P(R | C=T) ⇒ normalise ⇒ <strong>P(R=T | C=T) = 0.8</strong> — seedha CPT se, bina kisi sum ke.</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>✍️ Practice (NAT): P(R = T | S = T) = ?</h4>
            <p>Relevant: ancestors of {R, S} = {C}. <strong>W drop</strong> (child hai, ancestor nahi). Hidden: C.</p>
            <div class="table-wrap"><table>
              <thead><tr><th>R</th><th>∑<sub>c</sub> P(c) P(S=T | c) P(R | c)</th><th>Value</th></tr></thead>
              <tbody>
                <tr><td>T</td><td>0.5×0.1×0.8 + 0.5×0.5×0.2 = 0.04 + 0.05</td><td>0.09</td></tr>
                <tr><td>F</td><td>0.5×0.1×0.2 + 0.5×0.5×0.8 = 0.01 + 0.20</td><td>0.21</td></tr>
              </tbody>
            </table></div>
            <p>Answer = 0.09 / 0.30 = <strong>0.3</strong>. (Sprinkler on ⇒ shayad clear day tha ⇒ barish ka chance 0.5 se 0.3 ho gaya. W ka koi role nahi.)</p>
          </div>
        </div>

        <h4 style="margin:16px 0 8px;">⏱️ Complexity of VE: Largest Factor, Treewidth, Polytrees</h4>
        <div class="grid-2">
          <div class="mini-card">
            <h4>Kharcha kis cheez pe depend karta hai?</h4>
            <ul>
              <li>VE ka time aur memory <strong>sabse bade factor</strong> ke size pe depend karta hai. Agar sabse bade factor mein k variables hain (har ek ki d values), toh time ≈ <strong>O(n · d<sup>k</sup>)</strong>, n = number of variables.</li>
              <li><strong>Treewidth (simple words):</strong> best possible elimination order lene pe, sabse bade factor mein jitne variables aate hain, usme se 1 ghatao. Yeh graph ki property hai — "network kitna ulja hua hai" ka number. Time ≈ O(n · d<sup>treewidth + 1</sup>).</li>
              <li>Running network: best order mein bhi largest factor 3 variables ⇒ <strong>treewidth = 2</strong>. Warm-up chain A → B → C: largest factor 2 variables ⇒ treewidth = 1.</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>Polytree vs General Network</h4>
            <ul>
              <li><strong>Polytree (singly connected network):</strong> arrows ki direction ignore karke dekho toh kisi bhi do nodes ke beech <strong>sirf ek</strong> path ho (koi loop nahi). Chain A → B → C aur upar wala hub network polytrees hain.</li>
              <li>Polytree pe VE ka time network ke size (saari CPTs ke total rows) mein <strong>linear</strong> hai.</li>
              <li>Running network polytree <strong>nahi</strong> hai: C – S – W – R – C ek loop hai (arrows ignore karke).</li>
              <li><strong>General BN mein exact inference NP-hard</strong> hai (asal mein #P-hard — sirf "haan/na" nahi, probabilities ginna hai). Isliye bade, ulje hue networks mein approximate methods (6.4–6.5) chahiye.</li>
            </ul>
          </div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>⚠️ Common Mistakes</h4>
            <ul>
              <li>Evidence restrict karna bhool jaana ⇒ factors double size ke aur answer galat.</li>
              <li>Hidden variable eliminate karte waqt sirf kuch factors multiply karna — <strong>jitne bhi factors mein woh variable hai, sab</strong> multiply karne hain, warna woh variable kisi aur factor mein bacha rahega.</li>
              <li>Beech mein normalise kar dena — normalise sirf end mein.</li>
              <li>Sochna ki order se answer badalta hai — <strong>answer kabhi nahi badalta</strong>, sirf kaam (factor size) badalta hai.</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>✍️ Practice (MCQ, factor size)</h4>
            <p>Binary variables. Hidden variable X sirf do factors mein hai: f(X, A, B) aur g(X, B, D). X eliminate karne pe naya factor kitne rows ka hoga?</p>
            <p><strong>Solution:</strong> Product ke variables = union = {X, A, B, D} (16 rows). Sum out X ⇒ {A, B, D} ⇒ 2<sup>3</sup> = <strong>8 rows</strong>.</p>
          </div>
        </div>

        <div class="hinglish-box"><strong>🎯 Takeaway:</strong> VE = enumeration ka smart version: evidence restrict karo, har hidden variable ke saare factors multiply karke use sum-out karo, end mein normalise. Answer exact. Kaam = sabse bade factor ka size, jo elimination order (aur network ki treewidth) pe depend karta hai. Polytree pe linear, general network pe NP-hard.</div>
      `,
      trap: `"Elimination order se VE ka answer badal jaata hai" — FALSE. Order se sirf intermediate factors ka size (time/memory) badalta hai; final P(Q | e) har order mein same aata hai. Aur yaad rakho: query/evidence ka child (descendant) jo kisi query/evidence ka ancestor nahi hai, woh irrelevant hai — jaise P(R | S=T) mein W.`
    },
    {
      title: '6.4 Approximate Inference: Prior Sampling & Rejection Sampling (Lecture 28)',
      lec: 'Lecture 28',
      beginner: `<strong>🌱 Zero-to-Hero (Sampling Kyun?):</strong> Exact inference general network pe NP-hard hai. Toh ek alag soch: probability <em>calculate</em> mat karo, use <em>simulate</em> karo. Jaise kisi sikke ki P(Heads) nikalni ho toh formula ke bajaye 10,000 baar uchhaal ke dekho kitni baar Heads aaya. Waise hi network ko "chala ke" bahut saari random duniyaein (samples) banao, aur gino ki kitni duniyaon mein barish hui. Is approach ko <strong>Monte Carlo</strong> method kehte hain (random numbers se answer approximate karna). Answer approximate hoga, par samples badhao toh exact ke kareeb aata jaayega.`,
      hinglish: `<strong>Do methods:</strong><ul class="point-list"><li>(1) <strong>Prior (Direct) Sampling</strong> — topological order mein har variable ko uski CPT se randomly choose karo; ek poora assignment = ek sample. Isse koi bhi P(x) estimate kar sakte ho (count / N).</li><li>(2) <strong>Rejection Sampling</strong> — conditional P(Q | e) ke liye: prior samples banao, jo evidence se match nahi karte unhe <strong>phenk do (reject)</strong>, bache hue samples mein Q count karo. Problem: agar P(e) chhota hai toh lagbhag saare samples phenk diye jaate hain.</li></ul>`,
      html: `
        <div class="grid-2">
          <div class="mini-card">
            <h4>🪙 Law of Large Numbers (coin example)</h4>
            <p>Ek biased coin, P(Heads) = 0.3. Computer pe toss karke dekha (real simulation):</p>
            <div class="table-wrap"><table>
              <thead><tr><th>Tosses N</th><th>Heads</th><th>Estimate = Heads / N</th></tr></thead>
              <tbody>
                <tr><td>10</td><td>5</td><td>0.500</td></tr>
                <tr><td>100</td><td>21</td><td>0.210</td></tr>
                <tr><td>1,000</td><td>308</td><td>0.308</td></tr>
                <tr><td>10,000</td><td>2,961</td><td>0.296</td></tr>
              </tbody>
            </table></div>
            <p><strong>Law of Large Numbers:</strong> N jitna bada, fraction utna hi sahi probability (0.3) ke paas. Kam samples pe estimate kaafi galat ho sakta hai.</p>
          </div>
          <div class="mini-card">
            <h4>📝 Sampling ki terms</h4>
            <ul>
              <li><strong>Sample:</strong> network ke saare variables ki ek poori assignment, jaise (C=T, S=F, R=T, W=T).</li>
              <li><strong>N</strong> = total samples; <strong>N(x)</strong> = kitne samples mein event x hua.</li>
              <li><strong>Estimate</strong> <code>P̂(x) = N(x) / N</code> (P̂ = "P-hat" = estimated probability).</li>
              <li><strong>Consistent estimator:</strong> jaise N → ∞, estimate sahi value pe converge kare. Saare sampling methods jo hum padhenge consistent hain.</li>
              <li><strong>Topological order:</strong> variables ka aisa order jisme har node apne parents ke <em>baad</em> aaye. Running network: C, S, R, W (ya C, R, S, W).</li>
            </ul>
          </div>
        </div>

        <h4 style="margin:16px 0 8px;">🎲 Random Number Se Value Kaise Chunein?</h4>
        <div class="diagram-box">
          <svg viewBox="0 0 680 140" width="660" xmlns="http://www.w3.org/2000/svg">
            <text x="340" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0f172a">Example: P(R = T | C = T) = 0.8 — u ko [0, 1) mein uniformly choose karo</text>
            <rect x="60" y="50" width="448" height="30" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
            <rect x="508" y="50" width="112" height="30" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>
            <text x="284" y="70" text-anchor="middle" font-size="12.5" font-weight="800" fill="#065f46">u &lt; 0.8 ⇒ R = T</text>
            <text x="564" y="70" text-anchor="middle" font-size="12" font-weight="800" fill="#991b1b">u ≥ 0.8 ⇒ F</text>
            <text x="60" y="98" text-anchor="middle" font-size="11.5" fill="#334155">0</text>
            <text x="508" y="98" text-anchor="middle" font-size="11.5" fill="#334155">0.8</text>
            <text x="620" y="98" text-anchor="middle" font-size="11.5" fill="#334155">1</text>
            <line x1="480" y1="34" x2="480" y2="50" stroke="#4f46e5" stroke-width="2.5"/>
            <polygon points="475,42 485,42 480,50" fill="#4f46e5"/>
            <text x="480" y="31" text-anchor="middle" font-size="11.5" font-weight="700" fill="#4f46e5">u = 0.75</text>
            <text x="340" y="126" text-anchor="middle" font-size="11.5" fill="#334155">u = 0.75 green hisse mein gira ⇒ R = T. Green hissa 0.8 lamba ⇒ 80% baar R = T.</text>
          </svg>
        </div>
        <div class="hinglish-box"><strong>Rule (binary):</strong> p = P(X = T | parents ki sampled values). Random u ∈ [0, 1) lo. <strong>u &lt; p ⇒ X = T, warna X = F.</strong> <strong>Multi-valued</strong> variable ke liye intervals cumulative banao: jaise Weather = sunny 0.6 / rain 0.3 / snow 0.1 ⇒ u &lt; 0.6 sunny, 0.6 ≤ u &lt; 0.9 rain, u ≥ 0.9 snow. Is module ke saare examples mein yahi convention hai.</div>

        <div class="walkthrough-card">
          <h4>📖 Prior Sampling: Ek Sample Haath Se Banao (random numbers 0.41, 0.43, 0.75, 0.56)</h4>
          <div class="walkthrough-step"><strong>Order:</strong> C → S → R → W (parents pehle).</div>
          <div class="walkthrough-step"><strong>1. C:</strong> P(C=T) = 0.5. u = 0.41 &lt; 0.5 ⇒ <strong>C = T</strong>.</div>
          <div class="walkthrough-step"><strong>2. S:</strong> parent C = T, toh CPT row P(S=T | C=T) = 0.1. u = 0.43 ≥ 0.1 ⇒ <strong>S = F</strong>.</div>
          <div class="walkthrough-step"><strong>3. R:</strong> parent C = T ⇒ P(R=T | C=T) = 0.8. u = 0.75 &lt; 0.8 ⇒ <strong>R = T</strong>.</div>
          <div class="walkthrough-step"><strong>4. W:</strong> parents S = F, R = T ⇒ P(W=T | S=F, R=T) = 0.90. u = 0.56 &lt; 0.90 ⇒ <strong>W = T</strong>.</div>
          <div class="walkthrough-step"><strong>Sample #1 = (C=T, S=F, R=T, W=T).</strong> Dhyan do: har variable ke liye CPT ki woh row use hui jo <em>pehle se sample ho chuke parents</em> ki values se match karti hai — isliye topological order zaroori hai.</div>
        </div>

        <h4 style="margin:16px 0 8px;">📊 10 Prior Samples (har row ke 4 random numbers diye hain)</h4>
        <div class="table-wrap">
          <table>
            <thead><tr><th>#</th><th>u<sub>C</sub></th><th>u<sub>S</sub></th><th>u<sub>R</sub></th><th>u<sub>W</sub></th><th>C</th><th>S (p used)</th><th>R (p used)</th><th>W (p used)</th><th>Rejection for W=T</th></tr></thead>
            <tbody>
              <tr><td>1</td><td>0.41</td><td>0.43</td><td>0.75</td><td>0.56</td><td class="t-true">T</td><td class="t-false">F (0.1)</td><td class="t-true">T (0.8)</td><td class="t-true">T (0.90)</td><td>keep</td></tr>
              <tr><td>2</td><td>0.62</td><td>0.33</td><td>0.52</td><td>0.44</td><td class="t-false">F</td><td class="t-true">T (0.5)</td><td class="t-false">F (0.2)</td><td class="t-true">T (0.90)</td><td>keep</td></tr>
              <tr><td>3</td><td>0.01</td><td>0.13</td><td>0.28</td><td>0.30</td><td class="t-true">T</td><td class="t-false">F (0.1)</td><td class="t-true">T (0.8)</td><td class="t-true">T (0.90)</td><td>keep</td></tr>
              <tr><td>4</td><td>0.26</td><td>0.61</td><td>0.64</td><td>0.37</td><td class="t-true">T</td><td class="t-false">F (0.1)</td><td class="t-true">T (0.8)</td><td class="t-true">T (0.90)</td><td>keep</td></tr>
              <tr><td>5</td><td>0.73</td><td>0.53</td><td>0.42</td><td>0.55</td><td class="t-false">F</td><td class="t-false">F (0.5)</td><td class="t-false">F (0.2)</td><td class="t-false">F (0.00)</td><td><strong>reject</strong></td></tr>
              <tr><td>6</td><td>0.48</td><td>0.92</td><td>0.39</td><td>0.07</td><td class="t-true">T</td><td class="t-false">F (0.1)</td><td class="t-true">T (0.8)</td><td class="t-true">T (0.90)</td><td>keep</td></tr>
              <tr><td>7</td><td>0.99</td><td>0.05</td><td>0.71</td><td>0.49</td><td class="t-false">F</td><td class="t-true">T (0.5)</td><td class="t-false">F (0.2)</td><td class="t-true">T (0.90)</td><td>keep</td></tr>
              <tr><td>8</td><td>0.58</td><td>0.68</td><td>0.66</td><td>0.10</td><td class="t-false">F</td><td class="t-false">F (0.5)</td><td class="t-false">F (0.2)</td><td class="t-false">F (0.00)</td><td><strong>reject</strong></td></tr>
              <tr><td>9</td><td>0.43</td><td>0.03</td><td>0.19</td><td>0.72</td><td class="t-true">T</td><td class="t-true">T (0.1)</td><td class="t-true">T (0.8)</td><td class="t-true">T (0.99)</td><td>keep</td></tr>
              <tr><td>10</td><td>0.99</td><td>0.52</td><td>0.54</td><td>0.30</td><td class="t-false">F</td><td class="t-false">F (0.5)</td><td class="t-false">F (0.2)</td><td class="t-false">F (0.00)</td><td><strong>reject</strong></td></tr>
            </tbody>
          </table>
        </div>
        <p>"p used" = us variable ke liye CPT ki jo row lagi uska P(X = T | parents). Jaise sample 2 mein C = F tha, isliye S ke liye P(S=T | C=F) = 0.5 use hua. Samples 5, 8, 10 mein S = F, R = F ⇒ P(W=T) = 0 ⇒ W = F pakka.</p>

        <div class="grid-2">
          <div class="mini-card">
            <h4>Prior sampling se estimates (N = 10)</h4>
            <div class="table-wrap"><table>
              <thead><tr><th>Event</th><th>Count / N</th><th>Estimate</th><th>Exact</th></tr></thead>
              <tbody>
                <tr><td>C = T</td><td>5/10</td><td>0.5</td><td>0.5</td></tr>
                <tr><td>S = T</td><td>3/10</td><td>0.3</td><td>0.3</td></tr>
                <tr><td>R = T</td><td>5/10</td><td>0.5</td><td>0.5</td></tr>
                <tr><td>W = T</td><td>7/10</td><td>0.7</td><td>0.6471</td></tr>
                <tr><td>(C=T, S=F, R=T, W=T)</td><td>4/10 (#1,3,4,6)</td><td>0.4</td><td>0.324</td></tr>
              </tbody>
            </table></div>
            <p>Kuch estimates lucky hain, kuch door — sirf 10 samples hain. N badhega toh sab exact ke paas jaayenge.</p>
          </div>
          <div class="mini-card">
            <h4>Prior sampling sahi kyun hai?</h4>
            <p>Ek specific sample x = (x<sub>1</sub>, …, x<sub>n</sub>) banne ki probability = har step pe us value ke chune jaane ki probability ka product:</p>
            <p><span class="math-block">S<sub>PS</sub>(x) = <span class="math-op"><span class="op-sym">∏</span><span class="op-sub">i</span></span> P(x<sub>i</sub> | parents(X<sub>i</sub>)) = P(x)</span></p>
            <p>(BN factorisation!) Jaise (T, F, T, T) ki: 0.5 × 0.9 × 0.8 × 0.9 = 0.324. Toh har sample sahi joint distribution se aata hai, aur Law of Large Numbers se <code>N(x)/N → P(x)</code>. Prior sampling consistent hai.</p>
            <p><strong>Limitation:</strong> yeh P(x) deta hai, P(Q | e) nahi. Evidence ka koi use nahi karta.</p>
          </div>
        </div>

        <div class="walkthrough-card">
          <h4>📖 Rejection Sampling on the Running Query P(R | W = T)</h4>
          <div class="walkthrough-step"><strong>Algorithm:</strong><ul class="point-list"><li>(1) Prior samples banao.</li><li>(2) Jo sample evidence se match nahi karta (yahan W ≠ T) use <strong>reject</strong> karo.</li><li>(3) Bache samples mein Q ki values gino aur normalise karo: <code>P̂(Q = q | e) = N(q, e) / N(e)</code>.</li></ul></div>
          <div class="walkthrough-step"><strong>Upar ki table:</strong> W = F wale samples 5, 8, 10 reject. Kept = {1, 2, 3, 4, 6, 7, 9} = <strong>7 samples</strong>.</div>
          <div class="walkthrough-step"><strong>Kept mein R = T:</strong> samples 1, 3, 4, 6, 9 = 5. R = F: samples 2, 7 = 2.</div>
          <div class="walkthrough-step"><span class="formula-pill">P̂(R = T | W = T) = 5 / 7 ≈ 0.714</span> &nbsp; (exact 0.708 — 10 samples ke liye kaafi paas, thodi kismat bhi).</div>
          <div class="walkthrough-step"><strong>Kyun sahi hai:</strong> Kept samples sirf woh hain jinme e sach hai; unme Q = q ka fraction = N(q, e)/N(e) ≈ P(q, e)/P(e) = P(q | e). Consistent hai.</div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>🗑️ Rejection Ki Badi Problem: Waste</h4>
            <p>Har sample evidence se match kare iski probability = <strong>P(e)</strong>. Toh <strong>expected fraction kept = P(e)</strong>, aur N mein se lagbhag N · P(e) samples hi kaam aate hain.</p>
            <ul>
              <li>Running query: P(W=T) = 0.6471 ⇒ ~65% kept (10 mein ~6.5; humein 7 mile).</li>
              <li>Agar evidence ho <code>S = T, W = F</code>: P(e) = 0.0219 ⇒ 1000 samples mein sirf ~22 kept — 978 bekaar!</li>
              <li>Jitne zyada evidence variables, P(e) utna chhota (lagbhag exponentially) ⇒ real problems mein rejection sampling lagbhag useless.</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>⚠️ Common Mistakes</h4>
            <ul>
              <li>Rejection estimate mein denominator N (saare samples) le lena — denominator <strong>sirf kept samples</strong> hain (5/7, 5/10 nahi).</li>
              <li>Topological order tod dena — child ko parent se pehle sample nahi kar sakte (CPT ki row hi pata nahi hogi).</li>
              <li>Galat CPT row use karna — S ke liye C ki <em>sampled</em> value wali row lo.</li>
              <li>u = p pe confusion: convention "u &lt; p ⇒ T", toh u = p ⇒ F.</li>
            </ul>
          </div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>✍️ Practice (NAT): Rejection estimate</h4>
            <p>200 prior samples bane. Unme se 40 mein evidence E = T hai, aur un 40 mein se 10 mein Q = T. P̂(Q = T | E = T) = ?</p>
            <p><strong>Solution:</strong> 160 rejected samples ignore. 10 / 40 = <strong>0.25</strong>. (10/200 = 0.05 galat hai — woh P̂(Q=T, E=T) hai.)</p>
          </div>
          <div class="mini-card">
            <h4>✍️ Practice (NAT): Expected kept samples</h4>
            <p>Running network, evidence W = T, 2000 prior samples. Kitne samples expected kept honge?</p>
            <p><strong>Solution:</strong> 2000 × P(W=T) = 2000 × 0.6471 ≈ <strong>1294</strong>.</p>
          </div>
        </div>

        <div class="hinglish-box"><strong>🎯 Takeaway:</strong> Prior sampling = topological order mein CPT se random values (u &lt; p ⇒ T); estimate = count / N. Rejection sampling = evidence se mismatch wale samples phenko, bache mein ratio lo. Dono consistent, par rejection P(e) chhota hone pe lagbhag saare samples waste karta hai.</div>
      `,
      trap: `Rejection sampling ka estimate = (kept samples jinme Q = q) / (kept samples), NOT / (total samples). Aur "rejection sampling evidence ko pehle se fix karta hai" — FALSE; woh evidence fix nahi karta, sirf baad mein mismatch wale samples phenkta hai. Evidence fix karna Likelihood Weighting ka kaam hai (6.5).`
    },
    {
      title: '6.5 Likelihood Weighting & Gibbs Sampling (MCMC) (Lecture 29)',
      lec: 'Lecture 29',
      beginner: `<strong>🌱 Zero-to-Hero (Waste Kaise Rokein?):</strong> Rejection sampling mein evidence se mismatch wale samples phenk diye jaate the. <strong>Likelihood Weighting (LW)</strong> kehta hai: evidence ki value to pata hai, use randomly choose hi mat karo — <em>fix</em> kar do, aur har sample ko ek <strong>weight</strong> do ki evidence is sample mein kitna "believable" hai. <strong>Gibbs Sampling</strong> ek alag idea hai: shuru mein ek poori duniya (state) maan lo, phir baar-baar ek variable ko thoda badlo uske padosiyon (Markov blanket) ko dekh ke. Lambe time tak chalao toh states sahi posterior distribution ke hisaab se aane lagti hain.`,
      hinglish: `<strong>Likelihood Weighting:</strong> evidence variables fix, baaki topological order mein CPT se sample, aur <span class="math-block">w = <span class="math-op"><span class="op-sym">∏</span><span class="op-sub">evidence E<sub>j</sub></span></span> P(e<sub>j</sub> | parents(E<sub>j</sub>))</span>. Estimate = (Q = q wale samples ka total weight) / (saare samples ka total weight). <strong>Gibbs Sampling:</strong> evidence fix, baaki variables ko kisi bhi value se start karo; phir ek-ek non-evidence variable X ko <code>P(X | Markov Blanket(X))</code> se resample karo. Shuru ki kuch states (burn-in) phenk ke baaki states mein Q gino. Gibbs ek <strong>MCMC</strong> (Markov Chain Monte Carlo) method hai.`,
      html: `
        <h4 style="margin:8px 0 8px;">⚖️ Part A: Likelihood Weighting (LW)</h4>
        <div class="walkthrough-card">
          <h4>📖 Algorithm (ek sample)</h4>
          <div class="walkthrough-step"><strong>1.</strong> w = 1 se start karo.</div>
          <div class="walkthrough-step"><strong>2.</strong> Variables ko topological order mein visit karo. <strong>Non-evidence</strong> variable ho toh usse prior sampling ki tarah CPT se sample karo (u &lt; p ⇒ T).</div>
          <div class="walkthrough-step"><strong>3.</strong> <strong>Evidence</strong> variable E<sub>j</sub> ho toh use sample mat karo — uski observed value e<sub>j</sub> set karo, aur <code>w ← w × P(e<sub>j</sub> | parents ki current values)</code>.</div>
          <div class="walkthrough-step"><strong>4.</strong> Sample + uska weight save karo. N samples ke baad: <span class="math-block">P̂(Q = q | e) = <span class="math-frac"><span class="frac-num">∑ weights of samples with Q = q</span><span class="frac-den">∑ weights of all samples</span></span></span></div>
          <div class="walkthrough-step"><strong>Running query (W = T evidence):</strong> C, S, R sample karo; W ko T set karo; <strong>w = P(W=T | s, r)</strong> (sirf ek evidence, toh product mein ek hi term).</div>
        </div>

        <div class="table-wrap">
          <table>
            <thead><tr><th>#</th><th>u<sub>C</sub></th><th>u<sub>S</sub></th><th>u<sub>R</sub></th><th>C</th><th>S (p)</th><th>R (p)</th><th>W</th><th>Weight w = P(W=T | S, R)</th></tr></thead>
            <tbody>
              <tr><td>1</td><td>0.13</td><td>0.85</td><td>0.76</td><td class="t-true">T</td><td class="t-false">F (0.1)</td><td class="t-true">T (0.8)</td><td>T (fixed)</td><td>P(W=T | F, T) = 0.90</td></tr>
              <tr><td>2</td><td>0.26</td><td>0.50</td><td>0.45</td><td class="t-true">T</td><td class="t-false">F (0.1)</td><td class="t-true">T (0.8)</td><td>T</td><td>0.90</td></tr>
              <tr><td>3</td><td>0.65</td><td>0.79</td><td>0.09</td><td class="t-false">F</td><td class="t-false">F (0.5)</td><td class="t-true">T (0.2)</td><td>T</td><td>0.90</td></tr>
              <tr><td>4</td><td>0.03</td><td>0.84</td><td>0.43</td><td class="t-true">T</td><td class="t-false">F (0.1)</td><td class="t-true">T (0.8)</td><td>T</td><td>0.90</td></tr>
              <tr><td>5</td><td>0.76</td><td>0.04</td><td>0.45</td><td class="t-false">F</td><td class="t-true">T (0.5)</td><td class="t-false">F (0.2)</td><td>T</td><td>P(W=T | T, F) = 0.90</td></tr>
              <tr><td>6</td><td>0.72</td><td>0.23</td><td>0.95</td><td class="t-false">F</td><td class="t-true">T (0.5)</td><td class="t-false">F (0.2)</td><td>T</td><td>0.90</td></tr>
              <tr><td>7</td><td>0.90</td><td>0.03</td><td>0.03</td><td class="t-false">F</td><td class="t-true">T (0.5)</td><td class="t-true">T (0.2)</td><td>T</td><td>P(W=T | T, T) = 0.99</td></tr>
              <tr><td>8</td><td>0.54</td><td>0.94</td><td>0.38</td><td class="t-false">F</td><td class="t-false">F (0.5)</td><td class="t-false">F (0.2)</td><td>T</td><td>P(W=T | F, F) = 0</td></tr>
            </tbody>
          </table>
        </div>
        <div class="grid-2">
          <div class="mini-card">
            <h4>Weighted estimate</h4>
            <ul>
              <li>R = T samples: #1, 2, 3, 4, 7 ⇒ weights 0.90 + 0.90 + 0.90 + 0.90 + 0.99 = <strong>4.59</strong></li>
              <li>R = F samples: #5, 6, 8 ⇒ 0.90 + 0.90 + 0 = <strong>1.80</strong></li>
              <li>Total weight = 6.39</li>
              <li><span class="formula-pill">P̂(R = T | W = T) = 4.59 / 6.39 ≈ 0.718</span> (exact 0.708)</li>
            </ul>
            <p>Sample 8 ka weight 0 hai — woh duniya (na sprinkler, na barish, phir bhi geeli ghaas) impossible hai, toh woh apne aap kuch contribute nahi karta. Koi sample explicitly reject nahi hua.</p>
          </div>
          <div class="mini-card">
            <h4>Multiple evidence ⇒ weights multiply</h4>
            <p>Query P(R | C = T, W = T), random numbers u<sub>S</sub> = 0.62, u<sub>R</sub> = 0.31:</p>
            <ul>
              <li><strong>C</strong> evidence: C = T set, w = 1 × P(C=T) = <strong>0.5</strong></li>
              <li><strong>S</strong>: P(S=T | C=T) = 0.1, u = 0.62 ⇒ S = F</li>
              <li><strong>R</strong>: P(R=T | C=T) = 0.8, u = 0.31 ⇒ R = T</li>
              <li><strong>W</strong> evidence: W = T set, w = 0.5 × P(W=T | S=F, R=T) = 0.5 × 0.9 = <strong>0.45</strong></li>
            </ul>
            <p>Sample (C=T, S=F, R=T, W=T) with weight 0.45.</p>
          </div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>LW consistent kyun hai?</h4>
            <p>Non-evidence values z ke chune jaane ki probability = <code>∏ P(z<sub>i</sub> | parents)</code> (sirf non-evidence CPTs). Weight = <code>∏ P(e<sub>j</sub> | parents)</code> (sirf evidence CPTs). Dono ka product = <strong>saari CPTs ka product = P(z, e)</strong> (BN factorisation).</p>
            <p><strong>Check:</strong> z = (C=T, S=F, R=T): chune jaane ki probability 0.5 × 0.9 × 0.8 = 0.36; weight 0.9; product 0.324 = P(C=T, S=F, R=T, W=T) — enumeration table ki row 2 ✅. Toh weighted counts P(z, e) ke proportional hain ⇒ normalise karne pe P(z | e). Consistent.</p>
          </div>
          <div class="mini-card">
            <h4>LW ki weakness</h4>
            <ul>
              <li>Evidence sirf <strong>weight</strong> ko affect karta hai, sampling ko nahi. Agar evidence neeche (children/leaves) hai, toh upar ke variables prior se sample hote hain — evidence unhe guide nahi karta.</li>
              <li>Isliye bahut saare samples ko tiny weight milta hai aur kuch hi samples poora total weight le lete hain ⇒ effectively kam samples, estimate noisy.</li>
              <li>Evidence variables jitne zyada, yeh problem utni badi.</li>
            </ul>
          </div>
        </div>

        <h4 style="margin:16px 0 8px;">🔄 Part B: Gibbs Sampling</h4>
        <div class="mini-card" style="margin-bottom:12px;">
          <h4>🔁 Module 3 Recap: Markov Blanket</h4>
          <p>Node X ka <strong>Markov Blanket MB(X)</strong> = X ke <strong>parents</strong> + <strong>children</strong> + <strong>children ke doosre parents</strong> (co-parents). MB pata ho toh X baaki poore network se independent hai. Running network mein:</p>
          <ul>
            <li>MB(C) = {S, R} (children S, R; un dono ka koi aur parent nahi)</li>
            <li>MB(S) = {C, W, R} (parent C, child W, W ka doosra parent R)</li>
            <li>MB(R) = {C, W, S} (parent C, child W, co-parent S)</li>
          </ul>
        </div>

        <div class="walkthrough-card">
          <h4>📖 P(X | MB(X)) Kaise Nikalte Hain? — R ke liye numerically derive karo</h4>
          <div class="walkthrough-step"><strong>Situation:</strong> current state C = T, S = T, W = T (evidence). R ko resample karna hai.</div>
          <div class="walkthrough-step"><strong>Step 1 (definition):</strong> <span class="math-block">P(R | C=T, S=T, W=T) = <span class="math-frac"><span class="frac-num">P(C=T, S=T, R, W=T)</span><span class="frac-den">∑<sub>r</sub> P(C=T, S=T, r, W=T)</span></span></span></div>
          <div class="walkthrough-step"><strong>Step 2 (factorise):</strong> R = T: 0.5 × 0.1 × 0.8 × 0.99 = 0.0396. R = F: 0.5 × 0.1 × 0.2 × 0.90 = 0.0090. P(R=T | …) = 0.0396 / 0.0486 ≈ <strong>0.815</strong>.</div>
          <div class="walkthrough-step"><strong>Step 3 (shortcut dekho):</strong> P(C=T)·P(S=T | C=T) = 0.05 dono terms mein common hai — normalise karte waqt cancel ho jaata hai. Sirf woh CPTs bache jinme R aata hai: <strong>P(R | C)</strong> (R ki apni CPT) aur <strong>P(W | S, R)</strong> (R ke child ki CPT). R = T: 0.8 × 0.99 = 0.792; R = F: 0.2 × 0.90 = 0.18; 0.792 / 0.972 ≈ 0.815 ✅ same.</div>
          <div class="walkthrough-step"><strong>General formula:</strong> <span class="formula-pill">P(x | mb(X)) = α · P(x | parents(X)) · ∏<sub>Y ∈ children(X)</sub> P(y | parents(Y))</span> — sirf X ki CPT aur uske children ki CPTs chahiye, yani sirf Markov blanket ki values. Isliye Gibbs local calculation se chal jaata hai.</div>
        </div>

        <div class="table-wrap">
          <table>
            <thead><tr><th>Resample</th><th>Formula (∝)</th><th>MB values</th><th>Unnorm. X=T</th><th>Unnorm. X=F</th><th>P(X=T | MB)</th></tr></thead>
            <tbody>
              <tr><td rowspan="4">C</td><td rowspan="4">P(C)·P(s|C)·P(r|C)</td><td>S=T, R=T</td><td>0.5×0.1×0.8 = 0.04</td><td>0.5×0.5×0.2 = 0.05</td><td>0.444</td></tr>
              <tr><td>S=T, R=F</td><td>0.5×0.1×0.2 = 0.01</td><td>0.5×0.5×0.8 = 0.20</td><td>0.048</td></tr>
              <tr><td>S=F, R=T</td><td>0.5×0.9×0.8 = 0.36</td><td>0.5×0.5×0.2 = 0.05</td><td>0.878</td></tr>
              <tr><td>S=F, R=F</td><td>0.5×0.9×0.2 = 0.09</td><td>0.5×0.5×0.8 = 0.20</td><td>0.310</td></tr>
              <tr><td rowspan="4">S</td><td rowspan="4">P(S|c)·P(W=T|S,r)</td><td>C=T, R=T</td><td>0.1×0.99 = 0.099</td><td>0.9×0.90 = 0.81</td><td>0.109</td></tr>
              <tr><td>C=T, R=F</td><td>0.1×0.90 = 0.09</td><td>0.9×0 = 0</td><td>1</td></tr>
              <tr><td>C=F, R=T</td><td>0.5×0.99 = 0.495</td><td>0.5×0.90 = 0.45</td><td>0.524</td></tr>
              <tr><td>C=F, R=F</td><td>0.5×0.90 = 0.45</td><td>0.5×0 = 0</td><td>1</td></tr>
              <tr><td rowspan="4">R</td><td rowspan="4">P(R|c)·P(W=T|s,R)</td><td>C=T, S=T</td><td>0.8×0.99 = 0.792</td><td>0.2×0.90 = 0.18</td><td>0.815</td></tr>
              <tr><td>C=T, S=F</td><td>0.8×0.90 = 0.72</td><td>0.2×0 = 0</td><td>1</td></tr>
              <tr><td>C=F, S=T</td><td>0.2×0.99 = 0.198</td><td>0.8×0.90 = 0.72</td><td>0.216</td></tr>
              <tr><td>C=F, S=F</td><td>0.2×0.90 = 0.18</td><td>0.8×0 = 0</td><td>1</td></tr>
            </tbody>
          </table>
        </div>
        <p>Probability 1 wali rows ka matlab: W = T hai aur ek "cause" F hai, toh doosra cause T hona hi chahiye (kyunki P(W=T | S=F, R=F) = 0).</p>

        <div class="walkthrough-card">
          <h4>📖 Gibbs Algorithm</h4>
          <div class="walkthrough-step"><strong>1.</strong> Evidence variables ko unki observed value pe fix karo (W = T). Yeh kabhi nahi badlenge.</div>
          <div class="walkthrough-step"><strong>2.</strong> Non-evidence variables ko koi bhi starting value do (random ya jo mann kare). Yahan start: <strong>(C=T, S=T, R=F)</strong>.</div>
          <div class="walkthrough-step"><strong>3.</strong> Baar-baar: ek non-evidence variable X chuno (yahan fixed cycle C → S → R), <code>P(X | MB(X))</code> current state se nikalo, random u se nayi value choose karo (u &lt; p ⇒ T). Har update ke baad jo state bani, woh ek sample.</div>
          <div class="walkthrough-step"><strong>4.</strong> Shuru ki kuch states phenk do (<strong>burn-in</strong>), kyunki woh hamari arbitrary starting state se influenced hain. Baaki states mein Q ka fraction = estimate.</div>
        </div>

        <div class="table-wrap">
          <table>
            <thead><tr><th>Step</th><th>Resample</th><th>MB values (current)</th><th>P(X=T | MB)</th><th>u</th><th>New value</th><th>State (C, S, R) after step</th></tr></thead>
            <tbody>
              <tr><td>0</td><td colspan="5">Start (W = T fixed throughout)</td><td>(T, T, F)</td></tr>
              <tr><td>1</td><td>C</td><td>S=T, R=F</td><td>0.01/0.21 = 0.048</td><td>0.31</td><td class="t-false">F</td><td>(F, T, F)</td></tr>
              <tr><td>2</td><td>S</td><td>C=F, R=F</td><td>1</td><td>0.57</td><td class="t-true">T</td><td>(F, T, F)</td></tr>
              <tr><td>3</td><td>R</td><td>C=F, S=T</td><td>0.198/0.918 = 0.216</td><td>0.12</td><td class="t-true">T</td><td>(F, T, T)</td></tr>
              <tr><td>4</td><td>C</td><td>S=T, R=T</td><td>0.04/0.09 = 0.444</td><td>0.20</td><td class="t-true">T</td><td>(T, T, T)</td></tr>
              <tr><td>5</td><td>S</td><td>C=T, R=T</td><td>0.099/0.909 = 0.109</td><td>0.64</td><td class="t-false">F</td><td>(T, F, T)</td></tr>
              <tr><td>6</td><td>R</td><td>C=T, S=F</td><td>1</td><td>0.83</td><td class="t-true">T</td><td>(T, F, T)</td></tr>
              <tr><td>7</td><td>C</td><td>S=F, R=T</td><td>0.36/0.41 = 0.878</td><td>0.45</td><td class="t-true">T</td><td>(T, F, T)</td></tr>
              <tr><td>8</td><td>S</td><td>C=T, R=T</td><td>0.109</td><td>0.05</td><td class="t-true">T</td><td>(T, T, T)</td></tr>
              <tr><td>9</td><td>R</td><td>C=T, S=T</td><td>0.792/0.972 = 0.815</td><td>0.90</td><td class="t-false">F</td><td>(T, T, F)</td></tr>
            </tbody>
          </table>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>Estimate from these steps</h4>
            <ul>
              <li><strong>Burn-in:</strong> pehla poora cycle (steps 1–3) phenk do.</li>
              <li>Steps 4–9 ki states mein R: T, T, T, T, T, F ⇒ R = T in 5 of 6.</li>
              <li>P̂(R = T | W = T) = 5/6 ≈ <strong>0.833</strong> — exact 0.708 se door, kyunki sirf 6 states hain aur consecutive states ek doosre se milti-julti hoti hain.</li>
              <li>Computer pe ~100,000 updates chalane pe estimate ≈ <strong>0.711</strong> aaya (6.6 ki table dekho).</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>MCMC idea (kyun kaam karta hai)</h4>
            <ul>
              <li><strong>Markov chain:</strong> states ka aisa sequence jisme agli state sirf current state pe depend karti hai (purani history pe nahi). Gibbs ki har step yahi karti hai.</li>
              <li>Is chain ki <strong>stationary distribution</strong> (lambe time baad har state mein kitna time bitata hai) bilkul <strong>P(non-evidence | e)</strong> hai. Isliye lambe run mein states ka fraction posterior pe converge karta hai ⇒ consistent.</li>
              <li><strong>Monte Carlo</strong> = random sampling se estimate. Dono milake <strong>MCMC</strong>.</li>
              <li><strong>LW se fayda:</strong> resample karte waqt children (aur evidence) ki CPT bhi use hoti hai, toh neeche ka evidence upar ke variables ko guide karta hai.</li>
              <li><strong>Weakness:</strong> samples correlated hain; burn-in chahiye; agar kuch probabilities 0/1 hon (jaise yahan) toh chain dheere ghoomti hai.</li>
            </ul>
          </div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>⚠️ Common Mistakes</h4>
            <ul>
              <li><strong>LW mein evidence ko sample kar dena</strong> — evidence fixed hai; uski CPT entry weight mein jaati hai.</li>
              <li>LW mein non-evidence variables ki probabilities bhi weight mein multiply kar dena — weight mein <strong>sirf evidence nodes</strong> ki CPT entries.</li>
              <li>LW estimate mein samples gin lena (count) — LW mein <strong>weights jodte hain</strong>, count nahi.</li>
              <li>Gibbs mein X ko sirf parents se sample karna — <strong>poora Markov blanket</strong> chahiye (children aur co-parents bhi).</li>
              <li>Gibbs mein evidence variable ko bhi resample kar dena.</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>✍️ Practice (NAT): Gibbs conditional</h4>
            <p>Running network, evidence W = T. Current state C = F, R = T. S ko resample karna hai: P(S = T | MB) = ?</p>
            <p><strong>Solution:</strong> P(S=T | C=F)·P(W=T | S=T, R=T) = 0.5 × 0.99 = 0.495; P(S=F | C=F)·P(W=T | S=F, R=T) = 0.5 × 0.90 = 0.45. Answer = 0.495 / 0.945 ≈ <strong>0.524</strong>.</p>
            <h4 style="margin-top:10px;">✍️ Practice (NAT): LW weight</h4>
            <p>Evidence C = T, W = T. Ek sample mein S = T, R = T aaya. Weight = ? <strong>Solution:</strong> P(C=T) × P(W=T | S=T, R=T) = 0.5 × 0.99 = <strong>0.495</strong>.</p>
          </div>
        </div>

        <div class="hinglish-box"><strong>🎯 Takeaway:</strong> LW = evidence fix, baaki sample, weight = ∏ P(evidence | parents), estimate = weight ka ratio (koi sample waste nahi, par neeche ka evidence upar ko guide nahi karta). Gibbs = evidence fix, ek-ek variable ko P(X | Markov blanket) se resample, burn-in phenk ke states gino (MCMC, lambe run mein exact posterior pe converge).</div>
      `,
      trap: `Likelihood Weighting ka weight = product of P(evidence | parents) — sirf evidence nodes ka, non-evidence nodes ka nahi. Gibbs Sampling P(X | Markov Blanket) se sample karta hai, P(X | Parents) se nahi. Aur Gibbs ek <em>approximate</em> method hai (GATE DA 2025 Q.26) — "exact posterior pe converge karta hai" ka matlab hai infinite samples pe; finite samples pe answer approximate hi rehta hai.`
    },
    {
      title: '6.6 Exact vs Approximate: Comparison Table & GATE DA 2025 Q.26',
      lec: 'Lectures 26–29 (comparison)',
      beginner: `<strong>🌱 Zero-to-Hero (Kab Kaunsa Method?):</strong> Ab saare methods ek hi query P(R | W = T) pe chal chuke hain. Is section mein unhe side-by-side rakhte hain: kaun exact hai, kaun approximate, kis method ko kya chahiye, aur kab kaunsa use karte hain. GATE ka ab tak ka sawal (2025 Q.26) bilkul isi classification pe tha.`,
      hinglish: `<strong>Ek line mein:</strong> <strong>Exact</strong> = Enumeration aur Variable Elimination (answer bilkul sahi, par kharcha exponential ho sakta hai). <strong>Approximate</strong> = Prior Sampling, Rejection Sampling, Likelihood Weighting, Gibbs Sampling (answer random estimate, samples badhao toh sahi value ke kareeb; sab consistent estimators hain). "Approximate" ka matlab "galat" nahi — matlab finite samples pe estimate.`,
      html: `
        <h4 style="margin:8px 0 8px;">📈 Same Query, Saare Methods: P(R = T | W = T)</h4>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Method</th><th>N = 100</th><th>N = 1,000</th><th>N = 10,000</th><th>N = 100,000</th></tr></thead>
            <tbody>
              <tr><td><strong>Enumeration / VE (exact)</strong></td><td colspan="4"><strong>0.708</strong> (har baar, koi N nahi)</td></tr>
              <tr><td>Rejection Sampling (kept samples)</td><td>0.841 (63 kept)</td><td>0.696 (658 kept)</td><td>0.708 (6,513 kept)</td><td>0.707 (64,689 kept)</td></tr>
              <tr><td>Likelihood Weighting</td><td>0.803</td><td>0.701</td><td>0.717</td><td>0.709</td></tr>
              <tr><td>Gibbs (≈ N updates, burn-in 300)</td><td>0.727</td><td>0.768</td><td>0.710</td><td>0.711</td></tr>
            </tbody>
          </table>
        </div>
        <p>Yeh ek computer run ke results hain (alag random seed pe numbers thode alag aayenge). Pattern dekho: chhote N pe estimates idhar-udhar, bade N pe sab 0.708 ke paas. Rejection mein kept samples ≈ 65% (P(W=T) = 0.6471) — baaki waste.</p>

        <div class="table-wrap">
          <table>
            <thead><tr><th>Method</th><th>Type</th><th>Kya chahiye / kaise kaam karta hai</th><th>Evidence kaise handle</th><th>Consistent?</th><th>Kab use / weakness</th></tr></thead>
            <tbody>
              <tr><td><strong>Enumeration</strong></td><td class="t-true">Exact</td><td>Saari CPTs; har hidden combination ka product</td><td>CPT entries mein evidence value daal do</td><td>N/A (exact answer)</td><td>Chhote network; O(2<sup>n</sup>) time, bahut repeated kaam</td></tr>
              <tr><td><strong>Variable Elimination</strong></td><td class="t-true">Exact</td><td>Saari CPTs as factors; elimination order</td><td>Restrict</td><td>N/A (exact answer)</td><td>Small treewidth / polytree (linear); general case NP-hard, order pe depend</td></tr>
              <tr><td><strong>Prior Sampling</strong></td><td class="t-false">Approx</td><td>Topological order + CPTs + random numbers</td><td>Handle nahi karta</td><td>Haan (P(x) ke liye)</td><td>Bina evidence ke P(x); conditional ke liye akela kaafi nahi</td></tr>
              <tr><td><strong>Rejection Sampling</strong></td><td class="t-false">Approx</td><td>Prior samples + reject step</td><td>Mismatch samples phenko</td><td>Haan</td><td>P(e) bada ho tab; P(e) chhota ⇒ zyadatar samples waste</td></tr>
              <tr><td><strong>Likelihood Weighting</strong></td><td class="t-false">Approx</td><td>Topological order; evidence fix; weights</td><td>Fix + weight = ∏ P(e<sub>j</sub> | parents)</td><td>Haan</td><td>Koi rejection nahi; par downstream evidence upstream sampling ko guide nahi karta, weights skewed</td></tr>
              <tr><td><strong>Gibbs Sampling (MCMC)</strong></td><td class="t-false">Approx</td><td>Start state; P(X | Markov blanket) har variable ke liye</td><td>Fix, kabhi resample nahi</td><td>Haan (lambe run mein)</td><td>Bade networks, bahut evidence; burn-in, correlated samples, 0/1 probabilities pe slow</td></tr>
            </tbody>
          </table>
        </div>

        <div class="walkthrough-card">
          <h4>🎯 GATE DA 2025 Q.26 (1 mark, MSQ) — Solved</h4>
          <div class="walkthrough-step"><strong>Question (apne shabdon mein):</strong> Bayesian network ke context mein kaunse statements sahi hain? (A) Variable elimination ek approximate inference algorithm hai. (B) Gibbs sampling ek exact inference algorithm hai. (C) Variable elimination conditional probabilities nikalne ke liye use hota hai. (D) Rejection sampling ek approximate inference algorithm hai.</div>
          <div class="walkthrough-step"><strong>(A) ❌ False.</strong> VE sirf factors multiply aur sum karta hai — koi randomness nahi, koi approximation nahi. 6.3 mein VE ne bilkul enumeration jaisa 0.708 diya. VE <strong>exact</strong> hai.</div>
          <div class="walkthrough-step"><strong>(B) ❌ False.</strong> Gibbs random numbers se states generate karta hai; 6 states pe 0.833 aaya, 100,000 pe 0.711 — estimate hai, exact value nahi. Gibbs <strong>approximate</strong> (MCMC) hai.</div>
          <div class="walkthrough-step"><strong>(C) ✅ True.</strong> VE ka output hi P(Q | e) hai — ek conditional (posterior) probability (jaise P(R | W=T), P(A | C=T)).</div>
          <div class="walkthrough-step"><strong>(D) ✅ True.</strong> Rejection sampling kept samples ka ratio deta hai (10 samples pe 5/7 ≈ 0.714) — random estimate, isliye <strong>approximate</strong>.</div>
          <div class="walkthrough-step"><strong>Answer: (C), (D).</strong></div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>✍️ Practice (MSQ)</h4>
            <p>Kaunse statements sahi hain?<br/>
            (A) Likelihood weighting evidence se mismatch wale samples reject karta hai.<br/>
            (B) Gibbs sampling mein har non-evidence variable P(X | MB(X)) se resample hota hai.<br/>
            (C) VE ka final answer elimination order pe depend karta hai.<br/>
            (D) Rejection, likelihood weighting aur Gibbs teeno consistent estimators hain.</p>
            <p><strong>Solution:</strong> (A) ❌ LW koi sample reject nahi karta, weight deta hai. (B) ✅. (C) ❌ order sirf factor size/time badalta hai, answer nahi. (D) ✅ N → ∞ pe sahi value. <strong>Answer: (B), (D).</strong></p>
          </div>
          <div class="mini-card">
            <h4>✍️ Practice (MCQ)</h4>
            <p>Evidence bahut rare hai (P(e) ≈ 10<sup>−6</sup>). Kaunsa method sabse kam suitable hai?<br/>(A) Variable Elimination (agar network chhota ho) (B) Rejection Sampling (C) Likelihood Weighting (D) Gibbs Sampling</p>
            <p><strong>Solution:</strong> Rejection mein expected kept fraction = P(e) = 10<sup>−6</sup> ⇒ 10 lakh samples mein ~1 kaam ka. <strong>Answer: (B).</strong></p>
          </div>
        </div>

        <div class="hinglish-box"><strong>🎯 Takeaway:</strong> Exact = Enumeration, VE (koi randomness nahi). Approximate = saare sampling methods (Prior, Rejection, LW, Gibbs) — sab consistent, yani samples badhao toh sahi answer ke paas. Rare evidence ⇒ rejection bekaar; downstream evidence ⇒ Gibbs LW se behtar.</div>
      `,
      trap: `MSQ mein "Gibbs sampling exact posterior pe converge karta hai, isliye exact algorithm hai" jaisa option aaye toh FALSE mark karo — convergence sirf infinite samples pe hai; algorithm approximate hai. Ulta, "VE approximate hai kyunki woh numbers ko round karta hai" bhi FALSE — VE exact hai.`
    },
    {
      title: '6.7 Summary & Revision Sheet',
      lec: 'Revision (L26–L29)',
      hinglish: `<strong>Exam se pehle 5 minute:</strong> master formula, VE ke 3 operations, factor size rule, irrelevant variable rule, chaaron sampling methods ke estimate formulas, aur running network ke answers. Sab kuch upar ke sections mein explain ho chuka hai — yeh sirf quick recall ke liye hai.`,
      html: `
        <div class="grid-2">
          <div class="mini-card">
            <h4>📐 Formula Sheet</h4>
            <ul>
              <li><strong>Inference:</strong> <span class="math-block">P(Q | e) = α <span class="math-op"><span class="op-sym">∑</span><span class="op-sub">h</span></span> <span class="math-op"><span class="op-sym">∏</span><span class="op-sub">i</span></span> P(x<sub>i</sub> | parents(X<sub>i</sub>))</span>, α = 1 / P(e) = 1 / (sum of unnormalised values)</li>
              <li><strong>Pull out:</strong> jo factor summation variable pe depend nahi karta, ∑ ke bahar.</li>
              <li><strong>Factor size:</strong> k binary variables ⇒ 2<sup>k</sup> rows (d values ⇒ d<sup>k</sup>). Product ke variables = union; sum-out se ek variable kam.</li>
              <li><strong>Prior sampling:</strong> P̂(x) = N(x) / N</li>
              <li><strong>Rejection:</strong> P̂(q | e) = N(q, e) / N(e); expected kept fraction = P(e)</li>
              <li><strong>LW:</strong> w = ∏<sub>evidence</sub> P(e<sub>j</sub> | parents); P̂(q | e) = ∑w[Q=q] / ∑w</li>
              <li><strong>Gibbs:</strong> P(x | mb(X)) = α P(x | parents(X)) ∏<sub>children Y</sub> P(y | parents(Y))</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>⏱️ Complexity Cheat Sheet</h4>
            <div class="table-wrap"><table>
              <thead><tr><th>Method / case</th><th>Cost</th></tr></thead>
              <tbody>
                <tr><td>Enumeration</td><td>O(n·2<sup>n</sup>) naive; O(2<sup>n</sup>) time, O(n) space as tree</td></tr>
                <tr><td>VE (general)</td><td>O(n · d<sup>k</sup>), k = variables in largest factor</td></tr>
                <tr><td>VE, best order</td><td>O(n · d<sup>treewidth+1</sup>)</td></tr>
                <tr><td>VE on polytree</td><td>Linear in network (CPT) size</td></tr>
                <tr><td>Exact inference, general BN</td><td>NP-hard (#P-hard)</td></tr>
                <tr><td>Best elimination order</td><td>NP-hard to find ⇒ greedy heuristics</td></tr>
                <tr><td>Sampling methods</td><td>Cost ∝ N samples; error shrinks as N grows</td></tr>
              </tbody>
            </table></div>
          </div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>🧭 Algorithms in one line each</h4>
            <ul>
              <li><strong>Enumeration:</strong> har hidden combo ka CPT-product → jodo → normalise.</li>
              <li><strong>VE:</strong> Restrict → (har hidden H: multiply factors with H → sum out H) → multiply → normalise.</li>
              <li><strong>Irrelevant:</strong> jo Q ya E ka ancestor nahi ⇒ drop.</li>
              <li><strong>Prior:</strong> topological order, u &lt; P(X=T | parents) ⇒ T.</li>
              <li><strong>Rejection:</strong> prior samples, evidence mismatch phenko, ratio.</li>
              <li><strong>LW:</strong> evidence fix, baaki sample, weight = ∏ P(e | parents), weighted ratio.</li>
              <li><strong>Gibbs:</strong> evidence fix, start state, ek-ek variable P(X | MB) se resample, burn-in phenko, count.</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>🌧️ Running Network Answers (C→S, C→R, S→W←R)</h4>
            <div class="table-wrap"><table>
              <thead><tr><th>Quantity</th><th>Value</th></tr></thead>
              <tbody>
                <tr><td>P(W = T)</td><td>0.6471</td></tr>
                <tr><td>P(R = T | W = T)</td><td>0.4581 / 0.6471 ≈ 0.708</td></tr>
                <tr><td>P(C = T | W = T)</td><td>0.3726 / 0.6471 ≈ 0.576</td></tr>
                <tr><td>P(R = T | C = T)</td><td>0.8 (S, W irrelevant)</td></tr>
                <tr><td>P(R = T | S = T)</td><td>0.09 / 0.30 = 0.3 (W irrelevant)</td></tr>
                <tr><td>Rejection, 10 samples</td><td>5/7 ≈ 0.714</td></tr>
                <tr><td>LW, 8 samples</td><td>4.59 / 6.39 ≈ 0.718</td></tr>
                <tr><td>Gibbs, 6 states after burn-in</td><td>5/6 ≈ 0.833</td></tr>
                <tr><td>Chain A→B→C: P(A=T | C=T)</td><td>0.152 / 0.368 ≈ 0.413</td></tr>
              </tbody>
            </table></div>
          </div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>✅ Exact vs ❌ Approximate (GATE DA 2025 Q.26)</h4>
            <ul>
              <li><strong>Exact:</strong> Enumeration, Variable Elimination</li>
              <li><strong>Approximate (Monte Carlo):</strong> Prior, Rejection, Likelihood Weighting, Gibbs (MCMC)</li>
              <li>Saare sampling methods consistent (N → ∞ pe sahi answer).</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>⚠️ Top Traps</h4>
            <ul>
              <li>Normalise karna bhoolna (P(Q | e) vs P(Q, e)).</li>
              <li>Rejection mein denominator = kept samples, total nahi.</li>
              <li>LW weight mein sirf evidence nodes ki CPT entries.</li>
              <li>Gibbs = Markov blanket (parents + children + co-parents), sirf parents nahi.</li>
              <li>Elimination order answer nahi badalta, sirf time.</li>
            </ul>
          </div>
        </div>
      `
    }
  ]
};
