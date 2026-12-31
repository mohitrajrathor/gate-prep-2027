# Practice Set 06 — DBMS & Data Warehousing (GATE DA)

**Covers:** D24 (ER model, relational model, keys, integrity constraints, relational algebra, TRC) · D25 (SQL, functional dependencies, normalization, decomposition) · D26 (file organisation, indexing, B+ trees, data transformation, warehousing, OLAP) · Sectional Test (15 questions, 45 minutes)

## How to use
1. Do one day's block at a time. Give yourself about 2.5 min for a 1-mark question and about 4 min for a 2-mark question.
2. Write down your answer before you open the `Answer` block. For NAT questions, compare your answer with the stated range.
3. Do the sectional test in one sitting with a timer. Check your answers with the key at the very end.
4. Put every miss in your error log as (concept gap / calculation slip / misread).

## Legend
- **MCQ** — Multiple Choice Question, exactly one option is correct. In GATE, a wrong answer costs 1/3 of the marks for a 1-mark question and 2/3 for a 2-mark question.
- **MSQ** — Multiple Select Question, one or more options are correct. There is no negative marking and no partial credit.
- **NAT** — Numerical Answer Type. You type a number, and any answer inside the stated range gets the marks. There is no negative marking.
- **[1M] / [2M]** — the marks for the question.

**Conventions used throughout:** SQL follows standard semantics (three-valued logic for NULL). Every SQL output in this set was checked by running it in SQLite. Relational algebra uses set semantics unless stated otherwise.

---

## D24 — ER Model, Relational Model, Keys, Integrity Constraints, Relational Algebra, TRC

### Q1. [MSQ] [1M]
Which of the following statements about ER modelling are TRUE?

(A) A weak entity set always has total participation in its identifying relationship set.
(B) The primary key of the relation for a weak entity set is its partial key (discriminator) alone.
(C) A binary 1:N relationship set with no descriptive attributes can be mapped by adding the primary key of the "1"-side entity as a foreign key in the "N"-side relation, so it needs no separate table.
(D) A multivalued attribute can be stored as a single column of the entity's relation without violating 1NF.

<details><summary>Answer</summary>

**Answer:** (A), (C)  
**Solution:**
- (A) True. A weak entity cannot exist without its owner, so every weak entity must take part in the identifying relationship.
- (B) False. The primary key is (owner's primary key + partial key). The partial key alone is unique only within one owner.
- (C) True. Each N-side entity relates to at most one 1-side entity, so a single foreign-key column is enough.
- (D) False. A multivalued attribute needs its own relation (owner key, value). Storing a set in one cell breaks atomicity.
</details>

### Q2. [NAT] [1M]
An ER diagram has four entity sets $A, B, C, D$. Each has its own simple, single-valued key and no multivalued attributes. The relationship sets are:
- $R_1$ between $A$ and $B$: many-to-many, partial participation on both sides.
- $R_2$ between $B$ and $C$: one-to-many (each $C$ is related to at most one $B$), partial participation on both sides.
- $R_3$ between $C$ and $D$: one-to-one, **total** participation on **both** sides.

No relationship has attributes. What is the minimum number of relational tables needed to represent this design and still enforce the key and participation constraints?

<details><summary>Answer</summary>

**Answer:** 4  
**Solution:**
- $A$ and $B$ each need their own table, so that is 2 tables.
- $R_1$ is M:N, so it needs its own table (keyA, keyB). That makes 3.
- $R_2$ is 1:N, so it is absorbed into the N side: $C$ carries keyB as a foreign key.
- $R_3$ is 1:1 with total participation on both sides. Every $C$ has exactly one $D$ and vice versa, so $C$, $D$ and $R_3$ merge into one table (keyC, keyD, …, keyB). That makes 4.
- Total = $A$, $B$, $R_1$, $CD$ = **4**.
</details>

### Q3. [MCQ] [2M]
A company database has the following design:
- `Employee(eid, ename)` is a strong entity with key `eid`.
- `Dependent(dname, age)` is a weak entity with partial key `dname`, identified by `Employee` through the identifying relationship `Has` (1:N).
- `Project(pid, title)` is a strong entity.
- `Works_on` is an M:N relationship between `Employee` and `Project` with the attribute `hours`.

When you map this design to relations with the minimum number of tables, which option gives the number of tables AND the primary key of the `Dependent` relation?

(A) 4 tables; primary key of Dependent = {dname}
(B) 5 tables; primary key of Dependent = {eid, dname}
(C) 4 tables; primary key of Dependent = {eid, dname}
(D) 3 tables; primary key of Dependent = {eid, dname, age}

<details><summary>Answer</summary>

**Answer:** (C)  
**Solution:** The tables are Employee, Project, Works_on(eid, pid, hours) and Dependent(eid, dname, age).
- The identifying relationship `Has` is absorbed into Dependent, because the owner's key must be there anyway.
- That gives **4 tables**.
- The key of a weak entity is the owner's key plus the partial key: **{eid, dname}**.
</details>

### Q4. [NAT] [1M]
Relation $R(A,B,C,D)$ has exactly two candidate keys, $\{A\}$ and $\{B,C\}$. How many superkeys does $R$ have?

<details><summary>Answer</summary>

**Answer:** 10  
**Solution:** Use inclusion–exclusion.
- Supersets of $\{A\}$: the other 3 attributes are free, so $2^3 = 8$.
- Supersets of $\{B,C\}$: $2^2 = 4$.
- Supersets of both, $\{A,B,C\}$: $2^1 = 2$.
- Total = $8 + 4 - 2 = 10$. (Checked by brute force over all 15 non-empty subsets.)
</details>

### Q5. [NAT] [2M]
Relation `T(A, C)` has primary key `A`. `C` is a foreign key that references `T(A)` and is declared `ON DELETE CASCADE`. The current instance is:

| A | C |
|---|---|
| 1 | 1 |
| 2 | 1 |
| 3 | 1 |
| 4 | 2 |
| 5 | 2 |
| 6 | 4 |
| 7 | 3 |
| 8 | 6 |
| 9 | 7 |

The tuple (2, 1) is deleted. How many **additional** tuples (besides (2, 1) itself) are deleted to keep referential integrity?

<details><summary>Answer</summary>

**Answer:** 4  
**Solution:** Deleting the row with A = 2 removes every row whose C refers to 2, and the cascade then repeats for each removed row.
- C = 2 → delete (4, 2) and (5, 2).
- C = 4 → delete (6, 4).
- C = 5 → nothing refers to 5.
- C = 6 → delete (8, 6).
- C = 8 → nothing.
- Additional deleted rows: (4,2), (5,2), (6,4), (8,6) = **4**. The remaining rows are (1,1), (3,1), (7,3), (9,7).
- Verified in SQLite with `PRAGMA foreign_keys=ON`.
- Trap: (7,3) and (9,7) are not touched because 3 is not deleted. Follow the arrows from the deleted key to the rows that *reference* it, not the other way round.
</details>

### Q6. [MCQ] [2M]
Consider the relations `Enroll(sid, cid)` and `Course(cid, dept)`.

Enroll: (S1,C1), (S1,C2), (S1,C3), (S2,C1), (S2,C3), (S3,C1), (S3,C2), (S3,C3), (S3,C4), (S4,C2), (S4,C3), (S5,C1), (S5,C2), (S5,C4)

Course: (C1,CS), (C2,CS), (C3,EE), (C4,CS)

What is the result of the following expression?
$$\pi_{sid}(Enroll) \;-\; \pi_{sid}\Big(\big(\pi_{sid}(Enroll) \times \pi_{cid}(\sigma_{dept='CS'}(Course))\big) - Enroll\Big)$$

(A) {S3}  (B) {S3, S5}  (C) {S1, S3, S5}  (D) {S1, S2, S3, S4, S5}

<details><summary>Answer</summary>

**Answer:** (B)  
**Solution:** This expression is the division $Enroll \div \pi_{cid}(\sigma_{dept='CS'}Course)$, which gives the students enrolled in **every** CS course.
- The CS courses are {C1, C2, C4}.
- S1 is missing C4, S2 is missing C2 and C4, and S4 is missing C1 and C4.
- S3 and S5 have all three CS courses, so the result is **{S3, S5}**.
- Checked with the equivalent double-`NOT EXISTS` SQL query in SQLite.
</details>

### Q7. [MSQ] [2M]
$R$ and $S$ are union-compatible relations, $\theta$ is a selection predicate on their attributes, and $A$ is a subset of their attributes. Which equivalences hold for **every** instance?

(A) $\sigma_\theta(R \cup S) = \sigma_\theta(R) \cup \sigma_\theta(S)$
(B) $\pi_A(R - S) = \pi_A(R) - \pi_A(S)$
(C) $\sigma_\theta(R - S) = \sigma_\theta(R) - S$
(D) $\pi_A(R \cap S) = \pi_A(R) \cap \pi_A(S)$

<details><summary>Answer</summary>

**Answer:** (A), (C)  
**Solution:**
- (A) Selection works tuple by tuple, so it distributes over union.
- (C) A tuple is on the left side iff $t\in R$, $t\notin S$ and $\theta(t)$. The same three conditions define the right side, so they are equal. (Selection also distributes over difference: $\sigma_\theta R - \sigma_\theta S$.)
- (B) Fails. Take $R=\{(1,x)\}$, $S=\{(1,y)\}$ and $A=\{1st\}$. The left side is $\{1\}$ and the right side is $\varnothing$.
- (D) Fails. With the same $R$ and $S$, the left side is $\varnothing$ and the right side is $\{1\}$.
</details>

### Q8. [NAT] [2M]
`Emp(eid, dept, sal)` contains the tuples
(1,A,50), (2,A,70), (3,A,70), (4,B,40), (5,B,30), (6,C,90), (7,D,20), (8,D,20), (9,D,10).

How many tuples are returned by this tuple relational calculus query?
$$\{\, t \mid \exists e \in Emp\;\big(t[eid] = e[eid] \;\wedge\; \neg \exists f \in Emp\,(f[dept] = e[dept] \wedge f[sal] > e[sal])\big)\}$$

<details><summary>Answer</summary>

**Answer:** 6  
**Solution:** The query returns employees whose department has no one earning strictly more than them, which is the maximum earner in each department, **with ties included**.
- A: 70 → eids 2 and 3.
- B: 40 → eid 4.
- C: 90 → eid 6.
- D: 20 → eids 7 and 8.
- That is 2 + 1 + 1 + 2 = **6**. (Verified in SQLite with `NOT EXISTS`.)
</details>

---

## D25 — SQL, Functional Dependencies, Normal Forms, Decomposition

The SQL questions in this block use these tables:

**Emp(eid, name, dept, salary)**

| eid | name | dept | salary |
|---|---|---|---|
| 1 | Asha | CS | 50000 |
| 2 | Bala | CS | 40000 |
| 3 | Chitra | EE | 35000 |
| 4 | Dev | EE | NULL |
| 5 | Esha | ME | 28000 |
| 6 | Farid | CS | 30000 |
| 7 | Gita | ME | 45000 |
| 8 | Hari | CE | 60000 |
| 9 | Isha | EE | 41000 |
| 10 | Jai | ME | 32000 |

**Dept(dname, city)**: (CS, Pune), (EE, Delhi), (ME, Pune), (CE, Delhi), (BT, Chennai)

### Q1. [NAT] [1M]
Table `Scores(id, marks)` has the rows (1,10), (2,NULL), (3,20), (4,30), (5,NULL), (6,20). What value does this query return?
```sql
SELECT COUNT(*) - COUNT(marks) + AVG(marks) FROM Scores;
```

<details><summary>Answer</summary>

**Answer:** 22 (range 22 to 22)  
**Solution:**
- `COUNT(*)` = 6, because it counts rows.
- `COUNT(marks)` = 4, because NULLs are skipped.
- `AVG(marks)` = (10+20+30+20)/4 = 20. AVG ignores NULLs; it does not divide by 6.
- 6 − 4 + 20 = **22**. (SQLite returns 22.0.)
</details>

### Q2. [MCQ] [2M]
What is the output of this query?
```sql
SELECT d.city, COUNT(*), AVG(e.salary)
FROM Emp e JOIN Dept d ON e.dept = d.dname
GROUP BY d.city
HAVING AVG(e.salary) > 40000;
```
(A) One row: (Delhi, 4, 45333.33)
(B) One row: (Delhi, 3, 45333.33)
(C) Two rows: (Delhi, 4, 45333.33) and (Pune, 6, 37500.00)
(D) Empty result

<details><summary>Answer</summary>

**Answer:** (A)  
**Solution:**
- Delhi contains EE and CE, so its salaries are 35000, NULL, 41000 and 60000.
  - `COUNT(*)` = 4, because the NULL row still counts.
  - AVG = 136000/3 = 45333.33, because the NULL is ignored. Since 45333.33 > 40000, Delhi is kept.
- Pune contains CS and ME, so its salaries are 50000, 40000, 30000, 28000, 45000 and 32000. AVG = 225000/6 = 37500, which is not > 40000, so Pune is dropped.
- BT has no employees, so the inner join drops it.
- Option (D) is what you get if you treat NULL as 0: 136000/4 = 34000. Verified in SQLite.
</details>

### Q3. [NAT] [2M]
How many rows does this query return?
```sql
SELECT e.name FROM Emp e
WHERE e.salary >= (SELECT AVG(f.salary) FROM Emp f WHERE f.dept = e.dept);
```

<details><summary>Answer</summary>

**Answer:** 5  
**Solution:** The subquery is correlated, so it computes the average of each employee's own department.
- CS average = 40000. Asha (50000) and Bala (40000, equal counts) qualify. Farid does not.
- EE average = (35000+41000)/2 = 38000, because the NULL is ignored. Isha qualifies. Chitra does not. For Dev, `NULL >= 38000` is UNKNOWN, so he is excluded.
- ME average = 35000. Gita qualifies.
- CE average = 60000. Hari qualifies, since 60000 ≥ 60000.
- Rows returned: Asha, Bala, Isha, Gita, Hari = **5**. (With `>` instead of `>=` the answer would be 3.) Verified in SQLite.
</details>

### Q4. [MSQ] [2M]
Let `T(x)` = {1, 2, 3}, `S(y)` = {1, NULL}, and `Z(y)` be an empty table. Which statements are TRUE under standard SQL semantics?

(A) `SELECT x FROM T WHERE x NOT IN (SELECT y FROM S)` returns no rows.
(B) For a row where `x` is NULL, the predicate `x = NULL` evaluates to TRUE.
(C) `SELECT COUNT(*), SUM(y) FROM Z` returns the single row (0, NULL).
(D) `5 > ALL (SELECT y FROM Z)` evaluates to TRUE.

<details><summary>Answer</summary>

**Answer:** (A), (C), (D)  
**Solution:**
- (A) True. `x NOT IN (1, NULL)` means `x<>1 AND x<>NULL`. The second part is UNKNOWN, so the whole condition is never TRUE. For x=1 it is FALSE, and for x=2 or 3 it is UNKNOWN. You get 0 rows.
- (B) False. Any comparison with NULL is UNKNOWN. Use `IS NULL` instead.
- (C) True. COUNT of an empty set is 0, while SUM, AVG, MAX and MIN of an empty set are NULL.
- (D) True. `> ALL` over an empty set is vacuously TRUE. `> ANY` over an empty set would be FALSE.
- (A) and (C) were run in SQLite. SQLite has no `ALL`, so (D) follows the SQL standard.
</details>

### Q5. [MSQ] [1M]
Relation $R(A,B,C,D,E,F,G)$ has the FD set $F = \{A\to B,\; BC\to D,\; D\to E,\; E\to A,\; CF\to G\}$. Which statements are TRUE?

(A) $(AC)^+ = \{A,B,C,D,E\}$
(B) $BF$ is a superkey of $R$.
(C) $CDF$ is a candidate key of $R$.
(D) $CF$ is a candidate key of $R$.

<details><summary>Answer</summary>

**Answer:** (A), (C)  
**Solution:**
- (A) $AC \to B$ (A→B), then $BC\to D$, then $D\to E$, then $E\to A$ (already present). So $(AC)^+=\{A,B,C,D,E\}$. True.
- (B) $(BF)^+=\{B,F\}$. Not a superkey.
- (C) $CDF$: $D\to E\to A\to B$ and $CF\to G$, so the closure is everything. For minimality, $(CD)^+$ lacks F and G, $(CF)^+=\{C,F,G\}$, and $(DF)^+=\{A,B,D,E,F\}$ lacks C. So $CDF$ is a candidate key.
- (D) $(CF)^+=\{C,F,G\}$. Not a key.
- The candidate keys are $ACF, BCF, CDF, CEF$, found by brute force.
</details>

### Q6. [NAT] [2M]
Relation $R(A,B,C,D,E,F)$ has the FD set $\{AB\to C,\; C\to D,\; D\to A,\; BE\to F,\; F\to E\}$. How many candidate keys does $R$ have?

<details><summary>Answer</summary>

**Answer:** 6  
**Solution:**
- $B$ never appears on a right-hand side, so it is in every key.
- The attributes split into two groups:
  - $\{A,C,D\}$: $B$ plus any one of $A$, $C$, $D$ gives all of $A,C,D$, because $AB\to C\to D\to A$ forms a cycle.
  - $\{E,F\}$: $B$ plus either $E$ or $F$ gives both ($BE\to F$, and $F\to E$).
- So a key is $B$ + one of {A, C, D} + one of {E, F}, giving $3\times 2 = 6$ keys: ABE, ABF, BCE, BCF, BDE, BDF.
- $B$ alone is not enough, and no proper subset of these works. Verified by brute force.
</details>

### Q7. [MCQ] [2M]
Relation $R(A,B,C,D,E)$ has the FDs $\{AB\to CD,\; C\to A,\; D\to E\}$. What is the highest normal form that $R$ satisfies?

(A) 1NF only  (B) 2NF  (C) 3NF  (D) BCNF

<details><summary>Answer</summary>

**Answer:** (B)  
**Solution:**
- The candidate keys are $AB$ and $BC$. ($BC\to A$ via $C\to A$, so $BC \to ABCDE$.) The prime attributes are A, B and C.
- 2NF check: the proper subsets of the keys have closures $A^+=A$, $B^+=B$ and $C^+=CA$. No non-prime attribute (D or E) depends on part of a key, so the relation is in 2NF.
- 3NF check: $D\to E$ has a left side that is not a superkey and a right side that is non-prime. This is a transitive dependency, so the relation is **not** in 3NF.
- $C\to A$ alone would be allowed in 3NF because A is prime. It is $D\to E$ that breaks 3NF.
- Highest normal form = **2NF**. Verified programmatically.
</details>

### Q8. [MSQ] [2M]
Relation $R(A,B,C,D,E)$ has the FDs $F=\{A\to BC,\; CD\to E,\; B\to D,\; E\to A\}$. Which decompositions are **both** lossless-join and dependency-preserving?

(A) $\{ABC,\; BCDE\}$
(B) $\{ABC,\; CDE\}$
(C) $\{AE,\; ABC,\; BD\}$
(D) $\{AB,\; BD,\; CDE,\; AE\}$

<details><summary>Answer</summary>

**Answer:** (A), (D)  
**Solution:** The candidate keys are $A$, $E$, $BC$ and $CD$.
- **(A)** The common attributes are $BC$, and $BC$ is a key of $R$, so the join is lossless. Dependency preservation: $A\to BC$ is in ABC; $CD\to E$ and $B\to D$ are in BCDE; $E\to A$ follows from $E\to BC$ (in BCDE, since $E^+$ = everything) and then $BC\to A$ (in ABC). **Both properties hold.**
- **(B)** The common attribute is $C$, and $C^+=\{C\}$, which determines neither side. Not lossless.
- **(C)** Lossless: AE ⋈ ABC on the key A gives ABCE, and ⋈ BD on B (B→D) gives everything. But $CD\to E$ is lost: CD is not inside any one relation, and the closure test from CD only reaches CD. Not dependency-preserving.
- **(D)** Lossless: AB ⋈ AE on A gives ABE; ⋈ BD on B gives ABDE; ⋈ CDE on DE, and DE is a superkey (E→A→BC), so the join is lossless. Dependency-preserving: B→D is in BD, CD→E is in CDE, and E→A is in AE. For $A\to BC$, use the closure test: from A, AB gives B, BD gives D, AE gives E, and then CDE adds C because $(DE)^+ \ni C$. Preserved. **Both properties hold.**
- Checked with the chase (tableau) algorithm and the restricted-closure algorithm.
</details>

---

## D26 — File Organisation, Indexing, B+ Trees, Data Transformation, Warehousing, OLAP

### Q1. [NAT] [2M]
A B+ tree is stored on disk with block size 1024 bytes, search key 12 bytes and block (tree) pointer 8 bytes. The order $p$ of an internal node is the maximum number of tree pointers it can hold, and a node must fit in one block. What is $p$?

<details><summary>Answer</summary>

**Answer:** 51  
**Solution:**
- An internal node with $p$ pointers holds $p-1$ keys, so it needs $8p + 12(p-1) \le 1024$.
- This gives $20p \le 1036$, so $p \le 51.8$ and $p = 51$.
- Check: $51\cdot 8 + 50\cdot 12 = 1008 \le 1024$, while $p = 52$ needs 1028 bytes.
- For comparison, a leaf with 10-byte record pointers and one 8-byte next-leaf pointer holds $\lfloor (1024-8)/22\rfloor = 46$ keys.
</details>

### Q2. [NAT] [2M]
A file has 500,000 records of 150 bytes each, stored unspanned in 4096-byte blocks. A **dense secondary index** is built on a non-ordering candidate key. The key is 9 bytes and the block pointer is 7 bytes. The index is made multilevel (index on index) until the top level fits in one block. How many block accesses are needed to fetch one record by this key using the multilevel index?

<details><summary>Answer</summary>

**Answer:** 4  
**Solution:**
- An index entry is 9 + 7 = 16 bytes, so the index blocking factor is 4096/16 = 256.
- Level 1 (dense): one entry per record, so $\lceil 500000/256\rceil = 1954$ blocks.
- Level 2: $\lceil 1954/256\rceil = 8$ blocks.
- Level 3: $\lceil 8/256\rceil = 1$ block, so we stop here.
- Accesses = 3 index levels + 1 data block = **4**.
- (Data file: bfr = ⌊4096/150⌋ = 27, so 18,519 blocks. A linear scan would average about 9,260 accesses.)
</details>

### Q3. [MSQ] [1M]
Which statements about file organisation and indexing are TRUE?

(A) A data file can have at most one primary index or clustering index, but it can have several secondary indexes.
(B) A primary index must be dense.
(C) A secondary index on a non-ordering key field must be dense (at least at its first level).
(D) In an unordered (heap) file of $b$ blocks, a successful equality search on a key field takes on average about $b/2$ block accesses.

<details><summary>Answer</summary>

**Answer:** (A), (C), (D)  
**Solution:**
- (A) True. Primary and clustering indexes both require the file to be physically ordered on the indexed field, and a file can be ordered on only one field.
- (B) False. A primary index is usually **sparse**, with one entry per data block (the block anchor).
- (C) True. Records are not in key order, so every record needs its own index entry.
- (D) True. A linear scan that stops at the match reads $b/2$ blocks on average. An unsuccessful search reads all $b$.
</details>

### Q4. [NAT] [1M]
The attribute *income* ranges from 20,000 to 120,000 in a dataset. Using min–max normalisation to the new range $[-1, 1]$, what does the value 65,000 map to?

<details><summary>Answer</summary>

**Answer:** −0.1 (range −0.10 to −0.10)  
**Solution:**
$$v' = \frac{v-\min}{\max-\min}(new_{max}-new_{min}) + new_{min} = \frac{45000}{100000}\cdot 2 - 1 = -0.1$$
</details>

### Q5. [NAT] [1M]
An attribute takes the values {4, 8, 6, 10, 12}. Using z-score normalisation with the **population** standard deviation, what is the normalised value of 12? Round to 2 decimal places.

<details><summary>Answer</summary>

**Answer:** 1.41 (range 1.40 to 1.43)  
**Solution:**
- Mean $\mu = 40/5 = 8$.
- $\sigma^2 = (16+0+4+4+16)/5 = 8$, so $\sigma = 2\sqrt2 \approx 2.828$.
- $z = (12-8)/2.828 = \sqrt2 \approx 1.414$.
</details>

### Q6. [MSQ] [2M]
The sorted data for an attribute is: 2, 5, 6, 9, 14, 18, 21, 22, 25, 31, 32, 34. Which statements are TRUE?

(A) With equal-frequency (equal-depth) binning into 3 bins and smoothing by bin means, the value 21 is replaced by 18.75.
(B) With equal-frequency binning into 3 bins and smoothing by bin boundaries, the value 31 is replaced by 34.
(C) With equal-width binning into 4 bins over [2, 34], the third bin contains exactly 3 values.
(D) Equal-width binning is robust to outliers.

<details><summary>Answer</summary>

**Answer:** (A), (B)  
**Solution:**
- The equal-frequency bins are {2,5,6,9}, {14,18,21,22} and {25,31,32,34}.
- (A) The mean of bin 2 is 75/4 = 18.75. True.
- (B) Bin 3 has boundaries 25 and 34. The value 31 is 3 away from 34 and 6 away from 25, so it becomes 34. True.
- (C) The width is (34−2)/4 = 8, so the bins are [2,10), [10,18), [18,26) and [26,34]. The third bin is {18,21,22,25}, which has **4** values. False. (The second bin has only one value, 14.)
- (D) False. A single extreme value stretches the range, so most data piles into a few bins.
</details>

### Q7. [NAT] [2M]
A data cube has three dimensions with these concept hierarchies (excluding the virtual top level *all*):
- Time: day < month < quarter < year (4 levels)
- Item: item_name < brand < type (3 levels)
- Location: city < state < country (3 levels)

How many cuboids does this cube have in total, counting the apex and base cuboids?

<details><summary>Answer</summary>

**Answer:** 80  
**Solution:**
- Total cuboids $= \prod_i (L_i + 1)$, where the $+1$ is the *all* level.
- $(4+1)(3+1)(3+1) = 5\cdot4\cdot4 = 80$.
- Without hierarchies, the cube would have $2^3 = 8$ cuboids.
</details>

### Q8. [MSQ] [2M]
A sales cube has the dimensions Time (month < quarter < year), Location (city < state < country) and Product. Which statements are TRUE?

(A) Changing the view from sales per city to sales per country is a roll-up on Location.
(B) Fixing Time = 'Q1-2025' and keeping all values of the other dimensions is a slice.
(C) Median is an algebraic measure.
(D) Average is an algebraic measure.

<details><summary>Answer</summary>

**Answer:** (A), (B), (D)  
**Solution:**
- (A) Moving up the concept hierarchy aggregates the data, which is a roll-up. True.
- (B) Selecting on one dimension gives a slice. Selecting on two or more dimensions gives a dice. True.
- (C) False. The median cannot be computed from a bounded number of sub-aggregates, so it is **holistic**.
- (D) True. avg = sum/count is a fixed function of two distributive measures, so it is algebraic.
</details>

---

## Sectional Test — DBMS & Warehousing (D26)

**15 questions · 45 minutes · Total 22 marks.** Q1–Q4 and Q13–Q15 are worth 1 mark each. The rest are worth 2 marks. Do not open any solution until you have finished.

### S1. [MCQ] [1M]
Which attribute is **ordinal**?
(A) PIN code of a customer
(B) Temperature in °C
(C) Customer satisfaction rating ∈ {low, medium, high}
(D) Weight of a parcel in kg

### S2. [MSQ] [1M]
Which statements are TRUE?
(A) In a snowflake schema, dimension tables are normalised into several related tables.
(B) A fact constellation (galaxy) schema has several fact tables that share dimension tables.
(C) The number of distinct simple random samples *without replacement* of size 3 from 7 tuples is 35.
(D) PCA-based data reduction is always lossless.

### S3. [NAT] [1M]
A data cube has 4 dimensions. Time has the hierarchy day < month < year (3 levels). The other 3 dimensions have no hierarchy (1 level each). How many cuboids does the cube have?

### S4. [MCQ] [1M]
An analyst first views sales by *quarter* and then views the same sales by *month*. Next, she restricts the view to Location ∈ {Delhi, Pune} and Time ∈ {Q1, Q2}. Which pair names these two operations, in order?
(A) Roll-up, Slice  (B) Drill-down, Dice  (C) Drill-down, Slice  (D) Pivot, Dice

### S5. [NAT] [2M]
In a B+ tree, an internal node has at most 101 children and a leaf holds at most 100 keys (each with a record pointer). What is the maximum number of records the tree can index if it has exactly **3 levels** (root, one internal level, leaf level)?

### S6. [NAT] [2M]
A sorted file has 30,000 records of 100 bytes each, stored unspanned in 1024-byte blocks. A sparse primary index is built on the ordering key, with a 9-byte key and a 6-byte block pointer. The index is made multilevel until the top level fits in one block. What is the **total number of blocks** used by all index levels?

### S7. [MCQ] [2M]
Use the `Emp` and `Dept` tables from D25.
```sql
-- Q1
SELECT d.dname, COUNT(e.salary) FROM Dept d LEFT JOIN Emp e
  ON e.dept = d.dname AND e.salary > 35000 GROUP BY d.dname;
-- Q2
SELECT d.dname, COUNT(*) FROM Dept d LEFT JOIN Emp e
  ON e.dept = d.dname WHERE e.salary > 35000 GROUP BY d.dname;
```
What are the numbers of rows returned by Q1 and Q2?
(A) 5, 5  (B) 4, 4  (C) 5, 4  (D) 4, 5

### S8. [NAT] [2M]
`R(A,B)` = {(1,10), (2,20), (3,20), (4,NULL), (5,40)} and `S(B,C)` = {(20,'x'), (20,'y'), (30,'z'), (NULL,'w'), (40,'v')}. How many rows does `SELECT * FROM R FULL OUTER JOIN S ON R.B = S.B` return?

### S9. [NAT] [1M]
`Emp(eid, dept, sal)` contains (1,A,50), (2,A,70), (3,A,70), (4,B,40), (5,B,30), (6,C,90), (7,D,20), (8,D,20), (9,D,10). How many rows does this query return?
```sql
SELECT e.eid FROM Emp e WHERE EXISTS
 (SELECT * FROM Emp f WHERE f.dept = e.dept AND f.eid <> e.eid AND f.sal = e.sal);
```

### S10. [NAT] [2M]
Relation $R(A,B,C,D,E,F)$ has the FDs $\{A\to B,\; B\to A,\; CD\to E,\; E\to C,\; AF\to D\}$. How many candidate keys does $R$ have?

### S11. [MCQ] [2M]
Relation $R(A,B,C,D,E)$ has the FDs $\{AB\to C,\; C\to D,\; D\to B,\; B\to E\}$. What is the highest normal form of $R$?
(A) 1NF  (B) 2NF  (C) 3NF  (D) BCNF

### S12. [MSQ] [2M]
Use the same $R$ and FDs as in S11. Which statements are TRUE?
(A) $\{ABC, CD, BE\}$ is lossless but not dependency-preserving.
(B) $\{ACD, BCE\}$ is lossless.
(C) $\{AB, BCD, BE\}$ is lossless.
(D) $\{ABC, CDE\}$ preserves all the given FDs.

### S13. [NAT] [1M]
An ER design has the following parts:
- E1 and E2 are related by a 1:1 relationship in which only E2 has total participation.
- E2 and E3 are related by an M:N relationship.
- E3 has one multivalued attribute.
- E4 is a weak entity identified by E3.

All other attributes are simple, and no relationship has attributes. What is the minimum number of tables needed?

### S14. [NAT] [1M]
An attribute ranges from −986 to 917. Using decimal scaling normalisation, what does the value −45 become?

### S15. [MSQ] [1M]
Which of these measures are **holistic**?
(A) median  (B) standard deviation  (C) mode  (D) min

---

## Sectional Test — Answer Key

| Q | Type | Marks | Answer |
|---|---|---|---|
| S1 | MCQ | 1 | (C) |
| S2 | MSQ | 1 | (A), (B), (C) |
| S3 | NAT | 1 | 32 |
| S4 | MCQ | 1 | (B) |
| S5 | NAT | 2 | 1020100 |
| S6 | NAT | 2 | 46 |
| S7 | MCQ | 2 | (C) |
| S8 | NAT | 2 | 9 |
| S9 | NAT | 1 | 4 |
| S10 | NAT | 2 | 4 |
| S11 | MCQ | 2 | (A) |
| S12 | MSQ | 2 | (A), (B) |
| S13 | NAT | 1 | 6 |
| S14 | NAT | 1 | −0.045 (range −0.045 to −0.045) |
| S15 | MSQ | 1 | (A), (C) |

### Solutions

<details><summary>S1</summary>

**Answer:** (C)  
**Solution:**
- A PIN code is a label, so it is nominal.
- °C has no true zero, so it is interval.
- Weight has a true zero, so it is ratio.
- Low < medium < high has an order but no measurable differences between levels, so it is **ordinal**.
</details>

<details><summary>S2</summary>

**Answer:** (A), (B), (C)  
**Solution:**
- (A) and (B) are the standard definitions.
- (C) $\binom{7}{3}=35$.
- (D) False. PCA keeps only the top-$k$ components, so it is lossy reduction.
</details>

<details><summary>S3</summary>

**Answer:** 32  
**Solution:** $(3+1)(1+1)(1+1)(1+1) = 4\cdot 8 = 32$.
</details>

<details><summary>S4</summary>

**Answer:** (B)  
**Solution:**
- Moving from quarter to month goes down the hierarchy, which is a drill-down.
- Restricting on two dimensions gives a sub-cube, which is a dice.
</details>

<details><summary>S5</summary>

**Answer:** 1020100  
**Solution:**
- The root has 101 children, which are internal nodes.
- Each of those has 101 leaf children, giving $101^2 = 10201$ leaves.
- Each leaf holds 100 keys: $10201\times100 = 1{,}020{,}100$.
</details>

<details><summary>S6</summary>

**Answer:** 46  
**Solution:**
- Data blocking factor = ⌊1024/100⌋ = 10, so the file has 3000 blocks. The index is sparse, so it has 3000 first-level entries.
- An entry is 15 bytes, so the index blocking factor is ⌊1024/15⌋ = 68.
- Level 1: ⌈3000/68⌉ = 45 blocks.
- Level 2: ⌈45/68⌉ = 1 block.
- Total = **46**.
</details>

<details><summary>S7</summary>

**Answer:** (C)  
**Solution:**
- In Q1 the filter is in `ON`, so every Dept row survives the left join.
  - The result has 5 rows: BT 0, CE 1, CS 2, EE 1, ME 1.
  - COUNT(e.salary) is 0 for BT because its padded salary is NULL.
- In Q2 the filter is in `WHERE`, which runs after the join. The padded BT row has NULL salary, and `NULL > 35000` is UNKNOWN, so BT is removed and you get 4 rows.
- A `WHERE` on the inner table turns a left join into an inner join. Verified in SQLite.
</details>

<details><summary>S8</summary>

**Answer:** 9  
**Solution:**
- Matches: R.B=20 (2 rows) × S.B=20 (2 rows) gives 4, and 40 gives 1. That is 5 rows.
- Unmatched R rows: A=1 (10 has no partner) and A=4 (NULL matches nothing). That adds 2.
- Unmatched S rows: 30 and NULL. That adds 2.
- Total = 5 + 2 + 2 = **9**. Verified in SQLite.
</details>

<details><summary>S9</summary>

**Answer:** 4  
**Solution:** The query returns employees who share their salary with someone else in the same department.
- In A, eids 2 and 3 both earn 70.
- In D, eids 7 and 8 both earn 20.
- That gives 4 rows. Verified in SQLite.
</details>

<details><summary>S10</summary>

**Answer:** 4  
**Solution:**
- $F$ never appears on a right-hand side, so it is in every key. $D$ only follows from $AF$.
- The attributes form two "choose one" groups:
  - $A$ or $B$, because they are equivalent ($A\leftrightarrow B$).
  - $C$ or $E$: with $A F$ we already get $D$, and then $CD\to E$ or $E\to C$ gives the other one.
- So the keys are $\{A/B\}\times\{C/E\}$ with $F$ added: ACF, AEF, BCF, BEF = **4**. No smaller set works. Verified by brute force.
</details>

<details><summary>S11</summary>

**Answer:** (A)  
**Solution:**
- The candidate keys are AB, AC and AD. ($AC\to D \to B$ and $AD\to B$ both give AB.)
- E is non-prime. $B\to E$ has B, a proper subset of the key AB, on the left. That is a partial dependency, so 2NF is violated.
- Highest normal form = **1NF**.
</details>

<details><summary>S12</summary>

**Answer:** (A), (B)  
**Solution:**
- (A) ABC ⋈ CD on C (C→D) and then ⋈ BE on B (B→E) is lossless. D→B is lost: D appears only in CD, and $D^+\cap CD = \{D\}$. So the statement is true.
- (B) The common attribute is C, and $C^+ = \{C,D,B,E\}\supseteq BCE$. Lossless, so true.
- (C) The chase does not give a row of all distinguished symbols. AB ∩ BCD = B, and B→E only, so B does not determine CD or A. Not lossless, so false.
- (D) D→B and B→E are both lost, so false.
- Checked with the chase and preservation algorithms.
</details>

<details><summary>S13</summary>

**Answer:** 6  
**Solution:**
1. E1 gets its own table.
2. E2 absorbs the 1:1 relationship as a foreign key to E1. E1 has partial participation, so it cannot be merged into E2.
3. E3 gets its own table.
4. The M:N relationship needs its own table.
5. The multivalued attribute needs its own table.
6. E4 absorbs its identifying relationship.

Total = **6**.
</details>

<details><summary>S14</summary>

**Answer:** −0.045  
**Solution:** The maximum |v| is 986. The smallest $j$ with $986/10^j < 1$ is $j=3$. So $-45/1000 = -0.045$.
</details>

<details><summary>S15</summary>

**Answer:** (A), (C)  
**Solution:**
- Median and mode cannot be computed from bounded-size sub-aggregates, so they are holistic.
- Standard deviation comes from (count, sum, sum of squares), so it is algebraic.
- Min is distributive.
</details>
