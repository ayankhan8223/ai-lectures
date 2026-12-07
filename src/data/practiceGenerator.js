// ==========================================================================
// Deterministic GATE-Pattern Practice Question Generator
// Generates 40 mathematically verified GATE-style questions per module
// (Combined with 10 hand-crafted per module = 50 Practice Qs per module!)
// ==========================================================================

export function generateModulePracticeQuestions() {
  const out = [];

  // ------------------------------------------------------------------------
  // MODULE 1: Propositional Logic (+40 questions -> Total 50 in Mod 1)
  // ------------------------------------------------------------------------
  const m1Vars = [2, 3, 4, 5];
  // 10 Truth-Table Row & Formula Counting / Evaluation questions
  for (let i = 0; i < 8; i++) {
    const p = i % 2 === 0;
    const q = Math.floor(i / 2) % 2 === 0;
    const r = Math.floor(i / 4) % 2 === 0;
    const imp = (a, b) => !a || b;
    const val = imp(p && !q, imp(q, r));
    out.push({
      id: `gen-m1-eval-${i}`,
      source: 'Practice',
      qno: `P-1.${11 + i}`,
      module: 'mod1',
      type: 'MCQ',
      marks: 1,
      question: `Given p = ${p ? 'True' : 'False'}, q = ${q ? 'True' : 'False'}, r = ${r ? 'True' : 'False'}, what is the truth value of (p ∧ ¬q) → (q → r)?`,
      options: ['(A) True', '(B) False'],
      answer: [val ? 0 : 1],
      solution: `<strong>Hinglish Step:</strong> LHS = (p ∧ ¬q) = (${p ? 'T' : 'F'} ∧ ${!q ? 'T' : 'F'}) = <strong>${(p && !q) ? 'T' : 'F'}</strong>. RHS = (q → r) = (${q ? 'T' : 'F'} → ${r ? 'T' : 'F'}) = <strong>${imp(q, r) ? 'T' : 'F'}</strong>. Final: ${(p && !q) ? 'T' : 'F'} → ${imp(q, r) ? 'T' : 'F'} = <strong>${val ? 'True' : 'False'}</strong>!`
    });
  }

  // 8 Converse / Contrapositive / Inverse / Unless drills
  const m1Templates = [
    ['"If you practice PYQs (P), you will get a top rank (R)." What is its CONTRAPOSITIVE?', ['(A) R → P', '(B) ¬R → ¬P', '(C) ¬P → ¬R', '(D) P ∧ ¬R'], 1, 'Contrapositive of P → R is <strong>¬R → ¬P</strong> (Always equivalent!).'],
    ['"If the server crashes (C), users lose data (L)." What is its INVERSE?', ['(A) L → C', '(B) ¬L → ¬C', '(C) ¬C → ¬L', '(D) C ∧ ¬L'], 2, 'Inverse of C → L is <strong>¬C → ¬L</strong> (Equivalent to Converse L → C!).'],
    ['"I will go for a run (R) unless it rains (W)." Which formula is logically equivalent?', ['(A) W → R', '(B) ¬W → R', '(C) R → W', '(D) ¬R → ¬W'], 1, '"R unless W" ≡ <strong>¬W → R</strong> ≡ R ∨ W!'],
    ['"A number is divisible by 6 (S) only if it is divisible by 3 (T)." Logical form:', ['(A) T → S', '(B) S → T', '(C) ¬S → ¬T', '(D) S ↔ T'], 1, '"S only if T" = <strong>S → T</strong> (T is necessary for S).'],
    ['"Passing the test (P) is SUFFICIENT for getting the certificate (C)." Logical form:', ['(A) C → P', '(B) P → C', '(C) ¬P → C', '(D) P ↔ C'], 1, 'Sufficient → Necessary (S → N) ⇒ <strong>P → C</strong>!'],
    ['"Having a valid ticket (T) is NECESSARY to board the train (B)." Logical form:', ['(A) T → B', '(B) B → T', '(C) ¬B → ¬T', '(D) T ∧ B'], 1, 'T is Necessary, so T goes on the RIGHT: <strong>B → T</strong>!'],
    ['What is the negation of (p ∧ ¬q)?', ['(A) ¬p ∧ q', '(B) ¬p ∨ q', '(C) ¬p ∨ ¬q', '(D) p → ¬q'], 1, 'De Morgan: ¬(p ∧ ¬q) ≡ <strong>¬p ∨ q</strong> (which is also p → q!).'],
    ['Simplify: (p ∨ q) ∧ (p ∨ ¬q)', ['(A) q', '(B) p', '(C) p ∧ q', '(D) True'], 1, 'Distributive Law: p ∨ (q ∧ ¬q) ≡ p ∨ False ≡ <strong>p</strong>!']
  ];
  m1Templates.forEach(([q, opts, ans, sol], idx) => {
    out.push({
      id: `gen-m1-t-${idx}`, source: 'Practice', qno: `P-1.${19 + idx}`, module: 'mod1',
      type: 'MCQ', marks: 1, question: q, options: opts, answer: [ans],
      solution: `<strong>Hinglish Trick:</strong> ${sol}`
    });
  });

  // 8 Counting / Truth Table NATs
  [2, 3, 4, 5, 6, 7, 8, 10].forEach((n, idx) => {
    out.push({
      id: `gen-m1-rows-${idx}`, source: 'Practice', qno: `P-1.${27 + idx}`, module: 'mod1',
      type: 'NAT', marks: 1,
      question: `How many rows are in the complete truth table of a propositional formula with ${n} distinct variables? (Answer in integer)`,
      natAnswer: Math.pow(2, n), tolerance: 0,
      solution: `<strong>Hinglish Formula:</strong> n variables ke liye rows = 2<sup>${n}</sup> = <strong>${Math.pow(2, n)}</strong>.`
    });
  });

  // 16 Tautology / Contradiction / Contingency / Equivalence Drills
  const m1Class = [
    ['(p → q) ∨ (q → p)', 0, 'Har case mein ya toh p→q True hoga ya q→p True hoga ⇒ <strong>Tautology</strong>!'],
    ['(p ∧ q) → (p ∨ q)', 0, 'Agar dono True hain toh OR bhi True hoga ⇒ <strong>Tautology</strong>!'],
    ['(p → q) ∧ (p ∧ ¬q)', 1, 'Koi formula aur uska negation saath mein hamesha False ⇒ <strong>Contradiction</strong>!'],
    ['(p ⊕ q) ↔ (p ↔ q)', 1, 'XOR aur Bi-implication hamesha opposite hote hain ⇒ <strong>Contradiction</strong>!'],
    ['(p → q) → (q → p)', 2, 'p=F, q=T pe LHS=T, RHS=F (False); p=T, q=T pe True ⇒ <strong>Contingency</strong>!'],
    ['(p ∨ q) → (p ∧ q)', 2, 'p=T, q=F pe False; p=T, q=T pe True ⇒ <strong>Contingency</strong>!'],
    ['¬(p ∨ ¬p)', 1, '¬(True) = False ⇒ <strong>Contradiction</strong>!'],
    ['(p ∧ (p → q)) → q', 0, 'Modus Ponens Tautology ⇒ <strong>Tautology</strong>!'],
    ['(¬q ∧ (p → q)) → ¬p', 0, 'Modus Tollens Tautology ⇒ <strong>Tautology</strong>!'],
    ['((p ∨ q) ∧ ¬p) → q', 0, 'Disjunctive Syllogism Tautology ⇒ <strong>Tautology</strong>!'],
    ['p → (p ∨ q)', 0, 'Addition Law — hamesha True ⇒ <strong>Tautology</strong>!'],
    ['(p ∧ q) → p', 0, 'Simplification Law — hamesha True ⇒ <strong>Tautology</strong>!'],
    ['(p ↔ q) ∧ (p ⊕ q)', 1, 'Same AND Different ek saath impossible ⇒ <strong>Contradiction</strong>!'],
    ['(p → q) ∧ (¬p → q) → q', 0, 'Proof by Cases: p True ho ya False, q dono case mein True ⇒ <strong>Tautology</strong>!'],
    ['(p ∧ ¬p) → q', 0, 'False → anything is ALWAYS True (Ex Falso) ⇒ <strong>Tautology</strong>!'],
    ['q → (p ∧ ¬p)', 2, 'q=T pe False, q=F pe True ⇒ <strong>Contingency</strong>!']
  ];
  m1Class.forEach(([expr, ans, sol], idx) => {
    out.push({
      id: `gen-m1-cls-${idx}`, source: 'Practice', qno: `P-1.${35 + idx}`, module: 'mod1',
      type: 'MCQ', marks: 1,
      question: `Classify the propositional formula: ${expr}`,
      options: ['(A) Tautology (Always True)', '(B) Contradiction (Always False)', '(C) Contingency (Neither)'],
      answer: [ans],
      solution: `<strong>Hinglish Check:</strong> ${sol}`
    });
  });

  // ------------------------------------------------------------------------
  // MODULE 2: Predicate Logic / FOL (+40 questions -> Total 50 in Mod 2)
  // ------------------------------------------------------------------------
  // 15 Finite-Domain Quantifier Truth Evaluations
  const m2Evals = [
    ['Domain D = {2, 4, 6, 8}. Evaluate: ∀x (x is even)', 0, 'Har element even hai ⇒ <strong>True</strong>!'],
    ['Domain D = {1, 2, 3, 4}. Evaluate: ∀x (x > 2 → x ≥ 3)', 0, 'Sirf x=3,4 pe LHS True hai aur dono ≥3 hain ⇒ <strong>True</strong>!'],
    ['Domain D = {1, 2, 3}. Evaluate: ∃x (x² = 9)', 0, 'x = 3 ke liye 3² = 9 True hai ⇒ <strong>True</strong>!'],
    ['Domain D = {1, 2, 3}. Evaluate: ∀x ∃y (x + y = 5)', 1, 'x = 1 ke liye y = 4 chahiye jo D mein nahi hai ⇒ <strong>False</strong>!'],
    ['Domain D = {1, 2, 3}. Evaluate: ∀x ∃y (x ≤ y)', 0, 'y = 3 sabke liye kaam karega (x ≤ 3) ⇒ <strong>True</strong>!'],
    ['Domain D = {1, 2, 3}. Evaluate: ∃y ∀x (x ≤ y)', 0, 'Superstar y = 3 exist karta hai (1≤3, 2≤3, 3≤3) ⇒ <strong>True</strong>!'],
    ['Domain D = ℤ (all integers). Evaluate: ∀x ∃y (x < y)', 0, 'Har integer x ke liye y = x + 1 bada hai ⇒ <strong>True</strong>!'],
    ['Domain D = ℤ (all integers). Evaluate: ∃y ∀x (x < y)', 1, 'Koi sabse bada integer exist nahi karta ⇒ <strong>False</strong>!'],
    ['Domain D = {0, 1, 2}. Evaluate: ∃x ∀y (x · y = 0)', 0, 'Superstar x = 0 ke liye 0 · y = 0 har y pe True ⇒ <strong>True</strong>!'],
    ['Domain D = {1, 2, 3}. Evaluate: ∃x ∀y (x · y = y)', 0, 'x = 1 multiplicative identity hai ⇒ <strong>True</strong>!'],
    ['Domain D = {1, 2, 3, 4}. Evaluate: ∀x (x is prime → x is odd)', 1, 'Counterexample: x = 2 prime hai par odd nahi ⇒ <strong>False</strong>!'],
    ['Domain D = {3, 5, 7}. Evaluate: ∀x (x is prime → x is odd)', 0, 'Domain mein 2 nahi hai; 3,5,7 sab odd hain ⇒ <strong>True</strong>!'],
    ['Domain D = {1, 2, 3}. Evaluate: ∃x (x > 5 → x = 10)', 0, 'Trap! x = 1 pe LHS (1 > 5) False hai, so F → F = <strong>True</strong>! (Isliye ∃ ke saath → nahi lagate!)'],
    ['Domain D = {1, 2, 3}. Evaluate: ∀x (x > 5 → x = 10)', 0, 'Har x pe LHS False hai ⇒ Vacuously <strong>True</strong>!'],
    ['Domain D = {2, 3, 4}. Evaluate: ∃!x (x is prime ∧ x is even)', 0, 'Exactly ek hi even prime hai (x = 2) ⇒ <strong>True</strong>!']
  ];
  m2Evals.forEach(([q, ans, sol], idx) => {
    out.push({
      id: `gen-m2-ev-${idx}`, source: 'Practice', qno: `P-2.${11 + idx}`, module: 'mod2',
      type: 'MCQ', marks: 1, question: q, options: ['(A) True', '(B) False'], answer: [ans],
      solution: `<strong>Hinglish Check:</strong> ${sol}`
    });
  });

  // 15 Quantifier Negation & Equivalence Drills
  const m2Neg = [
    ['Negation of ∀x (P(x) ∧ Q(x))', ['(A) ∃x (¬P(x) ∨ ¬Q(x))', '(B) ∃x (¬P(x) ∧ ¬Q(x))', '(C) ∀x (¬P(x) ∨ ¬Q(x))', '(D) ¬∃x (P(x) ∧ Q(x))'], 0, '¬∀x → ∃x aur De Morgan: ¬(P∧Q) ≡ ¬P∨¬Q!'],
    ['Negation of ∃x (P(x) ∨ Q(x))', ['(A) ∀x (¬P(x) ∨ ¬Q(x))', '(B) ∀x (¬P(x) ∧ ¬Q(x))', '(C) ∃x (¬P(x) ∧ ¬Q(x))', '(D) ∀x (P(x) → Q(x))'], 1, '¬∃x → ∀x aur De Morgan: ¬(P∨Q) ≡ ¬P∧¬Q!'],
    ['Negation of ∀x (P(x) → Q(x))', ['(A) ∀x (P(x) ∧ ¬Q(x))', '(B) ∃x (P(x) ∧ ¬Q(x))', '(C) ∃x (¬P(x) → ¬Q(x))', '(D) ∃x (¬P(x) ∨ Q(x))'], 1, '¬∀x → ∃x aur ¬(P→Q) ≡ P ∧ ¬Q!'],
    ['Negation of ∃x ∀y Loves(x, y)', ['(A) ∀x ∃y ¬Loves(x, y)', '(B) ∀x ∀y ¬Loves(x, y)', '(C) ∃x ∃y ¬Loves(x, y)', '(D) ∃y ∀x ¬Loves(x, y)'], 0, 'Har quantifier flip hota hai: ∃→∀, ∀→∃, aur predicate pe ¬!'],
    ['Negation of ∀x ∀y (x < y → x² < y²)', ['(A) ∃x ∃y (x < y ∧ x² ≥ y²)', '(B) ∃x ∃y (x ≥ y ∧ x² < y²)', '(C) ∀x ∀y (x < y ∧ x² ≥ y²)', '(D) ∃x ∀y (x < y ∧ x² ≥ y²)'], 0, '¬∀∀ → ∃∃ aur ¬(A→B) ≡ A ∧ ¬B!'],
    ['If x is NOT free in Q, then ∃x (P(x) → Q) is equivalent to:', ['(A) (∃x P(x)) → Q', '(B) (∀x P(x)) → Q', '(C) ∀x (P(x) ∧ Q)', '(D) (∃x P(x)) ∧ Q'], 1, 'Null Quantification flip! ∃x(¬P(x)∨Q) ≡ (∃x¬P(x))∨Q ≡ ¬(∀xP(x))∨Q ≡ <strong>(∀x P(x)) → Q</strong>!'],
    ['If x is NOT free in Q, then ∀x (Q → P(x)) is equivalent to:', ['(A) Q → (∀x P(x))', '(B) Q → (∃x P(x))', '(C) (∀x Q) ∧ P(x)', '(D) (∃x P(x)) → Q'], 0, 'Arrow ke RIGHT mein quantifier flip NAHI hota: <strong>Q → (∀x P(x))</strong>!'],
    ['If x is NOT free in Q, then ∃x (Q → P(x)) is equivalent to:', ['(A) Q → (∀x P(x))', '(B) Q → (∃x P(x))', '(C) (∃x P(x)) → Q', '(D) Q ∧ ∃x P(x)'], 1, 'RHS mein ∃ seedha andar chala jata hai: <strong>Q → (∃x P(x))</strong>!'],
    ['Which translates "Some dogs are NOT friendly"?', ['(A) ∀x (Dog(x) → ¬Friendly(x))', '(B) ∃x (Dog(x) ∧ ¬Friendly(x))', '(C) ∃x (Dog(x) → ¬Friendly(x))', '(D) ¬∃x (Dog(x) ∧ Friendly(x))'], 1, '"Some A are not B" = <strong>∃x (A(x) ∧ ¬B(x))</strong>!'],
    ['Which translates "Not all birds can fly"?', ['(A) ∀x (Bird(x) → ¬Fly(x))', '(B) ∃x (Bird(x) ∧ ¬Fly(x))', '(C) ¬∃x (Bird(x) ∧ Fly(x))', '(D) ∃x (¬Bird(x) ∧ Fly(x))'], 1, '¬∀x(Bird→Fly) ≡ <strong>∃x (Bird(x) ∧ ¬Fly(x))</strong>!'],
    ['Which translates "Every boy who plays cricket is fit"?', ['(A) ∀x ((Boy(x) ∧ Cricket(x)) → Fit(x))', '(B) ∀x (Boy(x) → (Cricket(x) ∧ Fit(x)))', '(C) ∃x ((Boy(x) ∧ Cricket(x)) ∧ Fit(x))', '(D) ∀x (Fit(x) → (Boy(x) ∧ Cricket(x)))'], 0, 'Subject conditions ∧ se jodo, conclusion → ke right mein!'],
    ['Which translates "There is a student who solved every problem"?', ['(A) ∀p ∃s (Student(s) ∧ Problem(p) → Solved(s,p))', '(B) ∃s (Student(s) ∧ ∀p (Problem(p) → Solved(s,p)))', '(C) ∀s (Student(s) → ∀p Solved(s,p))', '(D) ∃s ∃p (Student(s) ∧ Solved(s,p))'], 1, 'Pehle single superstar student ∃s, phir uske liye har problem ∀p!'],
    ['Which translates "Every problem was solved by at least one student"?', ['(A) ∀p (Problem(p) → ∃s (Student(s) ∧ Solved(s,p)))', '(B) ∃s (Student(s) ∧ ∀p (Problem(p) → Solved(s,p)))', '(C) ∀p ∀s (Solved(s,p))', '(D) ∃p ∀s (Solved(s,p))'], 0, 'Har problem ∀p ke liye koi apna student ∃s!'],
    ['In ∀x (P(x) → ∃y R(x, y, z)), which variable is FREE?', ['(A) x', '(B) y', '(C) z', '(D) None'], 2, 'x aur y quantified hain; <strong>z</strong> ka koi quantifier nahi ⇒ z FREE hai!'],
    ['In FOL proofs, if you have both ∃x P(x) and ∀x Q(x), which instantiation rule should be applied FIRST?', ['(A) Universal Instantiation (UI)', '(B) Existential Instantiation (EI)', '(C) Order never matters', '(D) Universal Generalization (UG)'], 1, '<strong>EI pehle!</strong> Taaki EI ek naya constant k introduce kare aur phir UI usi k pe lag sake!']
  ];
  m2Neg.forEach(([q, opts, ans, sol], idx) => {
    out.push({
      id: `gen-m2-neg-${idx}`, source: 'Practice', qno: `P-2.${26 + idx}`, module: 'mod2',
      type: 'MCQ', marks: idx >= 5 ? 2 : 1, question: q, options: opts, answer: [ans],
      solution: `<strong>Hinglish Explanation:</strong> ${sol}`
    });
  });

  // 10 NATs on finite domain predicate counts
  [3, 4, 5, 6, 7].forEach((m, idx) => {
    out.push({
      id: `gen-m2-nat1-${idx}`, source: 'Practice', qno: `P-2.${41 + idx}`, module: 'mod2',
      type: 'NAT', marks: 1,
      question: `Domain D = {1, 2, …, ${m}}. For how many ordered pairs (x, y) ∈ D × D is the predicate (x ≠ y) TRUE?`,
      natAnswer: m * (m - 1), tolerance: 0,
      solution: `<strong>Hinglish Count:</strong> Total pairs = ${m}² = ${m*m}. Diagonal (x=y) pairs = ${m}. So x ≠ y pairs = ${m*m} − ${m} = <strong>${m*(m-1)}</strong>!`
    });
    out.push({
      id: `gen-m2-nat2-${idx}`, source: 'Practice', qno: `P-2.${46 + idx}`, module: 'mod2',
      type: 'NAT', marks: 1,
      question: `Domain D = {1, 2, …, ${m}}. For how many ordered pairs (x, y) ∈ D × D is (x ≤ y) TRUE?`,
      natAnswer: (m * (m + 1)) / 2, tolerance: 0,
      solution: `<strong>Hinglish Count:</strong> Pairs with x ≤ y = ${m}(${m}+1)/2 = <strong>${(m*(m+1))/2}</strong>!`
    });
  });

  // ------------------------------------------------------------------------
  // MODULE 3: Bayesian Networks & D-Separation (+40 questions -> Total 50)
  // ------------------------------------------------------------------------
  // 12 Parameter Counting NATs (Binary & Multi-valued)
  const bnParamCases = [
    ['4-node binary chain A→B→C→D', 1 + 2 + 2 + 2, '1 + 2 + 2 + 2 = 7'],
    ['5-node binary tree: A→B, A→C, B→D, B→E', 1 + 2 + 2 + 2 + 2, 'A(1) + B(2) + C(2) + D(2) + E(2) = 9'],
    ['5-node binary Naive Bayes: Y→X₁, Y→X₂, Y→X₃, Y→X₄', 1 + 2*4, 'Y(1) + 4×2 = 9 (Matches GATE 2024 Q.20 formula 2K+1!)'],
    ['4-node binary collider: A→D, B→D, C→D', 1 + 1 + 1 + 8, 'A(1) + B(1) + C(1) + D(2³=8) = 11'],
    ['4-node binary diamond: A→B, A→C, B→D, C→D', 1 + 2 + 2 + 4, 'A(1) + B(2) + C(2) + D(2²=4) = 9'],
    ['5-node binary BN: A→C, B→C, C→D, C→E', 1 + 1 + 4 + 2 + 2, 'A(1) + B(1) + C(4) + D(2) + E(2) = 10'],
    ['6-node binary Naive Bayes (1 class Y + 5 features X₁…X₅)', 1 + 2*5, '2K + 1 = 2(5) + 1 = 11'],
    ['5-node binary complete DAG (every earlier node points to every later node)', 31, '2⁵ − 1 = 31 (no savings!)'],
    ['A(2 vals) → B(3 vals) → C(3 vals)', 1 + 2*2 + 2*3, 'A:(2−1)=1, B:(3−1)×2=4, C:(3−1)×3=6 ⇒ 11'],
    ['A(3 vals) → C(2 vals) ← B(3 vals)', 2 + 2 + 9, 'A:2, B:2, C:(2−1)×(3×3)=9 ⇒ 13'],
    ['A(4 vals) → B(2 vals)', 3 + 4, 'A:(4−1)=3, B:(2−1)×4=4 ⇒ 7'],
    ['A(2 vals) → B(5 vals) → C(2 vals)', 1 + 8 + 5, 'A:1, B:(5−1)×2=8, C:(2−1)×5=5 ⇒ 14']
  ];
  bnParamCases.forEach(([desc, ans, exp], idx) => {
    out.push({
      id: `gen-m3-par-${idx}`, source: 'Practice', qno: `P-3.${11 + idx}`, module: 'mod3',
      type: 'NAT', marks: 2,
      question: `How many minimum independent probability parameters are required to specify all CPTs for: ${desc}? (Answer in integer)`,
      natAnswer: ans, tolerance: 0,
      solution: `<strong>Hinglish Calculation:</strong> ${exp}. Answer: <strong>${ans}</strong>.`
    });
  });

  // 10 Joint Probability NATs (GATE 2024 Q.64 pattern)
  const jointCases = [
    [0.5, 0.4, 0.5, 0.1],
    [0.2, 0.5, 0.8, 0.08],
    [0.4, 0.5, 0.5, 0.1],
    [0.6, 0.5, 0.4, 0.12],
    [0.8, 0.25, 0.5, 0.1],
    [0.5, 0.6, 0.5, 0.15],
    [0.3, 0.5, 0.4, 0.06],
    [0.5, 0.8, 0.5, 0.2],
    [0.4, 0.25, 0.8, 0.08],
    [0.5, 0.5, 0.6, 0.15]
  ];
  jointCases.forEach(([pa, pba, pcb, ans], idx) => {
    out.push({
      id: `gen-m3-jnt-${idx}`, source: 'Practice', qno: `P-3.${23 + idx}`, module: 'mod3',
      type: 'NAT', marks: 1,
      question: `In BN A → B → C: P(A=1)=${pa}, P(B=1|A=1)=${pba}, P(C=1|B=1)=${pcb}. Find P(A=1, B=1, C=1).`,
      natAnswer: ans, tolerance: 0.002,
      solution: `<strong>Hinglish Formula:</strong> P(A=1)·P(B=1|A=1)·P(C=1|B=1) = ${pa} × ${pba} × ${pcb} = <strong>${ans}</strong>.`
    });
  });

  // 18 D-Separation & Markov Blanket MCQs
  const dsepCases = [
    ['In Chain A → B → C, is A ⊥ C (given NOTHING)?', 1, 'B unobserved ⇒ Chain is ACTIVE ⇒ NOT independent!'],
    ['In Chain A → B → C, is A ⊥ C | B?', 0, 'B observed ⇒ Chain is BLOCKED ⇒ Independent ✅!'],
    ['In Fork A ← B → C, is A ⊥ C (given NOTHING)?', 1, 'Common cause B unobserved ⇒ Fork ACTIVE ⇒ NOT independent!'],
    ['In Fork A ← B → C, is A ⊥ C | B?', 0, 'Common cause B observed ⇒ Fork BLOCKED ⇒ Independent ✅!'],
    ['In Collider A → B ← C, is A ⊥ C (given NOTHING)?', 0, 'Collider B (and descendants) unobserved ⇒ BLOCKED ⇒ Independent ✅!'],
    ['In Collider A → B ← C, is A ⊥ C | B?', 1, 'Collider B observed ⇒ Path OPENS (Explaining Away) ⇒ NOT independent!'],
    ['In A → B ← C with B → D, is A ⊥ C | D?', 1, 'Descendant D of collider B observed ⇒ Path OPENS ⇒ NOT independent!'],
    ['In A → B → C → D, is A ⊥ D | B?', 0, 'Chain pe beech ka ek bhi node (B) observed ho toh path BLOCKED ⇒ Independent ✅!'],
    ['In A → B → C → D, is A ⊥ D | C?', 0, 'C observed blocks the chain ⇒ Independent ✅!'],
    ['In A → B → C → D, is A ⊥ D | {B, C}?', 0, 'Both B and C block the chain ⇒ Independent ✅!'],
    ['In A → B → C ← D, is A ⊥ D (given NOTHING)?', 0, 'Path has collider C (unobserved) ⇒ BLOCKED ⇒ Independent ✅!'],
    ['In A → B → C ← D, is A ⊥ D | C?', 1, 'C observed opens collider at C, and B is unobserved (chain open) ⇒ Path ACTIVE ⇒ NOT independent!'],
    ['In A → B → C ← D, is A ⊥ D | {B, C}?', 0, 'C opens collider, PAR B observed blocks the chain A→B→C! ⇒ Path BLOCKED ⇒ Independent ✅!'],
    ['In A → B ← C → D, is A ⊥ D (given NOTHING)?', 0, 'Collider B is unobserved ⇒ Path BLOCKED ⇒ Independent ✅!'],
    ['In A → B ← C → D, is A ⊥ D | B?', 1, 'B opens collider A→B←C, aur C unobserved (fork open) ⇒ Path ACTIVE ⇒ NOT independent!'],
    ['In A → B ← C → D, is A ⊥ D | {B, C}?', 0, 'B opens collider, PAR C observed blocks the fork B←C→D! ⇒ Path BLOCKED ⇒ Independent ✅!'],
    ['In A → B → C, is Node C in the Markov Blanket of Node A?', 1, 'C is grandchild of A (not parent, not child, not co-parent) ⇒ NOT in MB(A)!'],
    ['In A → C ← B, is Node B in the Markov Blanket of Node A?', 0, 'B is the Co-Parent of A\'s child C ⇒ YES, B ∈ MB(A) ✅!']
  ];
  dsepCases.forEach(([q, ans, sol], idx) => {
    out.push({
      id: `gen-m3-ds-${idx}`, source: 'Practice', qno: `P-3.${33 + idx}`, module: 'mod3',
      type: 'MCQ', marks: 1, question: q, options: ['(A) Yes / True', '(B) No / False'], answer: [ans],
      solution: `<strong>Hinglish Rule:</strong> ${sol}`
    });
  });

  // ------------------------------------------------------------------------
  // MODULE 4: Search Algorithms (+40 questions -> Total 50 in Mod 4)
  // ------------------------------------------------------------------------
  // 12 Consistency Triangle Inequality checks
  const consCases = [
    [5, 3, 2, 0], [6, 3, 2, 1], [4, 2, 3, 0], [8, 4, 3, 1],
    [10, 5, 5, 0], [7, 2, 4, 1], [3, 1, 2, 0], [9, 3, 5, 1],
    [12, 7, 5, 0], [11, 4, 6, 1], [2, 2, 0, 0], [5, 1, 3, 1]
  ];
  consCases.forEach(([hu, c, hv, ans], idx) => {
    out.push({
      id: `gen-m4-con-${idx}`, source: 'Practice', qno: `P-4.${11 + idx}`, module: 'mod4',
      type: 'MCQ', marks: 1,
      question: `For edge u → v with step cost c(u, v) = ${c}, suppose h(u) = ${hu} and h(v) = ${hv}. Does this edge satisfy the Consistency (Monotonicity) condition?`,
      options: ['(A) Yes (Consistent)', '(B) No (Violates Consistency)'],
      answer: [ans],
      solution: `<strong>Hinglish Check:</strong> Consistency needs h(u) ≤ c(u, v) + h(v) ⇒ ${hu} ≤ ${c} + ${hv} = ${c + hv}, which is <strong>${ans === 0 ? 'TRUE (Consistent ✅)' : 'FALSE (Inconsistent ❌)'}</strong>!`
    });
  });

  // 10 A* Priority Selection (f = g + h) MCQs
  const astarPicks = [
    [4, 5, 6, 2, 1], [2, 6, 5, 4, 0], [3, 7, 4, 5, 1], [7, 1, 3, 6, 0], [5, 3, 2, 7, 0],
    [1, 9, 4, 4, 1], [6, 3, 8, 0, 1], [2, 3, 1, 5, 0], [5, 5, 3, 6, 1], [4, 2, 5, 2, 0]
  ];
  astarPicks.forEach(([ga, ha, gb, hb, ans], idx) => {
    const fa = ga + ha, fb = gb + hb;
    out.push({
      id: `gen-m4-pq-${idx}`, source: 'Practice', qno: `P-4.${23 + idx}`, module: 'mod4',
      type: 'MCQ', marks: 1,
      question: `In A* Search, the priority queue contains Node A (g=${ga}, h=${ha}) and Node B (g=${gb}, h=${hb}). Which node will A* expand NEXT?`,
      options: ['(A) Node A', '(B) Node B'],
      answer: [ans],
      solution: `<strong>Hinglish Calc:</strong> f(A) = ${ga} + ${ha} = <strong>${fa}</strong>; f(B) = ${gb} + ${hb} = <strong>${fb}</strong>. A* lowest f(n) expand karta hai ⇒ <strong>Node ${ans === 0 ? 'A' : 'B'}</strong>!`
    });
  });

  // 8 Tree Node / Depth / IDA* NATs
  const searchNats = [
    ['Branching factor b = 2, depth d = 4. Total nodes in complete tree from depth 0 to 4:', 31, '1 + 2 + 4 + 8 + 16 = 31'],
    ['Branching factor b = 2, depth d = 5. Total nodes from depth 0 to 5:', 63, '2⁶ − 1 = 63'],
    ['Branching factor b = 4, depth d = 2. Total nodes from depth 0 to 2:', 21, '1 + 4 + 16 = 21'],
    ['Branching factor b = 3, depth d = 2. Number of nodes strictly at depth 2:', 9, 'b<sup>d</sup> = 3² = 9'],
    ['IDA* Iteration 1 cutoff = 5. Exceeded children have f-values {9, 7, 11, 8}. Next iteration cutoff:', 7, 'Minimum exceeded f-value = min(9,7,11,8) = 7'],
    ['IDA* Iteration 2 cutoff = 7. Exceeded children have f-values {12, 9, 10}. Next iteration cutoff:', 9, 'Minimum exceeded f-value = 9'],
    ['Bidirectional BFS on tree with b = 4 and solution depth d = 4. Nodes at meeting depth d/2 = 2 from ONE side:', 16, 'b<sup>d/2</sup> = 4² = 16'],
    ['UCS on graph where all edge weights are equal to 5, optimal path has 4 edges. Optimal path cost C*:', 20, '4 × 5 = 20']
  ];
  searchNats.forEach(([q, ans, exp], idx) => {
    out.push({
      id: `gen-m4-nat-${idx}`, source: 'Practice', qno: `P-4.${33 + idx}`, module: 'mod4',
      type: 'NAT', marks: 1, question: q, natAnswer: ans, tolerance: 0,
      solution: `<strong>Hinglish Formula:</strong> ${exp}. Answer: <strong>${ans}</strong>.`
    });
  });

  // 10 Search Properties MCQs
  const searchProps = [
    ['Which uninformed search is ALWAYS optimal even when edge costs are different positive numbers?', ['(A) BFS', '(B) DFS', '(C) Uniform Cost Search (UCS)', '(D) IDS'], 2, 'UCS expands lowest g(n) first ⇒ optimal for varying positive step costs!'],
    ['Which algorithm combines BFS\'s completeness/optimality (unit cost) with DFS\'s O(b·d) linear space?', ['(A) Greedy BFS', '(B) Iterative Deepening Search (IDS)', '(C) Beam Search', '(D) Hill Climbing'], 1, 'IDS = Best of BFS + DFS!'],
    ['When must UCS perform its Goal Test to guarantee optimality?', ['(A) When node is generated', '(B) When node is popped (expanded) from Priority Queue', '(C) Before pushing start node', '(D) Randomly'], 1, 'Generate pe check kiya toh mehenga path select ho sakta hai — hamesha POP pe check karo!'],
    ['Which heuristic ALWAYS guarantees A* is optimal in Graph Search?', ['(A) Any non-negative heuristic', '(B) Consistent (Monotonic) heuristic', '(C) Inadmissible heuristic', '(D) h(n) = 1000'], 1, 'AT-CG Rule: Consistent → Graph Search Optimal!'],
    ['If h(n) = h*(n) (perfect heuristic) for every state, A* search behaves with:', ['(A) Exponential time', '(B) Direct path to goal with almost zero wasted expansions', '(C) Infinite loop', '(D) Same as DFS'], 1, 'Perfect heuristic seedha optimal path pe le jata hai!'],
    ['What is the main weakness of standard BFS on large state spaces?', ['(A) Not complete', '(B) Exponential memory O(b<sup>d</sup>)', '(C) Cannot handle unit costs', '(D) Uses a stack'], 1, 'BFS poora level RAM mein store karta hai ⇒ O(b<sup>d</sup>) space!'],
    ['If step costs can be zero or negative cycles exist, Uniform Cost Search:', ['(A) Always terminates optimally', '(B) May get stuck in an infinite loop (not complete)', '(C) Reduces to BFS', '(D) Uses O(b·d) space'], 1, 'UCS completeness requires step cost ≥ ε > 0!'],
    ['Which search strategy uses a LIFO Stack for its frontier?', ['(A) BFS', '(B) UCS', '(C) DFS', '(D) A*'], 2, 'DFS = LIFO Stack!'],
    ['In Bidirectional Search, time complexity improves from O(b<sup>d</sup>) to:', ['(A) O(b·d)', '(B) O(b<sup>d/2</sup>)', '(C) O(log d)', '(D) O(d<sup>b</sup>)'], 1, 'Dono taraf se half-depth d/2 chalte hain ⇒ O(b<sup>d/2</sup>)!'],
    ['Which of the following is a pitfall of Hill Climbing search? (Optional/Bonus)', ['(A) Exponential memory', '(B) Getting stuck at a Local Maximum or Plateau', '(C) Requires Priority Queue', '(D) Always optimal'], 1, 'Hill Climbing sirf immediate better neighbor dekhta hai, isliye Local Maxima / Plateau pe atak jata hai!']
  ];
  searchProps.forEach(([q, opts, ans, sol], idx) => {
    out.push({
      id: `gen-m4-pr-${idx}`, source: 'Practice', qno: `P-4.${41 + idx}`, module: 'mod4',
      type: 'MCQ', marks: 1, question: q, options: opts, answer: [ans],
      solution: `<strong>Hinglish Fact:</strong> ${sol}`
    });
  });

  // ------------------------------------------------------------------------
  // MODULE 5: Adversarial Search (+40 questions -> Total 50 in Mod 5)
  // ------------------------------------------------------------------------
  // 15 Minimax Root Value NATs (2-level MAX -> 3 MIN -> 2 leaves each)
  const mmTrees = [
    [[5, 9], [2, 8], [7, 6]],
    [[3, 1], [4, 9], [2, 5]],
    [[10, 4], [8, 7], [1, 12]],
    [[-2, 5], [0, 3], [-5, 1]],
    [[6, 11], [9, 8], [3, 14]],
    [[12, 5], [6, 9], [4, 7]],
    [[-4, -1], [-3, -8], [-2, 0]],
    [[7, 2], [5, 5], [9, 3]],
    [[15, 3], [8, 10], [6, 9]],
    [[2, 11], [1, 10], [4, 6]],
    [[8, 8], [7, 12], [9, 4]],
    [[0, 4], [-1, 5], [2, 3]],
    [[14, 9], [11, 10], [5, 20]],
    [[3, 7], [6, 2], [4, 5]],
    [[9, 1], [2, 8], [5, 6]]
  ];
  mmTrees.forEach(([b1, b2, b3], idx) => {
    const m1 = Math.min(...b1), m2 = Math.min(...b2), m3 = Math.min(...b3);
    const rootVal = Math.max(m1, m2, m3);
    out.push({
      id: `gen-m5-mm-${idx}`, source: 'Practice', qno: `P-5.${11 + idx}`, module: 'mod5',
      type: 'NAT', marks: 1,
      question: `2-level Minimax tree: Root MAX → 3 MIN nodes with leaf pairs [${b1.join(', ')}], [${b2.join(', ')}], [${b3.join(', ')}]. What is the optimal Minimax value at the Root?`,
      natAnswer: rootVal, tolerance: 0,
      solution: `<strong>Hinglish Backprop:</strong> MIN1 = ${m1}, MIN2 = ${m2}, MIN3 = ${m3}. Root MAX = max(${m1}, ${m2}, ${m3}) = <strong>${rootVal}</strong>!`
    });
  });

  // 15 Alpha-Beta Pruned Leaf Count NATs (exact simulation!)
  const abTrees = [
    [[6, 8], [4, 9], [5, 12]],
    [[5, 7], [6, 9], [2, 11]],
    [[3, 9], [5, 2], [1, 8]],
    [[10, 12], [9, 15], [7, 20]],
    [[4, 2], [1, 8], [3, 6]],
    [[7, 9], [8, 10], [9, 12]],
    [[8, 6], [6, 15], [4, 11]],
    [[5, 9], [3, 7], [6, 2]],
    [[12, 14], [11, 20], [10, 18]],
    [[2, 5], [4, 1], [0, 9]],
    [[9, 11], [10, 12], [8, 15]],
    [[6, 4], [3, 9], [5, 7]],
    [[7, 10], [7, 15], [5, 9]],
    [[3, 6], [2, 9], [1, 4]],
    [[11, 13], [12, 14], [10, 20]]
  ];
  abTrees.forEach(([b1, b2, b3], idx) => {
    let alpha = -Infinity;
    let pruned = 0;
    [b1, b2, b3].forEach(([l1, l2]) => {
      let beta = l1;
      if (beta <= alpha) {
        pruned += 1;
      } else {
        beta = Math.min(beta, l2);
      }
      alpha = Math.max(alpha, beta);
    });
    out.push({
      id: `gen-m5-ab-${idx}`, source: 'Practice', qno: `P-5.${26 + idx}`, module: 'mod5',
      type: 'NAT', marks: 2,
      question: `2-level game tree: Root MAX → 3 MIN children with left-to-right leaves [${b1.join(', ')}], [${b2.join(', ')}], [${b3.join(', ')}]. How many leaf nodes are PRUNED by Alpha-Beta pruning?`,
      natAnswer: pruned, tolerance: 0,
      solution: `<strong>Hinglish Trace:</strong> Left-to-right chalte hue jahan bhi MIN node pe first leaf ≤ current MAX α ho, second leaf prune ho jata hai! Exact pruned count = <strong>${pruned}</strong>.`
    });
  });

  // 10 Alpha-Beta Pruning Range MCQs (GATE 2025 Q.43 pattern!)
  [3, 5, 7, 8, 12, -2, 0, 4, 6, 9].forEach((val, idx) => {
    out.push({
      id: `gen-m5-rng-${idx}`, source: 'Practice', qno: `P-5.${41 + idx}`, module: 'mod5',
      type: 'MCQ', marks: 2,
      question: `Root MAX has left leaf ${val} and right child MIN with children (x, 100). For what range of x will leaf 100 be pruned by α–β pruning? (GATE 2025 Q.43 pattern)`,
      options: [
        `(A) x ∈ (−∞, ${val}]`,
        `(B) x ∈ [${val}, ∞)`,
        `(C) x ∈ (−∞, ${val})`,
        `(D) x ∈ [0, ${val}]`
      ],
      answer: [0],
      solution: `<strong>Hinglish Shortcut:</strong> Left leaf se MAX α = ${val}. Right MIN sees x ⇒ β = x. Prune iff β ≤ α ⇒ x ≤ ${val} ⇒ <strong>x ∈ (−∞, ${val}]</strong> (closed bracket!). Answer: <strong>(A)</strong>.`
    });
  });

  // ------------------------------------------------------------------------
  // MODULE 6: BN Inference & Sampling (+40 questions -> Total 50 in Mod 6)
  // ------------------------------------------------------------------------
  // 10 Exact Marginalization P(B=T) NATs
  const margCases = [
    [0.5, 0.8, 0.2, 0.50], [0.2, 0.9, 0.1, 0.26], [0.4, 0.6, 0.3, 0.42], [0.6, 0.5, 0.2, 0.38], [0.3, 0.7, 0.1, 0.28],
    [0.5, 0.6, 0.4, 0.50], [0.8, 0.5, 0.2, 0.44], [0.1, 0.9, 0.2, 0.27], [0.7, 0.4, 0.1, 0.31], [0.25, 0.8, 0.4, 0.50]
  ];
  margCases.forEach(([pa, pbt, pbf, ans], idx) => {
    out.push({
      id: `gen-m6-mg-${idx}`, source: 'Practice', qno: `P-6.${11 + idx}`, module: 'mod6',
      type: 'NAT', marks: 2,
      question: `In BN A → B: P(A=T)=${pa}, P(B=T|A=T)=${pbt}, P(B=T|A=F)=${pbf}. Find exact marginal P(B=T) by Variable Elimination (rounded to 2 decimals).`,
      natAnswer: ans, tolerance: 0.005,
      solution: `<strong>Hinglish Sum-Out:</strong> (${pa} × ${pbt}) + (${(1 - pa).toFixed(2)} × ${pbf}) = <strong>${ans}</strong>!`
    });
  });

  // 10 Rejection Sampling NATs
  const rejCases = [
    [50, 20, 10, 0.50], [100, 40, 30, 0.75], [80, 25, 5, 0.20], [200, 50, 35, 0.70], [120, 30, 18, 0.60],
    [60, 10, 4, 0.40], [150, 20, 16, 0.80], [90, 25, 15, 0.60], [100, 50, 12, 0.24], [80, 40, 36, 0.90]
  ];
  rejCases.forEach(([tot, kept, qMatch, ans], idx) => {
    out.push({
      id: `gen-m6-rej-${idx}`, source: 'Practice', qno: `P-6.${21 + idx}`, module: 'mod6',
      type: 'NAT', marks: 1,
      question: `Rejection Sampling generates ${tot} prior samples. ${kept} samples match evidence E=T, and among those ${kept}, ${qMatch} have Query Q=T. Estimate P(Q=T | E=T).`,
      natAnswer: ans, tolerance: 0.005,
      solution: `<strong>Hinglish Formula:</strong> Kept samples mein Q=T ka ratio = ${qMatch} / ${kept} = <strong>${ans}</strong>!`
    });
  });

  // 10 Likelihood Weighting NATs
  const lwCases = [
    [0.6, 0.4, 0.60], [0.9, 0.1, 0.90], [0.75, 0.25, 0.75], [0.4, 0.6, 0.40], [0.3, 0.7, 0.30],
    [1.2, 0.8, 0.60], [1.5, 0.5, 0.75], [0.8, 1.2, 0.40], [0.5, 1.5, 0.25], [1.6, 0.4, 0.80]
  ];
  lwCases.forEach(([wt, wf, ans], idx) => {
    out.push({
      id: `gen-m6-lw-${idx}`, source: 'Practice', qno: `P-6.${31 + idx}`, module: 'mod6',
      type: 'NAT', marks: 1,
      question: `In Likelihood Weighting for P(Q | E=e), total weight of samples with Q=T is ${wt} and total weight of samples with Q=F is ${wf}. What is the estimated P(Q=T | E=e)?`,
      natAnswer: ans, tolerance: 0.005,
      solution: `<strong>Hinglish Normalize:</strong> ${wt} / (${wt} + ${wf}) = ${wt} / ${(wt + wf).toFixed(2)} = <strong>${ans}</strong>!`
    });
  });

  // 10 VE Factor Size & Inference Concept MCQs
  const infMcqs = [
    ['Eliminating hidden variable H from f₁(H, A) and f₂(H, B, C) (all binary) yields a factor with how many entries?', ['(A) 4', '(B) 8', '(C) 16', '(D) 2'], 1, 'Remaining vars = {A, B, C} ⇒ 2³ = <strong>8</strong> entries!'],
    ['Eliminating hidden variable H from f₁(H, A, B) and f₂(H, B) (all binary) yields a factor with how many entries?', ['(A) 2', '(B) 4', '(C) 8', '(D) 16'], 1, 'Remaining vars = {A, B} ⇒ 2² = <strong>4</strong> entries!'],
    ['In Likelihood Weighting with two evidence nodes E₁, E₂, the sample weight w equals:', ['(A) P(E₁|Pa(E₁)) + P(E₂|Pa(E₂))', '(B) P(E₁|Pa(E₁)) × P(E₂|Pa(E₂))', '(C) max(P(E₁), P(E₂))', '(D) 1 / N'], 1, 'Sample weight sab evidence conditional probabilities ka <strong>PRODUCT (∏)</strong> hota hai!'],
    ['Which sampling algorithm is a Markov Chain Monte Carlo (MCMC) method?', ['(A) Prior Sampling', '(B) Rejection Sampling', '(C) Likelihood Weighting', '(D) Gibbs Sampling'], 3, 'Gibbs Sampling MCMC hai — state-by-state Markov Chain banata hai!'],
    ['Why is Enumeration slower than Variable Elimination?', ['(A) Enumeration is approximate', '(B) Enumeration repeatedly recomputes the same sub-expressions', '(C) Enumeration cannot normalize', '(D) Enumeration requires MCMC'], 1, 'VE intermediate sums ko factor mein store karke (DP style) duplicate work bachata hai!'],
    ['In Variable Elimination, what is the VERY FIRST step when evidence E = e is given?', ['(A) Normalize', '(B) Restrict all CPTs containing E to E = e', '(C) Sample from Prior', '(D) Sum out the Query variable'], 1, 'R-M-S-N Rule: Sabse pehle <strong>Restrict</strong> karo!'],
    ['In Gibbs Sampling, evidence variables are:', ['(A) Resampled every iteration', '(B) Kept FIXED throughout sampling', '(C) Deleted from the graph', '(D) Ignored'], 1, 'Evidence nodes hamesha FIXED rehte hain; sirf non-evidence nodes resample hote hain!'],
    ['What happens to Likelihood Weighting estimates as the number of samples N → ∞?', ['(A) Converges to exact posterior P(Q|e) (Consistent)', '(B) Diverges to infinity', '(C) Always biased away from true posterior', '(D) Equals Prior P(Q)'], 0, 'Likelihood Weighting mathematically consistent hai — N → ∞ pe exact posterior deta hai!'],
    ['On which class of Bayesian Networks does Variable Elimination run in polynomial (linear) time?', ['(A) Complete DAGs', '(B) Polytrees (singly-connected BNs)', '(C) All cyclic graphs', '(D) None'], 1, 'Polytrees (no undirected cycles) mein VE linear time mein chalta hai!'],
    ['Which inference method NEVER rejects any sample AND allows downstream evidence to influence upstream variables?', ['(A) Prior Sampling', '(B) Rejection Sampling', '(C) Likelihood Weighting', '(D) Gibbs Sampling'], 3, 'Gibbs Sampling Markov Blanket ke through downstream evidence ko upstream tak pahunchata hai!']
  ];
  infMcqs.forEach(([q, opts, ans, sol], idx) => {
    out.push({
      id: `gen-m6-mc-${idx}`, source: 'Practice', qno: `P-6.${41 + idx}`, module: 'mod6',
      type: 'MCQ', marks: 1, question: q, options: opts, answer: [ans],
      solution: `<strong>Hinglish Explanation:</strong> ${sol}`
    });
  });

  return out;
}
