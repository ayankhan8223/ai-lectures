export const QUESTIONS = [
  // ===================== GATE DA 2024 PYQs (7 Questions) =====================
  {
    id: 'pyq-2024-23',
    source: 'GATE DA 2024',
    qno: 'Q.23',
    module: 'mod4',
    type: 'MCQ',
    marks: 1,
    question: 'Let h₁ and h₂ be two admissible heuristics used in A* search. Which ONE of the following expressions is always an admissible heuristic?',
    options: ['(A) h₁ + h₂', '(B) h₁ × h₂', '(C) h₁ / h₂, (h₂ ≠ 0)', '(D) |h₁ − h₂|'],
    answer: [3],
    solution: '<strong>Hinglish Explanation:</strong> Admissible ka matlab <code>0 ≤ h₁(n) ≤ h*(n)</code> aur <code>0 ≤ h₂(n) ≤ h*(n)</code>. Dono non-negative hain aur h* se chhote hain, toh unka difference <code>|h₁ − h₂|</code> hamesha <code>0</code> se bada aur <code>max(h₁, h₂) ≤ h*(n)</code> se chhota hoga! Answer: <strong>(D)</strong>.'
  },
  {
    id: 'pyq-2024-24',
    source: 'GATE DA 2024',
    qno: 'Q.24',
    module: 'mod3',
    type: 'MCQ',
    marks: 1,
    question: 'Consider five random variables U, V, W, X, and Y whose joint distribution satisfies: P(U,V,W,X,Y) = P(U)P(V)P(W|U,V)P(X|W)P(Y|W). Which ONE of the following statements is FALSE?',
    options: [
      '(A) Y is conditionally independent of V given W',
      '(B) X is conditionally independent of U given W',
      '(C) U and V are conditionally independent given W',
      '(D) Y and X are conditionally independent given W'
    ],
    answer: [2],
    solution: '<strong>Hinglish Explanation:</strong> DAG: <code>U → W ← V</code> aur <code>W → X</code>, <code>W → Y</code>. <code>U → W ← V</code> ek <strong>Collider (V-Structure)</strong> hai! W observe hote hi U aur V ke beech ka path <strong>ACTIVE</strong> ho jata hai. Isliye U aur V given W independent NAHI hain! Answer: <strong>(C)</strong>.'
  },
  {
    id: 'pyq-2024-25',
    source: 'GATE DA 2024',
    qno: 'Q.25',
    module: 'mod5',
    type: 'MCQ',
    marks: 1,
    question: 'In adversarial search, α–β pruning can be applied to game trees of any depth where α is the (m) value choice we have formed so far at any choice point along the path for the MAX player and β is the (n) value choice we have formed so far at any choice point along the path for the MIN player.',
    options: [
      '(A) (m) = highest, (n) = highest',
      '(B) (m) = lowest, (n) = highest',
      '(C) (m) = highest, (n) = lowest',
      '(D) (m) = lowest, (n) = lowest'
    ],
    answer: [2],
    solution: '<strong>Hinglish Explanation:</strong> MAX maximize karta hai ⇒ α = <strong>highest</strong>. MIN minimize karta hai ⇒ β = <strong>lowest</strong>. Answer: <strong>(C)</strong>.'
  },
  {
    id: 'pyq-2024-29',
    source: 'GATE DA 2024',
    qno: 'Q.29',
    module: 'mod1',
    type: 'MSQ',
    marks: 1,
    question: 'Let x and y be two propositions. Which of the following statements is a tautology / are tautologies? (Select all that apply)',
    options: [
      '(A) (¬x ∧ y) ⇒ (y ⇒ x)',
      '(B) (x ∧ ¬y) ⇒ (¬x ⇒ y)',
      '(C) (¬x ∧ y) ⇒ (¬x ⇒ y)',
      '(D) (x ∧ ¬y) ⇒ (y ⇒ x)'
    ],
    answer: [1, 2, 3],
    solution: '<strong>Hinglish By-Case Trick:</strong> Sirf tab check karo jab LHS = True ho!<br/>• (A) x=F, y=T ⇒ RHS = (T ⇒ F) = False ❌.<br/>• (B) x=T, y=F ⇒ RHS = (F ⇒ F) = True ✅.<br/>• (C) x=F, y=T ⇒ RHS = (T ⇒ T) = True ✅.<br/>• (D) x=T, y=F ⇒ RHS = (F ⇒ T) = True ✅.<br/>Answer: <strong>(B), (C), (D)</strong>.'
  },
  {
    id: 'pyq-2024-44',
    source: 'GATE DA 2024',
    qno: 'Q.44',
    module: 'mod4',
    type: 'MCQ',
    marks: 2,
    question: 'Consider a state space where start state is 1. Successor(n) returns {n+1, n+2}. Unexpanded states are expanded in ascending order of numbers and previously expanded states are not re-added. Reaching goal state 6, which ONE statement about BFS and DFS is true?',
    options: [
      '(A) BFS expands more states than DFS.',
      '(B) DFS expands more states than BFS.',
      '(C) Both BFS and DFS expand equal number of states.',
      '(D) Both BFS and DFS do not reach the goal state number 6.'
    ],
    answer: [2],
    solution: '<strong>Hinglish Trace:</strong> Ascending order tie-breaking ki wajah se BFS aur DFS dono exact 1, 2, 3, 4, 5 expand karke 6 pe pahunchte hain! Answer: <strong>(C)</strong>.'
  },
  {
    id: 'pyq-2024-54',
    source: 'GATE DA 2024',
    qno: 'Q.54',
    module: 'mod2',
    type: 'MSQ',
    marks: 2,
    question: 'Let game(ball, rugby) be true if ball is used in rugby; shape(ball, round) be true if ball is round.<br/>s1: ∀ball ¬game(ball,rugby) ⇒ shape(ball,round)<br/>s2: ∀ball ¬shape(ball,round) ⇒ game(ball,rugby)<br/>s3: ∀ball game(ball,rugby) ⇒ ¬shape(ball,round)<br/>s4: ∀ball shape(ball,round) ⇒ ¬game(ball,rugby)<br/>Which represent "All balls are round except balls used in rugby"?',
    options: ['(A) s1 ∧ s3', '(B) s1 ∧ s2', '(C) s2 ∧ s3', '(D) s3 ∧ s4'],
    answer: [0, 2],
    solution: '<strong>Hinglish Explanation:</strong> Non-rugby ⇒ round (<code>s1 ≡ s2</code>) AND rugby ⇒ not round (<code>s3 ≡ s4</code>). So <strong>(A) s1 ∧ s3</strong> and <strong>(C) s2 ∧ s3</strong>.'
  },
  {
    id: 'pyq-2024-64',
    source: 'GATE DA 2024',
    qno: 'Q.64',
    module: 'mod3',
    type: 'NAT',
    marks: 2,
    question: 'Bayesian Network: U → V, U → W, V → Z, W → Z. Given P(U=1)=0.5, P(V=1|U=1)=0.5, P(W=1|U=1)=1, P(Z=1|V=1,W=1)=0.5. Find P(U=1, V=1, W=1, Z=1) (rounded to 3 decimal places).',
    natAnswer: 0.125,
    tolerance: 0.002,
    solution: '<strong>Hinglish Formula:</strong> <code>0.5 × 0.5 × 1 × 0.5 = 0.125</code>. Answer: <strong>0.125</strong>.'
  },

  // ===================== GATE DA 2025 PYQs (4 Questions) =====================
  {
    id: 'pyq-2025-15',
    source: 'GATE DA 2025',
    qno: 'Q.15',
    module: 'mod1',
    type: 'MCQ',
    marks: 1,
    question: 'Let p and q be any two propositions. S1: p → q, S2: ¬p ∧ q, S3: ¬p ∨ q, S4: ¬p ∨ ¬q. Which ONE option is correct?',
    options: ['(A) S1 ≡ S3', '(B) S2 ≡ S3', '(C) S2 ≡ S4', '(D) S1 ≡ S4'],
    answer: [0],
    solution: '<strong>Hinglish Explanation:</strong> Implication Elimination Law: <code>p → q ≡ ¬p ∨ q</code>. Answer: <strong>(A) S1 ≡ S3</strong>.'
  },
  {
    id: 'pyq-2025-26',
    source: 'GATE DA 2025',
    qno: 'Q.26',
    module: 'mod6',
    type: 'MSQ',
    marks: 1,
    question: 'Which of the following statements is/are correct in a Bayesian network? (Select all that apply)',
    options: [
      '(A) Variable elimination is an approximate inference algorithm',
      '(B) Gibbs sampling is an exact inference algorithm',
      '(C) Variable elimination is used to determine conditional probabilities',
      '(D) Rejection sampling is an approximate inference algorithm'
    ],
    answer: [2, 3],
    solution: '<strong>Hinglish Explanation:</strong> VE exact hai aur conditional probabilities nikalta hai (C ✅); Rejection & Gibbs approximate hain (D ✅). Answer: <strong>(C), (D)</strong>.'
  },
  {
    id: 'pyq-2025-43',
    source: 'GATE DA 2025',
    qno: 'Q.43',
    module: 'mod5',
    type: 'MCQ',
    marks: 2,
    question: 'Tree-1: MAX A has left child 2, right child MIN B with children (x, 1). Tree-2: MAX C has left child MIN D with children (5, y), right child MIN E with left child 2 and a right child. For what ranges of x and y will the right child of B and right child of E be pruned by α–β pruning?',
    options: [
      '(A) x ∈ [1, ∞) and y ∈ (−∞, 2]',
      '(B) x ∈ (−∞, 2] and y ∈ (−∞, 5]',
      '(C) x ∈ (−∞, 2] and y ∈ [2, ∞)',
      '(D) x ∈ [1, ∞) and y ∈ (−∞, 5]'
    ],
    answer: [2],
    solution: '<strong>Hinglish Step-by-Step:</strong> Tree-1: α=2, β=x ⇒ <code>x ≤ 2</code>. Tree-2: α=min(5,y), β=2 ⇒ <code>2 ≤ min(5,y) ⇒ y ≥ 2</code>. Answer: <strong>(C)</strong>.'
  },
  {
    id: 'pyq-2025-44',
    source: 'GATE DA 2025',
    qno: 'Q.44',
    module: 'mod4',
    type: 'MCQ',
    marks: 2,
    question: 'A* Search on graph: S→A(4), S→E(1), A→B(2), B→C(2), E→C(2), C→D(3), D→G(3) with heuristics h(A)=2, h(B)=2, h(E)=6, h(C)=6, h(D)=2, h(G)=0. In what sequence are the nodes expanded?',
    options: [
      '(A) S, A, E, C, B, D, G',
      '(B) S, E, A, C, B, D, G',
      '(C) S, A, E, B, C, D, G',
      '(D) S, A, B, E, C, D, G'
    ],
    answer: [2],
    solution: '<strong>Hinglish Trace:</strong> S → A(f=6) → E(f=7) → B(f=8) → C(f=9) → D(f=8) → G(f=9). Sequence: <strong>S, A, E, B, C, D, G</strong> → Answer: <strong>(C)</strong>.'
  },

  // ===================== GATE DA 2026 PYQs (6 Questions) =====================
  {
    id: 'pyq-2026-13',
    source: 'GATE DA 2026',
    qno: 'Q.13',
    module: 'mod4',
    type: 'MCQ',
    marks: 1,
    question: 'Which of the following algorithms is NOT an example of uninformed search?',
    options: ['(A) Breadth First Search', '(B) Depth First Search', '(C) A* Search', '(D) Depth-limited Search'],
    answer: [2],
    solution: '<strong>Hinglish Explanation:</strong> A* heuristic h(n) use karta hai, so it is Informed Search! Answer: <strong>(C)</strong>.'
  },
  {
    id: 'pyq-2026-14',
    source: 'GATE DA 2026',
    qno: 'Q.14',
    module: 'mod2',
    type: 'MCQ',
    marks: 1,
    question: 'Which of the following statements is NOT true? (The names of the predicates are intuitive.)',
    options: [
      '(A) ∀x ∀y Classmate(x,y) ⇒ Classmate(y,x)',
      '(B) ∀x Likes(x, Icecream) ⇒ ¬∃x ¬Likes(x, Icecream)',
      '(C) "Each king is a person" is equivalent to ∀x IsKing(x) ∧ IsPerson(x)',
      '(D) "All humans are mortal" is equivalent to ∀x IsHuman(x) ⇒ IsMortal(x)'
    ],
    answer: [2],
    solution: '<strong>Hinglish Explanation:</strong> Universal quantifier <code>∀x</code> ke saath <strong>⇒</strong> lagta hai, ∧ nahi! Answer: <strong>(C)</strong>.'
  },
  {
    id: 'pyq-2026-24',
    source: 'GATE DA 2026',
    qno: 'Q.24',
    module: 'mod1',
    type: 'MSQ',
    marks: 1,
    question: 'Sentence X is said to entail Sentence Y if whenever X is TRUE, Y also must hold TRUE. Which of the following statements is/are correct if X entails Y?',
    options: ['(A) X ⇒ Y', '(B) X ∧ ¬Y is FALSE', '(C) if X then Y', '(D) if Y then X'],
    answer: [0, 1, 2],
    solution: '<strong>Hinglish Explanation:</strong> Entailment means <code>X ⇒ Y</code> is always True ("if X then Y") and <code>X ∧ ¬Y</code> is FALSE. Answer: <strong>(A), (B), (C)</strong>.'
  },
  {
    id: 'pyq-2026-30',
    source: 'GATE DA 2026',
    qno: 'Q.30',
    module: 'mod5',
    type: 'NAT',
    marks: 1,
    question: 'Minimax Game Tree: Root MAX has 3 strategies (1, 2, 3). MIN plays next with 3 strategies each. Terminal utilities: Strategy 1 → (8, 6, −1); Strategy 2 → (1, 5, 7); Strategy 3 → (−4, −3, −12). At the root, the best strategy for MAX is ____ (integer).',
    natAnswer: 2,
    tolerance: 0,
    solution: '<strong>Hinglish Step-by-Step:</strong> Strat 1: min=−1, Strat 2: min=1, Strat 3: min=−12. MAX chooses max(−1, 1, −12) = 1 → <strong>Strategy 2</strong>.'
  },
  {
    id: 'pyq-2026-38',
    source: 'GATE DA 2026',
    qno: 'Q.38',
    module: 'mod1',
    type: 'MCQ',
    marks: 2,
    question: 'Assume that a Creative (C) person will Succeed (S) if the person is also Disciplined (D), but will not succeed otherwise. Consider:<br/>(i) C ∧ S ⇔ D &nbsp; (ii) C ⇒ (S ⇔ D) &nbsp; (iii) C ⇔ ((D ⇒ S) ∨ ¬S)<br/>Which option is correct?',
    options: [
      '(A) Both (i) and (ii) are TRUE',
      '(B) Only (ii) is TRUE',
      '(C) Both (ii) and (iii) are TRUE',
      '(D) Only (iii) is TRUE'
    ],
    answer: [1],
    solution: '<strong>Hinglish Explanation:</strong> If Creative (C), then Succeed iff Disciplined → <code>C ⇒ (S ⇔ D)</code>. (i) fails when C=F, D=T; (iii) RHS is tautology. Answer: <strong>(B)</strong>.'
  },
  {
    id: 'pyq-2026-48',
    source: 'GATE DA 2026',
    qno: 'Q.48',
    module: 'mod2',
    type: 'MSQ',
    marks: 2,
    question: 'Let P(x) be a predicate. Which of the following statements is/are NOT valid in first-order logic? (Select all that apply)',
    options: [
      '(A) ∀x P(x) ⇒ ∃x P(x)',
      '(B) ∃x P(x) ⇒ ∀x P(x)',
      '(C) ∃x P(x) ⇔ ∀x P(x)',
      '(D) ∀x P(x) ⇒ ∃x ¬P(x)'
    ],
    answer: [1, 2, 3],
    solution: '<strong>Hinglish Explanation:</strong> Non-empty domain pe (A) VALID hai; baaki (B), (C), (D) invalid hain. Answer: <strong>(B), (C), (D)</strong>.'
  },

  // =========================================================================
  // 60 GATE-PATTERN PRACTICE QUESTIONS (10 PER MODULE: P-01 to P-60)
  // =========================================================================

  // ---------------- MODULE 1: PROPOSITIONAL LOGIC (P-01 to P-10) ----------------
  {
    id: 'prac-01', source: 'Practice', qno: 'P-01', module: 'mod1', type: 'MCQ', marks: 1,
    question: 'What is the logical translation of: "You cannot enter the exam hall unless you carry your admit card"? (E = enter exam hall, A = carry admit card)',
    options: ['(A) ¬E → A', '(B) ¬A → ¬E', '(C) A → E', '(D) E ↔ A'],
    answer: [1],
    solution: '<strong>Hinglish Trick:</strong> "P unless Q" ≡ <code>¬Q → P</code>. Yahan P = ¬E, Q = A ⇒ <code>¬A → ¬E</code> (equiv to <code>E → A</code>). Answer: <strong>(B)</strong>.'
  },
  {
    id: 'prac-02', source: 'Practice', qno: 'P-02', module: 'mod1', type: 'MCQ', marks: 2,
    question: 'Which of the following is logically equivalent to ¬(p → (q → r))?',
    options: ['(A) p ∧ q ∧ ¬r', '(B) ¬p ∨ ¬q ∨ r', '(C) p ∧ (q ∨ ¬r)', '(D) (p ∧ ¬q) ∨ ¬r'],
    answer: [0],
    solution: '<strong>Hinglish Shortcut:</strong> Exportation: <code>p → (q → r) ≡ (p ∧ q) → r</code>. Negation of implication: <code>¬(X → Y) ≡ X ∧ ¬Y</code> ⇒ <strong>p ∧ q ∧ ¬r</strong>. Answer: <strong>(A)</strong>.'
  },
  {
    id: 'prac-03', source: 'Practice', qno: 'P-03', module: 'mod1', type: 'MCQ', marks: 1,
    question: 'Which of the following statements is logically equivalent to "A graph is a tree only if it is connected"? (T = graph is a tree, C = graph is connected)',
    options: ['(A) C → T', '(B) T → C', '(C) ¬T → ¬C', '(D) T ↔ C'],
    answer: [1],
    solution: '<strong>Hinglish Trick:</strong> "p only if q" hamesha <code>p → q</code> hota hai (Connected hona necessary hai, sufficient nahi!). Answer: <strong>(B)</strong>.'
  },
  {
    id: 'prac-04', source: 'Practice', qno: 'P-04', module: 'mod1', type: 'MSQ', marks: 2,
    question: 'Which of the following propositional formulas is/are TAUTOLOGIES? (GATE 2024 Q.29 pattern)',
    options: [
      '(A) p → (q → p)',
      '(B) (p → q) → ((q → r) → (p → r))',
      '(C) ((p → q) → p) → p',
      '(D) (p → (q → r)) → ((p → q) → r)'
    ],
    answer: [0, 1, 2],
    solution: '<strong>Hinglish By-Case Check:</strong> (A) Always True ✅. (B) Hypothetical Syllogism ✅. (C) Peirce\'s Law: False hone ke liye last wala p = F chahiye. p=F daalo ⇒ ((F→q)→F)→F = (T→F)→F = F→F = True. p=T pe toh "…→ T" hamesha True. Koi case False nahi bana ⇒ Tautology ✅. (D) Fails when p=F, q=T, r=F (LHS=T, RHS=F) ❌. Answer: <strong>(A), (B), (C)</strong>.'
  },
  {
    id: 'prac-05', source: 'Practice', qno: 'P-05', module: 'mod1', type: 'NAT', marks: 1,
    question: 'How many distinct (logically non-equivalent) propositional formulas can be constructed using 3 propositional variables p, q, r? (Answer in integer)',
    natAnswer: 256, tolerance: 0,
    solution: '<strong>Hinglish Formula:</strong> n variables ke liye truth table mein <code>2ⁿ = 8</code> rows, aur distinct formulas = <code>2<sup>2<sup>n</sup></sup> = 2⁸ = 256</code>! Answer: <strong>256</strong>.'
  },
  {
    id: 'prac-06', source: 'Practice', qno: 'P-06', module: 'mod1', type: 'MSQ', marks: 2,
    question: 'Which of the following binary logical operators are BOTH Commutative AND Associative?',
    options: ['(A) Exclusive-OR (⊕)', '(B) Bi-implication (↔)', '(C) NAND (↑)', '(D) Implication (→)'],
    answer: [0, 1],
    solution: '<strong>Hinglish Fact:</strong> XOR (⊕) aur Bi-implication (↔) dono Commutative & Associative hain ✅. NAND (↑) aur NOR (↓) commutative hain par <strong>associative NAHI</strong>! Implication dono nahi hai! Answer: <strong>(A), (B)</strong>.'
  },
  {
    id: 'prac-07', source: 'Practice', qno: 'P-07', module: 'mod1', type: 'MSQ', marks: 2,
    question: 'Which of the following logical equivalences are ALWAYS TRUE?',
    options: [
      '(A) (p ∨ q) → r ≡ (p → r) ∧ (q → r)',
      '(B) (p ∧ q) → r ≡ (p → r) ∨ (q → r)',
      '(C) p → (q ∧ r) ≡ (p → q) ∧ (p → r)',
      '(D) (p → q) → r ≡ p → (q → r)'
    ],
    answer: [0, 1, 2],
    solution: '<strong>Hinglish Proof:</strong> (A) <code>¬(p∨q)∨r ≡ (¬p∧¬q)∨r ≡ (¬p∨r)∧(¬q∨r)</code> ✅. (B) <code>¬(p∧q)∨r ≡ (¬p∨r)∨(¬q∨r)</code> ✅. (C) <code>¬p∨(q∧r) ≡ (¬p∨q)∧(¬p∨r)</code> ✅. (D) Fails at p=F, r=F! ❌. Answer: <strong>(A), (B), (C)</strong>.'
  },
  {
    id: 'prac-08', source: 'Practice', qno: 'P-08', module: 'mod1', type: 'MSQ', marks: 1,
    question: 'Which of the following sets of connectives is/are Functionally Complete?',
    options: ['(A) {¬, ∧}', '(B) {¬, →}', '(C) {∧, ∨}', '(D) {↓} (NOR alone)'],
    answer: [0, 1, 3],
    solution: '<strong>Hinglish Check:</strong> {¬, ∧} ✅, {¬, →} ✅ (since p∨q ≡ ¬p→q), {↓} ✅. Par {∧, ∨} se kabhi ¬ (NOT) nahi ban sakta (T,T hamesha T dega)! Answer: <strong>(A), (B), (D)</strong>.'
  },
  {
    id: 'prac-09', source: 'Practice', qno: 'P-09', module: 'mod1', type: 'MCQ', marks: 2,
    question: 'Consider premises: (1) p → q, (2) q → r, (3) ¬r ∨ s, (4) ¬s. Which conclusion is logically entailed?',
    options: ['(A) p', '(B) ¬p', '(C) q', '(D) r'],
    answer: [1],
    solution: '<strong>Hinglish Chain:</strong> From (3) & (4) by Disjunctive Syllogism: <code>¬r</code>. From (1) & (2) by HS: <code>p → r</code>. Now <code>p → r</code> and <code>¬r</code> by Modus Tollens gives <strong>¬p</strong>! Answer: <strong>(B)</strong>.'
  },
  {
    id: 'prac-10', source: 'Practice', qno: 'P-10', module: 'mod1', type: 'MCQ', marks: 2,
    question: 'A student gets a scholarship (S) if the student has high CGPA (G) AND low income (I), and not otherwise. Which formula represents this? (GATE 2026 Q.38 pattern)',
    options: ['(A) (G ∧ I) → S', '(B) S → (G ∧ I)', '(C) S ↔ (G ∧ I)', '(D) G → (S ↔ I)'],
    answer: [2],
    solution: '<strong>Hinglish Explanation:</strong> "if ... AND not otherwise" ka exact matlab <strong>if and only if (↔)</strong> hota hai! So <code>S ↔ (G ∧ I)</code>. Answer: <strong>(C)</strong>.'
  },

  // ---------------- MODULE 2: PREDICATE LOGIC / FOL (P-11 to P-20) ----------------
  {
    id: 'prac-11', source: 'Practice', qno: 'P-11', module: 'mod2', type: 'MSQ', marks: 2,
    question: 'Assuming x is NOT free in Q, which of the following FOL equivalences are ALWAYS TRUE?',
    options: [
      '(A) ∀x (P(x) ∧ Q) ≡ (∀x P(x)) ∧ Q',
      '(B) ∀x (P(x) → Q) ≡ (∃x P(x)) → Q',
      '(C) ∀x (P(x) ∨ Q(x)) ≡ (∀x P(x)) ∨ (∀x Q(x))',
      '(D) ∃x (P(x) ∨ Q(x)) ≡ (∃x P(x)) ∨ (∃x Q(x))'
    ],
    answer: [0, 1, 3],
    solution: '<strong>Hinglish Explanation:</strong> (A) & (B) Null Quantification rules ✅; (D) ∃ distributes over ∨ ✅; (C) ∀ does NOT distribute over ∨ ❌! Answer: <strong>(A), (B), (D)</strong>.'
  },
  {
    id: 'prac-12', source: 'Practice', qno: 'P-12', module: 'mod2', type: 'MCQ', marks: 1,
    question: 'What is the negation of ∀x ∃y (P(x, y) → Q(x, y))?',
    options: [
      '(A) ∃x ∀y (P(x, y) ∧ ¬Q(x, y))',
      '(B) ∃x ∀y (¬P(x, y) → ¬Q(x, y))',
      '(C) ∀x ∃y (P(x, y) ∧ ¬Q(x, y))',
      '(D) ∃x ∃y (P(x, y) ∧ ¬Q(x, y))'
    ],
    answer: [0],
    solution: '<strong>Hinglish Step:</strong> ¬∀x ⇒ ∃x, ¬∃y ⇒ ∀y, ¬(P → Q) ≡ P ∧ ¬Q. Answer: <strong>(A)</strong>.'
  },
  {
    id: 'prac-13', source: 'Practice', qno: 'P-13', module: 'mod2', type: 'MCQ', marks: 2,
    question: 'Translate to FOL: "Only graduates can apply for the role." (Grad(x): x is a graduate, Apply(x): x can apply)',
    options: [
      '(A) ∀x (Grad(x) → Apply(x))',
      '(B) ∀x (Apply(x) → Grad(x))',
      '(C) ∃x (Apply(x) ∧ Grad(x))',
      '(D) ∀x (Apply(x) ∧ Grad(x))'
    ],
    answer: [1],
    solution: '<strong>Hinglish Trap:</strong> "Only A are B" means <strong>B → A</strong>! Agar koi apply kar sakta hai toh wo graduate zaroor hoga: <code>∀x (Apply(x) → Grad(x))</code>. Answer: <strong>(B)</strong>.'
  },
  {
    id: 'prac-14', source: 'Practice', qno: 'P-14', module: 'mod2', type: 'MSQ', marks: 2,
    question: 'Which of the following FOL implications are ALWAYS VALID (in any non-empty domain)? (GATE 2026 Q.48 pattern)',
    options: [
      '(A) ∃y ∀x P(x, y) → ∀x ∃y P(x, y)',
      '(B) ∀x ∃y P(x, y) → ∃y ∀x P(x, y)',
      '(C) ∀x ∀y P(x, y) → ∃x ∃y P(x, y)',
      '(D) ∀x P(x) ∨ ∀x Q(x) → ∀x (P(x) ∨ Q(x))'
    ],
    answer: [0, 2, 3],
    solution: '<strong>Hinglish Hierarchy:</strong> (A) Superstar y sabke liye ⇒ har x ka apna y ✅. (B) Ulta galat ❌! (C) Sab pairs True ⇒ kam se kam ek pair True ✅. (D) Sab P ya sab Q ⇒ har element P ya Q ✅. Answer: <strong>(A), (C), (D)</strong>.'
  },
  {
    id: 'prac-15', source: 'Practice', qno: 'P-15', module: 'mod2', type: 'MCQ', marks: 1,
    question: 'In the FOL formula (∀x P(x, y)) ∧ (∃y Q(x, y)), which variables have at least one FREE occurrence?',
    options: ['(A) Only x', '(B) Only y', '(C) Both x and y', '(D) Neither x nor y'],
    answer: [2],
    solution: '<strong>Hinglish Scope Check:</strong> Pehle bracket mein <code>y</code> free hai (koi ∀y/∃y nahi). Doosre bracket mein <code>x</code> free hai (pehle wale ∀x ka scope khatam ho chuka hai!). So <strong>Both x and y</strong>! Answer: <strong>(C)</strong>.'
  },
  {
    id: 'prac-16', source: 'Practice', qno: 'P-16', module: 'mod2', type: 'MCQ', marks: 2,
    question: 'Which FOL formula means "At most one student topped the exam"? (Top(x): x topped the exam)',
    options: [
      '(A) ∃x Top(x)',
      '(B) ∀x ∀y ((Top(x) ∧ Top(y)) → x = y)',
      '(C) ∃x ∃y (x ≠ y ∧ Top(x) ∧ Top(y))',
      '(D) ∀x ∀y (x = y → (Top(x) ∧ Top(y)))'
    ],
    answer: [1],
    solution: '<strong>Hinglish Trick:</strong> "At most one" ka matlab: agar x aur y dono ne top kiya, toh x aur y alag nahi ho sakte (<code>x = y</code>)! (Note: 0 toppers pe bhi ye True rehta hai!). Answer: <strong>(B)</strong>.'
  },
  {
    id: 'prac-17', source: 'Practice', qno: 'P-17', module: 'mod2', type: 'MSQ', marks: 2,
    question: 'Which of the following FOL sentences are ALWAYS VALID?',
    options: [
      '(A) ∀x (P(x) → Q(x)) → (∀x P(x) → ∀x Q(x))',
      '(B) ∀x (P(x) → Q(x)) → (∃x P(x) → ∃x Q(x))',
      '(C) (∀x P(x) → ∀x Q(x)) → ∀x (P(x) → Q(x))',
      '(D) ∃x (P(x) ∧ Q(x)) → (∃x P(x) ∧ ∃x Q(x))'
    ],
    answer: [0, 1, 3],
    solution: '<strong>Hinglish Counterexample for (C):</strong> Domain {1,2}, P(1)=T, P(2)=F, Q(1)=F, Q(2)=F. LHS: (F → F) = T; RHS: P(1)→Q(1) is F ⇒ (C) fails! Baaki (A), (B), (D) hamesha valid hain! Answer: <strong>(A), (B), (D)</strong>.'
  },
  {
    id: 'prac-18', source: 'Practice', qno: 'P-18', module: 'mod2', type: 'MSQ', marks: 1,
    question: 'Which of the following correctly express "No bird is a mammal"?',
    options: [
      '(A) ∀x (Bird(x) → ¬Mammal(x))',
      '(B) ¬∃x (Bird(x) ∧ Mammal(x))',
      '(C) ∀x (Mammal(x) → ¬Bird(x))',
      '(D) ∃x (Bird(x) ∧ ¬Mammal(x))'
    ],
    answer: [0, 1, 2],
    solution: '<strong>Hinglish Check:</strong> (A) standard form ✅, (B) De Morgan equivalent ✅, (C) contrapositive of (A) ✅. (D) sirf bolta hai "Some bird is not a mammal" ❌! Answer: <strong>(A), (B), (C)</strong>.'
  },
  {
    id: 'prac-19', source: 'Practice', qno: 'P-19', module: 'mod2', type: 'MCQ', marks: 2,
    question: 'What does ¬∀x ∃y (x ≠ y ∧ Friends(x, y)) mean in simple English?',
    options: [
      '(A) Nobody has any friend.',
      '(B) There is at least one person who has no friend other than themselves.',
      '(C) Everyone is friends with themselves.',
      '(D) Every person has at least one friend.'
    ],
    answer: [1],
    solution: '<strong>Hinglish Negation:</strong> Negation andar bhejo: <code>∃x ∀y (x = y ∨ ¬Friends(x, y))</code> ≡ <code>∃x ∀y (x ≠ y → ¬Friends(x, y))</code> → "Kam se kam ek insaan aisa hai jiska khud ke alawa koi dost nahi!" Answer: <strong>(B)</strong>.'
  },
  {
    id: 'prac-20', source: 'Practice', qno: 'P-20', module: 'mod2', type: 'NAT', marks: 1,
    question: 'Let domain D = {1, 2, 3, 4} and predicate P(x, y) be true iff x < y. For how many ordered pairs (x, y) ∈ D × D is P(x, y) true? (Answer in integer)',
    natAnswer: 6, tolerance: 0,
    solution: '<strong>Hinglish Count:</strong> Pairs with x < y: (1,2), (1,3), (1,4), (2,3), (2,4), (3,4) = <code>C(4,2) = 6</code> pairs! Answer: <strong>6</strong>.'
  },

  // ---------------- MODULE 3: BAYESIAN NETWORKS (P-21 to P-30) ----------------
  {
    id: 'prac-21', source: 'Practice', qno: 'P-21', module: 'mod3', type: 'NAT', marks: 2,
    question: 'A Bayesian Network has 5 binary variables A, B, C, D, E with edges: A→C, B→C, C→D, C→E, D→E. How many minimum independent probability parameters are required?',
    natAnswer: 12, tolerance: 0,
    solution: '<strong>Hinglish Formula (∑ 2<sup>k<sub>i</sub></sup>):</strong> A(2⁰=1) + B(2⁰=1) + C(2²=4) + D(2¹=2) + E(2²=4) = <strong>12</strong>.'
  },
  {
    id: 'prac-22', source: 'Practice', qno: 'P-22', module: 'mod3', type: 'MCQ', marks: 2,
    question: 'In a BN with edges A→X, B→X, X→Y, X→Z, C→Z, Y→W, what is the Markov Blanket of node X?',
    options: ['(A) {A, B, Y, Z}', '(B) {A, B, Y, Z, C}', '(C) {A, B, Y, Z, C, W}', '(D) {A, B, C}'],
    answer: [1],
    solution: '<strong>Hinglish Formula:</strong> Parents {A,B} + Children {Y,Z} + Co-parent of Z {C} = <strong>{A, B, Y, Z, C}</strong> (W grandchild hai, bahar!). Answer: <strong>(B)</strong>.'
  },
  {
    id: 'prac-23', source: 'Practice', qno: 'P-23', module: 'mod3', type: 'NAT', marks: 2,
    question: 'In BN A → B → C, suppose A takes 3 values, B takes 4 values, and C takes 2 values. What is the minimum number of independent parameters needed for all CPTs?',
    natAnswer: 15, tolerance: 0,
    solution: '<strong>Hinglish Formula ∑(dᵢ−1)×∏d<sub>parent</sub>:</strong><br/>• A: (3−1) = 2<br/>• B: (4−1)×3 = 9<br/>• C: (2−1)×4 = 4<br/>Total = <code>2 + 9 + 4 = 15</code>! Answer: <strong>15</strong>.'
  },
  {
    id: 'prac-24', source: 'Practice', qno: 'P-24', module: 'mod3', type: 'MCQ', marks: 2,
    question: 'Consider BN: A → C ← B and C → D. Which statement is TRUE?',
    options: [
      '(A) A ⊥ B | D is TRUE',
      '(B) A ⊥ B | C is TRUE',
      '(C) A ⊥ B (unconditionally) is TRUE',
      '(D) A ⊥ D (unconditionally) is TRUE'
    ],
    answer: [2],
    solution: '<strong>Hinglish Collider Rule:</strong> Unconditionally (nothing observed), collider C blocks the path A → C ← B ⇒ <strong>A ⊥ B is TRUE ✅</strong>! Agar C ya uska descendant D observe ho gaya toh path OPEN ho jata hai! Answer: <strong>(C)</strong>.'
  },
  {
    id: 'prac-25', source: 'Practice', qno: 'P-25', module: 'mod3', type: 'MSQ', marks: 2,
    question: 'In a Diamond BN: U → V, U → W, V → Z, W → Z, which conditional independence statements are guaranteed by d-separation?',
    options: ['(A) V ⊥ W | U', '(B) U ⊥ Z | {V, W}', '(C) V ⊥ W | {U, Z}', '(D) V ⊥ W | Z'],
    answer: [0, 1],
    solution: '<strong>Hinglish Multi-Path Check:</strong><br/>• (A) Given U: Fork V←U→W blocked, Collider V→Z←W blocked (Z unobs) ⇒ TRUE ✅!<br/>• (B) Given {V,W}: Both chains U→V→Z and U→W→Z blocked ⇒ TRUE ✅!<br/>• (C) & (D) Z observed opens collider V→Z←W ⇒ FALSE ❌! Answer: <strong>(A), (B)</strong>.'
  },
  {
    id: 'prac-26', source: 'Practice', qno: 'P-26', module: 'mod3', type: 'NAT', marks: 2,
    question: 'In BN A → B → C (binary): P(A=1)=0.3, P(B=1|A=1)=0.8, P(C=1|B=1)=0.75. Find P(A=1, B=1, C=0) (rounded to 2 decimal places).',
    natAnswer: 0.06, tolerance: 0.002,
    solution: '<strong>Hinglish Calculation:</strong> <code>P(C=0|B=1) = 1 − 0.75 = 0.25</code>. Joint = <code>0.3 × 0.8 × 0.25 = 0.06</code>! Answer: <strong>0.06</strong>.'
  },
  {
    id: 'prac-27', source: 'Practice', qno: 'P-27', module: 'mod3', type: 'MCQ', marks: 1,
    question: 'In the Rain → WetGrass ← Sprinkler network, WetGrass is observed to be True. Now you look outside and see it IS raining. What happens to P(Sprinkler=True | WetGrass=True, Rain=True) compared to P(Sprinkler=True | WetGrass=True)?',
    options: ['(A) Increases', '(B) Decreases (Explaining Away)', '(C) Remains unchanged', '(D) Becomes 1'],
    answer: [1],
    solution: '<strong>Hinglish Intuition:</strong> Rain ne WetGrass ko explain kar diya ("Explaining Away" / Intercausal Reasoning), toh Sprinkler on hone ki zaroorat/probability <strong>ghat (decrease)</strong> jaati hai! Answer: <strong>(B)</strong>.'
  },
  {
    id: 'prac-28', source: 'Practice', qno: 'P-28', module: 'mod3', type: 'NAT', marks: 2,
    question: 'A 6-node binary chain BN is X₁ → X₂ → X₃ → X₄ → X₅ → X₆. How many FEWER independent parameters does this BN need compared to the full joint distribution? (Answer in integer)',
    natAnswer: 52, tolerance: 0,
    solution: '<strong>Hinglish Math:</strong> Full Joint = <code>2⁶ − 1 = 63</code>. Chain BN = <code>1 + 2 + 2 + 2 + 2 + 2 = 11</code>. Saved = <code>63 − 11 = 52</code>! Answer: <strong>52</strong>.'
  },
  {
    id: 'prac-29', source: 'Practice', qno: 'P-29', module: 'mod3', type: 'MSQ', marks: 1,
    question: 'A BN has joint distribution P(A,B,C,D) = P(A)P(B|A)P(C|A)P(D|B,C). Which statements are TRUE?',
    options: [
      '(A) D is conditionally independent of A given {B, C}',
      '(B) B is conditionally independent of C given A',
      '(C) B is conditionally independent of C given {A, D}',
      '(D) Markov Blanket of A is {B, C}'
    ],
    answer: [0, 1, 3],
    solution: '<strong>Hinglish Check:</strong> DAG: A→B, A→C, B→D, C→D. (A) Local Markov Property ✅. (B) Fork blocked by A, collider D unobs ✅. (C) D observed opens collider ❌. (D) MB(A) = Children {B,C} (no parents, no co-parents) ✅. Answer: <strong>(A), (B), (D)</strong>.'
  },
  {
    id: 'prac-30', source: 'Practice', qno: 'P-30', module: 'mod3', type: 'MCQ', marks: 1,
    question: 'A Bayesian Network over 4 binary variables has an edge between EVERY pair of nodes (forming a complete DAG). How many independent parameters does it require?',
    options: ['(A) 4', '(B) 8', '(C) 15', '(D) 16'],
    answer: [2],
    solution: '<strong>Hinglish Rule:</strong> Complete DAG mein koi conditional independence nahi hoti! Parameters = <code>1 + 2 + 4 + 8 = 15 = 2⁴ − 1</code> (same as full joint!). Answer: <strong>(C)</strong>.'
  },

  // ---------------- MODULE 4: SEARCH ALGORITHMS (P-31 to P-40) ----------------
  {
    id: 'prac-31', source: 'Practice', qno: 'P-31', module: 'mod4', type: 'MSQ', marks: 2,
    question: 'Which of the following statements about Informed & Uninformed Search are TRUE?',
    options: [
      '(A) Iterative Deepening Search (IDS) has O(b·d) space complexity and is optimal for unit step costs',
      '(B) A* Graph Search is guaranteed to be optimal if the heuristic is admissible (even if inconsistent)',
      '(C) A* Graph Search is guaranteed to be optimal if the heuristic is consistent (monotonic)',
      '(D) Every consistent heuristic with h(Goal) = 0 is also admissible'
    ],
    answer: [0, 2, 3],
    solution: '<strong>Hinglish Code AT-CG:</strong> Admissible → Tree, Consistent → Graph! So (B) is FALSE; (A), (C), (D) are TRUE! Answer: <strong>(A), (C), (D)</strong>.'
  },
  {
    id: 'prac-32', source: 'Practice', qno: 'P-32', module: 'mod4', type: 'MCQ', marks: 1,
    question: 'If heuristic h(n) = 0 for all states n, then A* Search behaves identically to:',
    options: ['(A) Depth-First Search (DFS)', '(B) Greedy Best-First Search', '(C) Uniform Cost Search (UCS)', '(D) Hill Climbing'],
    answer: [2],
    solution: '<strong>Hinglish Check:</strong> <code>f(n) = g(n) + 0 = g(n)</code>, which is exact Uniform Cost Search (UCS)! Answer: <strong>(C)</strong>.'
  },
  {
    id: 'prac-33', source: 'Practice', qno: 'P-33', module: 'mod4', type: 'MCQ', marks: 2,
    question: 'A* Search on directed graph: S→A(1), S→B(4), A→C(2), B→G(2), C→G(5) with h(A)=4, h(B)=2, h(C)=4, h(G)=0. What is the node expansion sequence? (GATE 2025 Q.44 pattern)',
    options: ['(A) S, A, C, G', '(B) S, A, B, G', '(C) S, B, G', '(D) S, A, C, B, G'],
    answer: [1],
    solution: '<strong>Hinglish Trace:</strong><br/>1. Expand <strong>S</strong> → PQ: A(1+4=5), B(4+2=6).<br/>2. Expand <strong>A</strong>(5) → C(3+4=7). PQ: B(6), C(7).<br/>3. Expand <strong>B</strong>(6) → G(6+0=6). PQ: G(6), C(7).<br/>4. Expand <strong>G</strong>(6)!<br/>Sequence: <strong>S, A, B, G</strong> → Answer: <strong>(B)</strong>.'
  },
  {
    id: 'prac-34', source: 'Practice', qno: 'P-34', module: 'mod4', type: 'MSQ', marks: 2,
    question: 'Let h₁ and h₂ be two admissible heuristics. Which of the following are ALWAYS admissible? (GATE 2024 Q.23 pattern)',
    options: ['(A) max(h₁, h₂)', '(B) 0.3·h₁ + 0.7·h₂', '(C) min(h₁, h₂)', '(D) 1.5·h₁'],
    answer: [0, 1, 2],
    solution: '<strong>Hinglish Rule:</strong> max, min, aur koi bhi convex combination (weights ≥ 0, sum = 1) hamesha <code>≤ h*</code> rehta hai ✅! <code>1.5·h₁</code> overestimate kar sakta hai ❌. Answer: <strong>(A), (B), (C)</strong>.'
  },
  {
    id: 'prac-35', source: 'Practice', qno: 'P-35', module: 'mod4', type: 'MCQ', marks: 1,
    question: 'Edge A → B has step cost c(A, B) = 2. If h(A) = 5 and h(B) = 2, what can we conclude about heuristic h?',
    options: [
      '(A) h is consistent',
      '(B) h is NOT consistent',
      '(C) h is definitely inadmissible',
      '(D) h dominates all heuristics'
    ],
    answer: [1],
    solution: '<strong>Hinglish Triangle Inequality:</strong> Consistency needs <code>h(A) ≤ c(A,B) + h(B)</code>. Yahan <code>5 ≤ 2 + 2 = 4</code> FALSE hai! So <strong>NOT consistent</strong>. Answer: <strong>(B)</strong>.'
  },
  {
    id: 'prac-36', source: 'Practice', qno: 'P-36', module: 'mod4', type: 'NAT', marks: 1,
    question: 'In a complete tree with branching factor b = 3, how many total nodes exist from depth 0 (root) up to depth d = 3 inclusive? (Answer in integer)',
    natAnswer: 40, tolerance: 0,
    solution: '<strong>Hinglish Formula:</strong> <code>1 + 3 + 9 + 27 = (3⁴ − 1)/(3 − 1) = 80/2 = 40</code>! Answer: <strong>40</strong>.'
  },
  {
    id: 'prac-37', source: 'Practice', qno: 'P-37', module: 'mod4', type: 'MSQ', marks: 1,
    question: 'Which of the following search algorithms have LINEAR space complexity O(b·d) or O(b·m)?',
    options: ['(A) Depth-First Search (DFS)', '(B) Iterative Deepening Search (IDS)', '(C) Iterative Deepening A* (IDA*)', '(D) Breadth-First Search (BFS)'],
    answer: [0, 1, 2],
    solution: '<strong>Hinglish Memory Tip:</strong> DFS, DLS, IDS, aur IDA* sab stack-based hain → linear space ✅! BFS, UCS, aur A* exponential space <code>O(b<sup>d</sup>)</code> lete hain ❌. Answer: <strong>(A), (B), (C)</strong>.'
  },
  {
    id: 'prac-38', source: 'Practice', qno: 'P-38', module: 'mod4', type: 'MCQ', marks: 2,
    question: 'Suppose h₁ and h₂ are two consistent heuristics such that h₂(n) ≥ h₁(n) for all states n. Ignoring tie-breaking, which statement is TRUE for A* search?',
    options: [
      '(A) A* with h₂ expands strictly MORE nodes than h₁',
      '(B) A* with h₂ expands at most as many nodes as h₁ (h₂ dominates h₁)',
      '(C) A* with h₁ finds a cheaper path than h₂',
      '(D) Neither is optimal'
    ],
    answer: [1],
    solution: '<strong>Hinglish Rule:</strong> Bada admissible/consistent heuristic (closer to h*) zyada informed hota hai aur <strong>kam ya equal nodes</strong> expand karta hai ("Dominance")! Answer: <strong>(B)</strong>.'
  },
  {
    id: 'prac-39', source: 'Practice', qno: 'P-39', module: 'mod4', type: 'MCQ', marks: 1,
    question: 'Why can Greedy Best-First Search (f(n) = h(n)) return a suboptimal solution even when h(n) is admissible and consistent?',
    options: [
      '(A) It ignores the heuristic h(n)',
      '(B) It ignores the path cost g(n) already incurred from the start state',
      '(C) It uses a FIFO queue',
      '(D) It cannot handle unit step costs'
    ],
    answer: [1],
    solution: '<strong>Hinglish Explanation:</strong> Greedy sirf <code>h(n)</code> dekhta hai aur <code>g(n)</code> (ab tak ka kharcha) bilkul ignore kar deta hai — isliye bahut mehenga initial step bhi le leta hai! Answer: <strong>(B)</strong>.'
  },
  {
    id: 'prac-40', source: 'Practice', qno: 'P-40', module: 'mod4', type: 'NAT', marks: 2,
    question: 'In IDA* Search, start state S has h(S) = 3 (so Iteration 1 cutoff = 3). Expanding S generates A(g=2, h=3) and B(g=1, h=3), both exceeding cutoff 3. What will be the f-cost cutoff for Iteration 2? (Answer in integer)',
    natAnswer: 4, tolerance: 0,
    solution: '<strong>Hinglish IDA* Rule:</strong> Naya cutoff = <strong>minimum exceeded f-value</strong>! Yahan <code>f(A)=5</code>, <code>f(B)=4</code> ⇒ <code>min(5, 4) = 4</code>! Answer: <strong>4</strong>.'
  },

  // ---------------- MODULE 5: ADVERSARIAL SEARCH (P-41 to P-50) ----------------
  {
    id: 'prac-41', source: 'Practice', qno: 'P-41', module: 'mod5', type: 'MCQ', marks: 1,
    question: 'With ideal (best) move ordering in a game tree of branching factor b and depth m, the time complexity of Alpha-Beta pruning reduces from O(b<sup>m</sup>) to:',
    options: ['(A) O(b·m)', '(B) O(b<sup>m/2</sup>)', '(C) O(m·log b)', '(D) O(b<sup>m−1</sup>)'],
    answer: [1],
    solution: '<strong>Hinglish Formula:</strong> Effective branching factor becomes <code>√b</code> ⇒ <code>O((√b)<sup>m</sup>) = O(b<sup>m/2</sup>)</code>! Answer: <strong>(B)</strong>.'
  },
  {
    id: 'prac-42', source: 'Practice', qno: 'P-42', module: 'mod5', type: 'NAT', marks: 2,
    question: 'In a 2-level game tree (MAX root → 2 MIN children → 2 leaves each), leaf utilities from left to right are [4, 7, 2, 9]. How many leaf nodes are PRUNED by left-to-right Alpha-Beta pruning?',
    natAnswer: 1, tolerance: 0,
    solution: '<strong>Hinglish Trace:</strong> Left MIN returns 4 ⇒ MAX α=4. Right MIN sees 2 ⇒ β=2 ≤ α(4) ⇒ Leaf <strong>9</strong> pruned! Count = <strong>1</strong>.'
  },
  {
    id: 'prac-43', source: 'Practice', qno: 'P-43', module: 'mod5', type: 'NAT', marks: 2,
    question: '3-level Minimax tree: Root MAX → 2 MIN nodes → 2 MAX nodes each → 8 leaves from left to right: [3, 5, 2, 9, 12, 5, 23, 23]. What is the Minimax value at the Root? (Answer in integer)',
    natAnswer: 12, tolerance: 0,
    solution: '<strong>Hinglish Backprop:</strong><br/>• Level 2 (MAX): max(3,5)=5, max(2,9)=9, max(12,5)=12, max(23,23)=23.<br/>• Level 1 (MIN): min(5,9)=5, min(12,23)=12.<br/>• Root (MAX): max(5,12) = <strong>12</strong>!'
  },
  {
    id: 'prac-44', source: 'Practice', qno: 'P-44', module: 'mod5', type: 'NAT', marks: 2,
    question: '2-level game tree: Root MAX → 3 MIN children → 2 leaves each: [8, 10], [5, 12], [3, 9]. How many leaf nodes are PRUNED by left-to-right Alpha-Beta pruning?',
    natAnswer: 2, tolerance: 0,
    solution: '<strong>Hinglish Trace:</strong> MIN1 returns 8 ⇒ MAX α=8. MIN2 sees 5 ≤ 8 ⇒ prune <strong>12</strong>! MIN3 sees 3 ≤ 8 ⇒ prune <strong>9</strong>! Total pruned = <strong>2</strong>.'
  },
  {
    id: 'prac-45', source: 'Practice', qno: 'P-45', module: 'mod5', type: 'MCQ', marks: 2,
    question: 'Game tree where Root is MIN with left child utility 10 and right child MAX having children (x, 4). For what range of x will the right child 4 be pruned by α–β pruning? (GATE 2025 Q.43 pattern)',
    options: ['(A) x ∈ (−∞, 10]', '(B) x ∈ [10, ∞)', '(C) x ∈ [4, 10]', '(D) x ∈ (−∞, 4]'],
    answer: [1],
    solution: '<strong>Hinglish Shortcut:</strong> Root MIN sees 10 ⇒ <code>β = 10</code>. Right MAX sees x ⇒ <code>α = x</code>. Prune iff <code>β ≤ α ⇒ 10 ≤ x ⇒ x ∈ [10, ∞)</code>! Answer: <strong>(B)</strong>.'
  },
  {
    id: 'prac-46', source: 'Practice', qno: 'P-46', module: 'mod5', type: 'MSQ', marks: 1,
    question: 'Which of the following statements about Alpha-Beta pruning are ALWAYS TRUE?',
    options: [
      '(A) It always returns the exact same root value as standard Minimax',
      '(B) The number of pruned nodes depends on the ordering of child nodes',
      '(C) Its space complexity is O(b·m)',
      '(D) It can sometimes miss the optimal move to save time'
    ],
    answer: [0, 1, 2],
    solution: '<strong>Hinglish Check:</strong> Alpha-Beta kabhi optimal move miss nahi karta (D ❌)! Baaki (A), (B), (C) teeno 100% TRUE hain! Answer: <strong>(A), (B), (C)</strong>.'
  },
  {
    id: 'prac-47', source: 'Practice', qno: 'P-47', module: 'mod5', type: 'MCQ', marks: 1,
    question: 'To achieve maximum pruning in Alpha-Beta search, in what order should children be explored?',
    options: [
      '(A) Worst moves first at both MAX and MIN nodes',
      '(B) Best move for MAX first at MAX nodes, and best move for MIN first at MIN nodes',
      '(C) Random order',
      '(D) Reverse alphabetical order'
    ],
    answer: [1],
    solution: '<strong>Hinglish Intuition:</strong> MAX pe sabse bada value pehle mil jaye (high α) aur MIN pe sabse chhota value pehle mil jaye (low β), toh turant <code>β ≤ α</code> trigger hota hai! Answer: <strong>(B)</strong>.'
  },
  {
    id: 'prac-48', source: 'Practice', qno: 'P-48', module: 'mod5', type: 'NAT', marks: 2,
    question: '2-level Minimax tree where Root is MIN → 3 MAX children → leaves [4, 9], [2, 6], [7, 1]. What is the Minimax value at the Root? (Answer in integer)',
    natAnswer: 6, tolerance: 0,
    solution: '<strong>Hinglish Backprop:</strong> MAX1=max(4,9)=9, MAX2=max(2,6)=6, MAX3=max(7,1)=7. Root MIN = <code>min(9, 6, 7) = 6</code>! Answer: <strong>6</strong>.'
  },
  {
    id: 'prac-49', source: 'Practice', qno: 'P-49', module: 'mod5', type: 'MCQ', marks: 1,
    question: 'In a two-player zero-sum game, if MAX achieves a terminal utility of +15, what is MIN\'s utility at that same terminal state?',
    options: ['(A) +15', '(B) 0', '(C) −15', '(D) 1/15'],
    answer: [2],
    solution: '<strong>Hinglish Definition:</strong> Zero-sum ka matlab <code>Utility(MAX) + Utility(MIN) = 0</code> ⇒ MIN = <strong>−15</strong>! Answer: <strong>(C)</strong>.'
  },
  {
    id: 'prac-50', source: 'Practice', qno: 'P-50', module: 'mod5', type: 'NAT', marks: 1,
    question: 'How many terminal leaf nodes are evaluated by standard Minimax (without pruning) in a complete game tree with branching factor b = 3 and depth m = 4?',
    natAnswer: 81, tolerance: 0,
    solution: '<strong>Hinglish Formula:</strong> Complete tree leaves = <code>b<sup>m</sup> = 3⁴ = 81</code>! Answer: <strong>81</strong>.'
  },

  // ---------------- MODULE 6: BN INFERENCE & SAMPLING (P-51 to P-60) ----------------
  {
    id: 'prac-51', source: 'Practice', qno: 'P-51', module: 'mod6', type: 'NAT', marks: 2,
    question: 'In BN A → B, P(A=T)=0.4, P(B=T|A=T)=0.8, P(B=T|A=F)=0.2. Using Likelihood Weighting with evidence B=T, suppose a sample generates A=T. What weight w is assigned to this sample?',
    natAnswer: 0.8, tolerance: 0.01,
    solution: '<strong>Hinglish Formula:</strong> <code>w = P(Evidence | Parents) = P(B=T | A=T) = 0.8</code>! Answer: <strong>0.8</strong>.'
  },
  {
    id: 'prac-52', source: 'Practice', qno: 'P-52', module: 'mod6', type: 'MCQ', marks: 1,
    question: 'In Gibbs Sampling for a Bayesian Network, each non-evidence variable X is resampled from the conditional distribution of X given its:',
    options: ['(A) Parents only', '(B) Children only', '(C) Markov Blanket', '(D) Evidence variables only'],
    answer: [2],
    solution: '<strong>Hinglish Rule:</strong> Gibbs Sampling har non-evidence node ko <code>P(X | MB(X))</code> se resample karta hai! Answer: <strong>(C)</strong>.'
  },
  {
    id: 'prac-53', source: 'Practice', qno: 'P-53', module: 'mod6', type: 'NAT', marks: 2,
    question: 'In BN A → B (binary): P(A=T)=0.4, P(B=T|A=T)=0.5, P(B=T|A=F)=0.2. Compute the exact marginal probability P(B=T) (rounded to 2 decimal places).',
    natAnswer: 0.32, tolerance: 0.005,
    solution: '<strong>Hinglish Sum-Out:</strong> <code>P(B=T) = P(A=T)P(B=T|A=T) + P(A=F)P(B=T|A=F) = (0.4×0.5) + (0.6×0.2) = 0.20 + 0.12 = 0.32</code>! Answer: <strong>0.32</strong>.'
  },
  {
    id: 'prac-54', source: 'Practice', qno: 'P-54', module: 'mod6', type: 'NAT', marks: 2,
    question: 'Using the same BN from P-53 (P(A=T)=0.4, P(B=T|A=T)=0.5, P(B=T|A=F)=0.2), find the exact posterior P(A=T | B=T) (rounded to 3 decimal places).',
    natAnswer: 0.625, tolerance: 0.005,
    solution: '<strong>Hinglish Bayes/VE:</strong> <code>P(A=T, B=T) = 0.4 × 0.5 = 0.20</code>; <code>P(B=T) = 0.32</code> ⇒ <code>0.20 / 0.32 = 5/8 = 0.625</code>! Answer: <strong>0.625</strong>.'
  },
  {
    id: 'prac-55', source: 'Practice', qno: 'P-55', module: 'mod6', type: 'MSQ', marks: 1,
    question: 'Which of the following are APPROXIMATE inference algorithms for Bayesian Networks? (GATE 2025 Q.26 pattern)',
    options: ['(A) Prior Sampling', '(B) Likelihood Weighting', '(C) Variable Elimination', '(D) Gibbs Sampling'],
    answer: [0, 1, 3],
    solution: '<strong>Hinglish Rule:</strong> Variable Elimination <strong>Exact</strong> hai; baaki teeno (A, B, D) Sampling = Approximate hain! Answer: <strong>(A), (B), (D)</strong>.'
  },
  {
    id: 'prac-56', source: 'Practice', qno: 'P-56', module: 'mod6', type: 'MCQ', marks: 2,
    question: 'During Variable Elimination on binary variables, suppose hidden variable X appears ONLY in two factors f₁(X, A, B) and f₂(X, B, C). After multiplying them and summing out X, how many entries will the resulting new factor have?',
    options: ['(A) 4', '(B) 8', '(C) 16', '(D) 2'],
    answer: [1],
    solution: '<strong>Hinglish Factor Size:</strong> Multiply → <code>f(X, A, B, C)</code>. Sum-out X → bacha <code>f<sub>new</sub>(A, B, C)</code> (3 binary vars ⇒ <code>2³ = 8</code> entries)! Answer: <strong>(B)</strong>.'
  },
  {
    id: 'prac-57', source: 'Practice', qno: 'P-57', module: 'mod6', type: 'NAT', marks: 1,
    question: 'In Rejection Sampling, 100 prior samples are generated. Only 20 samples are consistent with evidence E=T, and out of those 20, 15 have Q=T. What is the estimated P(Q=T | E=T)?',
    natAnswer: 0.75, tolerance: 0.01,
    solution: '<strong>Hinglish Formula:</strong> Rejected 80 samples ignore karo! Estimate = <code>15 / 20 = 0.75</code>! Answer: <strong>0.75</strong>.'
  },
  {
    id: 'prac-58', source: 'Practice', qno: 'P-58', module: 'mod6', type: 'NAT', marks: 2,
    question: 'Likelihood Weighting generates 3 weighted samples with evidence E=T: Sample 1 (Q=T, w=0.6), Sample 2 (Q=F, w=0.2), Sample 3 (Q=T, w=0.2). What is the estimated P(Q=T | E=T)?',
    natAnswer: 0.8, tolerance: 0.01,
    solution: '<strong>Hinglish Formula:</strong> Weight sum for Q=T is <code>0.6 + 0.2 = 0.8</code>. Total weight = <code>0.6 + 0.2 + 0.2 = 1.0</code>. Ratio = <code>0.8 / 1.0 = 0.8</code>! Answer: <strong>0.8</strong>.'
  },
  {
    id: 'prac-59', source: 'Practice', qno: 'P-59', module: 'mod6', type: 'MCQ', marks: 1,
    question: 'What is the primary disadvantage of Rejection Sampling that Likelihood Weighting solves?',
    options: [
      '(A) Rejection sampling cannot handle binary variables',
      '(B) Rejection sampling discards almost all samples when the evidence event is rare',
      '(C) Rejection sampling requires computing the Markov Blanket',
      '(D) Rejection sampling is an exact inference algorithm'
    ],
    answer: [1],
    solution: '<strong>Hinglish Intuition:</strong> Rare evidence pe Rejection Sampling 99%+ samples phenk deta hai; Likelihood Weighting evidence ko fix karke 0% samples reject karta hai! Answer: <strong>(B)</strong>.'
  },
  {
    id: 'prac-60', source: 'Practice', qno: 'P-60', module: 'mod6', type: 'MSQ', marks: 2,
    question: 'Which of the following statements about Variable Elimination (VE) are TRUE?',
    options: [
      '(A) The runtime of VE depends strongly on the variable elimination ordering',
      '(B) On singly-connected BNs (polytrees), VE runs in time linear in network size',
      '(C) On general multiply-connected BNs, exact inference via VE is NP-hard (#P-hard)',
      '(D) VE always runs in O(n²) time for any Bayesian Network'
    ],
    answer: [0, 1, 2],
    solution: '<strong>Hinglish Fact:</strong> (A) Treewidth/ordering pe depend karta hai ✅. (B) Polytrees pe linear ✅. (C) General BNs pe NP-hard/#P-hard ✅. (D) Galat ❌. Answer: <strong>(A), (B), (C)</strong>.'
  }
];
