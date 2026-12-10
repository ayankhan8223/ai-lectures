export default {
  id: 'mod3',
  shortTitle: '3. Bayesian Networks',
  title: 'Module 3: Probability, Bayesian Networks, Markov Blanket & D-Separation (L1–L10)',
  color: '#0d9488',
  lectures: 'GO Classes L1–L10 • GATE DA Sec 7',
  pyqWeight: 'Marks: 2024 → 3 · 2025 → 0 · 2026 → 0',
  intuition: `n binary variables ka poora joint table banane mein 2ⁿ − 1 numbers lagte hain (n = 30 pe lagbhag 107 crore!). Bayesian Network ek DAG (arrows wala graph, bina cycle) hai jismein har node ke saath ek chhoti table (CPT) hoti hai: "parents diye hue ho toh is node ki probability kya hai". Conditional independence ki wajah se poora joint in chhoti tables ka product ban jaata hai: P(X₁…Xₙ) = ∏ P(Xᵢ | Parents(Xᵢ)). Graph padhkar hi bata sakte ho kaun kis se independent hai (Local Markov, Markov Blanket, D-separation).`,
  memoryTrick: `Chain aur Fork = "normal pipe": beech wala node observe kiya toh pipe BAND. Collider (V-shape, A → B ← C) = "ulta pipe": normally BAND, aur B ya B ka koi descendant observe kiya toh KHUL jaata hai (explaining away). Markov Blanket = Ma-Baap (Parents) + Bachche (Children) + Bachchon ke doosre Ma-Baap (Co-parents). Binary parameter count = ∑ 2^(parents ki sankhya).`,
  examApproach: `Factorisation ya edge list mile toh sabse pehle <strong>DAG draw karo</strong>. Joint probability = har node ki CPT se ek number, sab multiply (complement 1 − p yaad rakho). Independence question mein X se Y tak <strong>saare</strong> paths likho (arrows ki direction ignore karke), har path ke har triple ko chain/fork/collider rule se judge karo. Ek bhi path ACTIVE ⇒ independence FALSE; saare BLOCKED ⇒ TRUE.`,
  labId: 'lab-dsep',
  sections: [
    {
      title: '3.1 What is AI? Turing Test (Lecture 1)',
      lec: 'Lecture 1',
      beginner: `<strong>🌱 Zero-to-Hero:</strong> Yeh section sirf background hai <span class="badge warn">OPTIONAL</span>. GATE ne isse abhi tak kuch nahi poocha. Isse 5 minute mein padh lo, phir asli module (probability aur Bayesian Networks) shuru hota hai.`,
      hinglish: `<strong>Simple idea:</strong> AI ka goal hai aisi machine banana jo "samajhdaari" se kaam kare. Real duniya mein machine ko poori information kabhi nahi milti, isliye use <strong>uncertainty</strong> (pakka pata nahi) ke saath decide karna padta hai. Uncertainty ko numbers mein likhne ka tool hai <strong>probability</strong>, aur bahut saari uncertain cheezon ko compactly represent karne ka tool hai <strong>Bayesian Network</strong>. Yahi is module ki kahani hai.`,
      html: `
        <div class="grid-2">
          <div class="mini-card">
            <h4>🤖 AI ki 4 definitions (do sawaal: soche ya kaam kare? insaan jaisa ya "rational"?)</h4>
            <div class="table-wrap"><table>
              <thead><tr><th></th><th>Insaan jaisa (Humanly)</th><th>Sahi tarike se (Rationally)</th></tr></thead>
              <tbody>
                <tr><td><strong>Sochna (Think)</strong></td><td>Insaan ke dimaag ki tarah soche (cognitive science)</td><td>Logic ke rules se sahi conclusion nikaale</td></tr>
                <tr><td><strong>Karna (Act)</strong></td><td>Insaan jaisa behave kare (Turing Test)</td><td><strong>Rational agent</strong>: jo action best expected result de, wahi chune</td></tr>
              </tbody>
            </table></div>
            <p>Modern AI zyada-tar "Act rationally" wala view leta hai. Uncertain duniya mein "best expected result" nikaalne ke liye probability chahiye.</p>
          </div>
          <div class="mini-card">
            <h4>🧪 Turing Test (Alan Turing, 1950, "Imitation Game")</h4>
            <ul>
              <li>Ek insaan (<strong>interrogator</strong>) sirf text chat se do logon se sawaal poochhta hai: ek insaan, ek machine. Use pata nahi kaun kaun hai.</li>
              <li>Agar interrogator reliably nahi bata pata ki machine kaun hai, toh machine <strong>Turing Test pass</strong> karti hai.</li>
              <li>Pass karne ke liye machine ko chahiye: natural language processing (baat samajhna/likhna), knowledge representation (jo jaanti hai use store karna), automated reasoning (us knowledge se naye answers nikaalna), machine learning (naye patterns seekhna).</li>
              <li><strong>Total Turing Test</strong>: video aur physical objects bhi shaamil, toh computer vision aur robotics bhi chahiye.</li>
            </ul>
          </div>
        </div>
        <div class="mini-card">
          <h4>🎯 Takeaway</h4>
          <p>Turing Test = "kya machine text chat mein insaan se alag pehchaani ja sakti hai?". Is module ke liye asli baat: rational agent ko uncertainty handle karni padti hai, aur uske liye probability + Bayesian Networks.</p>
        </div>
      `
    },
    {
      title: '3.2 Probability Recap from Zero: Joint Table, Marginal, Conditional, Chain Rule, Bayes, Independence (Lectures 2–3)',
      lec: 'Lectures 2–3',
      beginner: `<strong>🌱 Zero-to-Hero (Kyun chahiye?):</strong> Socho tum dentist ho. Patient aata hai, use daant mein dard (toothache) hai. Kya use cavity hai? Pakka nahi bol sakte: dard bina cavity ke bhi ho sakta hai. Aise "pakka nahi pata" wale sawaalon ka jawab dene ke liye hum <strong>probability</strong> use karte hain. Is poore section mein hum <strong>sirf ek table</strong> (dentist wali) se saare basic formulas nikaalenge: marginal, conditional, product rule, chain rule, Bayes rule, α, independence aur conditional independence. Agle sections (Bayesian Networks) poori tarah inhi par khade hain, toh is section ko dhyan se padho.`,
      hinglish: `<strong>Ek line mein:</strong> Joint table mein har possible "duniya" (har variable ki value ka combination) ki probability likhi hoti hai. Usse kuch bhi nikaalna ho toh bas do kaam karo:<ul class="point-list"><li><strong>(1) jo rows tumhari condition se match karti hain unhe jodo</strong> (marginal), aur</li><li><strong>(2) "given" wali condition ho toh us total se divide karo</strong> (conditional).</li></ul>Baaki saare formulas (product rule, chain rule, Bayes) inhi do kaamon ke alag-alag roop hain.`,
      html: `
        <div class="walkthrough-card">
          <h4>📘 Step 0: Basic vocabulary (har shabd yahin define ho raha hai)</h4>
          <div class="walkthrough-step"><strong>Random variable:</strong> ek quantity jiski value pakki nahi hai. Hamare example mein teen variables hain, teeno <strong>binary</strong> (sirf 2 values: 1 = haan, 0 = nahi):<br/>
          • <code>C</code> = Cavity (1 = cavity hai)<br/>
          • <code>T</code> = Toothache (1 = daant mein dard hai)<br/>
          • <code>K</code> = Catch (1 = dentist ka steel probe daant mein atak gaya; cavity ho toh probe aksar atakta hai)</div>
          <div class="walkthrough-step"><strong>Domain:</strong> variable ki possible values ka set. Yahan har variable ka domain {0, 1} hai. (Baad mein 3 values wale variables bhi aayenge.)</div>
          <div class="walkthrough-step"><strong>Event aur notation:</strong> <code>P(C=1)</code> = "cavity hone ki probability". Comma ka matlab AND: <code>P(C=1, T=1)</code> = "cavity hai AUR dard hai". Seedhi line <code>|</code> ka matlab "given" (yeh pata hai): <code>P(C=1 | T=1)</code> = "dard pata hai, ab cavity ki probability". <code>P(C)</code> (bina value ke) ka matlab poori distribution, yaani C=1 aur C=0 dono ki probabilities ek saath.</div>
          <div class="walkthrough-step"><strong>Do basic rules:</strong><ul class="point-list"><li>(i) har probability 0 aur 1 ke beech hoti hai;</li><li>(ii) saare possible outcomes ki probabilities ka sum = 1.</li></ul>Isliye <span class="formula-pill">P(C=0) = 1 − P(C=1)</span> (complement rule).</div>
        </div>

        <h4 style="margin:16px 0 6px;">📊 Running example: Full joint distribution P(C, T, K)</h4>
        <p><strong>Joint distribution</strong> = har combination ki probability. 3 binary variables ⇒ 2 × 2 × 2 = <strong>8 rows</strong>. Neeche wali table poore module mein use hogi, isse yaad rakhne ki zaroorat nahi, bas wapas dekhte rehna.</p>
        <div class="grid-2">
          <div class="table-wrap"><table>
            <thead><tr><th>Row</th><th>C</th><th>T</th><th>K</th><th>P(C, T, K)</th><th>Matlab</th></tr></thead>
            <tbody>
              <tr><td>1</td><td>1</td><td>1</td><td>1</td><td><strong>0.108</strong></td><td>cavity, dard, probe atka</td></tr>
              <tr><td>2</td><td>1</td><td>1</td><td>0</td><td><strong>0.012</strong></td><td>cavity, dard, probe nahi atka</td></tr>
              <tr><td>3</td><td>1</td><td>0</td><td>1</td><td><strong>0.072</strong></td><td>cavity, dard nahi, probe atka</td></tr>
              <tr><td>4</td><td>1</td><td>0</td><td>0</td><td><strong>0.008</strong></td><td>cavity, dard nahi, probe nahi</td></tr>
              <tr><td>5</td><td>0</td><td>1</td><td>1</td><td><strong>0.016</strong></td><td>no cavity, dard, probe atka</td></tr>
              <tr><td>6</td><td>0</td><td>1</td><td>0</td><td><strong>0.064</strong></td><td>no cavity, dard, probe nahi</td></tr>
              <tr><td>7</td><td>0</td><td>0</td><td>1</td><td><strong>0.144</strong></td><td>no cavity, no dard, probe atka</td></tr>
              <tr><td>8</td><td>0</td><td>0</td><td>0</td><td><strong>0.576</strong></td><td>sab normal</td></tr>
              <tr><td colspan="4"><strong>Total</strong></td><td><strong>1.000</strong></td><td>8 rows ka sum hamesha 1</td></tr>
            </tbody>
          </table></div>
          <div class="mini-card">
            <h4>🔎 Table ko kaise padhein?</h4>
            <ul>
              <li>Har row ek poori "duniya" hai. Row 1: 100 patients mein se lagbhag 10.8 ke paas cavity bhi hai, dard bhi, aur probe bhi atka.</li>
              <li>Rows mutually exclusive hain (ek patient ek hi row mein hoga), isliye inhe <strong>jod</strong> sakte hain.</li>
              <li>Sum = 1, isliye agar 7 rows pata hon toh 8th row = 1 − (baaki ka sum). Yaani is table mein <strong>7 free numbers</strong> hain.</li>
              <li>General: n binary variables ⇒ <code>2ⁿ</code> rows, <span class="formula-pill">2ⁿ − 1 free numbers</span>. Yeh number Section 3.3 ki poori motivation hai.</li>
            </ul>
          </div>
        </div>

        <h4 style="margin:16px 0 6px;">1️⃣ Marginal probability: rows ko jodna</h4>
        <p><strong>Kyun chahiye?</strong> Table teeno variables ki baat karti hai, par mujhe sirf "cavity ki probability" chahiye. <strong>Marginal</strong> = ek (ya kuch) variables ki probability, baaki variables ki har possible value pe sum karke. Isko <strong>marginalisation</strong> ya "summing out" kehte hain.</p>
        <p><span class="math-block">P(C=1) = <span class="math-op"><span class="op-sym">∑</span><span class="op-sub">t, k</span></span> P(C=1, T=t, K=k)</span> &nbsp; (t aur k har value 0, 1 lete hain)</p>
        <div class="walkthrough-card">
          <h4>✍️ Worked: teeno marginals</h4>
          <div class="walkthrough-step"><strong>P(C=1):</strong> jin rows mein C = 1 hai: rows 1, 2, 3, 4 ⇒ 0.108 + 0.012 + 0.072 + 0.008 = <strong>0.200</strong>. Toh P(C=0) = 1 − 0.2 = 0.8.</div>
          <div class="walkthrough-step"><strong>P(T=1):</strong> jin rows mein T = 1: rows 1, 2, 5, 6 ⇒ 0.108 + 0.012 + 0.016 + 0.064 = <strong>0.200</strong>.</div>
          <div class="walkthrough-step"><strong>P(K=1):</strong> jin rows mein K = 1: rows 1, 3, 5, 7 ⇒ 0.108 + 0.072 + 0.016 + 0.144 = <strong>0.340</strong>.</div>
          <div class="walkthrough-step"><strong>Do variables ka joint (K ko sum out karke):</strong> P(C=1, T=1) = row 1 + row 2 = 0.108 + 0.012 = <strong>0.120</strong>. Isi tarah:
            <div class="table-wrap"><table>
              <thead><tr><th></th><th>T = 1</th><th>T = 0</th><th>Row total</th></tr></thead>
              <tbody>
                <tr><td><strong>C = 1</strong></td><td>0.108 + 0.012 = 0.120</td><td>0.072 + 0.008 = 0.080</td><td>0.200 = P(C=1)</td></tr>
                <tr><td><strong>C = 0</strong></td><td>0.016 + 0.064 = 0.080</td><td>0.144 + 0.576 = 0.720</td><td>0.800 = P(C=0)</td></tr>
                <tr><td><strong>Column total</strong></td><td>0.200 = P(T=1)</td><td>0.800 = P(T=0)</td><td>1.000</td></tr>
              </tbody>
            </table></div>
          </div>
        </div>

        <h4 style="margin:16px 0 6px;">2️⃣ Conditional probability: "duniya chhoti kar do"</h4>
        <p><strong>Kyun chahiye?</strong> Patient ne bata diya ki dard hai (T = 1). Ab jin rows mein T = 0 hai woh possible hi nahi. Bachi hui rows ke andar cavity kitni common hai? Yahi <strong>conditional probability</strong> hai.</p>
        <p><span class="math-block">P(A | B) = <span class="math-frac"><span class="frac-num">P(A, B)</span><span class="frac-den">P(B)</span></span></span> &nbsp; (sirf tab defined jab P(B) &gt; 0)</p>
        <div class="walkthrough-card">
          <h4>✍️ Worked: P(C=1 | T=1)</h4>
          <div class="walkthrough-step"><strong>Step 1 (duniya chhoti karo):</strong> sirf T = 1 wali rows rakho: rows 1, 2, 5, 6. Inka total = P(T=1) = 0.200.</div>
          <div class="walkthrough-step"><strong>Step 2 (inmein se condition wali):</strong> inmein C = 1 wali rows: 1, 2 ⇒ P(C=1, T=1) = 0.120.</div>
          <div class="walkthrough-step"><strong>Step 3 (divide):</strong> P(C=1 | T=1) = 0.120 / 0.200 = <strong>0.6</strong>. Aur P(C=0 | T=1) = 0.080 / 0.200 = <strong>0.4</strong>. Dekho 0.6 + 0.4 = 1: given T=1, C ki distribution bhi ek proper distribution hai.</div>
          <div class="walkthrough-step"><strong>Matlab:</strong> dard sunne se pehle cavity ka chance 20% tha, dard sunne ke baad 60%. Evidence ne belief badal diya.</div>
        </div>

        <h4 style="margin:16px 0 6px;">3️⃣ Normalisation constant α (alpha)</h4>
        <p><strong>Kyun chahiye?</strong> Step 3 mein dono answers (0.6, 0.4) ek hi number 0.2 se divide hue. Toh pehle numerators likh lo, phir unhe itna scale karo ki sum 1 ho jaaye. Woh scaling factor <strong>α</strong> hai: <span class="formula-pill">α = 1 / (numerators ka sum)</span>. Notation: <code>P(C | T=1) = α ⟨0.120, 0.080⟩</code>, jahan ⟨ , ⟩ ek list hai (pehla C=1 ke liye, doosra C=0 ke liye).</p>
        <div class="grid-2">
          <div class="mini-card">
            <h4>Example 1: P(C | T=1)</h4>
            <p>Unnormalised: ⟨0.120, 0.080⟩, sum = 0.200 ⇒ α = 1/0.2 = 5.<br/>
            Normalised: ⟨5 × 0.120, 5 × 0.080⟩ = <strong>⟨0.6, 0.4⟩</strong>. Same answer, bina P(T=1) alag se nikaale.</p>
          </div>
          <div class="mini-card">
            <h4>Example 2: P(C | T=1, K=1)</h4>
            <p>Rows jahan T=1, K=1: row 1 (C=1) = 0.108, row 5 (C=0) = 0.016.<br/>
            Sum = 0.124 ⇒ α = 1/0.124 ≈ 8.065.<br/>
            ⟨0.108 × 8.065, 0.016 × 8.065⟩ ≈ <strong>⟨0.871, 0.129⟩</strong>. Dard + probe atka ⇒ cavity ka chance 87%!</p>
          </div>
        </div>

        <h4 style="margin:16px 0 6px;">4️⃣ Product rule</h4>
        <p>Conditional ki definition ko ulta likho (dono taraf P(B) se multiply): <span class="formula-pill">P(A, B) = P(A | B) · P(B) = P(B | A) · P(A)</span>. Matlab: "A aur B dono" = "pehle B" × "B ke baad A".</p>
        <div class="mini-card">
          <h4>✍️ Check on table</h4>
          <p>P(C=1 | T=1) · P(T=1) = 0.6 × 0.2 = 0.12 ✓ (= rows 1 + 2).<br/>
          P(T=1 | C=1) · P(C=1): P(T=1 | C=1) = 0.12 / 0.2 = 0.6, toh 0.6 × 0.2 = 0.12 ✓.<br/>
          ⚠️ Yahan P(T=1 | C=1) aur P(C=1 | T=1) dono 0.6 aaye, yeh sirf <strong>coincidence</strong> hai (kyunki P(C=1) = P(T=1) = 0.2). General mein yeh alag hote hain: P(K=1 | C=1) = 0.18/0.2 = <strong>0.9</strong>, lekin P(C=1 | K=1) = 0.18/0.34 = <strong>0.529</strong>.</p>
        </div>

        <h4 style="margin:16px 0 6px;">5️⃣ Chain rule (3 variables) aur yeh hamesha sach kyun hai</h4>
        <p><strong>Kyun chahiye?</strong> Bayesian Network ka poora formula chain rule se hi nikalta hai (Section 3.3). Chain rule kehta hai: joint ko "ek-ek variable add karte jao" ke product mein tod sakte ho.</p>
        <p><span class="formula-pill">P(C, T, K) = P(C) · P(T | C) · P(K | C, T)</span></p>
        <div class="walkthrough-card">
          <h4>🧠 Proof (koi assumption nahi, isliye HAMESHA true)</h4>
          <div class="walkthrough-step">Har conditional ko definition se likho: P(T | C) = P(C, T) / P(C) aur P(K | C, T) = P(C, T, K) / P(C, T).</div>
          <div class="walkthrough-step">Product: P(C) × [P(C, T) / P(C)] × [P(C, T, K) / P(C, T)]. Pehla P(C) cancel, phir P(C, T) cancel. Bacha: <strong>P(C, T, K)</strong>. Bas!</div>
          <div class="walkthrough-step"><strong>Numbers se check (row 1):</strong> P(C=1) = 0.2; P(T=1 | C=1) = 0.12/0.2 = 0.6; P(K=1 | C=1, T=1) = 0.108/0.120 = 0.9. Product = 0.2 × 0.6 × 0.9 = <strong>0.108</strong> ✓ (row 1 se match).</div>
          <div class="walkthrough-step"><strong>Koi bhi order chalega:</strong> P(K) · P(T | K) · P(C | T, K) = 0.34 × (0.124/0.34) × (0.108/0.124) = 0.108 ✓. 3 variables ke 3! = 6 orders hain, sab sahi.</div>
          <div class="walkthrough-step"><strong>General n variables:</strong> <span class="math-block">P(X<sub>1</sub>, …, X<sub>n</sub>) = <span class="math-op"><span class="op-sym">∏</span><span class="op-sub">i = 1..n</span></span> P(X<sub>i</sub> | X<sub>1</sub>, …, X<sub>i−1</sub>)</span>. Har variable apne se <em>pehle wale saare</em> variables pe conditioned hai. Problem: last factor mein n − 1 variables conditioned hain, toh table bahut badi. BN isi ko chhota karega.</div>
        </div>

        <h4 style="margin:16px 0 6px;">6️⃣ Bayes' rule: ulta conditional nikaalna</h4>
        <p><strong>Kyun chahiye?</strong> Aksar humein "cause ⇒ effect" wali probability pata hoti hai (cavity ho toh probe 90% baar atakta hai), lekin chahiye ulti: "probe atka, toh cavity ka chance?". Product rule ke dono roop barabar rakho: P(A | B) P(B) = P(B | A) P(A), aur P(B) se divide karo:</p>
        <p><span class="math-block">P(A | B) = <span class="math-frac"><span class="frac-num">P(B | A) · P(A)</span><span class="frac-den">P(B)</span></span></span> &nbsp; jahan &nbsp; <span class="formula-pill">P(B) = P(B | A) P(A) + P(B | ¬A) P(¬A)</span></p>
        <p>Naam: <strong>P(A)</strong> = prior (evidence se pehle belief), <strong>P(B | A)</strong> = likelihood, <strong>P(B)</strong> = evidence (denominator, upar wale "total probability" formula se), <strong>P(A | B)</strong> = posterior (evidence ke baad belief). <code>¬A</code> = "A nahi" (yahan A = 0).</p>
        <div class="walkthrough-card">
          <h4>✍️ Worked: P(C=1 | K=1), sirf "cause ⇒ effect" numbers se</h4>
          <div class="walkthrough-step"><strong>Given (table se):</strong> P(C=1) = 0.2, P(K=1 | C=1) = (0.108 + 0.072)/0.2 = 0.9, P(K=1 | C=0) = (0.016 + 0.144)/0.8 = 0.2.</div>
          <div class="walkthrough-step"><strong>Evidence:</strong> P(K=1) = 0.9 × 0.2 + 0.2 × 0.8 = 0.18 + 0.16 = 0.34 (table wala 0.34 hi ✓).</div>
          <div class="walkthrough-step"><strong>Posterior:</strong> P(C=1 | K=1) = (0.9 × 0.2) / 0.34 = 0.18 / 0.34 = <strong>0.529</strong>. Probe atakne se cavity ka chance 20% se 53% ho gaya.</div>
        </div>

        <h4 style="margin:16px 0 6px;">7️⃣ Independence</h4>
        <p><strong>Kyun chahiye?</strong> Agar do cheezein ek doosre ke baare mein kuch nahi batati (jaise "aaj cavity hai" aur "aaj Delhi mein barish"), toh unki table alag-alag rakh sakte hain, numbers bachte hain.</p>
        <p><strong>Definition:</strong> A aur B independent (likhte hain <code>A ⊥ B</code>) agar <span class="formula-pill">P(A, B) = P(A) · P(B)</span> har value combination ke liye. Barabar wali shart: <span class="formula-pill">P(A | B) = P(A)</span> (B jaanne se A ka belief nahi badalta).</p>
        <div class="grid-2">
          <div class="mini-card">
            <h4>Check 1: C aur T</h4>
            <p>P(C=1, T=1) = 0.12. P(C=1) · P(T=1) = 0.2 × 0.2 = 0.04.<br/>0.12 ≠ 0.04 ⇒ <strong>dependent</strong>. (Obviously: cavity se dard hota hai.)</p>
          </div>
          <div class="mini-card">
            <h4>Check 2: T aur K</h4>
            <p>P(T=1, K=1) = rows 1 + 5 = 0.108 + 0.016 = 0.124. P(T=1) · P(K=1) = 0.2 × 0.34 = 0.068.<br/>0.124 ≠ 0.068 ⇒ <strong>dependent</strong>. P(T=1 | K=1) = 0.124/0.34 = 0.365 ≠ 0.2. Dard aur probe ka seedha connection nahi hai, par dono cavity se aate hain, isliye ek doosre ke baare mein batate hain.</p>
          </div>
        </div>

        <h4 style="margin:16px 0 6px;">8️⃣ Conditional independence (CI): sabse important concept</h4>
        <p><strong>Kyun chahiye?</strong> Check 2 mein T aur K dependent the sirf isliye ki dono cavity se judte hain. Agar cavity ka status <em>pehle se pata ho</em>, toh kya dard abhi bhi probe ke baare mein kuch batayega? Nahi! Probe sirf cavity ki wajah se atakta hai.</p>
        <p><strong>Definition:</strong> A aur B, C diye hone par conditionally independent (<code>A ⊥ B | C</code>) agar <span class="formula-pill">P(A, B | C) = P(A | C) · P(B | C)</span> C ki <strong>har value</strong> ke liye. Barabar wali shart: <span class="formula-pill">P(A | B, C) = P(A | C)</span>.</p>
        <div class="walkthrough-card">
          <h4>✍️ Numerically check: T ⊥ K | C ?</h4>
          <div class="walkthrough-step"><strong>Case C = 1</strong> (P(C=1) = 0.2): P(T=1, K=1 | C=1) = 0.108/0.2 = <strong>0.54</strong>. P(T=1 | C=1) = 0.12/0.2 = 0.6, P(K=1 | C=1) = 0.18/0.2 = 0.9. Product 0.6 × 0.9 = <strong>0.54</strong> ✓</div>
          <div class="walkthrough-step"><strong>Case C = 0</strong> (P(C=0) = 0.8): P(T=1, K=1 | C=0) = 0.016/0.8 = <strong>0.02</strong>. P(T=1 | C=0) = 0.08/0.8 = 0.1, P(K=1 | C=0) = 0.16/0.8 = 0.2. Product 0.1 × 0.2 = <strong>0.02</strong> ✓</div>
          <div class="walkthrough-step"><strong>Dono cases match ⇒ T ⊥ K | C is TRUE.</strong> (T aur K binary hain, isliye har C value ke liye ek cell check kaafi hai: baaki 3 cells complement se khud match ho jaate hain.) Doosri shart se bhi: P(K=1 | C=1, T=1) = 0.108/0.12 = 0.9 = P(K=1 | C=1) ✓.</div>
          <div class="walkthrough-step"><strong>Bada lesson:</strong> T aur K <em>independent nahi</em> hain (Check 2), lekin C diye hone par <em>independent hain</em>. Independence aur conditional independence <strong>alag cheezein</strong> hain; ek se doosra follow nahi karta. (Ulta case bhi hota hai: do independent cheezein kisi teesri ko jaanne ke baad dependent ban jaati hain. Yeh "explaining away" Section 3.4 mein.)</div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>⚠️ Common mistakes</h4>
            <ul>
              <li><code>P(A | B) ≠ P(B | A)</code> (0.9 vs 0.529 upar dekho).</li>
              <li><strong>Mutually exclusive ≠ independent.</strong> Agar A, B saath ho hi nahi sakte aur dono ki probability &gt; 0, toh P(A, B) = 0 ≠ P(A)P(B): woh <em>dependent</em> hain (ek hua toh doosra pakka nahi hua).</li>
              <li>Conditional nikaalte waqt <strong>poori table ke total (1)</strong> se divide mat karo, sirf condition wali rows ke total se.</li>
              <li>CI check mein condition variable ki <strong>har value</strong> check karo (C=1 aur C=0 dono).</li>
              <li>Chain rule koi assumption nahi hai; CI ek assumption hai jo data/graph se aata hai.</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>🎯 Takeaway</h4>
            <p>Marginal = rows jodo. Conditional = joint ÷ condition ki probability (ya α se normalise). Product rule aur chain rule hamesha true hain. Bayes = product rule ko ulta karke. CI (<code>A ⊥ B | C</code>) ka matlab: C pata ho toh B, A ke baare mein kuch naya nahi batata. Yahi CI Bayesian Networks ko chhota banata hai.</p>
          </div>
        </div>

        <h4 style="margin:18px 0 6px;">📝 Practice set (pehle khud try karo, phir answer dekho)</h4>
        <div class="grid-2">
          <div class="mini-card">
            <h4>P1. Table se P(C=0)?</h4>
            <p>Rows 5–8: 0.016 + 0.064 + 0.144 + 0.576 = <strong>0.8</strong> (ya 1 − 0.2).</p>
          </div>
          <div class="mini-card">
            <h4>P2. P(C=1 OR T=1)?</h4>
            <p>Formula: P(C=1) + P(T=1) − P(C=1, T=1) = 0.2 + 0.2 − 0.12 = <strong>0.28</strong>. Rows se check: rows 1–6 ka sum = 0.28 ✓ (sirf rows 7, 8 mein dono 0 hain).</p>
          </div>
          <div class="mini-card">
            <h4>P3. P(K=1 | C=0)?</h4>
            <p>C=0 aur K=1: rows 5, 7 = 0.016 + 0.144 = 0.16. Divide by P(C=0) = 0.8 ⇒ <strong>0.2</strong>.</p>
          </div>
          <div class="mini-card">
            <h4>P4. P(C=1 | T=1, K=0)?</h4>
            <p>Rows jahan T=1, K=0: row 2 (C=1) = 0.012, row 6 (C=0) = 0.064. α⟨0.012, 0.064⟩, sum 0.076 ⇒ 0.012/0.076 = <strong>0.158</strong>. Dard hai par probe nahi atka ⇒ cavity ka chance 60% se gir ke 16%.</p>
          </div>
          <div class="mini-card">
            <h4>P5. P(T=1 | K=1)?</h4>
            <p>P(T=1, K=1) / P(K=1) = 0.124 / 0.34 = <strong>0.365</strong>.</p>
          </div>
          <div class="mini-card">
            <h4>P6. Medical test (Bayes classic)</h4>
            <p>Disease D: P(D=1) = 0.01. Test positive (+): P(+ | D=1) = 0.9, P(+ | D=0) = 0.05. P(D=1 | +)?<br/>
            P(+) = 0.9 × 0.01 + 0.05 × 0.99 = 0.009 + 0.0495 = 0.0585.<br/>
            P(D=1 | +) = 0.009 / 0.0585 = <strong>0.154</strong>. Positive test ke baad bhi sirf 15%, kyunki disease hi rare hai (prior chhota).</p>
          </div>
          <div class="mini-card">
            <h4>P7. P(A) = 0.3, P(B) = 0.5, P(A ∪ B) = 0.65. Independent?</h4>
            <p>P(A, B) = 0.3 + 0.5 − 0.65 = 0.15 = 0.3 × 0.5 ⇒ <strong>Haan, independent</strong>.</p>
          </div>
          <div class="mini-card">
            <h4>P8. A, B mutually exclusive, P(A) = 0.3, P(B) = 0.4. Independent?</h4>
            <p>P(A, B) = 0 lekin P(A)P(B) = 0.12 ⇒ <strong>Nahi, dependent</strong>.</p>
          </div>
          <div class="mini-card">
            <h4>P9. P(A | B) = 0.4, P(B) = 0.5, P(A) = 0.25. P(B | A)?</h4>
            <p>Bayes: 0.4 × 0.5 / 0.25 = <strong>0.8</strong>.</p>
          </div>
          <div class="mini-card">
            <h4>P10. Unnormalised ⟨0.03, 0.06⟩ ko normalise karo.</h4>
            <p>Sum = 0.09 ⇒ α = 1/0.09 ≈ 11.11 ⇒ <strong>⟨0.333, 0.667⟩</strong> (yaani ⟨1/3, 2/3⟩).</p>
          </div>
          <div class="mini-card">
            <h4>P11. P(A, B, C, D) ka chain rule (order A, B, C, D)? Kitne valid orders?</h4>
            <p>P(A) · P(B | A) · P(C | A, B) · P(D | A, B, C). Har order valid hai: <strong>4! = 24</strong> orders.</p>
          </div>
          <div class="mini-card">
            <h4>P12. A ⊥ B | C ho toh kya A ⊥ B bhi?</h4>
            <p><strong>Zaroori nahi.</strong> Hamari table mein T ⊥ K | C true hai, par T ⊥ K false (0.124 ≠ 0.068).</p>
          </div>
          <div class="mini-card">
            <h4>P13. 4 binary variables: joint table mein kitni rows, kitne free numbers?</h4>
            <p>2⁴ = <strong>16 rows</strong>, 2⁴ − 1 = <strong>15 free numbers</strong>.</p>
          </div>
          <div class="mini-card">
            <h4>P14. P(C=1, T=0)? aur P(T=0 | C=1)?</h4>
            <p>Rows 3 + 4 = 0.072 + 0.008 = <strong>0.08</strong>. P(T=0 | C=1) = 0.08 / 0.2 = <strong>0.4</strong> (= 1 − P(T=1 | C=1) = 1 − 0.6 ✓).</p>
          </div>
        </div>
      `,
      trap: `<strong>P(A | B) aur P(B | A) ko mix mat karo</strong>, aur "mutually exclusive" ko "independent" mat samjho. Independence question mein formula <code>P(A, B) = P(A)P(B)</code> se numerically check karo, intuition pe mat jao. CI ke liye condition ki <strong>har value</strong> pe check zaroori hai.`
    },
    {
      title: '3.3 Introduction to Bayesian Networks: DAG + CPTs, Factorisation, Joint Probability & Parameter Counting (Lectures 4–5)',
      lec: 'Lectures 4–5',
      beginner: `<strong>🌱 Zero-to-Hero (Kyun chahiye?):</strong> Section 3.2 mein 3 variables ki table mein 8 rows thi. Ab socho ek hospital system jismein 30 symptoms/diseases hain: table mein 2<sup>30</sup> ≈ 107 crore rows! Na store ho sakti hai, na itna data milega ki har row ka number estimate karein. <strong>Bayesian Network (BN)</strong> ka idea: har variable ko sirf apne "direct causes" (parents) se jodo, aur har variable ke liye ek chhoti table rakho. Conditional independence ki wajah se poori badi table in chhoti tables ke product se wapas ban jaati hai.`,
      hinglish: `<strong>BN = DAG + har node ki ek CPT.</strong> Golden formula: <span class="formula-pill">P(X₁, …, Xₙ) = ∏ P(Xᵢ | Parents(Xᵢ))</span>. Koi bhi joint probability chahiye? Har node ki CPT se sahi row ka ek number uthao aur sab multiply karo (GATE DA 2024 Q.64 bilkul yahi tha). Binary network mein parameters = <code>∑ 2^(parents ki sankhya)</code>, jo 2ⁿ − 1 se bahut kam hota hai.`,
      html: `
        <h4 style="margin:4px 0 6px;">1️⃣ Problem: full joint table bahut badi hai</h4>
        <div class="grid-2">
          <div class="table-wrap"><table>
            <thead><tr><th>n (binary variables)</th><th>Rows = 2ⁿ</th><th>Free numbers = 2ⁿ − 1</th></tr></thead>
            <tbody>
              <tr><td>3</td><td>8</td><td>7</td></tr>
              <tr><td>5</td><td>32</td><td>31</td></tr>
              <tr><td>10</td><td>1,024</td><td>1,023</td></tr>
              <tr><td>20</td><td>1,048,576</td><td>1,048,575</td></tr>
              <tr><td>30</td><td>1,073,741,824</td><td>1,073,741,823 (≈ 107 crore)</td></tr>
            </tbody>
          </table></div>
          <div class="mini-card">
            <h4>Teen problems</h4>
            <ul>
              <li><strong>Memory:</strong> itne numbers store nahi ho sakte.</li>
              <li><strong>Data:</strong> har row ki probability estimate karne ke liye har combination kai baar data mein dikhna chahiye.</li>
              <li><strong>Time:</strong> ek marginal nikaalne ke liye bhi crore rows jodni padengi.</li>
            </ul>
            <p>"−1" kyun? Saari rows ka sum 1 hota hai, isliye last row baaki se nikal aati hai.</p>
          </div>
        </div>

        <h4 style="margin:16px 0 6px;">2️⃣ Idea: conditional independence se table todo (dentist example dobara)</h4>
        <p>Section 3.2 mein humne numerically dekha tha: <code>T ⊥ K | C</code>. Chain rule likho aur CI lagao:</p>
        <p><span class="formula-pill">P(C, T, K) = P(C) · P(T | C) · P(K | C, T) = P(C) · P(T | C) · P(K | C)</span> &nbsp; (kyunki C pata ho toh T, K ke baare mein kuch nahi batata)</p>
        <div class="grid-2">
          <div class="diagram-box">
            <svg viewBox="0 0 420 200" width="420" xmlns="http://www.w3.org/2000/svg"><defs><marker id="m3cav" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#334155"/></marker></defs><rect x="1" y="1" width="418" height="198" rx="10" fill="#ffffff" stroke="#e2e8f0"/><line x1="196.2" y1="68.1" x2="124.5" y2="136.2" stroke="#334155" stroke-width="2" marker-end="url(#m3cav)"/><line x1="223.8" y1="68.1" x2="295.5" y2="136.2" stroke="#334155" stroke-width="2" marker-end="url(#m3cav)"/><circle cx="210" cy="55" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="210" y="60" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">C</text><text x="235" y="59" text-anchor="start" font-size="11" fill="#475569">Cavity</text><circle cx="110" cy="150" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="110" y="155" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">T</text><text x="110" y="183" text-anchor="middle" font-size="11" fill="#475569">Toothache (dard)</text><circle cx="310" cy="150" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="310" y="155" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">K</text><text x="310" y="183" text-anchor="middle" font-size="11" fill="#475569">Catch (probe atka)</text></svg>
            <div class="diagram-caption">Cavity dono ka "cause" hai: C → T aur C → K. T aur K ke beech koi arrow nahi.</div>
          </div>
          <div class="mini-card">
            <h4>Sirf 5 numbers chahiye (7 nahi)</h4>
            <ul>
              <li>P(C=1) = 0.2 &nbsp; (1 number)</li>
              <li>P(T=1 | C=1) = 0.6, P(T=1 | C=0) = 0.1 &nbsp; (2 numbers)</li>
              <li>P(K=1 | C=1) = 0.9, P(K=1 | C=0) = 0.2 &nbsp; (2 numbers)</li>
            </ul>
            <p>Baaki sab complement se: P(C=0) = 0.8, P(T=0 | C=1) = 0.4, P(T=0 | C=0) = 0.9, P(K=0 | C=1) = 0.1, P(K=0 | C=0) = 0.8.</p>
          </div>
        </div>
        <div class="table-wrap"><table>
          <thead><tr><th>Row</th><th>C, T, K</th><th>P(C) × P(T | C) × P(K | C)</th><th>Result</th><th>Section 3.2 table</th></tr></thead>
          <tbody>
            <tr><td>1</td><td>1, 1, 1</td><td>0.2 × 0.6 × 0.9</td><td>0.108</td><td>0.108 ✓</td></tr>
            <tr><td>2</td><td>1, 1, 0</td><td>0.2 × 0.6 × 0.1</td><td>0.012</td><td>0.012 ✓</td></tr>
            <tr><td>3</td><td>1, 0, 1</td><td>0.2 × 0.4 × 0.9</td><td>0.072</td><td>0.072 ✓</td></tr>
            <tr><td>4</td><td>1, 0, 0</td><td>0.2 × 0.4 × 0.1</td><td>0.008</td><td>0.008 ✓</td></tr>
            <tr><td>5</td><td>0, 1, 1</td><td>0.8 × 0.1 × 0.2</td><td>0.016</td><td>0.016 ✓</td></tr>
            <tr><td>6</td><td>0, 1, 0</td><td>0.8 × 0.1 × 0.8</td><td>0.064</td><td>0.064 ✓</td></tr>
            <tr><td>7</td><td>0, 0, 1</td><td>0.8 × 0.9 × 0.2</td><td>0.144</td><td>0.144 ✓</td></tr>
            <tr><td>8</td><td>0, 0, 0</td><td>0.8 × 0.9 × 0.8</td><td>0.576</td><td>0.576 ✓</td></tr>
          </tbody>
        </table></div>
        <p>Poori 8-row table sirf 5 numbers se wapas ban gayi. Yahi Bayesian Network hai: <strong>graph (kaun kis pe directly depend karta hai) + chhoti tables</strong>.</p>

        <h4 style="margin:16px 0 6px;">3️⃣ Graph vocabulary (yeh shabd aage har jagah aayenge)</h4>
        <div class="grid-2">
          <div class="mini-card">
            <h4>Shabd</h4>
            <ul>
              <li><strong>Node:</strong> ek random variable (gola).</li>
              <li><strong>Directed edge</strong> X → Y: "X, Y ko directly influence karta hai" (aksar X cause, Y effect).</li>
              <li><strong>Parent / Child:</strong> X → Y mein X parent, Y child. <code>Parents(Y)</code> = Y ke saare parents ka set.</li>
              <li><strong>Ancestor:</strong> parent, parent ka parent, … (arrows ke ulta chalte jao).</li>
              <li><strong>Descendant:</strong> child, child ka child, … (arrows ke saath chalte jao).</li>
              <li><strong>Root:</strong> jiska koi parent nahi. <strong>Leaf:</strong> jiska koi child nahi.</li>
              <li><strong>DAG</strong> (Directed Acyclic Graph): arrows wala graph jismein arrows follow karke kabhi wapas usi node pe nahi pahunch sakte (no directed cycle).</li>
              <li><strong>Topological order:</strong> nodes ki aisi list jismein har parent apne children se pehle aaye. Har DAG ka kam se kam ek topological order hota hai.</li>
            </ul>
          </div>
          <div class="diagram-box">
            <svg viewBox="0 0 520 220" width="520" xmlns="http://www.w3.org/2000/svg"><defs><marker id="m3dag" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#334155"/></marker></defs><rect x="1" y="1" width="518" height="218" rx="10" fill="#ffffff" stroke="#e2e8f0"/><rect x="10" y="10" width="240" height="200" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/><rect x="270" y="10" width="240" height="200" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/><line x1="89.0" y1="60.0" x2="170.0" y2="60.0" stroke="#334155" stroke-width="2" marker-end="url(#m3dag)"/><line x1="179.0" y1="75.5" x2="141.5" y2="128.7" stroke="#334155" stroke-width="2" marker-end="url(#m3dag)"/><line x1="81.0" y1="75.5" x2="118.5" y2="128.7" stroke="#334155" stroke-width="2" marker-end="url(#m3dag)"/><circle cx="70" cy="60" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="70" y="65" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">A</text><circle cx="190" cy="60" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="190" y="65" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">B</text><circle cx="130" cy="145" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="130" y="150" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">C</text><line x1="349.0" y1="60.0" x2="430.0" y2="60.0" stroke="#334155" stroke-width="2" marker-end="url(#m3dag)"/><line x1="439.0" y1="75.5" x2="401.5" y2="128.7" stroke="#334155" stroke-width="2" marker-end="url(#m3dag)"/><line x1="379.0" y1="129.5" x2="341.5" y2="76.3" stroke="#334155" stroke-width="2" marker-end="url(#m3dag)"/><circle cx="330" cy="60" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="330" y="65" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">A</text><circle cx="450" cy="60" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="450" y="65" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">B</text><circle cx="390" cy="145" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="390" y="150" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">C</text><text x="130" y="195" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">DAG: koi directed cycle nahi</text><text x="390" y="195" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">A→B→C→A cycle: BN NAHI</text></svg>
            <div class="diagram-caption">Left: valid DAG (topological order A, B, C). Right: cycle hai, isliye BN nahi ban sakta (A apna hi descendant ban jaata).</div>
          </div>
        </div>

        <h4 style="margin:16px 0 6px;">4️⃣ Bayesian Network ki definition</h4>
        <div class="mini-card">
          <h4>BN = do cheezein</h4>
          <ul>
            <li><strong>(1) Ek DAG</strong>, jismein har random variable ek node hai.</li>
            <li><strong>(2) Har node X ke liye ek CPT</strong> (Conditional Probability Table): <code>P(X | Parents(X))</code>, yaani parents ki <em>har possible value combination</em> ke liye X ki distribution. Root node ka koi parent nahi, toh uski CPT bas uski prior distribution P(X) hai.</li>
          </ul>
        </div>

        <h4 style="margin:16px 0 6px;">5️⃣ Running network: Burglary–Alarm (yeh poore module mein use hoga)</h4>
        <p><strong>Kahani:</strong> Ghar mein alarm laga hai. Alarm <strong>chori (B)</strong> se bajta hai, par kabhi-kabhi <strong>bhookamp (E)</strong> se bhi. Do padosi, <strong>John (J)</strong> aur <strong>Mary (M)</strong>, alarm sunke tumhe call karte hain. Unhe chor ya bhookamp seedha nahi dikhta, woh sirf alarm pe react karte hain. Sab variables binary (1 = hua).</p>
        <div class="grid-2">
          <div class="diagram-box">
            <svg viewBox="0 0 520 270" width="520" xmlns="http://www.w3.org/2000/svg"><defs><marker id="m3bur" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#334155"/></marker></defs><rect x="1" y="1" width="518" height="268" rx="10" fill="#ffffff" stroke="#e2e8f0"/><line x1="155.8" y1="70.5" x2="243.4" y2="128.9" stroke="#334155" stroke-width="2" marker-end="url(#m3bur)"/><line x1="364.2" y1="70.5" x2="276.6" y2="128.9" stroke="#334155" stroke-width="2" marker-end="url(#m3bur)"/><line x1="245.0" y1="151.6" x2="165.8" y2="212.8" stroke="#334155" stroke-width="2" marker-end="url(#m3bur)"/><line x1="275.0" y1="151.6" x2="354.2" y2="212.8" stroke="#334155" stroke-width="2" marker-end="url(#m3bur)"/><circle cx="140" cy="60" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="140" y="65" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">B</text><text x="140" y="34" text-anchor="middle" font-size="11" fill="#475569">Burglary (chori)</text><circle cx="380" cy="60" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="380" y="65" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">E</text><text x="380" y="34" text-anchor="middle" font-size="11" fill="#475569">Earthquake (bhookamp)</text><circle cx="260" cy="140" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="260" y="145" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">A</text><text x="285" y="144" text-anchor="start" font-size="11" fill="#475569">Alarm</text><circle cx="150" cy="225" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="150" y="230" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">J</text><text x="150" y="258" text-anchor="middle" font-size="11" fill="#475569">JohnCalls</text><circle cx="370" cy="225" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="370" y="230" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">M</text><text x="370" y="258" text-anchor="middle" font-size="11" fill="#475569">MaryCalls</text></svg>
            <div class="diagram-caption">B aur E roots hain. A ke do parents (B, E). J aur M ka ek-ek parent (A).</div>
          </div>
          <div class="mini-card">
            <h4>Root CPTs aur 1-parent CPTs</h4>
            <div class="table-wrap"><table>
              <thead><tr><th>CPT</th><th>Value</th></tr></thead>
              <tbody>
                <tr><td>P(B=1)</td><td>0.1 &nbsp; (toh P(B=0) = 0.9)</td></tr>
                <tr><td>P(E=1)</td><td>0.2 &nbsp; (toh P(E=0) = 0.8)</td></tr>
                <tr><td>P(J=1 | A=1)</td><td>0.90</td></tr>
                <tr><td>P(J=1 | A=0)</td><td>0.05</td></tr>
                <tr><td>P(M=1 | A=1)</td><td>0.70</td></tr>
                <tr><td>P(M=1 | A=0)</td><td>0.01</td></tr>
              </tbody>
            </table></div>
            <p>(Numbers exam-friendly rakhe gaye hain; textbook wale numbers alag hote hain, concept same.)</p>
          </div>
        </div>

        <h4 style="margin:16px 0 6px;">6️⃣ Do parents wali CPT: har row ka matlab</h4>
        <div class="grid-2">
          <div class="table-wrap"><table>
            <thead><tr><th>B</th><th>E</th><th>P(A=1 | B, E)</th><th>P(A=0 | B, E)</th><th>Row sum</th></tr></thead>
            <tbody>
              <tr><td>1</td><td>1</td><td>0.95</td><td>0.05</td><td>1</td></tr>
              <tr><td>1</td><td>0</td><td>0.90</td><td>0.10</td><td>1</td></tr>
              <tr><td>0</td><td>1</td><td>0.30</td><td>0.70</td><td>1</td></tr>
              <tr><td>0</td><td>0</td><td>0.01</td><td>0.99</td><td>1</td></tr>
            </tbody>
          </table></div>
          <div class="mini-card">
            <h4>Row-by-row</h4>
            <ul>
              <li><strong>Row (1,1):</strong> chor bhi aaya, bhookamp bhi: alarm 95% baar bajega.</li>
              <li><strong>Row (1,0):</strong> sirf chor: 90%.</li>
              <li><strong>Row (0,1):</strong> sirf bhookamp: 30% (kabhi-kabhi hil ke baj jaata hai).</li>
              <li><strong>Row (0,0):</strong> kuch nahi hua: 1% false alarm.</li>
            </ul>
          </div>
        </div>
        <div class="grid-2">
          <div class="mini-card">
            <h4>Har row ka sum 1 kyun?</h4>
            <p>Ek row = parents ki <em>ek fixed situation</em> (jaise "chor aaya, bhookamp nahi"). Us situation mein alarm ya toh bajega ya nahi bajega, teesra option nahi. Toh P(A=1 | situation) + P(A=0 | situation) = 1. Isliye binary node ki har row mein sirf <strong>1 free number</strong> hota hai; doosra column "1 − pehla" hai.</p>
          </div>
          <div class="mini-card">
            <h4>Column ka sum 1 NAHI hota</h4>
            <p>P(A=1 | …) column: 0.95 + 0.90 + 0.30 + 0.01 = 2.16. Yeh alag-alag situations ki probabilities hain, ek distribution nahi. Rows count: k binary parents ⇒ <strong>2<sup>k</sup> rows</strong> (yahan k = 2 ⇒ 4 rows).</p>
          </div>
        </div>

        <h4 style="margin:16px 0 6px;">7️⃣ Factorisation: BN ka golden formula aur yeh kahan se aata hai</h4>
        <p><span class="math-block">P(X<sub>1</sub>, …, X<sub>n</sub>) = <span class="math-op"><span class="op-sym">∏</span><span class="op-sub">i = 1..n</span></span> P(X<sub>i</sub> | Parents(X<sub>i</sub>))</span></p>
        <div class="walkthrough-card">
          <h4>🧠 Derivation on Burglary network (chain rule + conditional independence)</h4>
          <div class="walkthrough-step"><strong>Step 1:</strong> Topological order lo: B, E, A, J, M (har parent child se pehle).</div>
          <div class="walkthrough-step"><strong>Step 2 (chain rule, hamesha true):</strong> P(B, E, A, J, M) = P(B) · P(E | B) · P(A | B, E) · P(J | B, E, A) · P(M | B, E, A, J).</div>
          <div class="walkthrough-step"><strong>Step 3 (BN ka assumption):</strong> "Parents diye hone par har node apne baaki non-descendants (jo uske descendant nahi hain) se conditionally independent hai." Topological order mein kisi node se pehle aane wale saare nodes uske non-descendants hote hain. Toh har factor mein sirf parents bachte hain:<br/>
          • P(E | B) = P(E) &nbsp; (E ka koi parent nahi; chor aur bhookamp ka koi lena-dena nahi)<br/>
          • P(A | B, E) waisa hi rehta hai (B, E dono A ke parents hain)<br/>
          • P(J | B, E, A) = P(J | A) &nbsp; (alarm pata ho toh John ke call ke liye chor/bhookamp se kuch naya nahi milta)<br/>
          • P(M | B, E, A, J) = P(M | A)</div>
          <div class="walkthrough-step"><strong>Result:</strong> <span class="formula-pill">P(B, E, A, J, M) = P(B) · P(E) · P(A | B, E) · P(J | A) · P(M | A)</span>. Har factor ek CPT hai! Yeh assumption <strong>Local Markov property</strong> kehlata hai; Section 3.5 mein ise graph pe detail mein padhenge.</div>
        </div>

        <h4 style="margin:16px 0 6px;">8️⃣ Worked: ek full joint probability CPTs se</h4>
        <div class="grid-2">
          <div class="walkthrough-card">
            <h4>✍️ P(B=0, E=0, A=1, J=1, M=1)</h4>
            <div class="walkthrough-step">Matlab: na chor, na bhookamp, phir bhi alarm baja (false alarm) aur dono ne call kiya.</div>
            <div class="walkthrough-step">Har node ki CPT se sahi row: P(B=0) = 0.9, P(E=0) = 0.8, P(A=1 | B=0, E=0) = 0.01, P(J=1 | A=1) = 0.9, P(M=1 | A=1) = 0.7.</div>
            <div class="walkthrough-step">0.9 × 0.8 = 0.72 → × 0.01 = 0.0072 → × 0.9 = 0.00648 → × 0.7 = <strong>0.004536</strong>.</div>
          </div>
          <div class="walkthrough-card">
            <h4>✍️ P(B=1, E=0, A=1, J=1, M=0)</h4>
            <div class="walkthrough-step">Matlab: chor aaya, bhookamp nahi, alarm baja, John ne call kiya, Mary ne nahi.</div>
            <div class="walkthrough-step">P(B=1) = 0.1, P(E=0) = 0.8, P(A=1 | B=1, E=0) = 0.9, P(J=1 | A=1) = 0.9, P(M=0 | A=1) = 1 − 0.7 = <strong>0.3</strong> (complement!).</div>
            <div class="walkthrough-step">0.1 × 0.8 = 0.08 → × 0.9 = 0.072 → × 0.9 = 0.0648 → × 0.3 = <strong>0.01944</strong>.</div>
          </div>
        </div>

        <div class="walkthrough-card">
          <h4>🏆 GATE DA 2024 Q.64 (2 marks, NAT): diamond network, ek joint probability</h4>
          <div class="walkthrough-step"><strong>Question (apne shabdon mein):</strong> Chaar Bernoulli (binary 0/1) variables ka BN: U → V, U → W, V → Z, W → Z. CPTs neeche diye hain. P(U=1, V=1, W=1, Z=1) nikaalo (3 decimal places).</div>
          <div class="walkthrough-step">
            <div class="grid-2">
              <div class="diagram-box">
                <svg viewBox="0 0 360 250" width="360" xmlns="http://www.w3.org/2000/svg"><defs><marker id="m3dia" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#334155"/></marker></defs><rect x="1" y="1" width="358" height="248" rx="10" fill="#ffffff" stroke="#e2e8f0"/><line x1="166.2" y1="58.0" x2="104.5" y2="116.3" stroke="#334155" stroke-width="2" marker-end="url(#m3dia)"/><line x1="193.8" y1="58.0" x2="255.5" y2="116.3" stroke="#334155" stroke-width="2" marker-end="url(#m3dia)"/><line x1="104.2" y1="142.6" x2="165.1" y2="196.7" stroke="#334155" stroke-width="2" marker-end="url(#m3dia)"/><line x1="255.8" y1="142.6" x2="194.9" y2="196.7" stroke="#334155" stroke-width="2" marker-end="url(#m3dia)"/><circle cx="180" cy="45" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="180" y="50" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">U</text><circle cx="90" cy="130" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="90" y="135" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">V</text><circle cx="270" cy="130" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="270" y="135" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">W</text><circle cx="180" cy="210" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="180" y="215" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">Z</text></svg>
                <div class="diagram-caption">Diamond: U root; V, W ka parent U; Z ke parents V, W.</div>
              </div>
              <div>
                <div class="table-wrap"><table>
                  <thead><tr><th>U</th><th>P(U)</th></tr></thead>
                  <tbody><tr><td>0</td><td>0.5</td></tr><tr><td>1</td><td>0.5</td></tr></tbody>
                </table></div>
                <div class="table-wrap"><table>
                  <thead><tr><th>U</th><th>P(V=0 | U)</th><th>P(V=1 | U)</th></tr></thead>
                  <tbody><tr><td>0</td><td>0.5</td><td>0.5</td></tr><tr><td>1</td><td>0.5</td><td>0.5</td></tr></tbody>
                </table></div>
                <div class="table-wrap"><table>
                  <thead><tr><th>U</th><th>P(W=0 | U)</th><th>P(W=1 | U)</th></tr></thead>
                  <tbody><tr><td>0</td><td>1</td><td>0</td></tr><tr><td>1</td><td>0</td><td>1</td></tr></tbody>
                </table></div>
              </div>
            </div>
            <div class="table-wrap"><table>
              <thead><tr><th>V</th><th>W</th><th>P(Z=0 | V, W)</th><th>P(Z=1 | V, W)</th></tr></thead>
              <tbody>
                <tr><td>0</td><td>0</td><td>0.5</td><td>0.5</td></tr>
                <tr><td>0</td><td>1</td><td>1</td><td>0</td></tr>
                <tr><td>1</td><td>0</td><td>1</td><td>0</td></tr>
                <tr><td>1</td><td>1</td><td>0.5</td><td>0.5</td></tr>
              </tbody>
            </table></div>
          </div>
          <div class="walkthrough-step"><strong>Step 1 (factorisation graph se):</strong> P(U, V, W, Z) = P(U) · P(V | U) · P(W | U) · P(Z | V, W).</div>
          <div class="walkthrough-step"><strong>Step 2 (har CPT se sahi row):</strong> P(U=1) = 0.5; P(V=1 | U=1) = 0.5; P(W=1 | U=1) = 1; P(Z=1 | V=1, W=1) = 0.5 (Z table ki last row).</div>
          <div class="walkthrough-step"><strong>Step 3 (multiply):</strong> 0.5 × 0.5 = 0.25 → × 1 = 0.25 → × 0.5 = <strong>0.125</strong>. <strong>Answer: 0.125</strong>.</div>
          <div class="walkthrough-step"><strong>Dhyan do:</strong> CPT mein 0 aur 1 bhi allowed hain (yahan W hamesha U ki copy hai). Isliye, maan lo poochha hota P(U=1, V=1, W=0, Z=1), toh P(W=0 | U=1) = 0 ⇒ poora product 0. Har row ka sum 1 hai, check kar lo: tables sahi padhi hain iska yahi sanity check hai.</div>
        </div>

        <h4 style="margin:16px 0 6px;">9️⃣ Counting independent parameters</h4>
        <p><strong>Kyun chahiye?</strong> Exam poochhta hai "is BN ko specify karne ke liye minimum kitne independent numbers chahiye?" <strong>Independent parameter</strong> = woh number jo baaki numbers se nikal nahi sakta (complement wale numbers count nahi hote).</p>
        <div class="grid-2">
          <div class="mini-card">
            <h4>Rule 1: sab binary</h4>
            <p>Node with k parents ⇒ 2<sup>k</sup> rows × 1 free number per row = <strong>2<sup>k</sup></strong>.</p>
            <p><span class="math-block">Total = <span class="math-op"><span class="op-sym">∑</span><span class="op-sub">i</span></span> 2<sup>k<sub>i</sub></sup></span> &nbsp; vs full joint 2ⁿ − 1</p>
            <p>Root (k = 0) ⇒ 2⁰ = 1 number.</p>
          </div>
          <div class="mini-card">
            <h4>Rule 2: multi-valued</h4>
            <p>Node X<sub>i</sub> ki d<sub>i</sub> values. Rows = parents ki values ka product. Har row mein d<sub>i</sub> − 1 free numbers (last = 1 − baaki).</p>
            <p><span class="math-block">Total = <span class="math-op"><span class="op-sym">∑</span><span class="op-sub">i</span></span> (d<sub>i</sub> − 1) × <span class="math-op"><span class="op-sym">∏</span><span class="op-sub">p ∈ Parents(i)</span></span> d<sub>p</sub></span></p>
            <p>Full joint = (d<sub>1</sub> × d<sub>2</sub> × … × d<sub>n</sub>) − 1.</p>
          </div>
        </div>
        <div class="table-wrap"><table>
          <thead><tr><th>Network</th><th>Har node ka count</th><th>BN total</th><th>Full joint</th></tr></thead>
          <tbody>
            <tr><td>Dentist: C → T, C → K</td><td>C: 2⁰ = 1; T: 2¹ = 2; K: 2¹ = 2</td><td><strong>5</strong></td><td>2³ − 1 = 7</td></tr>
            <tr><td>Burglary (B, E → A → J, M)</td><td>B: 1; E: 1; A: 2² = 4; J: 2; M: 2</td><td><strong>10</strong></td><td>2⁵ − 1 = 31</td></tr>
            <tr><td>Diamond (Q.64 network)</td><td>U: 1; V: 2; W: 2; Z: 2² = 4</td><td><strong>9</strong></td><td>2⁴ − 1 = 15</td></tr>
            <tr><td>Chain X₁ → X₂ → … → X₆</td><td>X₁: 1; X₂…X₆: 2 each (5 × 2 = 10)</td><td><strong>11</strong></td><td>2⁶ − 1 = 63</td></tr>
            <tr><td>Complete DAG, 4 nodes (har pair mein edge)</td><td>1 + 2 + 4 + 8 (k = 0, 1, 2, 3)</td><td><strong>15</strong></td><td>2⁴ − 1 = 15 (koi bachat nahi!)</td></tr>
          </tbody>
        </table></div>
        <div class="grid-2">
          <div class="diagram-box">
            <svg viewBox="0 0 520 240" width="520" xmlns="http://www.w3.org/2000/svg"><defs><marker id="m3mul" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#334155"/></marker></defs><rect x="1" y="1" width="518" height="238" rx="10" fill="#ffffff" stroke="#e2e8f0"/><line x1="146.5" y1="69.5" x2="242.7" y2="125.0" stroke="#334155" stroke-width="2" marker-end="url(#m3mul)"/><line x1="373.5" y1="69.5" x2="277.3" y2="125.0" stroke="#334155" stroke-width="2" marker-end="url(#m3mul)"/><line x1="260.0" y1="154.0" x2="260.0" y2="185.0" stroke="#334155" stroke-width="2" marker-end="url(#m3mul)"/><circle cx="130" cy="60" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="130" y="65" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">W</text><text x="130" y="34" text-anchor="middle" font-size="11" fill="#475569">Weather: 3 values</text><circle cx="390" cy="60" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="390" y="65" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">D</text><text x="390" y="34" text-anchor="middle" font-size="11" fill="#475569">Day: 2 values</text><circle cx="260" cy="135" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="260" y="140" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">T</text><text x="285" y="139" text-anchor="start" font-size="11" fill="#475569">Traffic: 3 values</text><circle cx="260" cy="205" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="260" y="210" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">L</text><text x="285" y="209" text-anchor="start" font-size="11" fill="#475569">Late: 2 values</text></svg>
            <div class="diagram-caption">Multi-valued: Weather {sunny, cloudy, rainy}, Day {weekday, weekend}, Traffic {low, medium, high}, Late {yes, no}.</div>
          </div>
          <div class="walkthrough-card">
            <h4>✍️ Multi-valued count</h4>
            <div class="walkthrough-step"><strong>W</strong> (3 values, root): 3 − 1 = <strong>2</strong>.</div>
            <div class="walkthrough-step"><strong>D</strong> (2 values, root): 2 − 1 = <strong>1</strong>.</div>
            <div class="walkthrough-step"><strong>T</strong> (3 values, parents W, D): rows = 3 × 2 = 6, har row mein 3 − 1 = 2 ⇒ 6 × 2 = <strong>12</strong>.</div>
            <div class="walkthrough-step"><strong>L</strong> (2 values, parent T): rows = 3, har row mein 1 ⇒ <strong>3</strong>.</div>
            <div class="walkthrough-step"><strong>BN total</strong> = 2 + 1 + 12 + 3 = <strong>18</strong>. Full joint = 3 × 2 × 3 × 2 − 1 = 36 − 1 = <strong>35</strong>.</div>
          </div>
        </div>
        <div class="grid-2">
          <div class="mini-card">
            <h4>📝 Practice A</h4>
            <p>Binary BN: A → C, B → C, C → D, C → E, D → E. Parameters?<br/>
            A: 1, B: 1, C (parents A, B): 4, D (parent C): 2, E (parents C, D): 4 ⇒ <strong>12</strong> (full joint 31).</p>
          </div>
          <div class="mini-card">
            <h4>📝 Practice B</h4>
            <p>A → B → C, A has 3 values, B has 4, C has 2.<br/>
            A: 3 − 1 = 2; B: (4 − 1) × 3 = 9; C: (2 − 1) × 4 = 4 ⇒ <strong>15</strong> (full joint 3 × 4 × 2 − 1 = 23).</p>
          </div>
        </div>
        <div class="mini-card">
          <h4>⚠️ Counting mistakes</h4>
          <ul>
            <li><strong>CPT entries ≠ independent parameters.</strong> Alarm CPT mein 8 numbers likhe hain (4 rows × 2 columns), par independent sirf 4. Burglary network mein total entries 2 + 2 + 8 + 4 + 4 = 20, parameters 10.</li>
            <li>Rows ki ginti <strong>parents</strong> ki values se hoti hai, node ki apni values se nahi. Node ki apni values sirf "(d − 1)" mein aati hain.</li>
            <li>Full joint mein "−1" mat bhoolo (2ⁿ − 1, 2ⁿ nahi).</li>
            <li>Edges jitne kam (yaani CI assumptions jitne zyada), parameters utne kam. Complete DAG = 0 bachat.</li>
          </ul>
        </div>

        <h4 style="margin:16px 0 6px;">🔟 Factorisation padhkar DAG banana (aur ulta)</h4>
        <p><strong>Rule:</strong> har factor <code>P(X | Y₁, …, Yₖ)</code> ka matlab arrows Y₁ → X, …, Yₖ → X. Factor <code>P(X)</code> (kuch "given" nahi) ka matlab X root hai. Ulta: graph se factorisation likhna ho toh har node ke liye <code>P(node | uske parents)</code> likho.</p>
        <div class="grid-2">
          <div class="diagram-box">
            <svg viewBox="0 0 300 235" width="300" xmlns="http://www.w3.org/2000/svg"><defs><marker id="m3f1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#334155"/></marker></defs><rect x="1" y="1" width="298" height="233" rx="10" fill="#ffffff" stroke="#e2e8f0"/><line x1="136.1" y1="58.0" x2="84.6" y2="106.3" stroke="#334155" stroke-width="2" marker-end="url(#m3f1)"/><line x1="163.9" y1="58.0" x2="215.4" y2="106.3" stroke="#334155" stroke-width="2" marker-end="url(#m3f1)"/><line x1="83.9" y1="133.0" x2="135.4" y2="181.3" stroke="#334155" stroke-width="2" marker-end="url(#m3f1)"/><line x1="216.1" y1="133.0" x2="164.6" y2="181.3" stroke="#334155" stroke-width="2" marker-end="url(#m3f1)"/><circle cx="150" cy="45" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="150" y="50" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">A</text><circle cx="70" cy="120" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="70" y="125" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">B</text><circle cx="230" cy="120" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="230" y="125" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">C</text><circle cx="150" cy="195" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="150" y="200" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">D</text></svg>
            <div class="diagram-caption">P(A) P(B | A) P(C | A) P(D | B, C) ⇒ A → B, A → C, B → D, C → D</div>
          </div>
          <div class="diagram-box">
            <svg viewBox="0 0 420 245" width="420" xmlns="http://www.w3.org/2000/svg"><defs><marker id="m3q24" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#334155"/></marker></defs><rect x="1" y="1" width="418" height="243" rx="10" fill="#ffffff" stroke="#e2e8f0"/><line x1="134.6" y1="62.2" x2="194.6" y2="112.2" stroke="#334155" stroke-width="2" marker-end="url(#m3q24)"/><line x1="285.4" y1="62.2" x2="225.4" y2="112.2" stroke="#334155" stroke-width="2" marker-end="url(#m3q24)"/><line x1="196.6" y1="138.4" x2="144.1" y2="190.9" stroke="#334155" stroke-width="2" marker-end="url(#m3q24)"/><line x1="223.4" y1="138.4" x2="275.9" y2="190.9" stroke="#334155" stroke-width="2" marker-end="url(#m3q24)"/><circle cx="120" cy="50" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="120" y="55" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">U</text><circle cx="300" cy="50" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="300" y="55" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">V</text><circle cx="210" cy="125" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="210" y="130" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">W</text><circle cx="130" cy="205" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="130" y="210" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">X</text><circle cx="290" cy="205" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="290" y="210" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">Y</text></svg>
            <div class="diagram-caption">P(U) P(V) P(W | U, V) P(X | W) P(Y | W) ⇒ U → W ← V, W → X, W → Y (GATE DA 2024 Q.24 ki factorisation; Section 3.7 mein solve karenge)</div>
          </div>
        </div>
        <div class="grid-2">
          <div class="mini-card">
            <h4>Graph → factorisation</h4>
            <p>Multi-valued network (W, D → T → L): <code>P(W, D, T, L) = P(W) · P(D) · P(T | W, D) · P(L | T)</code>.</p>
          </div>
          <div class="mini-card">
            <h4>Valid BN factorisation hai ya nahi?</h4>
            <p>Check:</p><ul class="point-list"><li>(i) har variable <strong>exactly ek baar</strong> "|" ke left mein aaye;</li><li>(ii) arrows banane pe <strong>cycle na bane</strong>.</li></ul><p>
            Example: <code>P(A | B) P(B | C) P(C | A)</code> ⇒ B → A, C → B, A → C ⇒ cycle A → C → B → A ⇒ <strong>valid BN nahi</strong>.</p>
          </div>
        </div>
        <div class="mini-card">
          <h4>🎯 Takeaway</h4>
          <p>BN = DAG + har node ki CPT. Joint = har node ki CPT se ek number, sab ka product. CPT ki har row ka sum 1 hai, isliye binary node with k parents = 2<sup>k</sup> parameters. Parameter count full joint (2ⁿ − 1) se bahut kam hota hai, sirf complete DAG mein barabar.</p>
        </div>
      `,
      trap: `Joint probability multiply karte waqt <strong>complement</strong> mat bhoolo: CPT mein agar sirf P(M=1 | A=1) = 0.7 diya hai aur chahiye M=0, toh 0.3 use karo. Parameter question mein "CPT entries" aur "independent parameters" alag hain: binary node with k parents = 2<sup>k</sup> parameters, 2<sup>k+1</sup> nahi.`
    },
    {
      title: '3.4 Types of Reasoning in a BN: Causal, Diagnostic, Intercausal (Explaining Away) (Lecture 6)',
      lec: 'Lecture 6',
      beginner: `<strong>🌱 Zero-to-Hero (Kyun chahiye?):</strong> BN ke arrows "cause → effect" dikhate hain, lekin information dono taraf behti hai. Chor aaya (cause) pata chale toh alarm (effect) ka chance badhta hai. Alarm baja (effect) pata chale toh chor (cause) ka chance badhta hai. Aur ek tisri, thodi ajeeb, cheez: alarm baja hai aur pata chala ki bhookamp aaya tha, toh chor ka chance <em>ghat</em> jaata hai. In teeno ko numbers ke saath dekhenge, Burglary network (Section 3.3) ke CPTs se.`,
      hinglish: `<strong>Teen types:</strong><ul class="point-list"><li>(1) <strong>Causal</strong> = cause pata, effect ke baare mein reasoning (upar se neeche, arrow ki direction mein).</li><li>(2) <strong>Diagnostic</strong> = effect pata, cause ke baare mein reasoning (neeche se upar, Bayes rule se).</li><li>(3) <strong>Intercausal / explaining away</strong> = ek common effect observed hai, aur uske ek cause ka pata chalne se doosre cause ka belief badalta hai.</li></ul>Explaining away sirf tab hota hai jab common effect (ya uska descendant) observed ho.`,
      html: `
        <div class="diagram-box">
          <svg viewBox="0 0 680 228" width="680" xmlns="http://www.w3.org/2000/svg"><defs><marker id="m3rs" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#334155"/></marker></defs><rect x="1" y="1" width="678" height="226" rx="10" fill="#ffffff" stroke="#e2e8f0"/><rect x="8" y="30" width="214" height="190" rx="10" fill="#f0fdfa" stroke="#0d9488" stroke-width="1.5"/><rect x="233" y="30" width="214" height="190" rx="10" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/><rect x="458" y="30" width="214" height="190" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.5"/><line x1="77.5" y1="94.1" x2="105.0" y2="135.1" stroke="#334155" stroke-width="2" marker-end="url(#m3rs)"/><line x1="152.5" y1="94.1" x2="125.0" y2="135.1" stroke="#334155" stroke-width="2" marker-end="url(#m3rs)"/><circle cx="68" cy="80" r="17" fill="#334155" stroke="#0f172a" stroke-width="2"/><text x="68" y="85" text-anchor="middle" font-weight="800" font-size="13" fill="#ffffff">B</text><circle cx="162" cy="80" r="17" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="162" y="85" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">E</text><circle cx="115" cy="150" r="17" fill="#4f46e5" stroke="#3730a3" stroke-width="2"/><text x="115" y="155" text-anchor="middle" font-weight="800" font-size="13" fill="#ffffff">A</text><text x="115" y="50" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0f172a">1. Causal (upar se neeche)</text><text x="115" y="192" text-anchor="middle" font-size="11.5" font-weight="400" fill="#475569">B = 1 pata hai</text><text x="115" y="209" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">P(A=1): 0.152 → 0.91</text><line x1="302.5" y1="94.1" x2="330.0" y2="135.1" stroke="#334155" stroke-width="2" marker-end="url(#m3rs)"/><line x1="377.5" y1="94.1" x2="350.0" y2="135.1" stroke="#334155" stroke-width="2" marker-end="url(#m3rs)"/><circle cx="293" cy="80" r="17" fill="#4f46e5" stroke="#3730a3" stroke-width="2"/><text x="293" y="85" text-anchor="middle" font-weight="800" font-size="13" fill="#ffffff">B</text><circle cx="387" cy="80" r="17" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="387" y="85" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">E</text><circle cx="340" cy="150" r="17" fill="#334155" stroke="#0f172a" stroke-width="2"/><text x="340" y="155" text-anchor="middle" font-weight="800" font-size="13" fill="#ffffff">A</text><text x="340" y="50" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0f172a">2. Diagnostic (neeche se upar)</text><text x="340" y="192" text-anchor="middle" font-size="11.5" font-weight="400" fill="#475569">A = 1 pata hai</text><text x="340" y="209" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">P(B=1): 0.1 → 0.598</text><line x1="527.5" y1="94.1" x2="555.0" y2="135.1" stroke="#334155" stroke-width="2" marker-end="url(#m3rs)"/><line x1="602.5" y1="94.1" x2="575.0" y2="135.1" stroke="#334155" stroke-width="2" marker-end="url(#m3rs)"/><circle cx="518" cy="80" r="17" fill="#4f46e5" stroke="#3730a3" stroke-width="2"/><text x="518" y="85" text-anchor="middle" font-weight="800" font-size="13" fill="#ffffff">B</text><circle cx="612" cy="80" r="17" fill="#334155" stroke="#0f172a" stroke-width="2"/><text x="612" y="85" text-anchor="middle" font-weight="800" font-size="13" fill="#ffffff">E</text><circle cx="565" cy="150" r="17" fill="#334155" stroke="#0f172a" stroke-width="2"/><text x="565" y="155" text-anchor="middle" font-weight="800" font-size="13" fill="#ffffff">A</text><text x="565" y="50" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0f172a">3. Intercausal (explaining away)</text><text x="565" y="192" text-anchor="middle" font-size="11.5" font-weight="400" fill="#475569">A = 1 aur E = 1 pata hai</text><text x="565" y="209" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">P(B=1|A=1): 0.598 → 0.260</text><text x="340" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">Shaded (dark) = observed evidence, Indigo = jiski probability poochh rahe hain</text></svg>
          <div class="diagram-caption">Teeno types Burglary network ke B → A ← E hisse pe. Saare numbers neeche calculate kiye hain.</div>
        </div>

        <div class="mini-card" style="margin-bottom:12px;">
          <h4>📋 Pehle prior: P(A=1) (kuch bhi observed nahi)</h4>
          <p>B aur E ki chaaron combinations pe sum (marginalisation). B, E independent roots hain, toh P(B=b, E=e) = P(B=b) · P(E=e):<br/>
          P(A=1) = 0.95 × (0.1 × 0.2) + 0.90 × (0.1 × 0.8) + 0.30 × (0.9 × 0.2) + 0.01 × (0.9 × 0.8)<br/>
          = 0.95 × 0.02 + 0.90 × 0.08 + 0.30 × 0.18 + 0.01 × 0.72 = 0.019 + 0.072 + 0.054 + 0.0072 = <strong>0.1522</strong>.<br/>
          Aur P(J=1) = P(J=1 | A=1) P(A=1) + P(J=1 | A=0) P(A=0) = 0.9 × 0.1522 + 0.05 × 0.8478 = 0.13698 + 0.04239 = <strong>0.17937</strong>.</p>
        </div>

        <h4 style="margin:16px 0 6px;">1️⃣ Causal reasoning (top-down: cause → effect)</h4>
        <div class="walkthrough-card">
          <h4>✍️ Chor aaya (B = 1) pata hai. Alarm aur John ke call ka chance?</h4>
          <div class="walkthrough-step"><strong>P(A=1 | B=1):</strong> E ka pata nahi, toh E ki dono values pe average (E, B se independent hai, isliye P(E | B=1) = P(E)):<br/>
          = P(A=1 | B=1, E=1) P(E=1) + P(A=1 | B=1, E=0) P(E=0) = 0.95 × 0.2 + 0.90 × 0.8 = 0.19 + 0.72 = <strong>0.91</strong>. (Prior 0.1522 se upar.)</div>
          <div class="walkthrough-step"><strong>P(J=1 | B=1):</strong> John sirf alarm pe depend karta hai: = 0.9 × P(A=1 | B=1) + 0.05 × P(A=0 | B=1) = 0.9 × 0.91 + 0.05 × 0.09 = 0.819 + 0.0045 = <strong>0.8235</strong>. (Prior 0.179 se upar.)</div>
          <div class="walkthrough-step"><strong>Matlab:</strong> cause ka evidence arrows ki direction mein neeche behta hai aur effects ki probability badhata hai.</div>
        </div>

        <h4 style="margin:16px 0 6px;">2️⃣ Diagnostic reasoning (bottom-up: effect → cause)</h4>
        <div class="walkthrough-card">
          <h4>✍️ Alarm baja (A = 1) pata hai. Chor ka chance?</h4>
          <div class="walkthrough-step"><strong>Bayes rule:</strong> P(B=1 | A=1) = P(A=1 | B=1) · P(B=1) / P(A=1) = 0.91 × 0.1 / 0.1522 = 0.091 / 0.1522 = <strong>0.598</strong>. Prior 0.1 se badh ke ~0.6!</div>
          <div class="walkthrough-step"><strong>Bhookamp ka chance:</strong> P(A=1 | E=1) = 0.95 × 0.1 + 0.30 × 0.9 = 0.095 + 0.27 = 0.365. Toh P(E=1 | A=1) = 0.365 × 0.2 / 0.1522 = 0.073 / 0.1522 = <strong>0.480</strong> (prior 0.2 se upar).</div>
          <div class="walkthrough-step"><strong>Do level upar:</strong> sirf John ka call (J = 1) pata hai: P(B=1 | J=1) = P(J=1 | B=1) P(B=1) / P(J=1) = 0.8235 × 0.1 / 0.17937 = <strong>0.459</strong>. Alarm se seedha 0.598 tha; John ka call thoda kam pakka evidence hai (John galti se bhi call kar sakta hai), isliye 0.459.</div>
          <div class="walkthrough-step"><strong>Matlab:</strong> effect ka evidence arrows ke <em>ulta</em> upar behta hai. Arrow ulta nahi hota, sirf reasoning ki direction ulti hai.</div>
        </div>

        <h4 style="margin:16px 0 6px;">3️⃣ Intercausal reasoning / Explaining away</h4>
        <p><strong>Setup:</strong> B → A ← E. Do causes, ek common effect. Is shape ko <strong>v-structure</strong> ya <strong>collider</strong> kehte hain (A pe do arrows "takraate" hain). Section 3.7 (D-separation) mein yeh shape sabse important hoga.</p>
        <div class="walkthrough-card">
          <h4>✍️ Step-by-step: chor ka belief kaise upar-neeche hota hai</h4>
          <div class="walkthrough-step"><strong>Step 1 (alarm ka kuch pata nahi):</strong> P(B=1 | E=1) = P(B=1) = <strong>0.1</strong>. B aur E dono roots hain, factorisation mein P(B) P(E) alag-alag hain, isliye <strong>B ⊥ E</strong>. Bhookamp aaya ya nahi, chor ke baare mein kuch nahi batata.</div>
          <div class="walkthrough-step"><strong>Step 2 (alarm baja):</strong> P(B=1 | A=1) = <strong>0.598</strong> (upar nikala).</div>
          <div class="walkthrough-step"><strong>Step 3 (alarm baja AUR bhookamp aaya):</strong> Bayes rule, sab kuch "given E=1" ke andar: P(B=1 | A=1, E=1) = P(A=1 | B=1, E=1) · P(B=1 | E=1) / P(A=1 | E=1) = 0.95 × 0.1 / 0.365 = 0.095 / 0.365 = <strong>0.260</strong>. Chor ka chance 0.598 se <strong>gir</strong> ke 0.260! Bhookamp ne alarm ko "explain" kar diya, toh chor ki zaroorat kam ho gayi.</div>
          <div class="walkthrough-step"><strong>Step 4 (alarm baja aur bhookamp NAHI aaya):</strong> P(A=1 | E=0) = 0.90 × 0.1 + 0.01 × 0.9 = 0.09 + 0.009 = 0.099. P(B=1 | A=1, E=0) = 0.90 × 0.1 / 0.099 = 0.09 / 0.099 = <strong>0.909</strong>. Doosra explanation hat gaya, toh chor ka chance <strong>badh</strong> gaya.</div>
          <div class="walkthrough-step"><strong>Bada point:</strong> Step 1 mein B, E independent the. Step 3–4 mein (A observed) E ki value B ka belief badal rahi hai, yaani <strong>A diye hone par B aur E dependent ho gaye</strong>. Common effect observe karne se uske causes dependent ban jaate hain. Yahi GATE DA 2024 Q.24 option (C) ka concept hai.</div>
        </div>

        <div class="table-wrap"><table>
          <thead><tr><th>Evidence (kya pata hai)</th><th>P(B=1 | evidence)</th><th>Reasoning type</th></tr></thead>
          <tbody>
            <tr><td>Kuch nahi</td><td>0.100</td><td>Prior</td></tr>
            <tr><td>E = 1</td><td>0.100 (koi change nahi)</td><td>B ⊥ E: koi path open nahi</td></tr>
            <tr><td>J = 1</td><td>0.459</td><td>Diagnostic (do level)</td></tr>
            <tr><td>A = 1</td><td>0.598</td><td>Diagnostic</td></tr>
            <tr><td>A = 1, E = 1</td><td>0.260 ↓</td><td>Intercausal: explaining away</td></tr>
            <tr><td>A = 1, E = 0</td><td>0.909 ↑</td><td>Intercausal: doosra cause rule out</td></tr>
          </tbody>
        </table></div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>⚠️ Common mistakes</h4>
            <ul>
              <li>"Diagnostic" ka matlab arrow ulta karna nahi hai. Graph wahi rehta hai, sirf hum effect se cause ki taraf Bayes rule lagaate hain.</li>
              <li>Explaining away tab hi hota hai jab <strong>common effect (ya uska descendant) observed</strong> ho. Bina A jaane, E se B pe koi asar nahi.</li>
              <li>Explaining away mein doosra cause "present" pata chale toh pehle cause ka belief <strong>ghatta</strong> hai, "absent" pata chale toh <strong>badhta</strong> hai.</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>📝 Practice</h4>
            <p><strong>Q1.</strong> Rain → WetGrass ← Sprinkler. Grass geeli hai (observed). Ab pata chala barish hui thi. P(Sprinkler=1) badhega, ghatega ya same?<br/>
            <strong>Ans:</strong> Ghatega (explaining away: barish ne geeli grass explain kar di).</p>
            <p><strong>Q2.</strong> Burglary network: P(E=1 | A=1, B=1)?<br/>
            <strong>Ans:</strong> P(A=1 | B=1, E=1) P(E=1) / P(A=1 | B=1) = 0.95 × 0.2 / 0.91 = 0.19 / 0.91 = <strong>0.209</strong>. P(E=1 | A=1) = 0.480 se gir gaya: chor ne alarm explain kar diya.</p>
          </div>
        </div>
        <div class="mini-card">
          <h4>🔗 Pointer + Takeaway</h4>
          <p>Yahan har query chhoti thi, toh Bayes rule aur ek-do sums se ho gayi. Bade network mein P(query | evidence) systematically nikaalne ko <strong>inference</strong> kehte hain (enumeration, variable elimination, sampling), jo <strong>Module 6</strong> mein hai. <strong>Takeaway:</strong> causal = neeche ki taraf, diagnostic = upar ki taraf, explaining away = observed common effect ke do causes ek doosre ko affect karte hain.</p>
        </div>
      `,
      trap: `Do root causes (jaise B aur E) <strong>unconditionally independent</strong> hote hain, lekin common effect A (ya A ka koi descendant, jaise J) observe hote hi <strong>dependent</strong> ban jaate hain. "Given A, B ⊥ E" wala option GATE mein FALSE hota hai.`
    },
    {
      title: '3.5 Independencies Encoded by a BN: Local Markov Property (Lecture 7)',
      lec: 'Lecture 7',
      beginner: `<strong>🌱 Zero-to-Hero (Kyun chahiye?):</strong> Section 3.3 mein factorisation nikaalte waqt humne ek assumption use kiya tha: "parents pata hon toh node apne baaki non-descendants se independent hai". Yeh assumption hi graph ka "vaada" (promise) hai: graph ke har missing arrow ke peechhe ek independence chhupi hai. Is section mein seekhenge ki graph dekhkar har node ke liye yeh independence statements kaise likhte hain.`,
      hinglish: `<strong>Local Markov property:</strong> Har node X apne <strong>non-descendants</strong> se conditionally independent hai, given uske <strong>parents</strong>. Formula: <span class="formula-pill">X ⊥ NonDescendants(X) | Parents(X)</span>. Intuition: parents X ki "direct wajah" hain; woh pata hon toh purani history (ancestors, doosri branches) se X ke baare mein kuch naya nahi milta. Lekin descendants (X ke effects) hamesha X ke baare mein kuch batate hain, isliye woh list se bahar hain.`,
      html: `
        <div class="grid-2">
          <div class="mini-card">
            <h4>📘 Definitions</h4>
            <ul>
              <li><strong>Descendants(X):</strong> X se arrows follow karke jahan-jahan pahunch sakte ho (children, grandchildren, …).</li>
              <li><strong>Non-descendants(X):</strong> X aur uske descendants ko chhodkar baaki saare nodes. (Parents bhi non-descendants hain, par woh toh condition mein hain, isliye statement mein hum unhe alag likhte hain.)</li>
              <li><strong>Local Markov statement:</strong> X ⊥ (Non-descendants − Parents) | Parents(X).</li>
              <li>Root node (koi parent nahi): X apne non-descendants se <strong>bina kisi condition ke</strong> independent hai.</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>🧠 Descendants list se bahar kyun?</h4>
            <p>Dentist example: C → T. Parents(C) = {} (root). Kya C ⊥ T? Bilkul nahi: dard (effect) cavity (cause) ke baare mein bahut batata hai (diagnostic reasoning, Section 3.4: 0.2 → 0.6). Effects apne cause ke baare mein hamesha information dete hain, chahe parents pata hon. Isliye local Markov sirf <strong>non</strong>-descendants ki baat karta hai.</p>
          </div>
        </div>

        <h4 style="margin:16px 0 6px;">✍️ Worked example on a 7-node graph G (yahi graph Sections 3.6 aur 3.7 mein bhi use hoga)</h4>
        <div class="diagram-box">
          <svg viewBox="0 0 580 330" width="580" xmlns="http://www.w3.org/2000/svg"><defs><marker id="m3g" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#334155"/></marker></defs><rect x="1" y="1" width="578" height="328" rx="10" fill="#ffffff" stroke="#e2e8f0"/><line x1="144.8" y1="66.9" x2="214.4" y2="122.5" stroke="#334155" stroke-width="2" marker-end="url(#m3g)"/><line x1="315.2" y1="66.9" x2="245.6" y2="122.5" stroke="#334155" stroke-width="2" marker-end="url(#m3g)"/><line x1="230.0" y1="154.0" x2="230.0" y2="195.0" stroke="#334155" stroke-width="2" marker-end="url(#m3g)"/><line x1="344.8" y1="66.9" x2="414.4" y2="122.5" stroke="#334155" stroke-width="2" marker-end="url(#m3g)"/><line x1="245.6" y1="225.9" x2="313.6" y2="273.5" stroke="#334155" stroke-width="2" marker-end="url(#m3g)"/><line x1="419.5" y1="150.8" x2="341.1" y2="268.4" stroke="#334155" stroke-width="2" marker-end="url(#m3g)"/><line x1="349.0" y1="285.0" x2="470.0" y2="285.0" stroke="#334155" stroke-width="2" marker-end="url(#m3g)"/><circle cx="130" cy="55" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="130" y="60" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">A</text><circle cx="330" cy="55" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="330" y="60" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">B</text><circle cx="230" cy="135" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="230" y="140" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">C</text><circle cx="430" cy="135" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="430" y="140" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">E</text><circle cx="230" cy="215" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="230" y="220" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">D</text><circle cx="330" cy="285" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="330" y="290" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">F</text><circle cx="490" cy="285" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="490" y="290" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">G</text></svg>
          <div class="diagram-caption">Graph G: A → C, B → C, C → D, B → E, D → F, E → F, F → G</div>
        </div>
        <div class="table-wrap"><table>
          <thead><tr><th>Node</th><th>Parents</th><th>Children</th><th>Descendants</th><th>Non-descendants (parents ke alawa)</th><th>Local Markov statement</th></tr></thead>
          <tbody>
            <tr><td><strong>A</strong></td><td>{ }</td><td>{C}</td><td>{C, D, F, G}</td><td>{B, E}</td><td>A ⊥ {B, E}</td></tr>
            <tr><td><strong>B</strong></td><td>{ }</td><td>{C, E}</td><td>{C, D, E, F, G}</td><td>{A}</td><td>B ⊥ A</td></tr>
            <tr><td><strong>C</strong></td><td>{A, B}</td><td>{D}</td><td>{D, F, G}</td><td>{E}</td><td>C ⊥ E | {A, B}</td></tr>
            <tr><td><strong>D</strong></td><td>{C}</td><td>{F}</td><td>{F, G}</td><td>{A, B, E}</td><td>D ⊥ {A, B, E} | C</td></tr>
            <tr><td><strong>E</strong></td><td>{B}</td><td>{F}</td><td>{F, G}</td><td>{A, C, D}</td><td>E ⊥ {A, C, D} | B</td></tr>
            <tr><td><strong>F</strong></td><td>{D, E}</td><td>{G}</td><td>{G}</td><td>{A, B, C}</td><td>F ⊥ {A, B, C} | {D, E}</td></tr>
            <tr><td><strong>G</strong></td><td>{F}</td><td>{ }</td><td>{ }</td><td>{A, B, C, D, E}</td><td>G ⊥ {A, B, C, D, E} | F</td></tr>
          </tbody>
        </table></div>
        <div class="walkthrough-card">
          <h4>🔍 Ek row slowly: node D</h4>
          <div class="walkthrough-step"><strong>Parents(D):</strong> D mein kaunse arrows aa rahe hain? Sirf C → D ⇒ {C}.</div>
          <div class="walkthrough-step"><strong>Descendants(D):</strong> D → F, phir F → G ⇒ {F, G}.</div>
          <div class="walkthrough-step"><strong>Non-descendants:</strong> saare nodes {A, …, G} − {D} − {F, G} = {A, B, C, E}. Parent C hata ke: {A, B, E}.</div>
          <div class="walkthrough-step"><strong>Statement:</strong> D ⊥ {A, B, E} | C. Matlab: C pata ho toh A, B, E mein se kuch bhi D ke baare mein naya nahi batata. Intuition: A aur B ka asar D tak sirf C ke through aata hai; E ka D se connection ya toh B → C ke through hai (C pe ruk gaya), ya F ke through (F ek collider hai aur observed nahi; Section 3.7 mein yeh rule aayega).</div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>✍️ Burglary network pe</h4>
            <ul>
              <li><strong>B:</strong> parents { }, descendants {A, J, M} ⇒ B ⊥ E.</li>
              <li><strong>E:</strong> E ⊥ B.</li>
              <li><strong>A:</strong> parents {B, E}, descendants {J, M}, baaki non-descendants: koi nahi ⇒ koi statement nahi.</li>
              <li><strong>J:</strong> parents {A}, descendants { } ⇒ J ⊥ {B, E, M} | A.</li>
              <li><strong>M:</strong> M ⊥ {B, E, J} | A.</li>
            </ul>
            <p>Yahi statements factorisation P(B) P(E) P(A | B, E) P(J | A) P(M | A) ke peechhe the.</p>
          </div>
          <div class="mini-card">
            <h4>✍️ Q.64 diamond pe (U → V, U → W, V → Z, W → Z)</h4>
            <ul>
              <li><strong>V:</strong> parents {U}, descendants {Z}, non-desc. {W} ⇒ V ⊥ W | U.</li>
              <li><strong>W:</strong> W ⊥ V | U.</li>
              <li><strong>Z:</strong> parents {V, W}, non-desc. {U} ⇒ Z ⊥ U | {V, W}.</li>
              <li><strong>U:</strong> root, saare baaki nodes descendants hain ⇒ koi statement nahi.</li>
            </ul>
          </div>
        </div>

        <div class="mini-card" style="margin-bottom:12px;">
          <h4>🏆 GATE DA 2024 Q.24 ka preview (poora solution Section 3.7 mein)</h4>
          <p>Factorisation P(U) P(V) P(W | U, V) P(X | W) P(Y | W) ⇒ graph U → W ← V, W → X, W → Y (Section 3.3 ka diagram). Local Markov se:<br/>
          • X: parents {W}, non-descendants {U, V, Y} ⇒ <strong>X ⊥ {U, V, Y} | W</strong>. Isse option (B) "X ⊥ U | W" aur option (D) "Y ⊥ X | W" dono TRUE.<br/>
          • Y: parents {W} ⇒ <strong>Y ⊥ {U, V, X} | W</strong>. Isse option (A) "Y ⊥ V | W" TRUE.<br/>
          • Option (C) "U ⊥ V | W": U ke liye local Markov sirf <strong>U ⊥ V</strong> (bina condition) deta hai, kyunki W, U ka descendant hai. "Given W" ke baare mein local Markov chup hai. Iske liye collider rule chahiye (Section 3.7): answer FALSE.</p>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>⚠️ Common mistakes</h4>
            <ul>
              <li>"Given parents, node <em>har kisi</em> se independent" galat hai: descendants se nahi (aur children ke doosre parents se bhi nahi; Section 3.6).</li>
              <li>Local Markov <strong>saari</strong> independencies nahi deta; sirf ek basic set. Baaki (jaise "C ⊥ G | {D, E}") D-separation (Section 3.7) se milti hain.</li>
              <li>Root node ke liye condition empty hai: statement unconditional independence hai (A ⊥ {B, E}).</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>🎯 Takeaway</h4>
            <p>Har node ke liye: parents likho, descendants likho, baaki bache nodes = non-descendants. Statement: <strong>X ⊥ (non-descendants) | parents</strong>. Isi property se factorisation ∏ P(Xᵢ | Parents(Xᵢ)) aata hai.</p>
          </div>
        </div>
      `,
      trap: `Local Markov mein condition <strong>sirf parents</strong> pe hai, aur independence <strong>sirf non-descendants</strong> se. Agar option mein node ka koi descendant (ya collider) "given" ho, toh local Markov se seedha answer mat do, D-separation lagao.`
    },
    {
      title: '3.6 Conditional Independence & the Markov Blanket (Lecture 8)',
      lec: 'Lecture 8',
      beginner: `<strong>🌱 Zero-to-Hero (Kyun chahiye?):</strong> Local Markov ne kaha "parents pata hon toh node non-descendants se independent hai", par descendants ka kya? Ab sawaal: <strong>sabse chhota set</strong> kaunsa hai jo pata ho toh X baaki <em>poore network</em> se (descendants samet) independent ho jaaye? Is set ko <strong>Markov blanket</strong> kehte hain: X ke charon taraf ek "kambal" jo use baaki duniya se shield kar deta hai. Yeh sampling-based inference (Gibbs sampling, Module 6) mein seedha use hota hai.`,
      hinglish: `<strong>MB(X) = Parents(X) ∪ Children(X) ∪ Co-parents</strong>, jahan <strong>co-parents</strong> = X ke children ke <em>doosre</em> parents. Theorem: <span class="formula-pill">X ⊥ (baaki saare nodes) | MB(X)</span>. Yaad rakhne ka tareeka: Ma-Baap + Bachche + Bachchon ke doosre Ma-Baap (Samdhi). Siblings, grandparents, grandchildren MB mein <strong>nahi</strong> aate.`,
      html: `
        <div class="diagram-box">
          <svg viewBox="0 0 660 310" width="660" xmlns="http://www.w3.org/2000/svg"><defs><marker id="m3gm" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#334155"/></marker></defs><rect x="1" y="1" width="658" height="308" rx="10" fill="#ffffff" stroke="#e2e8f0"/><rect x="180" y="72" width="345" height="205" rx="16" fill="#ecfdf5" stroke="#059669" stroke-width="2" stroke-dasharray="6"/><line x1="127.0" y1="53.5" x2="212.1" y2="96.1" stroke="#334155" stroke-width="2" marker-end="url(#m3gm)"/><line x1="244.4" y1="117.4" x2="289.9" y2="156.9" stroke="#334155" stroke-width="2" marker-end="url(#m3gm)"/><line x1="365.6" y1="117.4" x2="320.1" y2="156.9" stroke="#334155" stroke-width="2" marker-end="url(#m3gm)"/><line x1="399.0" y1="105.0" x2="550.0" y2="105.0" stroke="#334155" stroke-width="2" marker-end="url(#m3gm)"/><line x1="291.1" y1="183.0" x2="244.6" y2="226.4" stroke="#334155" stroke-width="2" marker-end="url(#m3gm)"/><line x1="318.9" y1="183.0" x2="365.4" y2="226.4" stroke="#334155" stroke-width="2" marker-end="url(#m3gm)"/><line x1="464.4" y1="180.9" x2="396.4" y2="228.5" stroke="#334155" stroke-width="2" marker-end="url(#m3gm)"/><line x1="211.0" y1="240.0" x2="120.0" y2="240.0" stroke="#334155" stroke-width="2" marker-end="url(#m3gm)"/><circle cx="110" cy="45" r="19" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/><text x="110" y="50" text-anchor="middle" font-weight="800" font-size="11" fill="#64748b">GP</text><text x="85" y="49" text-anchor="end" font-size="11" fill="#475569">grandparent</text><circle cx="230" cy="105" r="19" fill="#0d9488" stroke="#115e59" stroke-width="2"/><text x="230" y="110" text-anchor="middle" font-weight="800" font-size="11" fill="#ffffff">P1</text><circle cx="380" cy="105" r="19" fill="#0d9488" stroke="#115e59" stroke-width="2"/><text x="380" y="110" text-anchor="middle" font-weight="800" font-size="11" fill="#ffffff">P2</text><circle cx="570" cy="105" r="19" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/><text x="570" y="110" text-anchor="middle" font-weight="800" font-size="11" fill="#64748b">S</text><text x="570" y="138" text-anchor="middle" font-size="11" fill="#475569">sibling</text><circle cx="305" cy="170" r="19" fill="#4f46e5" stroke="#3730a3" stroke-width="2"/><text x="305" y="175" text-anchor="middle" font-weight="800" font-size="11" fill="#ffffff">X</text><circle cx="230" cy="240" r="19" fill="#0d9488" stroke="#115e59" stroke-width="2"/><text x="230" y="245" text-anchor="middle" font-weight="800" font-size="11" fill="#ffffff">C1</text><circle cx="380" cy="240" r="19" fill="#0d9488" stroke="#115e59" stroke-width="2"/><text x="380" y="245" text-anchor="middle" font-weight="800" font-size="11" fill="#ffffff">C2</text><circle cx="480" cy="170" r="19" fill="#d97706" stroke="#92400e" stroke-width="2"/><text x="480" y="175" text-anchor="middle" font-weight="800" font-size="11" fill="#ffffff">CP</text><text x="505" y="174" text-anchor="start" font-size="11" fill="#475569">co-parent</text><circle cx="100" cy="240" r="19" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/><text x="100" y="245" text-anchor="middle" font-weight="800" font-size="11" fill="#64748b">GC</text><text x="100" y="273" text-anchor="middle" font-size="11" fill="#475569">grandchild</text><text x="352" y="296" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">Green dashed box = MB(X): parents P1, P2 + children C1, C2 + co-parent CP</text></svg>
          <div class="diagram-caption">General picture: GP (grandparent), S (sibling: P2 ka doosra child), GC (grandchild) MB ke bahar hain. CP (co-parent) andar hai kyunki woh X ke child C2 ka doosra parent hai.</div>
        </div>

        <h4 style="margin:16px 0 6px;">🧠 Har hissa kyun chahiye?</h4>
        <div class="grid-2">
          <div class="mini-card">
            <h4>1. Parents</h4>
            <p>Upar se aane wala saara asar (ancestors, unke doosre branches) parents ke through hi X tak aata hai. Parents pata ⇒ upar wali duniya cut. (Yahi local Markov tha.)</p>
          </div>
          <div class="mini-card">
            <h4>2. Children</h4>
            <p>X ke effects X ke baare mein batate hain (diagnostic reasoning). Children pata hon toh grandchildren aur aage ke nodes X ke baare mein kuch naya nahi batate, kyunki unka X se link children ke through hi hai.</p>
          </div>
        </div>
        <div class="walkthrough-card">
          <h4>3. Co-parents: sabse tricky hissa (explaining away yaad karo)</h4>
          <div class="walkthrough-step">Children ko MB mein daala, yaani child <strong>observed</strong> maan liya. Lekin har child ek collider hai: X → Child ← CoParent.</div>
          <div class="walkthrough-step">Section 3.4 mein dekha: common effect observed ho toh uske do causes <strong>dependent</strong> ho jaate hain. Burglary: B → A ← E. A diya ho toh E jaanne se B ka belief badla (0.598 → 0.260).</div>
          <div class="walkthrough-step">Toh children observe karne se X aur co-parent ke beech naya rasta khul gaya. Use band karne ka ek hi tareeka: co-parent ko bhi observe kar lo, yaani MB mein daal do. Isliye <strong>MB(B) = {A, E}</strong> hai, sirf {A} nahi.</div>
          <div class="walkthrough-step"><strong>Check:</strong> B ⊥ {J, M} | {A, E} ✓ (J, M ka B se link sirf A ke through hai, aur A observed hai).</div>
        </div>

        <h4 style="margin:16px 0 6px;">✍️ Worked: graph G ke har node ka Markov blanket</h4>
        <div class="grid-2">
          <div class="diagram-box">
            <svg viewBox="0 0 580 330" width="580" xmlns="http://www.w3.org/2000/svg"><defs><marker id="m3g2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#334155"/></marker></defs><rect x="1" y="1" width="578" height="328" rx="10" fill="#ffffff" stroke="#e2e8f0"/><line x1="144.8" y1="66.9" x2="214.4" y2="122.5" stroke="#334155" stroke-width="2" marker-end="url(#m3g2)"/><line x1="315.2" y1="66.9" x2="245.6" y2="122.5" stroke="#334155" stroke-width="2" marker-end="url(#m3g2)"/><line x1="230.0" y1="154.0" x2="230.0" y2="195.0" stroke="#334155" stroke-width="2" marker-end="url(#m3g2)"/><line x1="344.8" y1="66.9" x2="414.4" y2="122.5" stroke="#334155" stroke-width="2" marker-end="url(#m3g2)"/><line x1="245.6" y1="225.9" x2="313.6" y2="273.5" stroke="#334155" stroke-width="2" marker-end="url(#m3g2)"/><line x1="419.5" y1="150.8" x2="341.1" y2="268.4" stroke="#334155" stroke-width="2" marker-end="url(#m3g2)"/><line x1="349.0" y1="285.0" x2="470.0" y2="285.0" stroke="#334155" stroke-width="2" marker-end="url(#m3g2)"/><circle cx="130" cy="55" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="130" y="60" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">A</text><circle cx="330" cy="55" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="330" y="60" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">B</text><circle cx="230" cy="135" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="230" y="140" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">C</text><circle cx="430" cy="135" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="430" y="140" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">E</text><circle cx="230" cy="215" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="230" y="220" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">D</text><circle cx="330" cy="285" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="330" y="290" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">F</text><circle cx="490" cy="285" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="490" y="290" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">G</text></svg>
            <div class="diagram-caption">Graph G (Section 3.5 wala): A → C, B → C, C → D, B → E, D → F, E → F, F → G</div>
          </div>
          <div class="table-wrap"><table>
            <thead><tr><th>Node</th><th>Parents</th><th>Children</th><th>Co-parents</th><th>MB</th></tr></thead>
            <tbody>
              <tr><td><strong>A</strong></td><td>{ }</td><td>{C}</td><td>C ke doosre parent: B</td><td><strong>{B, C}</strong></td></tr>
              <tr><td><strong>B</strong></td><td>{ }</td><td>{C, E}</td><td>C ka: A; E ka: koi nahi</td><td><strong>{A, C, E}</strong></td></tr>
              <tr><td><strong>C</strong></td><td>{A, B}</td><td>{D}</td><td>D ka koi doosra parent nahi</td><td><strong>{A, B, D}</strong></td></tr>
              <tr><td><strong>D</strong></td><td>{C}</td><td>{F}</td><td>F ka: E</td><td><strong>{C, E, F}</strong></td></tr>
              <tr><td><strong>E</strong></td><td>{B}</td><td>{F}</td><td>F ka: D</td><td><strong>{B, D, F}</strong></td></tr>
              <tr><td><strong>F</strong></td><td>{D, E}</td><td>{G}</td><td>G ka koi nahi</td><td><strong>{D, E, G}</strong></td></tr>
              <tr><td><strong>G</strong></td><td>{F}</td><td>{ }</td><td>—</td><td><strong>{F}</strong></td></tr>
            </tbody>
          </table></div>
        </div>
        <div class="diagram-box">
          <svg viewBox="0 0 680 306" width="680" xmlns="http://www.w3.org/2000/svg"><defs><marker id="m3mb" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#334155"/></marker></defs><rect x="1" y="1" width="678" height="304" rx="10" fill="#ffffff" stroke="#e2e8f0"/><rect x="8" y="8" width="326" height="290" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><rect x="346" y="8" width="326" height="290" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><line x1="82.0" y1="77.0" x2="117.3" y2="112.3" stroke="#334155" stroke-width="2" marker-end="url(#m3mb)"/><line x1="178.0" y1="77.0" x2="142.7" y2="112.3" stroke="#334155" stroke-width="2" marker-end="url(#m3mb)"/><line x1="130.0" y1="142.0" x2="130.0" y2="167.0" stroke="#334155" stroke-width="2" marker-end="url(#m3mb)"/><line x1="202.0" y1="77.0" x2="237.3" y2="112.3" stroke="#334155" stroke-width="2" marker-end="url(#m3mb)"/><line x1="142.0" y1="197.0" x2="177.3" y2="232.3" stroke="#334155" stroke-width="2" marker-end="url(#m3mb)"/><line x1="242.4" y1="140.2" x2="198.0" y2="228.9" stroke="#334155" stroke-width="2" marker-end="url(#m3mb)"/><line x1="207.0" y1="245.0" x2="272.0" y2="245.0" stroke="#334155" stroke-width="2" marker-end="url(#m3mb)"/><circle cx="70" cy="65" r="17" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/><text x="70" y="70" text-anchor="middle" font-weight="800" font-size="13" fill="#64748b">A</text><circle cx="190" cy="65" r="17" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/><text x="190" y="70" text-anchor="middle" font-weight="800" font-size="13" fill="#64748b">B</text><circle cx="130" cy="125" r="17" fill="#0d9488" stroke="#115e59" stroke-width="2"/><text x="130" y="130" text-anchor="middle" font-weight="800" font-size="13" fill="#ffffff">C</text><circle cx="250" cy="125" r="17" fill="#d97706" stroke="#92400e" stroke-width="2"/><text x="250" y="130" text-anchor="middle" font-weight="800" font-size="13" fill="#ffffff">E</text><circle cx="130" cy="185" r="17" fill="#4f46e5" stroke="#3730a3" stroke-width="2"/><text x="130" y="190" text-anchor="middle" font-weight="800" font-size="13" fill="#ffffff">D</text><circle cx="190" cy="245" r="17" fill="#0d9488" stroke="#115e59" stroke-width="2"/><text x="190" y="250" text-anchor="middle" font-weight="800" font-size="13" fill="#ffffff">F</text><circle cx="290" cy="245" r="17" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/><text x="290" y="250" text-anchor="middle" font-weight="800" font-size="13" fill="#64748b">G</text><line x1="420.0" y1="77.0" x2="455.3" y2="112.3" stroke="#334155" stroke-width="2" marker-end="url(#m3mb)"/><line x1="516.0" y1="77.0" x2="480.7" y2="112.3" stroke="#334155" stroke-width="2" marker-end="url(#m3mb)"/><line x1="468.0" y1="142.0" x2="468.0" y2="167.0" stroke="#334155" stroke-width="2" marker-end="url(#m3mb)"/><line x1="540.0" y1="77.0" x2="575.3" y2="112.3" stroke="#334155" stroke-width="2" marker-end="url(#m3mb)"/><line x1="480.0" y1="197.0" x2="515.3" y2="232.3" stroke="#334155" stroke-width="2" marker-end="url(#m3mb)"/><line x1="580.4" y1="140.2" x2="536.0" y2="228.9" stroke="#334155" stroke-width="2" marker-end="url(#m3mb)"/><line x1="545.0" y1="245.0" x2="610.0" y2="245.0" stroke="#334155" stroke-width="2" marker-end="url(#m3mb)"/><circle cx="408" cy="65" r="17" fill="#d97706" stroke="#92400e" stroke-width="2"/><text x="408" y="70" text-anchor="middle" font-weight="800" font-size="13" fill="#ffffff">A</text><circle cx="528" cy="65" r="17" fill="#4f46e5" stroke="#3730a3" stroke-width="2"/><text x="528" y="70" text-anchor="middle" font-weight="800" font-size="13" fill="#ffffff">B</text><circle cx="468" cy="125" r="17" fill="#0d9488" stroke="#115e59" stroke-width="2"/><text x="468" y="130" text-anchor="middle" font-weight="800" font-size="13" fill="#ffffff">C</text><circle cx="588" cy="125" r="17" fill="#0d9488" stroke="#115e59" stroke-width="2"/><text x="588" y="130" text-anchor="middle" font-weight="800" font-size="13" fill="#ffffff">E</text><circle cx="468" cy="185" r="17" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/><text x="468" y="190" text-anchor="middle" font-weight="800" font-size="13" fill="#64748b">D</text><circle cx="528" cy="245" r="17" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/><text x="528" y="250" text-anchor="middle" font-weight="800" font-size="13" fill="#64748b">F</text><circle cx="628" cy="245" r="17" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/><text x="628" y="250" text-anchor="middle" font-weight="800" font-size="13" fill="#64748b">G</text><text x="171" y="285" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">MB(D) = {C, F, E}</text><text x="509" y="285" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">MB(B) = {C, E, A}</text></svg>
          <div class="diagram-caption">Indigo = target node, teal = parents/children, amber = co-parent, grey = MB ke bahar.</div>
        </div>
        <div class="walkthrough-card">
          <h4>🔍 MB(D) = {C, E, F} slowly, aur bahar wale nodes kyun bahar hain</h4>
          <div class="walkthrough-step"><strong>Andar:</strong> parent C, child F, aur F ka doosra parent E (co-parent).</div>
          <div class="walkthrough-step"><strong>A bahar kyun?</strong> A ka D tak rasta A → C → D. C observed ⇒ yeh rasta band.</div>
          <div class="walkthrough-step"><strong>B bahar kyun?</strong> B → C → D (C pe band) aur B → E → F ← D (E observed, wahan band).</div>
          <div class="walkthrough-step"><strong>G bahar kyun?</strong> D → F → G, F observed ⇒ band.</div>
          <div class="walkthrough-step"><strong>E andar kyun zaroori?</strong> D → F ← E: F observed hai (MB mein) aur F ek collider hai ⇒ yeh rasta F observe karne se <em>khul</em> gaya. E ko observe karke hi band hota hai.</div>
          <div class="walkthrough-step"><strong>Symmetry check:</strong> Y ∈ MB(X) ⇔ X ∈ MB(Y). D ∈ MB(E) aur E ∈ MB(D) ✓; A ∈ MB(B) aur B ∈ MB(A) ✓. Exam mein apna answer isse cross-check karo.</div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>✍️ Burglary network ke MBs</h4>
            <ul>
              <li>MB(B) = child A + co-parent E = <strong>{A, E}</strong></li>
              <li>MB(E) = <strong>{A, B}</strong></li>
              <li>MB(A) = parents B, E + children J, M (J, M ka koi doosra parent nahi) = <strong>{B, E, J, M}</strong></li>
              <li>MB(J) = <strong>{A}</strong>, MB(M) = <strong>{A}</strong></li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>Local Markov vs Markov Blanket</h4>
            <div class="table-wrap"><table>
              <thead><tr><th></th><th>Local Markov</th><th>Markov Blanket</th></tr></thead>
              <tbody>
                <tr><td>Condition</td><td>Sirf parents</td><td>Parents + children + co-parents</td></tr>
                <tr><td>Independent kisse?</td><td>Non-descendants se</td><td>Baaki <strong>saare</strong> nodes se</td></tr>
              </tbody>
            </table></div>
          </div>
        </div>

        <h4 style="margin:16px 0 6px;">📝 Practice (answers ke saath)</h4>
        <div class="grid-2">
          <div class="mini-card">
            <h4>P1. Edges A → X, B → X, X → Y, X → Z, C → Z, Y → W. MB(X)?</h4>
            <p>Parents {A, B}, children {Y, Z}, co-parents: Z ka doosra parent C; Y ka koi nahi. <strong>MB(X) = {A, B, Y, Z, C}</strong>. W grandchild hai, bahar.</p>
          </div>
          <div class="mini-card">
            <h4>P2. Q.24 graph (U → W ← V, W → X, W → Y)</h4>
            <p>MB(W) = parents {U, V} + children {X, Y} = <strong>{U, V, X, Y}</strong>.<br/>
            MB(U) = child W + co-parent V = <strong>{W, V}</strong>.<br/>
            MB(X) = <strong>{W}</strong>.</p>
          </div>
          <div class="mini-card">
            <h4>P3. Q.64 diamond (U → V, U → W, V → Z, W → Z)</h4>
            <p>MB(V) = parent U + child Z + co-parent W = <strong>{U, Z, W}</strong>.<br/>
            MB(U) = children V, W (unke doosre parents nahi) = <strong>{V, W}</strong>.<br/>
            MB(Z) = <strong>{V, W}</strong>.</p>
          </div>
          <div class="mini-card">
            <h4>P4. P(A, B, C, D) = P(A) P(B | A) P(C | A) P(D | B, C). MB(A)?</h4>
            <p>Graph: A → B, A → C, B → D, C → D. A ke children {B, C}; B ka doosra parent koi nahi, C ka bhi nahi. <strong>MB(A) = {B, C}</strong>. (D, A ka grandchild hai.)</p>
          </div>
        </div>
        <div class="grid-2">
          <div class="mini-card">
            <h4>⚠️ Common mistakes</h4>
            <ul>
              <li>Co-parents bhool jaana (sabse common galti).</li>
              <li><strong>Siblings</strong> (parent ke doosre children) ko MB mein daal dena. Co-parent = <em>child</em> ka doosra parent, <em>parent</em> ka doosra child nahi.</li>
              <li>Grandparents ya grandchildren daal dena.</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>🎯 Takeaway</h4>
            <p>MB(X) = parents + children + children ke doosre parents. MB pata ho toh X baaki poore network se independent. Co-parents isliye kyunki observed child ek collider hai jo X aur co-parent ko jod deta hai.</p>
          </div>
        </div>
      `,
      trap: `Markov blanket question mein options aksar ek "almost right" answer dete hain jismein co-parent missing hota hai, ya grandchild extra hota hai. Formula se ek-ek karke likho: parents, children, phir har child ke doosre parents.`
    },
    {
      title: '3.7 D-Separation: Chain, Fork, Collider, the Full Recipe & Many Worked Examples (Lectures 9–10)',
      lec: 'Lectures 9–10',
      beginner: `<strong>🌱 Zero-to-Hero (D-separation ko paani ke pipe ki tarah samjho):</strong> Graph mein do nodes X aur Y ke beech information paani ki tarah pipes (paths) se behti hai. Agar koi bhi pipe <strong>khula (ACTIVE)</strong> hai, toh X ke baare mein jaanne se Y ka belief badal sakta hai (dependent). Agar <strong>saare</strong> pipes <strong>band (BLOCKED)</strong> hain, toh X aur Y independent hain. Har pipe pe "valves" hain (beech ke nodes). Chain aur fork wale valves normal hain: node observe kiya toh valve band. Collider wala valve ulta hai: normally band, aur node (ya uska koi descendant) observe kiya toh khul jaata hai. Local Markov aur Markov blanket sirf kuch fixed statements dete the; D-separation <strong>kisi bhi</strong> "X ⊥ Y | Z?" ka jawab sirf graph dekhkar deta hai.`,
      hinglish: `<strong>Recipe ek line mein:</strong> X se Y tak saare paths likho (arrows ki direction ignore karke). Har path ke har triple (3 consecutive nodes) ko judge karo: chain/fork mein beech wala node observed ⇒ BLOCKED; collider mein beech wala node aur uske saare descendants unobserved ⇒ BLOCKED. Path mein ek bhi triple BLOCKED ⇒ path BLOCKED. Saare paths BLOCKED ⇒ <strong>X ⊥ Y | Z TRUE</strong>; ek bhi path ACTIVE ⇒ <strong>FALSE</strong>.`,
      html: `
        <div class="walkthrough-card">
          <h4>📘 Vocabulary</h4>
          <div class="walkthrough-step"><strong>Z (evidence / observed set):</strong> jin nodes ki value pata hai ("given" wale). Question <code>X ⊥ Y | Z</code> ka matlab: Z pata ho toh kya X aur Y independent hain?</div>
          <div class="walkthrough-step"><strong>Path (trail):</strong> X se Y tak edges ka sequence, <strong>arrows ki direction ignore karke</strong>, koi node repeat nahi. Example (graph G mein): A – C – B – E ek path hai, bhale hi arrows A → C ← B → E hain.</div>
          <div class="walkthrough-step"><strong>Triple:</strong> path ke teen consecutive nodes, jaise (A, C, B). Beech wala node (C) decide karta hai ki triple ACTIVE hai ya BLOCKED. Triple ki shape arrows ki direction se tay hoti hai: chain, fork ya collider.</div>
          <div class="walkthrough-step"><strong>Active path:</strong> jiske <em>saare</em> triples active hain (information beh sakti hai). <strong>Blocked path:</strong> jiska kam se kam ek triple blocked hai.</div>
        </div>

        <div class="diagram-box">
          <svg viewBox="0 0 680 238" width="680" xmlns="http://www.w3.org/2000/svg"><defs><marker id="m3tr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#334155"/></marker></defs><rect x="1" y="1" width="678" height="236" rx="10" fill="#ffffff" stroke="#e2e8f0"/><rect x="8" y="30" width="214" height="200" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><rect x="233" y="30" width="214" height="200" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><rect x="458" y="30" width="214" height="200" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.5"/><line x1="65.0" y1="95.0" x2="100.0" y2="95.0" stroke="#334155" stroke-width="2" marker-end="url(#m3tr)"/><line x1="135.0" y1="95.0" x2="170.0" y2="95.0" stroke="#334155" stroke-width="2" marker-end="url(#m3tr)"/><circle cx="48" cy="95" r="17" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="48" y="100" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">A</text><circle cx="118" cy="95" r="17" fill="#334155" stroke="#0f172a" stroke-width="2"/><text x="118" y="100" text-anchor="middle" font-weight="800" font-size="13" fill="#ffffff">B</text><circle cx="188" cy="95" r="17" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="188" y="100" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">C</text><text x="115" y="52" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0f172a">1. Chain: A → B → C</text><text x="115" y="190" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">B unobserved → ACTIVE</text><text x="115" y="210" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">B observed → BLOCKED</text><line x1="330.5" y1="86.5" x2="291.2" y2="122.8" stroke="#334155" stroke-width="2" marker-end="url(#m3tr)"/><line x1="355.5" y1="86.5" x2="394.8" y2="122.8" stroke="#334155" stroke-width="2" marker-end="url(#m3tr)"/><circle cx="343" cy="75" r="17" fill="#334155" stroke="#0f172a" stroke-width="2"/><text x="343" y="80" text-anchor="middle" font-weight="800" font-size="13" fill="#ffffff">B</text><circle cx="278" cy="135" r="17" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="278" y="140" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">A</text><circle cx="408" cy="135" r="17" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="408" y="140" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">C</text><text x="340" y="52" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0f172a">2. Fork: A ← B → C</text><text x="340" y="190" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">B unobserved → ACTIVE</text><text x="340" y="210" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">B observed → BLOCKED</text><line x1="515.5" y1="86.5" x2="554.8" y2="122.8" stroke="#334155" stroke-width="2" marker-end="url(#m3tr)"/><line x1="620.5" y1="86.5" x2="581.2" y2="122.8" stroke="#334155" stroke-width="2" marker-end="url(#m3tr)"/><circle cx="503" cy="75" r="17" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="503" y="80" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">A</text><circle cx="633" cy="75" r="17" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="633" y="80" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">C</text><circle cx="568" cy="135" r="17" fill="#334155" stroke="#0f172a" stroke-width="2"/><text x="568" y="140" text-anchor="middle" font-weight="800" font-size="13" fill="#ffffff">B</text><text x="565" y="52" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0f172a">3. Collider: A → B ← C</text><text x="565" y="190" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">B (+desc.) unobserved → BLOCKED</text><text x="565" y="210" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">B ya desc. observed → ACTIVE</text><text x="340" y="20" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">Teen basic triples (B ko shaded dikhaya hai = jab B observed ho)</text></svg>
          <div class="diagram-caption">Chain aur fork: observe karo toh BAND. Collider: observe karo (ya uska descendant) toh KHULA.</div>
        </div>

        <h4 style="margin:16px 0 6px;">1️⃣ Chain: A → B → C (cause → beech wala → effect)</h4>
        <div class="grid-2">
          <div class="mini-card">
            <h4>Story + kyun</h4>
            <p>Burglary → Alarm → JohnCalls. Chor aaya ⇒ alarm ka chance badha ⇒ John ke call ka chance badha. Information beh rahi hai.<br/>
            Lekin agar alarm ka status <strong>pata</strong> hai, toh John ko chor se koi matlab nahi: John ki CPT sirf A ko dekhti hai. Beech wala node observe karte hi upar-neeche ka connection kat jaata hai.</p>
          </div>
          <div class="mini-card">
            <h4>Numbers (Burglary CPTs)</h4>
            <p><strong>A unobserved:</strong> P(J=1) = 0.179, P(J=1 | B=1) = 0.8235 ⇒ B ne J badla ⇒ <strong>ACTIVE</strong>.<br/>
            <strong>A = 1 observed:</strong> P(J=1 | A=1, B=1) = 0.9 aur P(J=1 | A=1, B=0) = 0.9 ⇒ B ka koi asar nahi ⇒ <strong>BLOCKED</strong>.</p>
          </div>
        </div>

        <h4 style="margin:16px 0 6px;">2️⃣ Fork: A ← B → C (common cause)</h4>
        <div class="grid-2">
          <div class="mini-card">
            <h4>Story + kyun</h4>
            <p>Toothache ← Cavity → Catch. Dard hai ⇒ shayad cavity hai ⇒ probe atakne ka chance badha. Dono effects ek common cause ke through jude hain.<br/>
            Lekin cavity ka status <strong>pata</strong> ho, toh dard aur probe dono ka "source" pata hai; ab dard ke baare mein jaanne se probe ke baare mein kuch naya nahi milta.</p>
          </div>
          <div class="mini-card">
            <h4>Numbers (Section 3.2 table)</h4>
            <p><strong>C unobserved:</strong> P(T=1) = 0.2, P(T=1 | K=1) = 0.365 ⇒ <strong>ACTIVE</strong>.<br/>
            <strong>C = 1 observed:</strong> P(T=1 | C=1, K=1) = 0.108 / (0.108 + 0.072) = 0.6 = P(T=1 | C=1) ⇒ <strong>BLOCKED</strong>.</p>
          </div>
        </div>

        <h4 style="margin:16px 0 6px;">3️⃣ Collider (v-structure): A → B ← C (common effect), ulta valve</h4>
        <div class="grid-2">
          <div class="mini-card">
            <h4>Story + kyun</h4>
            <p>Burglary → Alarm ← Earthquake. Chor aur bhookamp ka aapas mein koi lena-dena nahi: alarm ka kuch pata na ho toh path <strong>BLOCKED</strong>.<br/>
            Alarm baja (observed) ⇒ "kisi ek ne toh bajaya hoga". Ab bhookamp ka pata chala ⇒ chor ki zaroorat kam (explaining away). Common effect observe karne se causes jud gaye ⇒ <strong>ACTIVE</strong>.</p>
          </div>
          <div class="mini-card">
            <h4>Numbers</h4>
            <p><strong>A unobserved:</strong> P(B=1 | E=1) = 0.1 = P(B=1) ⇒ BLOCKED.<br/>
            <strong>A = 1 observed:</strong> P(B=1 | A=1) = 0.598 lekin P(B=1 | A=1, E=1) = 0.260 ⇒ ACTIVE.<br/>
            <strong>Coin version:</strong> U, V do fair coins (1 = heads), W = 1 agar kam se kam ek heads. P(U=1 | W=1) = 2/3 (teen bachi duniya (1,0), (0,1), (1,1) mein se do mein U=1). Par P(U=1 | W=1, V=0) = <strong>1</strong>. W pata hone ke baad V ne U ka belief badal diya.</p>
          </div>
        </div>

        <h4 style="margin:16px 0 6px;">4️⃣ Descendant-of-collider rule</h4>
        <div class="grid-2">
          <div class="diagram-box">
            <svg viewBox="0 0 380 235" width="380" xmlns="http://www.w3.org/2000/svg"><defs><marker id="m3ds" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#334155"/></marker></defs><rect x="1" y="1" width="378" height="233" rx="10" fill="#ffffff" stroke="#e2e8f0"/><line x1="105.0" y1="61.7" x2="164.2" y2="107.7" stroke="#334155" stroke-width="2" marker-end="url(#m3ds)"/><line x1="255.0" y1="61.7" x2="195.8" y2="107.7" stroke="#334155" stroke-width="2" marker-end="url(#m3ds)"/><line x1="180.0" y1="139.0" x2="180.0" y2="175.0" stroke="#334155" stroke-width="2" marker-end="url(#m3ds)"/><circle cx="90" cy="50" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="90" y="55" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">B</text><text x="90" y="24" text-anchor="middle" font-size="11" fill="#475569">Burglary</text><circle cx="270" cy="50" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="270" y="55" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">E</text><text x="270" y="24" text-anchor="middle" font-size="11" fill="#475569">Earthquake</text><circle cx="180" cy="120" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="180" y="125" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">A</text><text x="205" y="124" text-anchor="start" font-size="11" fill="#475569">Alarm</text><circle cx="180" cy="195" r="19" fill="#334155" stroke="#0f172a" stroke-width="2"/><text x="180" y="200" text-anchor="middle" font-weight="800" font-size="13" fill="#ffffff">J</text><text x="205" y="199" text-anchor="start" font-size="11" fill="#475569">JohnCalls (observed)</text></svg>
            <div class="diagram-caption">Collider A khud observed nahi, par uska descendant J observed hai ⇒ B – A – E triple ACTIVE.</div>
          </div>
          <div class="mini-card">
            <h4>Kyun?</h4>
            <p>John ka call alarm ka "noisy copy" hai: J = 1 pata chalne se A = 1 hone ka belief badh jaata hai, yaani A <em>aadha-observed</em> ho gaya. Itna kaafi hai explaining away ke liye.<br/>
            <strong>Numbers:</strong> P(B=1 | J=1) = 0.459, lekin P(B=1 | J=1, E=1) = P(J=1 | B=1, E=1) P(B=1) / P(J=1 | E=1) = (0.8575 × 0.1) / 0.36025 = <strong>0.238</strong>. E ne B badla ⇒ ACTIVE.<br/>
            (Yahan P(J=1 | B=1, E=1) = 0.9 × 0.95 + 0.05 × 0.05 = 0.8575 aur P(J=1 | E=1) = 0.9 × 0.365 + 0.05 × 0.635 = 0.36025.)</p>
          </div>
        </div>

        <div class="table-wrap"><table>
          <thead><tr><th>Triple (beech wala node M)</th><th>M unobserved (aur collider ke case mein koi descendant bhi observed nahi)</th><th>M observed (collider: M ya uska koi descendant observed)</th></tr></thead>
          <tbody>
            <tr><td>Chain X → M → Y (ya X ← M ← Y)</td><td class="t-false">ACTIVE</td><td class="t-true">BLOCKED</td></tr>
            <tr><td>Fork X ← M → Y</td><td class="t-false">ACTIVE</td><td class="t-true">BLOCKED</td></tr>
            <tr><td>Collider X → M ← Y</td><td class="t-true">BLOCKED</td><td class="t-false">ACTIVE</td></tr>
          </tbody>
        </table></div>
        <p>Pehchaanne ka tareeka: beech wale node M pe <strong>dono arrows andar aa rahe hain</strong> (→ M ←) toh collider; warna chain ya fork (dono ka rule same hai).</p>

        <div class="grid-2">
          <div class="mini-card">
            <h4>📜 Formal definition</h4>
            <p>X aur Y, Z ke dwara <strong>d-separated</strong> hain agar X aur Y ke beech ka <strong>har</strong> path Z diye hone par blocked hai.</p>
            <p><strong>Theorem:</strong> d-separated ⇒ <code>X ⊥ Y | Z</code> har us distribution mein jo is graph ke factorisation se banti hai (CPTs kuch bhi hon).</p>
          </div>
          <div class="mini-card">
            <h4>⚖️ Agar d-separated NAHI hain?</h4>
            <p>Toh graph independence ki <strong>guarantee nahi</strong> deta: kuch CPTs ke liye dependence hogi (jaise coin example). Kabhi-kabhi special numbers se accidental independence ho sakti hai, isliye exact bhasha "independence implied nahi hai". GATE options mein "X conditionally independent of Y given Z" ko is case mein <strong>FALSE</strong> maano.</p>
          </div>
        </div>

        <div class="walkthrough-card">
          <h4>📖 Full recipe: koi bhi "X ⊥ Y | Z ?" solve karo</h4>
          <div class="walkthrough-step"><strong>Step 0:</strong> Graph draw karo (factorisation diya ho toh pehle DAG banao). Z ke nodes ko shade karo. Har collider ke descendants dekh lo.</div>
          <div class="walkthrough-step"><strong>Step 1:</strong> X se Y tak <strong>saare simple paths</strong> likho, arrows ignore karke, koi node repeat nahi.</div>
          <div class="walkthrough-step"><strong>Step 2:</strong> Har path ke har triple (P, M, Q) ke liye: arrows dekho → chain / fork / collider. Chain ya fork: M ∈ Z ⇒ BLOCKED. Collider: M ∉ Z <em>aur</em> M ka koi descendant ∉ Z ⇒ BLOCKED. Baaki case ACTIVE.</div>
          <div class="walkthrough-step"><strong>Step 3:</strong> Path mein ek bhi triple BLOCKED ⇒ path BLOCKED. Saare paths BLOCKED ⇒ <strong>TRUE</strong>. Ek bhi path ACTIVE ⇒ <strong>FALSE</strong> (baaki paths check karne ki zaroorat nahi).</div>
          <div class="walkthrough-step"><strong>Shortcuts:</strong><ul class="point-list"><li>(i) X aur Y ke beech seedha edge ho toh kabhi d-separated nahi (do-node path mein koi triple hi nahi jo block kare).</li><li>(ii) Z empty ho toh path blocked ⇔ path mein koi collider hai.</li><li>(iii) FALSE dikhane ke liye ek active path kaafi; TRUE ke liye <em>har</em> path check karo.</li></ul></div>
        </div>

        <h4 style="margin:18px 0 6px;">✍️ Worked examples on graph G (13 questions, true aur false mixed)</h4>
        <div class="diagram-box">
          <svg viewBox="0 0 580 330" width="580" xmlns="http://www.w3.org/2000/svg"><defs><marker id="m3g3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#334155"/></marker></defs><rect x="1" y="1" width="578" height="328" rx="10" fill="#ffffff" stroke="#e2e8f0"/><line x1="144.8" y1="66.9" x2="214.4" y2="122.5" stroke="#334155" stroke-width="2" marker-end="url(#m3g3)"/><line x1="315.2" y1="66.9" x2="245.6" y2="122.5" stroke="#334155" stroke-width="2" marker-end="url(#m3g3)"/><line x1="230.0" y1="154.0" x2="230.0" y2="195.0" stroke="#334155" stroke-width="2" marker-end="url(#m3g3)"/><line x1="344.8" y1="66.9" x2="414.4" y2="122.5" stroke="#334155" stroke-width="2" marker-end="url(#m3g3)"/><line x1="245.6" y1="225.9" x2="313.6" y2="273.5" stroke="#334155" stroke-width="2" marker-end="url(#m3g3)"/><line x1="419.5" y1="150.8" x2="341.1" y2="268.4" stroke="#334155" stroke-width="2" marker-end="url(#m3g3)"/><line x1="349.0" y1="285.0" x2="470.0" y2="285.0" stroke="#334155" stroke-width="2" marker-end="url(#m3g3)"/><circle cx="130" cy="55" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="130" y="60" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">A</text><circle cx="330" cy="55" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="330" y="60" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">B</text><circle cx="230" cy="135" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="230" y="140" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">C</text><circle cx="430" cy="135" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="430" y="140" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">E</text><circle cx="230" cy="215" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="230" y="220" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">D</text><circle cx="330" cy="285" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="330" y="290" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">F</text><circle cx="490" cy="285" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="490" y="290" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">G</text></svg>
          <div class="diagram-caption">Graph G: A → C, B → C, C → D, B → E, D → F, E → F, F → G. Colliders: C (A → C ← B) aur F (D → F ← E). Descendants: C ke {D, F, G}, F ka {G}.</div>
        </div>
        <p><strong>Tip:</strong> G mein sirf ek undirected loop hai (B – C – D – F – E – B), isliye kisi bhi do nodes ke beech zyada se zyada 2 paths hain. A sirf C se juda hai, G sirf F se.</p>

        <div class="grid-2">
          <div class="mini-card">
            <h4>Q1. A ⊥ B | ∅ (kuch observed nahi)?</h4>
            <div class="table-wrap"><table>
              <thead><tr><th>Path</th><th>Triples</th><th>Path</th></tr></thead>
              <tbody>
                <tr><td>A → C ← B</td><td>C: collider; C, D, F, G koi observed nahi ⇒ BLOCKED</td><td class="t-true">BLOCKED</td></tr>
                <tr><td>A → C → D → F ← E ← B</td><td>C: chain, unobs ⇒ active; D: chain ⇒ active; F: collider, F aur G unobs ⇒ BLOCKED; E: chain ⇒ active</td><td class="t-true">BLOCKED</td></tr>
              </tbody>
            </table></div>
            <p>Saare paths blocked ⇒ <strong class="t-true">TRUE</strong>. (Local Markov ne bhi B ⊥ A diya tha.)</p>
          </div>
          <div class="mini-card">
            <h4>Q2. A ⊥ B | C ?</h4>
            <div class="table-wrap"><table>
              <thead><tr><th>Path</th><th>Triples</th><th>Path</th></tr></thead>
              <tbody>
                <tr><td>A → C ← B</td><td>C: collider, C observed ⇒ ACTIVE</td><td class="t-false">ACTIVE</td></tr>
                <tr><td>A → C → D → F ← E ← B</td><td>C: chain, C observed ⇒ BLOCKED</td><td class="t-true">BLOCKED</td></tr>
              </tbody>
            </table></div>
            <p>Ek path active ⇒ <strong class="t-false">FALSE</strong>. (Explaining away at C.) Dhyan do: C ek path pe collider hai aur doosre pe chain; har path pe alag se judge karo.</p>
          </div>
          <div class="mini-card">
            <h4>Q3. A ⊥ B | G ?</h4>
            <div class="table-wrap"><table>
              <thead><tr><th>Path</th><th>Triples</th><th>Path</th></tr></thead>
              <tbody>
                <tr><td>A → C ← B</td><td>C: collider; C ka descendant G observed (C → D → F → G) ⇒ ACTIVE</td><td class="t-false">ACTIVE</td></tr>
                <tr><td>A → C → D → F ← E ← B</td><td>C, D: chains unobs ⇒ active; F: collider, descendant G observed ⇒ active; E: chain unobs ⇒ active</td><td class="t-false">ACTIVE</td></tr>
              </tbody>
            </table></div>
            <p><strong class="t-false">FALSE</strong>. Door ka descendant bhi collider khol deta hai!</p>
          </div>
          <div class="mini-card">
            <h4>Q4. A ⊥ G | ∅ ?</h4>
            <div class="table-wrap"><table>
              <thead><tr><th>Path</th><th>Triples</th><th>Path</th></tr></thead>
              <tbody>
                <tr><td>A → C → D → F → G</td><td>C, D, F: sab chains, sab unobs ⇒ active</td><td class="t-false">ACTIVE</td></tr>
                <tr><td>A → C ← B → E → F → G</td><td>C: collider unobs ⇒ BLOCKED</td><td class="t-true">BLOCKED</td></tr>
              </tbody>
            </table></div>
            <p><strong class="t-false">FALSE</strong>. Seedhi causal chain kuch observed na ho toh hamesha khuli hai.</p>
          </div>
          <div class="mini-card">
            <h4>Q5. A ⊥ E | ∅ ?</h4>
            <div class="table-wrap"><table>
              <thead><tr><th>Path</th><th>Triples</th><th>Path</th></tr></thead>
              <tbody>
                <tr><td>A → C ← B → E</td><td>C: collider, C/D/F/G unobs ⇒ BLOCKED</td><td class="t-true">BLOCKED</td></tr>
                <tr><td>A → C → D → F ← E</td><td>C, D: chains ⇒ active; F: collider, F/G unobs ⇒ BLOCKED</td><td class="t-true">BLOCKED</td></tr>
              </tbody>
            </table></div>
            <p><strong class="t-true">TRUE</strong>. Dono paths pe ek-ek band collider hai.</p>
          </div>
          <div class="mini-card">
            <h4>Q6. A ⊥ E | F ? (tricky)</h4>
            <div class="table-wrap"><table>
              <thead><tr><th>Path</th><th>Triples</th><th>Path</th></tr></thead>
              <tbody>
                <tr><td>A → C ← B → E</td><td>C: collider; F, C ka descendant hai aur observed ⇒ ACTIVE; B: fork, unobs ⇒ active</td><td class="t-false">ACTIVE</td></tr>
                <tr><td>A → C → D → F ← E</td><td>C, D: chains unobs ⇒ active; F: collider observed ⇒ active</td><td class="t-false">ACTIVE</td></tr>
              </tbody>
            </table></div>
            <p><strong class="t-false">FALSE</strong>. Ek observation (F) ne <em>do</em> colliders khol diye: F khud, aur C (kyunki F, C ka descendant hai).</p>
          </div>
        </div>

        <div class="diagram-box">
          <svg viewBox="0 0 580 330" width="580" xmlns="http://www.w3.org/2000/svg"><defs><marker id="m3gf" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#334155"/></marker></defs><rect x="1" y="1" width="578" height="328" rx="10" fill="#ffffff" stroke="#e2e8f0"/><line x1="144.8" y1="66.9" x2="214.4" y2="122.5" stroke="#334155" stroke-width="2" marker-end="url(#m3gf)"/><line x1="315.2" y1="66.9" x2="245.6" y2="122.5" stroke="#334155" stroke-width="2" marker-end="url(#m3gf)"/><line x1="230.0" y1="154.0" x2="230.0" y2="195.0" stroke="#334155" stroke-width="2" marker-end="url(#m3gf)"/><line x1="344.8" y1="66.9" x2="414.4" y2="122.5" stroke="#334155" stroke-width="2" marker-end="url(#m3gf)"/><line x1="245.6" y1="225.9" x2="313.6" y2="273.5" stroke="#334155" stroke-width="2" marker-end="url(#m3gf)"/><line x1="419.5" y1="150.8" x2="341.1" y2="268.4" stroke="#334155" stroke-width="2" marker-end="url(#m3gf)"/><line x1="349.0" y1="285.0" x2="470.0" y2="285.0" stroke="#334155" stroke-width="2" marker-end="url(#m3gf)"/><circle cx="130" cy="55" r="19" fill="#4f46e5" stroke="#3730a3" stroke-width="2"/><text x="130" y="60" text-anchor="middle" font-weight="800" font-size="13" fill="#ffffff">A</text><circle cx="330" cy="55" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="330" y="60" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">B</text><circle cx="230" cy="135" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="230" y="140" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">C</text><circle cx="430" cy="135" r="19" fill="#4f46e5" stroke="#3730a3" stroke-width="2"/><text x="430" y="140" text-anchor="middle" font-weight="800" font-size="13" fill="#ffffff">E</text><circle cx="230" cy="215" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="230" y="220" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">D</text><circle cx="330" cy="285" r="19" fill="#334155" stroke="#0f172a" stroke-width="2"/><text x="330" y="290" text-anchor="middle" font-weight="800" font-size="13" fill="#ffffff">F</text><circle cx="490" cy="285" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="490" y="290" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">G</text></svg>
          <div class="diagram-caption">Q6 picture: F observed (dark). A aur E (indigo) ke beech dono paths khul gaye: A → C ← B → E (C ka descendant F observed) aur A → C → D → F ← E (F observed).</div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>Q7. A ⊥ E | {B, D} ?</h4>
            <div class="table-wrap"><table>
              <thead><tr><th>Path</th><th>Triples</th><th>Path</th></tr></thead>
              <tbody>
                <tr><td>A → C ← B → E</td><td>C: collider, descendant D observed ⇒ active; B: fork, B observed ⇒ BLOCKED</td><td class="t-true">BLOCKED</td></tr>
                <tr><td>A → C → D → F ← E</td><td>C: chain unobs ⇒ active; D: chain, D observed ⇒ BLOCKED</td><td class="t-true">BLOCKED</td></tr>
              </tbody>
            </table></div>
            <p><strong class="t-true">TRUE</strong>. Path 1 pe collider C khula, lekin B ne usi path ko band kar diya. Ek blocked triple poore path ke liye kaafi hai.</p>
          </div>
          <div class="mini-card">
            <h4>Q8. D ⊥ E | B ?</h4>
            <div class="table-wrap"><table>
              <thead><tr><th>Path</th><th>Triples</th><th>Path</th></tr></thead>
              <tbody>
                <tr><td>D ← C ← B → E</td><td>C: chain unobs ⇒ active; B: fork observed ⇒ BLOCKED</td><td class="t-true">BLOCKED</td></tr>
                <tr><td>D → F ← E</td><td>F: collider, F/G unobs ⇒ BLOCKED</td><td class="t-true">BLOCKED</td></tr>
              </tbody>
            </table></div>
            <p><strong class="t-true">TRUE</strong>. (Local Markov se bhi: E ⊥ {A, C, D} | B.)</p>
          </div>
          <div class="mini-card">
            <h4>Q9. D ⊥ E | {B, G} ?</h4>
            <div class="table-wrap"><table>
              <thead><tr><th>Path</th><th>Triples</th><th>Path</th></tr></thead>
              <tbody>
                <tr><td>D ← C ← B → E</td><td>B: fork observed ⇒ BLOCKED</td><td class="t-true">BLOCKED</td></tr>
                <tr><td>D → F ← E</td><td>F: collider, descendant G observed ⇒ ACTIVE</td><td class="t-false">ACTIVE</td></tr>
              </tbody>
            </table></div>
            <p><strong class="t-false">FALSE</strong>. Q8 mein sirf G add kiya aur answer palat gaya.</p>
          </div>
          <div class="mini-card">
            <h4>Q10. C ⊥ G | D ?</h4>
            <div class="table-wrap"><table>
              <thead><tr><th>Path</th><th>Triples</th><th>Path</th></tr></thead>
              <tbody>
                <tr><td>C → D → F → G</td><td>D: chain observed ⇒ BLOCKED</td><td class="t-true">BLOCKED</td></tr>
                <tr><td>C ← B → E → F → G</td><td>B: fork unobs ⇒ active; E: chain unobs ⇒ active; F: chain unobs ⇒ active</td><td class="t-false">ACTIVE</td></tr>
              </tbody>
            </table></div>
            <p><strong class="t-false">FALSE</strong>. "Seedha rasta band kar diya" kaafi nahi; peeche se ghoom ke aane wala path (B ke through) khula hai.</p>
          </div>
          <div class="mini-card">
            <h4>Q11. C ⊥ G | {D, E} ?</h4>
            <div class="table-wrap"><table>
              <thead><tr><th>Path</th><th>Triples</th><th>Path</th></tr></thead>
              <tbody>
                <tr><td>C → D → F → G</td><td>D: chain observed ⇒ BLOCKED</td><td class="t-true">BLOCKED</td></tr>
                <tr><td>C ← B → E → F → G</td><td>B: fork unobs ⇒ active; E: chain observed ⇒ BLOCKED</td><td class="t-true">BLOCKED</td></tr>
              </tbody>
            </table></div>
            <p><strong class="t-true">TRUE</strong>.</p>
          </div>
          <div class="mini-card">
            <h4>Q12. B ⊥ D | {C, G} ?</h4>
            <div class="table-wrap"><table>
              <thead><tr><th>Path</th><th>Triples</th><th>Path</th></tr></thead>
              <tbody>
                <tr><td>B → C → D</td><td>C: chain observed ⇒ BLOCKED</td><td class="t-true">BLOCKED</td></tr>
                <tr><td>B → E → F ← D</td><td>E: chain unobs ⇒ active; F: collider, descendant G observed ⇒ ACTIVE</td><td class="t-false">ACTIVE</td></tr>
              </tbody>
            </table></div>
            <p><strong class="t-false">FALSE</strong>. (Sirf C diya hota, toh F wala collider band rehta aur answer TRUE hota: yeh local Markov ka D ⊥ B | C hai.)</p>
          </div>
          <div class="mini-card">
            <h4>Q13. A ⊥ F | {C, E} ?</h4>
            <div class="table-wrap"><table>
              <thead><tr><th>Path</th><th>Triples</th><th>Path</th></tr></thead>
              <tbody>
                <tr><td>A → C → D → F</td><td>C: chain observed ⇒ BLOCKED</td><td class="t-true">BLOCKED</td></tr>
                <tr><td>A → C ← B → E → F</td><td>C: collider observed ⇒ active; B: fork unobs ⇒ active; E: chain observed ⇒ BLOCKED</td><td class="t-true">BLOCKED</td></tr>
              </tbody>
            </table></div>
            <p><strong class="t-true">TRUE</strong>. Path 2 pe C ne collider khola, par E ne path band kar diya.</p>
          </div>
          <div class="mini-card">
            <h4>📋 Summary of Q1–Q13</h4>
            <div class="table-wrap"><table>
              <thead><tr><th>Q</th><th>Statement</th><th>Answer</th></tr></thead>
              <tbody>
                <tr><td>1</td><td>A ⊥ B</td><td class="t-true">TRUE</td></tr>
                <tr><td>2</td><td>A ⊥ B | C</td><td class="t-false">FALSE</td></tr>
                <tr><td>3</td><td>A ⊥ B | G</td><td class="t-false">FALSE</td></tr>
                <tr><td>4</td><td>A ⊥ G</td><td class="t-false">FALSE</td></tr>
                <tr><td>5</td><td>A ⊥ E</td><td class="t-true">TRUE</td></tr>
                <tr><td>6</td><td>A ⊥ E | F</td><td class="t-false">FALSE</td></tr>
                <tr><td>7</td><td>A ⊥ E | {B, D}</td><td class="t-true">TRUE</td></tr>
                <tr><td>8</td><td>D ⊥ E | B</td><td class="t-true">TRUE</td></tr>
                <tr><td>9</td><td>D ⊥ E | {B, G}</td><td class="t-false">FALSE</td></tr>
                <tr><td>10</td><td>C ⊥ G | D</td><td class="t-false">FALSE</td></tr>
                <tr><td>11</td><td>C ⊥ G | {D, E}</td><td class="t-true">TRUE</td></tr>
                <tr><td>12</td><td>B ⊥ D | {C, G}</td><td class="t-false">FALSE</td></tr>
                <tr><td>13</td><td>A ⊥ F | {C, E}</td><td class="t-true">TRUE</td></tr>
              </tbody>
            </table></div>
          </div>
        </div>

        <h4 style="margin:18px 0 6px;">✍️ Mini-set on the Q.64 diamond (U → V, U → W, V → Z, W → Z)</h4>
        <div class="grid-2">
          <div class="diagram-box">
            <svg viewBox="0 0 360 250" width="360" xmlns="http://www.w3.org/2000/svg"><defs><marker id="m3dia2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#334155"/></marker></defs><rect x="1" y="1" width="358" height="248" rx="10" fill="#ffffff" stroke="#e2e8f0"/><line x1="166.2" y1="58.0" x2="104.5" y2="116.3" stroke="#334155" stroke-width="2" marker-end="url(#m3dia2)"/><line x1="193.8" y1="58.0" x2="255.5" y2="116.3" stroke="#334155" stroke-width="2" marker-end="url(#m3dia2)"/><line x1="104.2" y1="142.6" x2="165.1" y2="196.7" stroke="#334155" stroke-width="2" marker-end="url(#m3dia2)"/><line x1="255.8" y1="142.6" x2="194.9" y2="196.7" stroke="#334155" stroke-width="2" marker-end="url(#m3dia2)"/><circle cx="180" cy="45" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="180" y="50" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">U</text><circle cx="90" cy="130" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="90" y="135" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">V</text><circle cx="270" cy="130" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="270" y="135" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">W</text><circle cx="180" cy="210" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="180" y="215" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">Z</text></svg>
            <div class="diagram-caption">Do paths V aur W ke beech: V ← U → W (fork at U) aur V → Z ← W (collider at Z).</div>
          </div>
          <div class="table-wrap"><table>
            <thead><tr><th>Statement</th><th>Path-by-path</th><th>Answer</th></tr></thead>
            <tbody>
              <tr><td>V ⊥ W | U</td><td>V ← U → W: fork, U observed ⇒ blocked. V → Z ← W: collider, Z unobs ⇒ blocked.</td><td class="t-true">TRUE</td></tr>
              <tr><td>V ⊥ W | {U, Z}</td><td>Fork blocked, lekin collider Z observed ⇒ active.</td><td class="t-false">FALSE</td></tr>
              <tr><td>V ⊥ W | ∅</td><td>Fork at U unobs ⇒ active.</td><td class="t-false">FALSE</td></tr>
              <tr><td>U ⊥ Z | {V, W}</td><td>U → V → Z: chain, V observed ⇒ blocked. U → W → Z: chain, W observed ⇒ blocked.</td><td class="t-true">TRUE</td></tr>
              <tr><td>U ⊥ Z | V</td><td>U → W → Z: chain, W unobs ⇒ active.</td><td class="t-false">FALSE</td></tr>
            </tbody>
          </table></div>
        </div>

        <div class="walkthrough-card">
          <h4>🏆 GATE DA 2024 Q.24 (1 mark, MCQ): full solution</h4>
          <div class="walkthrough-step"><strong>Question (apne shabdon mein):</strong> Paanch random variables U, V, W, X, Y ka joint P(U, V, W, X, Y) = P(U) P(V) P(W | U, V) P(X | W) P(Y | W) hai. Kaunsa statement <strong>FALSE</strong> hai?<br/>
          (A) Y, V se conditionally independent hai given W &nbsp; (B) X, U se conditionally independent hai given W &nbsp; (C) U aur V conditionally independent hain given W &nbsp; (D) Y aur X conditionally independent hain given W</div>
          <div class="walkthrough-step">
            <div class="grid-2">
              <div class="diagram-box">
                <svg viewBox="0 0 420 245" width="420" xmlns="http://www.w3.org/2000/svg"><defs><marker id="m3q24w" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#334155"/></marker></defs><rect x="1" y="1" width="418" height="243" rx="10" fill="#ffffff" stroke="#e2e8f0"/><line x1="134.6" y1="62.2" x2="194.6" y2="112.2" stroke="#334155" stroke-width="2" marker-end="url(#m3q24w)"/><line x1="285.4" y1="62.2" x2="225.4" y2="112.2" stroke="#334155" stroke-width="2" marker-end="url(#m3q24w)"/><line x1="196.6" y1="138.4" x2="144.1" y2="190.9" stroke="#334155" stroke-width="2" marker-end="url(#m3q24w)"/><line x1="223.4" y1="138.4" x2="275.9" y2="190.9" stroke="#334155" stroke-width="2" marker-end="url(#m3q24w)"/><circle cx="120" cy="50" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="120" y="55" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">U</text><circle cx="300" cy="50" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="300" y="55" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">V</text><circle cx="210" cy="125" r="19" fill="#334155" stroke="#0f172a" stroke-width="2"/><text x="210" y="130" text-anchor="middle" font-weight="800" font-size="13" fill="#ffffff">W</text><circle cx="130" cy="205" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="130" y="210" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">X</text><circle cx="290" cy="205" r="19" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="290" y="210" text-anchor="middle" font-weight="800" font-size="13" fill="#0f172a">Y</text></svg>
                <div class="diagram-caption">Factorisation se DAG: U → W ← V, W → X, W → Y. W observed (dark).</div>
              </div>
              <div class="table-wrap"><table>
                <thead><tr><th>Option</th><th>Path</th><th>Triple at W</th><th>Result</th></tr></thead>
                <tbody>
                  <tr><td>(A) Y ⊥ V | W</td><td>Y ← W ← V</td><td>chain, W observed ⇒ blocked</td><td class="t-true">TRUE</td></tr>
                  <tr><td>(B) X ⊥ U | W</td><td>X ← W ← U</td><td>chain, W observed ⇒ blocked</td><td class="t-true">TRUE</td></tr>
                  <tr><td>(C) U ⊥ V | W</td><td>U → W ← V</td><td><strong>collider</strong>, W observed ⇒ ACTIVE</td><td class="t-false">FALSE</td></tr>
                  <tr><td>(D) Y ⊥ X | W</td><td>Y ← W → X</td><td>fork, W observed ⇒ blocked</td><td class="t-true">TRUE</td></tr>
                </tbody>
              </table></div>
            </div>
          </div>
          <div class="walkthrough-step"><strong>Har option mein sirf ek path hai</strong> (graph ek tree jaisa hai, koi undirected loop nahi), aur woh W se guzarta hai. A, B, D mein W chain/fork ka beech hai ⇒ observe karke band. C mein W collider hai ⇒ observe karke khul gaya (explaining away).</div>
          <div class="walkthrough-step"><strong>Numbers se pakka (C FALSE hai):</strong> Maan lo U, V fair coins aur W = 1 jab kam se kam ek heads ho (yeh ek valid CPT P(W | U, V) hai). Toh P(U=1 | W=1) = 2/3 lekin P(U=1 | W=1, V=0) = 1. W diye hone par V ne U badla ⇒ U, V dependent given W. (Bina W ke U ⊥ V true hai: factorisation mein P(U) P(V) alag hain.)</div>
          <div class="walkthrough-step"><strong>Answer: (C)</strong>.</div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>📝 Quick practice</h4>
            <p>Graph: A → C ← B, C → D.<br/>
            (i) A ⊥ B? <strong>TRUE</strong> (collider C, C aur D unobs).<br/>
            (ii) A ⊥ B | D? <strong>FALSE</strong> (D, collider C ka descendant).<br/>
            (iii) A ⊥ D? <strong>FALSE</strong> (A → C → D chain khuli).<br/>
            (iv) A ⊥ D | C? <strong>TRUE</strong> (chain at C observed; aur koi path nahi).</p>
          </div>
          <div class="mini-card">
            <h4>⚠️ Common mistakes</h4>
            <ul>
              <li>Collider ko chain jaisa treat karna ("observe kiya toh band"). Ulta hai!</li>
              <li>Collider ke <strong>descendant</strong> wala rule bhoolna (Q3, Q6, Q9, Q12).</li>
              <li>TRUE bolne se pehle sirf ek path check karna. <strong>Saare</strong> paths check karo (Q10).</li>
              <li>Sirf arrows ki direction wale (directed) paths dekhna. Path mein arrows kisi bhi direction mein ho sakte hain.</li>
              <li>Ek node ko poore graph ke liye "collider" maan lena. Collider hona <strong>path pe depend</strong> karta hai (Q2 mein C ek path pe collider, doosre pe chain).</li>
            </ul>
          </div>
        </div>
        <div class="mini-card">
          <h4>🎯 Takeaway</h4>
          <p>D-separation = har path, har triple. Chain/fork: observed ⇒ band. Collider: observed (khud ya descendant) ⇒ khula. Saare paths band ⇒ independent (TRUE); ek bhi khula ⇒ independence implied nahi (FALSE).</p>
        </div>
      `,
      trap: `<strong>Collider descendant trap:</strong> sirf collider node hi nahi, uska koi bhi <strong>descendant</strong> observed ho (chahe kitna bhi neeche), toh bhi v-structure A → B ← C ACTIVE ho jaata hai. Aur ek hi node ek path pe collider aur doosre path pe chain ho sakta hai: har path ko alag judge karo.`
    },
    {
      title: '3.8 Summary & Revision Sheet',
      lec: 'Revision',
      hinglish: `<strong>Exam se pehle 10 minute:</strong> neeche saare formulas, rules aur traps ek jagah hain. Har cheez upar ke sections mein slowly explain ho chuki hai; yahan sirf yaad dilaane ke liye.`,
      html: `
        <div class="grid-2">
          <div class="mini-card">
            <h4>📐 Probability formulas (Section 3.2)</h4>
            <div class="table-wrap"><table>
              <thead><tr><th>Naam</th><th>Formula</th></tr></thead>
              <tbody>
                <tr><td>Marginal</td><td>P(A) = ∑<sub>b</sub> P(A, B=b)</td></tr>
                <tr><td>Conditional</td><td>P(A | B) = P(A, B) / P(B)</td></tr>
                <tr><td>Normalisation</td><td>P(A | e) = α P(A, e), α = 1 / ∑ numerators</td></tr>
                <tr><td>Product rule</td><td>P(A, B) = P(A | B) P(B) = P(B | A) P(A)</td></tr>
                <tr><td>Chain rule</td><td>P(X₁…Xₙ) = ∏ P(Xᵢ | X₁…Xᵢ₋₁) (hamesha true)</td></tr>
                <tr><td>Total probability</td><td>P(B) = P(B | A) P(A) + P(B | ¬A) P(¬A)</td></tr>
                <tr><td>Bayes</td><td>P(A | B) = P(B | A) P(A) / P(B)</td></tr>
                <tr><td>Independence</td><td>P(A, B) = P(A) P(B) ⇔ P(A | B) = P(A)</td></tr>
                <tr><td>Conditional indep.</td><td>P(A, B | C) = P(A | C) P(B | C) ⇔ P(A | B, C) = P(A | C), har C value pe</td></tr>
              </tbody>
            </table></div>
          </div>
          <div class="mini-card">
            <h4>🔢 BN facts (Section 3.3)</h4>
            <ul>
              <li><strong>BN</strong> = DAG + har node ki CPT P(X | Parents(X)).</li>
              <li><strong>Joint:</strong> <span class="formula-pill">P(X₁…Xₙ) = ∏ P(Xᵢ | Parents(Xᵢ))</span></li>
              <li>CPT ki <strong>har row</strong> ka sum 1; column ka nahi.</li>
              <li>Full joint (binary): <strong>2ⁿ − 1</strong> parameters.</li>
              <li>BN (binary): <strong>∑ 2<sup>kᵢ</sup></strong> (kᵢ = parents ki sankhya).</li>
              <li>BN (multi-valued): <strong>∑ (dᵢ − 1) × ∏ d<sub>parent</sub></strong>.</li>
              <li>Complete DAG ⇒ BN count = full joint (koi bachat nahi).</li>
              <li>Factor P(X | Y, Z) ⇒ arrows Y → X, Z → X. Cycle bane toh valid BN nahi.</li>
            </ul>
          </div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>🔄 Reasoning types (Section 3.4)</h4>
            <div class="table-wrap"><table>
              <thead><tr><th>Type</th><th>Evidence → Query</th><th>Burglary example</th></tr></thead>
              <tbody>
                <tr><td>Causal</td><td>cause → effect</td><td>P(A=1): 0.152 → 0.91 given B=1</td></tr>
                <tr><td>Diagnostic</td><td>effect → cause</td><td>P(B=1): 0.1 → 0.598 given A=1</td></tr>
                <tr><td>Intercausal</td><td>ek cause → doosra cause (common effect observed)</td><td>P(B=1 | A=1) 0.598 → 0.260 jab E=1 bhi pata</td></tr>
              </tbody>
            </table></div>
          </div>
          <div class="mini-card">
            <h4>🏠 Local Markov vs Markov Blanket (Sections 3.5–3.6)</h4>
            <ul>
              <li><strong>Local Markov:</strong> X ⊥ NonDescendants(X) | Parents(X).</li>
              <li><strong>MB(X)</strong> = Parents + Children + Co-parents (children ke doosre parents).</li>
              <li>X ⊥ (baaki sab) | MB(X).</li>
              <li>Siblings, grandparents, grandchildren MB mein nahi.</li>
              <li>Symmetry: Y ∈ MB(X) ⇔ X ∈ MB(Y).</li>
            </ul>
          </div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>🛤️ D-separation triples (Section 3.7)</h4>
            <div class="table-wrap"><table>
              <thead><tr><th>Triple</th><th>Middle unobserved</th><th>Middle observed</th></tr></thead>
              <tbody>
                <tr><td>Chain A → B → C</td><td class="t-false">ACTIVE</td><td class="t-true">BLOCKED</td></tr>
                <tr><td>Fork A ← B → C</td><td class="t-false">ACTIVE</td><td class="t-true">BLOCKED</td></tr>
                <tr><td>Collider A → B ← C</td><td class="t-true">BLOCKED</td><td class="t-false">ACTIVE (B ya koi descendant observed)</td></tr>
              </tbody>
            </table></div>
          </div>
          <div class="mini-card">
            <h4>📖 Recipe</h4>
            <ol>
              <li>DAG draw karo, Z shade karo.</li>
              <li>X se Y tak saare paths (direction ignore).</li>
              <li>Har triple judge karo (upar ki table).</li>
              <li>Ek blocked triple ⇒ path blocked.</li>
              <li>Saare paths blocked ⇒ TRUE; ek bhi active ⇒ FALSE.</li>
            </ol>
          </div>
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>🏆 PYQ map</h4>
            <ul>
              <li><strong>GATE DA 2024 Q.64</strong> (2 marks, NAT): diamond BN, P(U=1, V=1, W=1, Z=1) = 0.5 × 0.5 × 1 × 0.5 = <strong>0.125</strong>. (Section 3.3)</li>
              <li><strong>GATE DA 2024 Q.24</strong> (1 mark, MCQ): factorisation se DAG; collider W observed ⇒ U, V dependent ⇒ FALSE option <strong>(C)</strong>. (Sections 3.5, 3.7)</li>
              <li>Abhi tak nahi poocha par syllabus mein: parameter counting, Markov blanket, bade graph pe d-separation.</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>⚠️ Top traps</h4>
            <ul>
              <li>P(A | B) ≠ P(B | A); mutually exclusive ≠ independent.</li>
              <li>Joint multiply karte waqt complement (1 − p) bhoolna.</li>
              <li>CPT entries (2<sup>k+1</sup>) ko parameters (2<sup>k</sup>) samajhna.</li>
              <li>Markov blanket mein co-parent bhoolna.</li>
              <li>Collider ko chain jaisa treat karna; descendant-of-collider rule bhoolna.</li>
              <li>TRUE bolne se pehle saare paths check na karna.</li>
            </ul>
          </div>
        </div>
      `
    }
  ]
};
