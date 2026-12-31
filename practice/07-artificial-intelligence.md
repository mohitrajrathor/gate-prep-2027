# Practice Set 07 — Artificial Intelligence (GATE DA)

**Covers:** D27 (uninformed, informed and adversarial search) · D28 (propositional and first-order logic) · D29 (reasoning under uncertainty: Bayesian networks, exact and approximate inference) · Sectional Test (15 questions, 45 minutes)

## How to use
1. Do one day's block at a time. Give yourself about 2.5 min for a 1-mark question and about 4 min for a 2-mark question.
2. For trace questions, write out the frontier (or the α/β values) at every step on paper. Most mistakes come from skipping steps.
3. Commit to an answer before you open `Answer`. Do the sectional test in one timed sitting and check it with the key at the end.
4. Log every miss as (concept gap / calculation slip / convention misread).

## Legend
- **MCQ** — Multiple Choice Question, exactly one option is correct. A wrong answer costs 1/3 of the marks for a 1-mark question and 2/3 for a 2-mark question.
- **MSQ** — Multiple Select Question, one or more options are correct. There is no negative marking and no partial credit.
- **NAT** — Numerical Answer Type. Any answer inside the stated range gets the marks. There is no negative marking.
- **[1M] / [2M]** — the marks for the question.

## Search conventions (apply unless a question says otherwise)
- **Graph search** keeps an explored (closed) set, and an expanded node is never expanded again.
- **Goal test** happens when a node is **selected for expansion**, not when it is generated. A node "expanded" includes the goal when it is selected.
- **Ties** are broken **alphabetically**, so the smaller letter is expanded first. BFS adds children to the queue in alphabetical order. DFS pushes children in reverse alphabetical order, so the alphabetically smallest child is expanded next.
- BFS does not add a node that is already in the frontier or the explored set. UCS and A* replace a frontier entry when they find a cheaper path to it. Explored nodes are **not re-opened**.
- **Alpha–beta** visits children left to right and prunes as soon as $\alpha \ge \beta$.

Every trace, pruning count, truth table and probability in this set was checked with Python.

---

## D27 — Search: Uninformed, Informed, Adversarial

### Q1. [MSQ] [1M]
Let $b$ be the branching factor (finite), $d$ the depth of the shallowest goal and $m$ the maximum depth. Which statements are TRUE?

(A) BFS is optimal when all step costs are equal.
(B) DFS tree search (no explored set) is complete on every finite graph, including graphs with cycles.
(C) Iterative-deepening DFS uses $O(bd)$ memory.
(D) Uniform-cost search is complete if every step cost is at least some $\varepsilon > 0$.

<details><summary>Answer</summary>

**Answer:** (A), (C), (D)  
**Solution:**
- (A) True. BFS finds the shallowest goal, which is also the cheapest when all costs are equal.
- (B) False. Without an explored set, DFS can loop forever around a cycle.
- (C) True. IDDFS is a series of DFS runs, so it stores only one path plus the siblings along it.
- (D) True. With costs ≥ ε, the cost of the frontier grows without bound, so a goal with finite cost is eventually reached.
</details>

### Q2. [NAT] [1M]
A tree has uniform branching factor $b=3$, and the only goal is the **last** node (in left-to-right order) at depth $d=4$. IDDFS runs with depth limits 0, 1, 2, 3, 4, and each iteration generates every node up to its limit (the root counts in every iteration). What is the total number of nodes generated over all iterations?

<details><summary>Answer</summary>

**Answer:** 179  
**Solution:**
- A node at depth $i$ is generated once in each iteration whose limit is at least $i$. That is $(d+1-i)$ times.
- Total $=\sum_{i=0}^{4}(5-i)\,3^i = 5 + 12 + 27 + 54 + 81 = 179$.
- For comparison, BFS generates $1+3+9+27+81 = 121$ nodes, so the overhead of IDDFS is only about 48%.
</details>

### Q3. [MSQ] [2M]
The graph below is undirected and every edge has unit cost. The start is S and the goal is G.

Edges: S–A, S–B, A–C, A–D, B–D, B–E, C–G, D–G, E–F, F–G, C–H, D–H

Use the search conventions given above. Which statements are TRUE?

(A) The order of expansion for BFS is S, A, B, C, D, E, G.
(B) DFS expands exactly 4 nodes (counting S and G).
(C) The path returned by BFS has 3 edges.
(D) The path returned by DFS is S–A–D–G.

<details><summary>Answer</summary>

**Answer:** (A), (B), (C)  
**Solution:**
- **BFS** (queue):

  | Step | Expand | Add to queue | Queue after step |
  |---|---|---|---|
  | 1 | S | A, B | [A, B] |
  | 2 | A | C, D | [B, C, D] |
  | 3 | B | E (D is already queued) | [C, D, E] |
  | 4 | C | G, H | [D, E, G, H] |
  | 5 | D | none (G, H already queued) | [E, G, H] |
  | 6 | E | F | [G, H, F] |
  | 7 | G | goal | |

  The order is S, A, B, C, D, E, G, so (A) is true. G was added by C, so the path is S–A–C–G, which has 3 edges. (C) is true.
- **DFS** (stack): expand S and push B, A. Pop A and push D, C. Pop C and push H, G. Pop G, which is the goal. The order is S, A, C, G, so 4 nodes are expanded and (B) is true. The path is S–A–C–G, so (D) is false.
</details>

### Q4. [NAT] [2M]
The weighted graph below is undirected, with start S and goal G.

| Edge | Cost |
|---|---|
| S–A | 2 |
| S–B | 5 |
| A–C | 4 |
| A–D | 7 |
| B–D | 3 |
| B–E | 7 |
| C–D | 1 |
| C–G | 9 |
| D–G | 4 |
| E–G | 2 |

How many nodes does uniform-cost search (graph search) expand, counting S and G?

<details><summary>Answer</summary>

**Answer:** 6  
**Solution:** The frontier is shown as node(g).

| Step | Expand | Frontier after the step |
|---|---|---|
| 1 | S(0) | A(2), B(5) |
| 2 | A(2) | B(5), C(6), D(9) |
| 3 | B(5) | C(6), D(8), E(12) |
| 4 | C(6) | D(7), E(12), G(15) |
| 5 | D(7) | G(11), E(12) |
| 6 | G(11) | goal |

- At step 3, D improves from 9 to 8. At step 4, D improves from 8 to 7.
- The expanded nodes are S, A, B, C, D, G, so the count is **6**.
- The optimal path is S–A–C–D–G with cost 11. E (g = 12) is never expanded.
</details>

### Q5. [MCQ] [2M]
Use the graph from Q4 with the heuristic

| n | S | A | B | C | D | E | G |
|---|---|---|---|---|---|---|---|
| h(n) | 10 | 8 | 6 | 5 | 4 | 1 | 0 |

Which paths do greedy best-first search and A* (both graph search) return?

(A) Greedy: S–B–E–G (cost 14); A*: S–A–C–D–G (cost 11)
(B) Greedy: S–A–C–D–G (cost 11); A*: S–A–C–D–G (cost 11)
(C) Greedy: S–B–D–G (cost 12); A*: S–A–C–D–G (cost 11)
(D) Greedy: S–B–E–G (cost 14); A*: S–B–D–G (cost 12)

<details><summary>Answer</summary>

**Answer:** (A)  
**Solution:**
- **Greedy** picks the smallest $h$ each time:
  - Expand S: the frontier is A(8), B(6). Pick B.
  - Expand B: D(4) and E(1) are added. Pick E.
  - Expand E: G(0) is added. Pick G.
  - The path is S–B–E–G with cost 5+7+2 = **14**.
- **A*** uses $f=g+h$:

  | Step | Expand | Frontier after the step |
  |---|---|---|
  | 1 | S(10) | A = 2+8 = 10, B = 5+6 = 11 |
  | 2 | A | B 11, C = 6+5 = 11, D = 9+4 = 13 |
  | 3 | B (tie with C, alphabetical) | C 11, D = 8+4 = 12, E = 12+1 = 13 |
  | 4 | C | D = 7+4 = 11, G = 15 |
  | 5 | D | G = 11+0 = 11 |
  | 6 | G | goal |

  The path is S–A–C–D–G with cost **11**, which is optimal because this h is consistent.
</details>

### Q6. [MSQ] [2M]
Use the graph from Q4 (the true costs to the goal are $h^*$: S 11, A 9, B 7, C 5, D 4, E 2, G 0) and these three heuristics:

| n | S | A | B | C | D | E | G |
|---|---|---|---|---|---|---|---|
| $h_1$ | 10 | 8 | 6 | 5 | 4 | 1 | 0 |
| $h_2$ | 9 | 9 | 3 | 4 | 2 | 2 | 0 |
| $h_3$ | 11 | 6 | 7 | 3 | 4 | 3 | 0 |

Which statements are TRUE?

(A) $h_1$ is consistent.
(B) $h_2$ is admissible but not consistent.
(C) $h_3$ is admissible.
(D) A* graph search that uses $h_2$ and does not re-open explored nodes returns a path of cost 11.

<details><summary>Answer</summary>

**Answer:** (A), (B)  
**Solution:**
- (A) $h_1(u)\le c(u,v)+h_1(v)$ holds on every edge in both directions. For example, $D\to G$: $4\le4$, and $C\to D$: $5\le 1+4$. True.
- (B) $h_2\le h^*$ everywhere, so it is admissible. But $h_2(C)=4 > c(C,D)+h_2(D)=1+2$, and $h_2(S)=9 > 5+3$. So it is not consistent. True.
- (C) $h_3(E)=3 > h^*(E)=2$. Not admissible, so false.
- (D) Trace A* with $h_2$:
  1. Expand S: A has f = 11, B has f = 8.
  2. Expand B: D gets g = 8, f = 10, and E gets f = 14.
  3. Expand **D at g = 8**, which is suboptimal (the true best is 7). This adds G with g = 12, f = 12.
  4. Expand A (f = 11): C gets g = 6, f = 10. D is closed and is not re-opened.
  5. Expand C (f = 10): G via C would cost 15, which is worse than 12.
  6. Expand G with cost **12**.

  The returned path is S–B–D–G with cost 12, not 11, so (D) is false. Admissibility alone is not enough for graph search without re-opening.
</details>

### Q7. [NAT] [1M]
In a game tree the root is MAX, its 3 children are MIN nodes, each MIN node has 2 MAX children, and each MAX child has 2 leaves. The leaves from left to right, grouped by MAX node, are:

[3, 12] [8, 2] | [4, 6] [14, 5] | [2, 9] [7, 1]

(The `|` separates the three MIN subtrees.) What is the minimax value of the root?

<details><summary>Answer</summary>

**Answer:** 8  
**Solution:**
- The MAX nodes are 12, 8 | 6, 14 | 9, 7.
- The MIN nodes are min(12,8) = 8, min(6,14) = 6 and min(9,7) = 7.
- Root = max(8, 6, 7) = **8**.
</details>

### Q8. [NAT] [2M]
In this game tree the root is MAX, it has 4 MIN children, each MIN node has 2 MAX children, and each MAX child has 2 leaves. The leaves are:

[4, 7] [9, 1] | [6, 2] [3, 8] | [5, 3] [10, 2] | [1, 6] [8, 4]

Alpha–beta runs left to right. How many **leaves** are never evaluated (pruned)?

<details><summary>Answer</summary>

**Answer:** 7  
**Solution:**
- **MIN₁:**
  - MAX[4,7] = 7, so β = 7.
  - MAX[9,1] has the window (−∞, 7). Its first leaf 9 is ≥ β, so the leaf **1 is pruned** (1 leaf).
  - MIN₁ = 7, and the root's α becomes 7.
- **MIN₂:** MAX[6,2] with α = 7 evaluates 6 and 2 and returns 6. MIN₂'s value is ≤ 6 < α, so **[3, 8] is pruned** (2 leaves).
- **MIN₃:** MAX[5,3] returns 5, which is ≤ α, so **[10, 2] is pruned** (2 leaves).
- **MIN₄:** MAX[1,6] returns 6, which is ≤ α, so **[8, 4] is pruned** (2 leaves).
- Pruned = 1 + 2 + 2 + 2 = **7** of 16. The root value is 7, and 9 leaves are evaluated: 4, 7, 9, 6, 2, 5, 3, 1, 6.
</details>

---

## D28 — Logic: Propositional and First-Order

### Q1. [MSQ] [1M]
Which formulas are tautologies?

(A) $((p\to q)\wedge \neg q)\to \neg p$
(B) $((p\to q)\wedge q)\to p$
(C) $((p\to q)\wedge(q\to r))\to(p\to r)$
(D) $(p\to(q\to r))\leftrightarrow((p\wedge q)\to r)$

<details><summary>Answer</summary>

**Answer:** (A), (C), (D)  
**Solution:**
- (A) is modus tollens, (C) is hypothetical syllogism, and (D) is exportation. All three are valid.
- (B) is the fallacy of affirming the consequent. It fails at $p=F, q=T$.
- Checked with an 8-row truth table.
</details>

### Q2. [NAT] [1M]
How many truth assignments to $(p,q,r)$ satisfy $(p\vee q)\wedge(\neg p\vee r)\wedge(\neg q\vee\neg r)$?

<details><summary>Answer</summary>

**Answer:** 2  
**Solution:**
- If $p = T$, then $r = T$ (from the second clause), so $q = F$ (from the third clause). That gives (T, F, T).
- If $p = F$, then $q = T$ (from the first clause), so $r = F$ (from the third clause). That gives (F, T, F).
- There are exactly **2** models.
</details>

### Q3. [MSQ] [2M]
$KB = \{P\to Q,\;\; Q\to(R\vee S),\;\; \neg S\}$. Which formulas are entailed by $KB$?

(A) $P\to R$
(B) $R$
(C) $\neg R\to\neg P$
(D) $Q$

<details><summary>Answer</summary>

**Answer:** (A), (C)  
**Solution:**
- From $\neg S$, the rule $Q\to(R\vee S)$ reduces to $Q\to R$. Chaining with $P\to Q$ gives $P\to R$. So (A) is entailed, and (C), its contrapositive, is entailed too.
- (B) and (D) are not entailed. The model $P=Q=R=S=F$ satisfies the KB but makes both false.
- Checked by enumerating all 16 models.
</details>

### Q4. [MCQ] [2M]
Which option is a CNF formula equivalent to $(P\leftrightarrow Q)\to R$?

(A) $(P\vee Q\vee R)\wedge(\neg P\vee\neg Q\vee R)$
(B) $(P\vee\neg Q\vee R)\wedge(\neg P\vee Q\vee R)$
(C) $\neg P\vee\neg Q\vee R$
(D) $(P\vee Q\vee R)\wedge(\neg P\vee\neg Q\vee\neg R)$

<details><summary>Answer</summary>

**Answer:** (A)  
**Solution:**
- $(P\leftrightarrow Q)\to R \equiv \neg(P\leftrightarrow Q)\vee R \equiv (P\oplus Q)\vee R$.
- Since $P\oplus Q = (P\vee Q)\wedge(\neg P\vee\neg Q)$, distributing $R$ gives (A).
- Option (B) is the CNF of $(P\leftrightarrow Q)\vee R$, which is the common sign mistake.
- Checked by truth table.
</details>

### Q5. [NAT] [2M]
The clause set is
$\{P\},\; \{\neg P, Q\},\; \{\neg Q, R\},\; \{\neg R, S\},\; \{\neg S\},\; \{\neg Q, S\},\; \{Q, T\},\; \{\neg T, R\}$.

What is the **minimum** number of binary resolution steps needed to derive the empty clause?

<details><summary>Answer</summary>

**Answer:** 3  
**Solution:**
- **Achievable in 3 steps:**
  1. $\{P\}$ and $\{\neg P,Q\}$ give $\{Q\}$.
  2. $\{Q\}$ and $\{\neg Q,S\}$ give $\{S\}$.
  3. $\{S\}$ and $\{\neg S\}$ give $\square$.
- **Lower bound:** a refutation with $k$ steps uses at most $k+1$ distinct input clauses, and the clauses it uses must form an unsatisfiable set.
  - Brute force shows that every unsatisfiable subset has at least 4 clauses. The smallest is $\{P\}, \{\neg P,Q\}, \{\neg Q,S\}, \{\neg S\}$.
  - So $k+1 \ge 4$, which means $k\ge 3$.
- The "obvious" chain through R ($P \to Q\to R\to S$) takes 4 steps.
</details>

### Q6. [MSQ] [2M]
Which formulas correctly express "**Every student who passes some exam is happy**"?

(A) $\forall x\,[(Student(x)\wedge \exists y\,(Exam(y)\wedge Passes(x,y)))\to Happy(x)]$
(B) $\forall x\,\forall y\,[(Student(x)\wedge Exam(y)\wedge Passes(x,y))\to Happy(x)]$
(C) $\forall x\,\exists y\,[(Student(x)\wedge Exam(y)\wedge Passes(x,y))\to Happy(x)]$
(D) $\forall x\,[Student(x)\to \exists y\,(Exam(y)\wedge Passes(x,y)\wedge Happy(x))]$

<details><summary>Answer</summary>

**Answer:** (A), (B)  
**Solution:**
- (B) is equivalent to (A), because $\forall y(\phi(y)\to\psi)\equiv(\exists y\,\phi(y))\to\psi$ when $y$ does not occur free in $\psi$.
- (C) is much weaker. It is $\forall x[\neg\forall y(\ldots)\vee Happy(x)]$, which becomes true as soon as some $y$ makes the antecedent false, for example any non-exam.
- (D) says that every student passes some exam and is happy, which is a different claim.
- Checked against every interpretation over domains of size 1 to 3.
</details>

### Q7. [MSQ] [2M]
Which statements are TRUE for every interpretation?

(A) $\exists x\,\forall y\,P(x,y)\;\to\;\forall y\,\exists x\,P(x,y)$
(B) $\forall y\,\exists x\,P(x,y)\;\to\;\exists x\,\forall y\,P(x,y)$
(C) $\neg\forall x\,(A(x)\to B(x))\;\equiv\;\exists x\,(A(x)\wedge\neg B(x))$
(D) $\forall x\,(A(x)\vee B(x))\;\equiv\;\forall x\,A(x)\vee\forall x\,B(x)$

<details><summary>Answer</summary>

**Answer:** (A), (C)  
**Solution:**
- (A) If one $x_0$ works for every $y$, then every $y$ has a witness, namely $x_0$. True.
- (B) Fails on the domain {1, 2} with $P(x,y)\iff x=y$.
- (C) Push the negation inward: $\neg(\neg A\vee B) = A\wedge\neg B$. True.
- (D) Fails when $A$ = {1} and $B$ = {2}. ∀ distributes over ∧, not over ∨.
</details>

### Q8. [MSQ] [2M]
$x,y,z,w$ are variables and $a,b$ are constants. Which pairs are unifiable?

(A) $P(x, f(y), z)$ and $P(g(w), f(a), w)$
(B) $Q(x, f(x))$ and $Q(f(y), y)$
(C) $R(a, x, h(x))$ and $R(y, b, h(b))$
(D) $S(x, a)$ and $S(b, x)$

<details><summary>Answer</summary>

**Answer:** (A), (C)  
**Solution:**
- (A) The MGU is $\{x/g(w),\, y/a,\, z/w\}$.
- (B) This needs $x=f(y)$ and $y=f(x)=f(f(y))$. The occurs check fails, so it is not unifiable.
- (C) The MGU is $\{y/a,\, x/b\}$. Then $h(x)$ becomes $h(b)$, which matches.
- (D) This needs $x=b$ and then $a=x=b$, but two distinct constants cannot be unified.
- Checked with a unification program that includes the occurs check.
</details>

---

## D29 — Reasoning Under Uncertainty

**Network for Q1–Q8.** All variables are Boolean.

Structure: Rain (R) → Traffic (T) ← Strike (K), Traffic (T) → Late (L), Rain (R) → Umbrella (U).

- $P(R)=0.3$, $P(K)=0.1$
- $P(T\mid R,K)$: $P(t\mid r,k)=0.95$, $P(t\mid r,\neg k)=0.6$, $P(t\mid\neg r,k)=0.7$, $P(t\mid\neg r,\neg k)=0.1$
- $P(l\mid t)=0.8$, $P(l\mid\neg t)=0.2$
- $P(u\mid r)=0.9$, $P(u\mid\neg r)=0.15$

### Q1. [NAT] [1M]
How many independent parameters does this Bayesian network need? (A full joint table would need $2^5-1=31$.)

<details><summary>Answer</summary>

**Answer:** 10  
**Solution:**
- A Boolean node with $k$ Boolean parents needs $2^k$ parameters.
- R: 1, K: 1, T: 4, L: 2, U: 2.
- Total = **10**.
</details>

### Q2. [MSQ] [2M]
Which conditional independences hold in **every** distribution that factorises over this network?

(A) $K \perp R$
(B) $K \perp R \mid L$
(C) $U \perp L \mid T$
(D) $U \perp K \mid T$

<details><summary>Answer</summary>

**Answer:** (A), (C)  
**Solution:**
- (A) The only path R → T ← K has an unobserved collider T with no observed descendant, so it is blocked. True.
- (B) L is a descendant of the collider T. Observing L activates the path, giving "explaining away". False.
- (C) On the path U ← R → T → L, the node T is an observed chain node, so the path is blocked. True.
- (D) On the path U ← R → T ← K, the node T is an observed collider (active) and R is an unobserved fork (active). The path is active, so the statement is false.
- Checked numerically with the CPTs above by comparing $P(x,y\mid z)$ with $P(x\mid z)P(y\mid z)$.
</details>

### Q3. [NAT] [1M]
Compute $P(r, \neg k, t, l, \neg u)$.

<details><summary>Answer</summary>

**Answer:** 0.01296 (range 0.0129 to 0.0130)  
**Solution:**
$$P(r)P(\neg k)P(t\mid r,\neg k)P(l\mid t)P(\neg u\mid r)=0.3\cdot0.9\cdot0.6\cdot0.8\cdot0.1 = 0.01296$$
</details>

### Q4. [NAT] [2M]
Use variable elimination (eliminate U, then R and K, then T) to compute $P(L = \text{true})$. Give 4 decimal places.

<details><summary>Answer</summary>

**Answer:** 0.3815 (range 0.381 to 0.382)  
**Solution:**
- U is a barren leaf, so it sums to 1.
- $f(T{=}t) = \sum_{r,k}P(r)P(k)P(t\mid r,k)$:
  - $0.3\cdot0.1\cdot0.95 = 0.0285$
  - $0.3\cdot0.9\cdot0.6 = 0.162$
  - $0.7\cdot0.1\cdot0.7 = 0.049$
  - $0.7\cdot0.9\cdot0.1 = 0.063$
  - Sum = 0.3025.
- $P(l) = 0.8(0.3025)+0.2(0.6975) = 0.242+0.1395 = 0.3815$.
</details>

### Q5. [NAT] [2M]
Compute $P(R=\text{true}\mid L=\text{true})$ to 3 decimal places.

<details><summary>Answer</summary>

**Answer:** 0.457 (range 0.45 to 0.46)  
**Solution:**
- $P(t\mid r) = 0.1(0.95)+0.9(0.6) = 0.635$.
- $P(l\mid r) = 0.635(0.8)+0.365(0.2) = 0.581$.
- $P(r,l) = 0.3\times0.581 = 0.1743$.
- $P(r\mid l) = 0.1743/0.3815 = 0.4569$.
- Seeing L = true raises the belief in rain from 0.3 to about 0.457. Checked by full enumeration.
</details>

### Q6. [NAT] [1M]
These 10 samples come from prior sampling (1 = true), listed as (R, K, T, L, U):

| # | R | K | T | L | U |
|---|---|---|---|---|---|
| 1 | 1 | 0 | 1 | 1 | 1 |
| 2 | 0 | 0 | 0 | 0 | 0 |
| 3 | 1 | 0 | 0 | 1 | 1 |
| 4 | 0 | 1 | 1 | 1 | 0 |
| 5 | 0 | 0 | 1 | 1 | 0 |
| 6 | 1 | 0 | 1 | 0 | 1 |
| 7 | 0 | 0 | 0 | 0 | 1 |
| 8 | 1 | 1 | 1 | 1 | 1 |
| 9 | 0 | 0 | 0 | 1 | 0 |
| 10 | 1 | 0 | 1 | 0 | 0 |

What is the rejection-sampling estimate of $P(R = \text{true} \mid L = \text{true})$?

<details><summary>Answer</summary>

**Answer:** 0.5 (range 0.5 to 0.5)  
**Solution:**
- Keep only the samples with L = 1: #1, 3, 4, 5, 8, 9. That is 6 samples.
- R = 1 in #1, 3 and 8, which is 3 samples.
- Estimate = 3/6 = **0.5**. The 4 samples with L = 0 are wasted, which is the main weakness of rejection sampling.
</details>

### Q7. [NAT] [2M]
Likelihood weighting with evidence $L=\text{true}$, $U=\text{true}$ produced these samples of the non-evidence variables (R, K, T):

(T, F, T), (F, F, F), (T, F, F), (F, T, T), (F, F, T).

What is the estimate of $P(R=\text{true}\mid l, u)$? Give 3 decimal places.

<details><summary>Answer</summary>

**Answer:** 0.769 (range 0.76 to 0.78)  
**Solution:**
- Each sample's weight is $w = P(u\mid R)\,P(l\mid T)$:

  | Sample (R, K, T) | Weight |
  |---|---|
  | (T, F, T) | $0.9\cdot0.8 = 0.72$ |
  | (F, F, F) | $0.15\cdot0.2 = 0.03$ |
  | (T, F, F) | $0.9\cdot0.2 = 0.18$ |
  | (F, T, T) | $0.15\cdot0.8 = 0.12$ |
  | (F, F, T) | $0.15\cdot0.8 = 0.12$ |

- Estimate = (0.72 + 0.18)/(0.72 + 0.03 + 0.18 + 0.12 + 0.12) = 0.90/1.17 = **0.769**.
- K affects the weight only through the value of T that was sampled. The weight itself uses only the CPT entries of the evidence nodes. The exact value is 0.835, and the estimate gets closer to it with more samples.
</details>

### Q8. [NAT] [2M]
Gibbs sampling runs with evidence $L=\text{true}$, $U=\text{true}$. The current state is $R=\text{false}, K=\text{false}, T=\text{true}$. The next variable to resample is R. What is the probability that R is set to **true**? Give 3 decimal places.

<details><summary>Answer</summary>

**Answer:** 0.939 (range 0.93 to 0.95)  
**Solution:**
- R depends only on its Markov blanket. Its children are T and U, and T's other parent is K. L is not in the blanket.
- $P(r\mid mb)\propto P(r)P(t\mid r,\neg k)P(u\mid r) = 0.3\cdot0.6\cdot0.9 = 0.162$.
- $P(\neg r\mid mb)\propto 0.7\cdot0.1\cdot0.15 = 0.0105$.
- Normalising: $0.162/0.1725 = 0.9391$. Checked against $P(R\mid \neg k,t,l,u)$ computed by enumeration.
</details>

---

## Sectional Test — Artificial Intelligence (D29)

**15 questions · 45 minutes · Total 22 marks.** Q3, Q4, Q5, Q9, Q12, Q13 and Q14 are worth 2 marks each. The rest are worth 1 mark. The search conventions from the top of this file apply.

### S1. [MCQ] [1M]
Which statement about the optimality of A* is correct?
(A) Tree-search A* is optimal if h is admissible. Graph-search A* without re-opening is optimal if h is consistent.
(B) Both versions need only admissibility.
(C) Tree search needs consistency, while graph search needs only admissibility.
(D) A* is optimal for any h with h(goal) = 0.

### S2. [NAT] [1M]
IDDFS runs on a uniform tree with $b=10$. The goal is the last node at depth $d=5$. Each iteration (limits 0 to 5) generates every node up to its limit, and the root counts in every iteration. What is the total number of nodes generated?

### S3. [MCQ] [2M]
The graph is undirected, with start S and goal G.
Edges: S–A, S–D, A–B, A–C, B–E, C–G, D–E, E–F, F–G.
What is the order of expansion for DFS (graph search, using the stated conventions)?
(A) S, A, B, E, D, F, G
(B) S, A, B, E, F, G
(C) S, A, C, G
(D) S, A, D, B, C, E, G

### S4. [NAT] [2M]
The weighted graph is undirected:

| Edge | Cost |
|---|---|
| S–A | 1 |
| S–B | 4 |
| S–E | 2 |
| A–B | 2 |
| A–C | 5 |
| B–C | 2 |
| B–D | 6 |
| C–D | 1 |
| C–G | 7 |
| D–G | 3 |
| E–G | 10 |

The heuristic is h: S 7, A 6, B 4, C 3, D 2, E 9, G 0. How many nodes does A* (graph search) expand, counting S and G?

### S5. [NAT] [2M]
A game tree has a MAX root with 3 MIN children. Each MIN child has 2 MAX children, and the MAX children have the leaves listed below (left to right):

MIN₁: [5, 9, 2] [7, 3] | MIN₂: [4, 6] [8, 1, 5] | MIN₃: [10, 2] [6, 7, 3]

How many leaves does alpha–beta prune?

### S6. [NAT] [1M]
What is the minimax value of the root of the tree in S5?

### S7. [MSQ] [1M]
Which statements are TRUE?
(A) $(p\to q)\vee(q\to p)$ is valid.
(B) $(p\wedge\neg p)\to q$ is unsatisfiable.
(C) $(p\vee q)\wedge\neg p\wedge\neg q$ is unsatisfiable.
(D) $p\to(p\wedge q)$ is valid.

### S8. [NAT] [1M]
How many models over $\{p,q,r,s\}$ does $(p\to q)\wedge(q\to r)\wedge(r\to s)$ have?

### S9. [MCQ] [2M]
Which formula expresses "**No student likes every course**"?
(A) $\forall x\,[Student(x)\to\exists y\,(Course(y)\wedge\neg Likes(x,y))]$
(B) $\forall x\,[Student(x)\to\forall y\,(Course(y)\to\neg Likes(x,y))]$
(C) $\neg\exists x\,[Student(x)\wedge\exists y\,(Course(y)\wedge Likes(x,y))]$
(D) $\forall x\,[Student(x)\to\exists y\,(Course(y)\to\neg Likes(x,y))]$

### S10. [MCQ] [1M]
What is the MGU of $P(f(x), y, g(y))$ and $P(f(a), z, g(b))$? Here x, y, z are variables and a, b are constants.
(A) $\{x/a,\; y/b,\; z/b\}$
(B) $\{x/a,\; y/z\}$
(C) $\{x/f(a),\; y/b,\; z/b\}$
(D) The terms are not unifiable.

### S11. [NAT] [1M]
A Bayesian network has these nodes:
- A: ternary, no parents.
- B: Boolean, no parents.
- C: Boolean, with parents A and B.
- D: ternary, with parent C.

How many independent parameters does it need?

### S12. [MSQ] [2M]
The network is A → C ← B, C → D, B → E. Which statements hold in every distribution that factorises over it?
(A) $A\perp B$
(B) $A\perp E\mid D$
(C) $D\perp E\mid C$
(D) $D\perp E$

### S13. [NAT] [2M]
Use the network from S12, with all variables Boolean:
- $P(a)=0.4$, $P(b)=0.2$
- $P(c\mid a,b)=0.9$, $P(c\mid a,\neg b)=0.5$, $P(c\mid\neg a,b)=0.7$, $P(c\mid\neg a,\neg b)=0.1$
- $P(d\mid c)=0.8$, $P(d\mid\neg c)=0.3$
- $P(e\mid b)=0.6$, $P(e\mid\neg b)=0.1$

Compute $P(B=\text{true}\mid D=\text{true})$ to 3 decimal places.

### S14. [NAT] [2M]
Use the network from S13. Likelihood weighting with evidence $D=\text{true}$, $E=\text{true}$ produced these samples (A, B, C): (T, F, T), (F, T, T), (T, T, F), (F, F, F). What is the estimate of $P(B=\text{true}\mid d, e)$? Give 3 decimal places.

### S15. [MCQ] [1M]
The joint distribution of Boolean X, Y, Z is (entries listed as $P(X,Y,Z)$):
- $P(0,0,0) = 0.28$, $P(0,0,1) = 0.04$
- $P(0,1,0) = 0.12$, $P(0,1,1) = 0.06$
- $P(1,0,0) = 0.07$, $P(1,0,1) = 0.16$
- $P(1,1,0) = 0.03$, $P(1,1,1) = 0.24$

Which statement holds?
(A) $X\perp Y$ only
(B) $X\perp Y\mid Z$ only
(C) Both $X\perp Y$ and $X\perp Y\mid Z$
(D) Neither

---

## Sectional Test — Answer Key

| Q | Type | Marks | Answer |
|---|---|---|---|
| S1 | MCQ | 1 | (A) |
| S2 | NAT | 1 | 123456 |
| S3 | MCQ | 2 | (A) |
| S4 | NAT | 2 | 6 |
| S5 | NAT | 2 | 3 |
| S6 | NAT | 1 | 7 |
| S7 | MSQ | 1 | (A), (C) |
| S8 | NAT | 1 | 5 |
| S9 | MCQ | 2 | (A) |
| S10 | MCQ | 1 | (A) |
| S11 | NAT | 1 | 13 |
| S12 | MSQ | 2 | (A), (C) |
| S13 | NAT | 2 | 0.286 (range 0.28 to 0.29) |
| S14 | NAT | 2 | 0.857 (range 0.85 to 0.86) |
| S15 | MCQ | 1 | (B) |

### Solutions

<details><summary>S1</summary>

**Answer:** (A)  
**Solution:**
- Admissibility guarantees that the optimal goal is never popped after a worse one when nodes can be re-expanded (tree search).
- Graph search without re-opening also needs consistency, which guarantees that a node is popped with its optimal $g$. D27 Q6(D) is a counterexample with an admissible but inconsistent h.
</details>

<details><summary>S2</summary>

**Answer:** 123456  
**Solution:** $\sum_{i=0}^{5}(6-i)10^i = 6+50+400+3000+20000+100000 = 123456$. BFS would generate 111111.
</details>

<details><summary>S3</summary>

**Answer:** (A)  
**Solution:**

| Step | Pop | Expanded? | Push | Stack after (top on the right) |
|---|---|---|---|---|
| 1 | S | yes | D, A | [D, A] |
| 2 | A | yes | C, B | [D, C, B] |
| 3 | B | yes | E | [D, C, E] |
| 4 | E | yes | F, D | [D, C, F, D] |
| 5 | D | yes | nothing (S and E are explored) | [D, C, F] |
| 6 | F | yes | G | [D, C, G] |
| 7 | G | goal | | |

- The order is S, A, B, E, D, F, G.
- The trap is (B), which forgets that D is pushed again by E and is expanded before F.
- Option (D) is the BFS order. Verified in Python.
</details>

<details><summary>S4</summary>

**Answer:** 6  
**Solution:** The frontier is shown as node f = g + h.

| Step | Expand | Frontier after the step |
|---|---|---|
| 1 | S | A 1+6 = 7, B 4+4 = 8, E 2+9 = 11 |
| 2 | A (7) | B 3+4 = 7, C 6+3 = 9, E 11 |
| 3 | B (7) | C 5+3 = 8, D 9+2 = 11, E 11 |
| 4 | C (8) | D 6+2 = 8, G 12, E 11 |
| 5 | D (8) | G 9+0 = 9, E 11 |
| 6 | G (9) | goal |

- At step 2, B improves to g = 3. At step 3, C improves to g = 5. At step 4, D improves to g = 6.
- The expanded nodes are S, A, B, C, D, G, so the count is **6**. The path is S–A–B–C–D–G with cost 9.
- E is never expanded. UCS (h = 0) expands E as well and gives 7.
- This h is consistent.
</details>

<details><summary>S5</summary>

**Answer:** 3  
**Solution:**
- **MIN₁:** [5,9,2] evaluates fully to 9, so β = 9. [7,3] has the window (−∞, 9) and gives 7. MIN₁ = 7, so the root's α = 7.
- **MIN₂:** [4,6] with α = 7 gives 6. Then MIN₂ ≤ 6 ≤ α, so **[8, 1, 5] is pruned** (3 leaves).
- **MIN₃:** [10,2] gives 10, so β = 10. [6,7,3] has the window (7, 10). The leaves 6, 7 and 3 are all below 10, so there is no cut and it returns 7. MIN₃ = 7.
- 3 leaves are pruned.
</details>

<details><summary>S6</summary>

**Answer:** 7  
**Solution:**
- MIN₁ = min(9, 7) = 7.
- MIN₂ = min(6, 8) = 6.
- MIN₃ = min(10, 7) = 7.
- Root = max(7, 6, 7) = 7.
</details>

<details><summary>S7</summary>

**Answer:** (A), (C)  
**Solution:**
- (A) It simplifies to $\neg p\vee q\vee\neg q\vee p$, which is always true.
- (B) The antecedent is always false, so the formula is **valid**, not unsatisfiable.
- (C) $\neg p\wedge\neg q$ contradicts $p\vee q$, so it is unsatisfiable.
- (D) It is false when p = T and q = F, so it is satisfiable but not valid.
</details>

<details><summary>S8</summary>

**Answer:** 5  
**Solution:**
- In the order p, q, r, s, once a variable is true every later one must be true.
- The models are FFFF, FFFT, FFTT, FTTT and TTTT, which is $n+1 = 5$. Verified by truth table.
</details>

<details><summary>S9</summary>

**Answer:** (A)  
**Solution:**
- $\neg\exists x[S(x)\wedge\forall y(C(y)\to L(x,y))]$ is equivalent to $\forall x[S(x)\to\exists y(C(y)\wedge\neg L(x,y))]$, which is (A).
- (B) says that no student likes any course.
- (C) also says that no student likes any course.
- (D) uses → inside ∃, so any non-course object makes it vacuously true.
- Checked over every interpretation on domains of size up to 3.
</details>

<details><summary>S10</summary>

**Answer:** (A)  
**Solution:**
- $f(x)=f(a)$ gives $x/a$.
- $y=z$ comes from the second argument. Then $g(y)=g(b)$ gives $y/b$, so $z/b$.
- MGU = $\{x/a,\, y/b,\, z/b\}$.
</details>

<details><summary>S11</summary>

**Answer:** 13  
**Solution:**
- A: 3 − 1 = 2.
- B: 1.
- C: 3·2 = 6 parent configurations × 1 = 6.
- D: 2 parent configurations × (3 − 1) = 4.
- Total = 13. The full joint would need $3\cdot2\cdot2\cdot3-1 = 35$.
</details>

<details><summary>S12</summary>

**Answer:** (A), (C)  
**Solution:**
- (A) The collider C and its descendant D are unobserved, so the path is blocked. True.
- (B) Observing D, a descendant of the collider C, activates A → C ← B → E. False.
- (C) The only path is D ← C ← B → E, and C is an observed chain node, so it is blocked. True.
- (D) The path D ← C ← B → E is open when nothing is observed. False.
- Checked numerically with the S13 CPTs.
</details>

<details><summary>S13</summary>

**Answer:** 0.286  
**Solution:**
- $P(c\mid b)=0.4(0.9)+0.6(0.7)=0.78$.
- $P(c\mid\neg b)=0.4(0.5)+0.6(0.1)=0.26$.
- $P(d\mid b)=0.78(0.8)+0.22(0.3)=0.69$.
- $P(d\mid\neg b)=0.26(0.8)+0.74(0.3)=0.43$.
- $P(b\mid d)=\dfrac{0.2(0.69)}{0.2(0.69)+0.8(0.43)}=\dfrac{0.138}{0.482}=0.2863$.
- E is barren and drops out.
</details>

<details><summary>S14</summary>

**Answer:** 0.857  
**Solution:**
- Each sample's weight is $w=P(d\mid C)P(e\mid B)$:

  | Sample (A, B, C) | Weight |
  |---|---|
  | (T, F, T) | 0.8·0.1 = 0.08 |
  | (F, T, T) | 0.8·0.6 = 0.48 |
  | (T, T, F) | 0.3·0.6 = 0.18 |
  | (F, F, F) | 0.3·0.1 = 0.03 |

- Estimate = (0.48 + 0.18)/0.77 = **0.857**. The exact value is 0.706.
</details>

<details><summary>S15</summary>

**Answer:** (B)  
**Solution:**
- Given Z = 0 (mass 0.5): $P(x|z)=0.2$, $P(y|z)=0.3$ and $P(x,y|z)=0.03/0.5=0.06=0.2\cdot0.3$. ✓
- Given Z = 1: $P(x|z)=0.8$, $P(y|z)=0.6$ and $P(x,y|z)=0.24/0.5=0.48=0.8\cdot0.6$. ✓
- Marginally: $P(x)=0.5$, $P(y)=0.45$, $P(x,y)=0.27\ne0.225$, so X and Y are not independent.
- The conditional independence holds and the marginal one does not, so (B) is correct.
</details>
