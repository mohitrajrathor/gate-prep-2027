# Topic Weightage Analysis — GATE DA 2024, 2025, 2026

[← Back to README](../README.md)

Marks are out of the **85 subject marks**. The remaining 15 are General Aptitude.

**Method.**
- **2024:** each question in the [official 2024 paper](https://gate2026.iitg.ac.in/doc/download/2024/DA24S1.pdf) was classified by hand into the syllabus sections.
- **2025 and 2026:** built from GATE Overflow's per-question subject and mark tags ([2025](https://gateoverflow.in/tag/gateda-2025), [2026](https://gateoverflow.in/tag/gateda-2026)), regrouped into the syllabus sections.
- Every year sums to 85.

| Section | 2024 | 2025 | 2026 | **Avg** | Days in this plan |
|---|---|---|---|---|---|
| Probability & Statistics | 15 | 19 | 20 | **18.0** | 6 |
| Programming, DS & Algorithms (incl. Python) | 20 | 14 | 14 | **16.0** | 4 |
| Machine Learning | 15 | 15 | 14 | **14.7** | 5 |
| DBMS & Warehousing | 7 | 11 | 18 | **12.0** | 3, plus extra final-stretch time |
| Linear Algebra | 10 | 12 | 8 | **10.0** | 4 |
| Artificial Intelligence | 10 | 5 | 8 | **7.7** | 3 |
| Calculus & Optimization | 8 | 9 | 2–3 | **6.4** | 2 |
| *General Aptitude* | *15* | *15* | *15* | *15* | daily, 45 min |

**Caveats.**
- GATE Overflow filed the 2025 Bayesian-network MSQ under ML, though the syllabus puts it under AI.
- The GeeksforGeeks [2025 analysis](https://www.geeksforgeeks.org/gate/gate-da-2025-paper-analysis/) gives different splits, and its question counts contradict the official key, so treat it as low reliability.

## What the numbers say

1. **The maths sections (P&S + LA + Calculus) carry ≈34 of 85 marks.** P&S alone is the single largest section, and its share has risen every year.
2. **DBMS & Warehousing is rising fast (7 → 11 → 18).** 2026 had heavy B-tree/indexing and SQL content. The final stretch adds DBMS revision because of this.
3. **PDSA is steady at 14–20.** Python output/recursion questions, binary search, sorting, DFS/BFS/topological sort and hashing appear every year.
4. **ML is steady at about 15.** The topics are spread widely: SVM, PCA, kNN, naive Bayes, LDA, ridge, NNs, clustering, CV and information gain all appear.
5. **AI (5–10)** is mostly A*, alpha–beta, logic and Bayesian networks, which are high-yield and fast to learn.

## Recurring sub-topics (prioritise these)

| Section | Asked repeatedly |
|---|---|
| Probability & Statistics | Bayes theorem; exponential / uniform / normal / Bernoulli / Poisson; conditional expectation; chi-square (2026); CLT/CI |
| Linear Algebra | Eigenvalues; SVD; projection matrices; subspaces / rank |
| Calculus | Limits, maxima–minima, Taylor series |
| PDSA | Python output & recursion; binary search; sorting; DFS/BFS/topological sort; hashing; trees |
| DBMS | Relational algebra; SQL; FDs & normal forms; B-trees / indexing; OLAP & concept hierarchies; z-score normalisation |
| ML | SVM; PCA; kNN; naive Bayes; LDA; ridge regression; perceptron/NN; clustering; cross-validation; decision-tree information gain |
| AI | A*; alpha–beta pruning; propositional & first-order logic; Bayesian networks |

## Question-type mix (whole paper, official keys)

| Year | MCQ | MSQ | NAT |
|---|---|---|---|
| 2024 | 37 | 12 | 16 |
| 2025 | 35 | 18 | 12 |
| 2026 | 33 | 14 | 18 |

About 45–50% of questions are MSQ or NAT, which carry no negative marks. Accuracy on numericals matters more than guessing strategy.
