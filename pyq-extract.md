# GATE DA - AI syllabus PYQ extract (2024, 2025, 2026)

Sources:
- `DA24S1.pdf` = GATE DA 2024 (organising institute IISc Bengaluru), 65 questions, 41 pages
- `DA2025.pdf` = GATE DA 2025 (organising institute IIT Roorkee), 65 questions, 34 pages
- `DA.pdf` = **GATE DA 2026** (organising institute IIT Guwahati; the page header logo reads "GATE 2026 IIT Guwahati", and Q.19 and Q.21 use the number 2026), 65 questions, 39 pages

Marks scheme (same in all three papers): Q.1-Q.5 GA 1 mark, Q.6-Q.10 GA 2 marks, Q.11-Q.35 1 mark, Q.36-Q.65 2 marks.

**Answer keys:** none of the three PDFs contains an answer key. Every answer below is **(answer derived, not from key)**, with the working shown.

Topic numbering used below:
1. Propositional logic
2. Predicate / first-order logic
3. Bayesian networks / conditional independence
4. Uninformed search
5. Informed search
6. Adversarial search
7. Exact / approximate inference

---

## GATE DA 2024

### GATE DA 2024 Q.23 - 1 mark - MCQ
**Topic:** 5. Informed search (admissible heuristics)

Let h1 and h2 be two admissible heuristics used in A* search.
Which ONE of the following expressions is always an admissible heuristic?
- (A) h1 + h2
- (B) h1 × h2
- (C) h1 / h2, (h2 ≠ 0)
- (D) |h1 − h2|

**Answer: (D)** (answer derived, not from key)
Working: since h1, h2 ≥ 0, we get |h1 − h2| ≤ max(h1, h2) ≤ h*, so it never overestimates. A sum, product or ratio can exceed h*. For example, h1 = h2 = h* = 4 gives a sum of 8 and a product of 16, and h1 = 4, h2 = 0.5 gives a ratio of 8 > 4.

---

### GATE DA 2024 Q.24 - 1 mark - MCQ
**Topic:** 3. Bayesian networks / conditional independence

Consider five random variables U, V, W, X, and Y whose joint distribution satisfies:

P(U, V, W, X, Y) = P(U) P(V) P(W | U, V) P(X | W) P(Y | W)

Which ONE of the following statements is FALSE?
- (A) Y is conditionally independent of V given W
- (B) X is conditionally independent of U given W
- (C) U and V are conditionally independent given W
- (D) Y and X are conditionally independent given W

**Answer: (C)** (answer derived, not from key)
Working: the DAG is U → W ← V, W → X, W → Y. W is a collider (v-structure) between U and V. Observing W *activates* the path U → W ← V (explaining away), so U and V are dependent given W, which makes (C) false. In (A), (B) and (D) every path passes through W as a chain or fork node, and observing W blocks it, so those statements are true.

---

### GATE DA 2024 Q.25 - 1 mark - MCQ
**Topic:** 6. Adversarial search (alpha-beta)

Consider the following statement:
In adversarial search, α–β pruning can be applied to game trees of any depth where α is the **(m)** value choice we have formed so far at any choice point along the path for the MAX player and β is the **(n)** value choice we have formed so far at any choice point along the path for the MIN player.

Which ONE of the following choices of (m) and (n) makes the above statement valid?
- (A) (m) = highest, (n) = highest
- (B) (m) = lowest, (n) = highest
- (C) (m) = highest, (n) = lowest
- (D) (m) = lowest, (n) = lowest

**Answer: (C)** (answer derived, not from key)
Working: α is the best (highest) value found so far for MAX. β is the best (lowest) value found so far for MIN. This is the textbook (Russell & Norvig) definition.

---

### GATE DA 2024 Q.29 - 1 mark - MSQ
**Topic:** 1. Propositional logic (tautology)

Let x and y be two propositions. Which of the following statements is a tautology / are tautologies?
- (A) (¬x ∧ y) ⟹ (y ⟹ x)
- (B) (x ∧ ¬y) ⟹ (¬x ⟹ y)
- (C) (¬x ∧ y) ⟹ (¬x ⟹ y)
- (D) (x ∧ ¬y) ⟹ (y ⟹ x)

**Answer: (B), (C), (D)** (answer derived, not from key)
Working: an implication can fail only when its premise is true, so check the single assignment that makes each premise true.
- (A) The premise needs x = F, y = T. Then y ⟹ x = T ⟹ F = F, so the whole formula is F. **Not a tautology.**
- (B) The premise needs x = T, y = F. Then ¬x = F, so ¬x ⟹ y = T. **Tautology.**
- (C) The premise needs x = F, y = T. Then ¬x ⟹ y = T ⟹ T = T. **Tautology.**
- (D) The premise needs x = T, y = F. Then y ⟹ x = F ⟹ T = T. **Tautology.**

---

### GATE DA 2024 Q.44 - 2 marks - MCQ
**Topic:** 4. Uninformed search (BFS vs DFS)

Consider a state space where the start state is number 1. The successor function for the state numbered n returns two states numbered n+1 and n+2. Assume that the states in the unexpanded state list are expanded in the ascending order of numbers and the previously expanded states are not added to the unexpanded state list.
Which ONE of the following statements about breadth-first search (BFS) and depth-first search (DFS) is true, when reaching the goal state number 6?
- (A) BFS expands more states than DFS.
- (B) DFS expands more states than BFS.
- (C) Both BFS and DFS expand equal number of states.
- (D) Both BFS and DFS do not reach the goal state number 6.

**Answer: (C)** (answer derived, not from key)
Working: children are generated in the order n+1 then n+2, and already-expanded states are skipped.
- BFS expands 1 (generating 2, 3), then 2 (3, 4), then 3 (4, 5), then 4 (5, 6). Goal 6 is generated at this point. If the goal test is applied at expansion instead, BFS also expands 5 and then reaches 6.
- DFS takes the smallest child first. It expands 1 (generating 2, 3), then 2 (3, 4), then 3 (4, 5), then 4 (5, 6), and goal 6 appears. If the goal test is applied at expansion, DFS also expands 5 and then reaches 6.
- Under either convention both searches expand exactly the same set ({1, 2, 3, 4} or {1, 2, 3, 4, 5}), so the counts are equal.

---

### GATE DA 2024 Q.54 - 2 marks - MSQ
**Topic:** 2. Predicate / first-order logic (English → FOL)

Let game(ball, rugby) be true if the ball is used in rugby and false otherwise.
Let shape(ball, round) be true if the ball is round and false otherwise.
Consider the following logical sentences:
- s1: ∀ball ¬game(ball, rugby) ⟹ shape(ball, round)
- s2: ∀ball ¬shape(ball, round) ⟹ game(ball, rugby)
- s3: ∀ball game(ball, rugby) ⟹ ¬shape(ball, round)
- s4: ∀ball shape(ball, round) ⟹ ¬game(ball, rugby)

Which of the following choices is/are logical representations of the assertion "All balls are round except balls used in rugby"?
- (A) s1 ∧ s3
- (B) s1 ∧ s2
- (C) s2 ∧ s3
- (D) s3 ∧ s4

**Answer: (A), (C)** (answer derived, not from key)
Working: the assertion has two parts. Non-rugby balls are round, which is s1. Rugby balls are not round, which is s3. The sentence s2 is the contrapositive of s1, so s2 ≡ s1. The sentence s4 is the contrapositive of s3, so s4 ≡ s3. Therefore s1 ∧ s3 (A) and s2 ∧ s3 (C) both express the assertion. Option (B) reduces to s1 only, and option (D) reduces to s3 only, so each captures only half of the assertion.

---

### GATE DA 2024 Q.64 - 2 marks - NAT
**Topic:** 3. Bayesian networks (joint probability from factorisation / CPTs)

Given the following Bayesian Network consisting of four Bernoulli random variables and the associated conditional probability tables:

**Figure (diamond-shaped BN):** U → V, U → W, V → Z, W → Z. U is the only root. V and W each have the single parent U. Z has parents V and W.

CPTs:

| | P(·) |
|---|---|
| U = 0 | 0.5 |
| U = 1 | 0.5 |

| | P(V=0 \| ·) | P(V=1 \| ·) |
|---|---|---|
| U = 0 | 0.5 | 0.5 |
| U = 1 | 0.5 | 0.5 |

| | P(W=0 \| ·) | P(W=1 \| ·) |
|---|---|---|
| U = 0 | 1 | 0 |
| U = 1 | 0 | 1 |

| | | P(Z=0 \| ·) | P(Z=1 \| ·) |
|---|---|---|---|
| V = 0 | W = 0 | 0.5 | 0.5 |
| V = 0 | W = 1 | 1 | 0 |
| V = 1 | W = 0 | 1 | 0 |
| V = 1 | W = 1 | 0.5 | 0.5 |

The value of P(U = 1, V = 1, W = 1, Z = 1) = ______ (rounded off to three decimal places).

**Answer: 0.125** (answer derived, not from key)
Working: P(U=1) · P(V=1 | U=1) · P(W=1 | U=1) · P(Z=1 | V=1, W=1) = 0.5 × 0.5 × 1 × 0.5 = 0.125.

---

## GATE DA 2025

### GATE DA 2025 Q.15 - 1 mark - MCQ
**Topic:** 1. Propositional logic (logical equivalence)

Let p and q be any two propositions. Consider the following propositional statements.
S1 : p → q, S2 : ¬p ∧ q, S3 : ¬p ∨ q, S4 : ¬p ∨ ¬q,
where ∧ denotes conjunction (AND operation), ∨ denotes disjunction (OR operation), and ¬ denotes negation (NOT operation). Which one of the following options is correct? (Note: ≡ denotes logical equivalence)
- (A) S1 ≡ S3
- (B) S2 ≡ S3
- (C) S2 ≡ S4
- (D) S1 ≡ S4

**Answer: (A)** (answer derived, not from key)
Working: p → q ≡ ¬p ∨ q, which is S3. The other pairs differ on some assignment. For example, p = F, q = F makes S3 true and S2 false, and p = T, q = T makes S1 true and S4 false.

---

### GATE DA 2025 Q.26 - 1 mark - MSQ
**Topic:** 7. Exact / approximate inference in Bayesian networks

Which of the following statements is/are correct in a Bayesian network?
- (A) Variable elimination is an approximate inference algorithm
- (B) Gibbs sampling is an exact inference algorithm
- (C) Variable elimination is used to determine conditional probabilities
- (D) Rejection sampling is an approximate inference algorithm

**Answer: (C), (D)** (answer derived, not from key)
Working: variable elimination is an *exact* inference algorithm that computes conditional (posterior) probabilities P(Query | evidence). Gibbs sampling and rejection sampling are sampling-based, so both are *approximate* (stochastic) inference methods.

---

### GATE DA 2025 Q.43 - 2 marks - MCQ
**Topic:** 6. Adversarial search (alpha-beta pruning conditions)

Consider game trees Tree-1 and Tree-2 as shown. The first level is a MAX agent and the second level is a MIN agent. The value in the square node is the output of the utility function.

**Figure:**
- **Tree-1:** the root A is a MAX node with two children, read left to right.
  - The left child is a terminal (square) node with utility **2**.
  - The right child is node **B**, a MIN node with two terminal children: the left child has utility **x** and the right child has utility **1**. The edge from B to this right child is drawn dotted, marking the branch that might be pruned.
- **Tree-2:** the root C is a MAX node with two MIN children, D (left) and E (right).
  - D has terminal children **5** (left) and **y** (right).
  - E has a terminal left child **2** and a right child that is an unexpanded subtree drawn as a triangle. The edge from E to the triangle is dotted, marking the branch that might be pruned.

For what ranges of x and y will the right child of node B and the right child of node E be pruned by the alpha-beta pruning algorithm?
- (A) x ∈ [1, ∞) and y ∈ (−∞, 2]
- (B) x ∈ (−∞, 2] and y ∈ (−∞, 5]
- (C) x ∈ (−∞, 2] and y ∈ [2, ∞)
- (D) x ∈ [1, ∞) and y ∈ (−∞, 5]

**Answer: (C)** (answer derived, not from key)
Working:
- **Tree-1:** after the left leaf, α = 2 at A. At B, after seeing x, B ≤ x, so β = x. A cutoff happens when β ≤ α, which means x ≤ 2. So x ∈ (−∞, 2].
- **Tree-2:** D = min(5, y), so α = min(5, y) at C. At E, after seeing the leaf 2, β = 2. A cutoff needs 2 ≤ min(5, y), which means y ≥ 2. So y ∈ [2, ∞).
- This uses the standard prune-on-equality convention (α ≥ β).

---

### GATE DA 2025 Q.44 - 2 marks - MCQ
**Topic:** 5. Informed search (A* expansion order)

The state graph shows the action cost along the edges and the heuristic function h associated with each state.

**Figure (directed state graph):**
- Edges with costs:
  - S → A, cost 4
  - S → E, cost 1
  - A → B, cost 2
  - B → C, cost 2
  - E → C, cost 2
  - C → D, cost 3
  - D → G, cost 3
- Heuristics: h(A) = 2, h(B) = 2, h(C) = 6, h(E) = 6, h(D) = 2, h(G) = 0. No h value is drawn for the start node S.
- G is the goal.

Suppose A* algorithm is applied on this state graph using priority queue to store the frontier. In what sequence are the nodes expanded?
- (A) S, A, E, C, B, D, G
- (B) S, E, A, C, B, D, G
- (C) S, A, E, B, C, D, G
- (D) S, A, B, E, C, D, G

**Answer: (C)** (answer derived, not from key)
Working (f = g + h):
1. Expand S. The frontier is A (f = 4 + 2 = 6) and E (f = 1 + 6 = 7).
2. Expand A (f = 6). This adds B (g = 6, f = 8). The frontier is E (7) and B (8).
3. Expand E (f = 7). This adds C (g = 3, f = 9). The frontier is B (8) and C (9).
4. Expand B (f = 8). It offers C with g = 8, which is worse than 3, so the frontier is unchanged.
5. Expand C (f = 9). This adds D (g = 6, f = 8).
6. Expand D (f = 8). This adds G (g = 9, f = 9).
7. Expand G.

The expansion order is S, A, E, B, C, D, G, with path cost 9 along S → E → C → D → G.
Side note: h is admissible but not consistent, because h(C) = 6 > c(C, D) + h(D) = 3 + 2 = 5. The inconsistency does not change the expansion order here.

---

## GATE DA 2026 (DA.pdf)

### GATE DA 2026 Q.13 - 1 mark - MCQ
**Topic:** 4. Uninformed search (classification of algorithms)

Which of the following algorithms is NOT an example of uninformed search?
- (A) Breadth First Search
- (B) Depth First Search
- (C) A* Search
- (D) Depth-limited Search

**Answer: (C)** (answer derived, not from key)
Working: A* uses a heuristic h(n), which makes it informed. BFS, DFS and depth-limited search are blind (uninformed) searches.

---

### GATE DA 2026 Q.14 - 1 mark - MCQ
**Topic:** 2. Predicate / first-order logic (English → FOL, quantifier equivalence)

Which of the following statements is NOT true? (The names of the predicates are intuitive.)
- (A) ∀x ∀y Classmate(x, y) ⇒ Classmate(y, x)
- (B) ∀x Likes(x, Icecream) ⇒ ¬∃x ¬Likes(x, Icecream)
- (C) "Each king is a person" is equivalent to ∀x IsKing(x) ∧ IsPerson(x)
- (D) "All humans are mortal" is equivalent to ∀x IsHuman(x) ⇒ IsMortal(x)

**Answer: (C)** (answer derived, not from key)
Working:
- (C) is wrong. "Each king is a person" is ∀x IsKing(x) ⇒ IsPerson(x). Using ∧ with ∀ would claim that everything is a king and a person, which is the classic ∀/∧ mistake.
- (A) is true because the classmate relation is symmetric.
- (B) is valid because ∀x P(x) ≡ ¬∃x ¬P(x).
- (D) is the correct translation.

---

### GATE DA 2026 Q.24 - 1 mark - MSQ
**Topic:** 1. Propositional logic (entailment)

Sentence X is said to entail Sentence Y if whenever X is TRUE, Y also must hold TRUE.
Which of the following statements is/are correct if X entails Y?
- (A) X ⇒ Y
- (B) X ∧ ¬Y is FALSE
- (C) if X then Y
- (D) if Y then X

**Answer: (A), (B), (C)** (answer derived, not from key)
Working: X ⊨ Y holds iff X ⇒ Y is valid (the deduction theorem) iff X ∧ ¬Y is unsatisfiable (proof by refutation). "If X then Y" restates X ⇒ Y. Option (D) is the converse, which does not follow.

---

### GATE DA 2026 Q.30 - 1 mark - NAT
**Topic:** 6. Adversarial search (minimax)

Consider the game tree for a two-player turn-taking minimax game as shown in the figure. The value of a terminal node represents the utility of the game state if the game ends there. The numbers written next to the edges denote the strategies.
There are two players MAX and MIN. At any particular state of the game, MAX prefers to move to a state of maximum value. On the other hand, MIN prefers to move to a state of minimum value.
Suppose MAX starts the game at the root and has three strategies: 1, 2 and 3. Next, MIN plays and also has three strategies: 1, 2 and 3. The game ends there. Both players always take optimal strategies throughout the game.
At the root, the best strategy for MAX is ______. (Answer in integer)

**Figure (two-ply game tree):**
- The root is a MAX node with three edges labelled 1, 2 and 3. Each edge leads to a MIN node.
- Each MIN node has three edges labelled 1, 2 and 3, each leading to a terminal node. Terminal utilities by edge:
  - MIN node under MAX strategy 1: 1 → **8**, 2 → **6**, 3 → **−1**
  - MIN node under MAX strategy 2: 1 → **1**, 2 → **5**, 3 → **7**
  - MIN node under MAX strategy 3: 1 → **−4**, 2 → **−3**, 3 → **−12**

**Answer: 2** (answer derived, not from key)
Working: the MIN values are min(8, 6, −1) = −1, min(1, 5, 7) = 1 and min(−4, −3, −12) = −12. MAX takes the largest, max(−1, 1, −12) = 1, which comes from strategy **2**.

---

### GATE DA 2026 Q.38 - 2 marks - MCQ
**Topic:** 1. Propositional logic (English → logic, equivalence)

Assume that a Creative (C) person will Succeed (S) if the person is also Disciplined (D), but will not succeed otherwise. Now, consider the following statements:
- (i) C ∧ S ⇔ D
- (ii) C ⇒ (S ⇔ D)
- (iii) C ⇔ ((D ⇒ S) ∨ ¬S)

Which of the following options is correct?
- (A) Both (i) and (ii) are TRUE
- (B) Only (ii) is TRUE
- (C) Both (ii) and (iii) are TRUE
- (D) Only (iii) is TRUE

**Answer: (B)** (answer derived, not from key)
Working:
- The sentence says that for a creative person, S holds exactly when D holds. That is C ⇒ ((D ⇒ S) ∧ (¬D ⇒ ¬S)) ≡ C ⇒ (S ⇔ D), which is (ii).
- (i) fails at C = F, D = T, where (ii) is true but (i) gives F ⇔ T = F. Read literally, (i) says every disciplined person is creative and successful.
- (iii): (D ⇒ S) ∨ ¬S = ¬D ∨ S ∨ ¬S = T, so (iii) ≡ C ⇔ T ≡ C. It just asserts "C" and does not capture the sentence.

---

### GATE DA 2026 Q.48 - 2 marks - MSQ
**Topic:** 2. Predicate / first-order logic (validity)

Let P(x) be a predicate.
Which of the following statements is/are NOT valid in first-order logic?
- (A) ∀x P(x) ⇒ ∃x P(x)
- (B) ∃x P(x) ⇒ ∀x P(x)
- (C) ∃x P(x) ⇔ ∀x P(x)
- (D) ∀x P(x) ⇒ ∃x ¬P(x)

**Answer: (B), (C), (D)** (answer derived, not from key)
Working:
- (A) is valid because FOL domains are non-empty.
- (B) fails on the domain {a, b} with P(a) = T and P(b) = F.
- (C) fails on the same model because its ⇒ direction is (B).
- (D) fails on any model where P is true everywhere: the antecedent is T and the consequent is F.

---

## Borderline items (NOT counted in the tables below)

These questions touch AI keywords but belong to DSA graph traversal, ML or pure probability. They are listed so nothing is lost.

- **GATE DA 2024 Q.14** (1 mark, MCQ, DSA graph traversal): DFS on an undirected unweighted graph from s, where d[u] is the shortest-path length from s. Let (u, v) be an edge with d[u] < d[v]. If the edge is explored first in the direction u → v, it becomes a ___ edge. Options: (A) tree, (B) cross, (C) back, (D) gray. **Answer (A) tree** (derived). Undirected DFS has only tree and back edges, and a back edge is first explored from the descendant toward the ancestor.
- **GATE DA 2025 Q.65** (2 marks, NAT, DSA graph traversal): directed graph with V = {0, ..., 100} and E = {(i, j) : 0 < j − i ≤ 2}. Adjacency lists are in decreasing vertex order, and DFS starts at 0. How many vertices are discovered after vertex 50? **Answer 75** (derived). The discovery order is 0, 2, 4, ..., 100, then 99, 97, ..., 1. After 50 come 25 evens (52 to 100) and 50 odds.
- **GATE DA 2026 Q.40** (2 marks, MCQ, DSA graph traversal): G is a directed graph and G^R has every edge reversed. BFS/DFS visits only reachable vertices. Which statement must always be true?
  - (A) If u is reachable in the BFS of G^R from v, then u is reachable in the DFS of G from v.
  - (B) The BFS of G^R from v visits the same set as the DFS of G from v.
  - (C) The BFS order in G^R is the reverse of the DFS order in G.
  - (D) If u is reachable in the DFS of G from v, then v is reachable in the BFS of G^R from u.

  **Answer (D)** (derived). A path v ⇝ u in G becomes a path u ⇝ v in G^R.
- **GATE DA 2026 Q.23** (1 mark, MSQ, ML matching): it includes "T3 Sampling ↔ A1 Markov Chain Monte Carlo" (MCMC is the family that Gibbs sampling belongs to). The full matching is T1 Clustering: K-Medoid, T2 Classification: Naive Bayes, T3 Sampling: MCMC, T4 Feature extraction: LDA. **Answer (B)** (derived).
- **Pure Bayes-rule probability (no BN structure):** these are excluded per the brief.
  - 2024 Q.58: P(T̄) = 0.6, P(S|T) = 0.3, P(S|T̄) = 0.6, so P(T|S) = 0.12 / 0.48 = 0.25.
  - 2025 Q.31: box/ball posterior, P(Box-2 | white) = (1/6 · 2/3) / (1/2 · 1/3 + 1/6 · 2/3 + 1/3 · 1/2) = (1/9) / (4/9) = 0.25.
  - 2026 Q.57: disease test, P(D | +) = 0.24 / (0.24 + 0.07) ≈ 0.77.
- **Naive Bayes parameter count (ML):** 2024 Q.20 asks for the number of parameters for K binary attributes with 2 classes. The answer is 2K + 1, but the paper's rendering of the options does not clearly show which option letter that is.

---

## Summary tables

### Topic → number of questions per paper (core AI syllabus only)

| Topic | 2024 | 2025 | 2026 | Total |
|---|---|---|---|---|
| 1. Propositional logic | 1 (Q.29) | 1 (Q.15) | 2 (Q.24, Q.38) | 4 |
| 2. Predicate / FOL | 1 (Q.54) | 0 | 2 (Q.14, Q.48) | 3 |
| 3. Bayesian networks / CI | 2 (Q.24, Q.64) | 0 | 0 | 2 |
| 4. Uninformed search | 1 (Q.44) | 0 | 1 (Q.13) | 2 |
| 5. Informed search | 1 (Q.23) | 1 (Q.44) | 0 | 2 |
| 6. Adversarial search | 1 (Q.25) | 1 (Q.43) | 1 (Q.30) | 3 |
| 7. Exact / approximate inference | 0 | 1 (Q.26) | 0 | 1 |
| **Total questions** | **7** | **4** | **6** | **17** |
| **Total marks** | **10** (4×1 + 3×2) | **6** (2×1 + 2×2) | **8** (4×1 + 2×2) | **24** |

### Concepts GATE actually tested

- **Propositional logic:** checking which implications are tautologies (2024 Q.29). The equivalence p → q ≡ ¬p ∨ q (2025 Q.15). Entailment ⇔ validity of X ⇒ Y ⇔ unsatisfiability of X ∧ ¬Y (2026 Q.24). Translating an English conditional ("succeeds if disciplined, not otherwise") into C ⇒ (S ⇔ D) and simplifying a formula that is secretly a tautology (2026 Q.38).
- **First-order logic:** translating an English "all X except Y" statement into a pair of ∀-implications, using contrapositive equivalence (2024 Q.54). The ∀-with-⇒ versus ∀-with-∧ trap and the duality ∀x P ≡ ¬∃x ¬P (2026 Q.14). Validity of quantifier implications, including ∀ ⇒ ∃ being valid on a non-empty domain (2026 Q.48).
- **Bayesian networks:** reading conditional independences from a factorisation, including the v-structure / explaining-away effect where conditioning on a collider makes its parents dependent (2024 Q.24). Computing a full joint entry as a product of CPT entries in a 4-node diamond network (2024 Q.64).
- **Inference:** classifying variable elimination as exact and Gibbs / rejection sampling as approximate (2025 Q.26).
- **Uninformed search:** comparing the number of states expanded by BFS and DFS on an n → {n+1, n+2} state space (2024 Q.44). Identifying which algorithm is not uninformed (2026 Q.13).
- **Informed search:** which combination of two admissible heuristics stays admissible, namely |h1 − h2| (2024 Q.23). Tracing the A* node-expansion order on a small weighted graph with h values (2025 Q.44).
- **Adversarial search:** the definitions of α (highest for MAX) and β (lowest for MIN) (2024 Q.25). Finding the ranges of leaf values for which alpha-beta prunes a given branch (2025 Q.43). Computing the minimax value or best root move of a two-ply tree (2026 Q.30).
- **Not tested so far:** d-separation on a larger graph, Markov blanket, counting BN parameters, enumeration or variable elimination by hand, likelihood weighting, numeric Gibbs updates, UCS, IDS, bidirectional search, IDA*, hill climbing and beam search. All of these are on the syllabus, so expect them in future papers.
