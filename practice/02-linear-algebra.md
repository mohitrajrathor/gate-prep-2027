# GATE DA Practice: Linear Algebra (D07–D10)

**How to use**
1. Attempt each day's 8 questions in one sitting with a timer (about 3 min per question; 1-mark ≈ 1.5 min, 2-mark ≈ 3–4 min).
2. Do not open the answer blocks until you have committed to an answer for every question.
3. Then check, read the solution, and log every mistake (concept / calculation / misread) in your error log.
4. The sectional test at the end must be done in one go: **15 questions, 45 minutes**, no notes. Its answer key and solutions are at the very end of the file.

**Legend**
- **MCQ**: single correct option. Wrong answer: −1/3 (1-mark) or −2/3 (2-mark).
- **MSQ**: one or more options correct. No negative marking, no partial credit.
- **NAT**: numerical answer typed in. The accepted range is given, e.g. "Answer: 2.40 to 2.45". No negative marking.
- **[1M] / [2M]**: marks for the question.

---

## D07 — Vector spaces, subspaces, basis, dimension; special matrices

**Q1. [MCQ, 1M]** Which of the following subsets of $\mathbb{R}^3$ is a subspace?

- (A) $\{(x,y,z) : x+y+z = 1\}$
- (B) $\{(x,y,z) : x = 2y,\ z = 0\}$
- (C) $\{(x,y,z) : xy = 0\}$
- (D) $\{(x,y,z) : x \ge 0\}$

<details><summary>Answer</summary>

**Answer:** (B)  
**Solution:** (A) does not contain $\mathbf 0$. (C) is not closed under addition: $(1,0,0)+(0,1,0)=(1,1,0)$ and $1\cdot1\ne0$. (D) is not closed under scalar multiplication by $-1$. (B) is the solution set of the homogeneous linear equations $x-2y=0,\ z=0$, so it is a subspace (a line through the origin).
</details>

**Q2. [NAT, 1M]** Let $W = \{\mathbf x \in \mathbb{R}^4 : x_1+x_2+x_3+x_4 = 0,\ x_1 - x_2 = 0\}$. The dimension of $W$ is ______.

<details><summary>Answer</summary>

**Answer:** 2  
**Solution:** $W$ is the null space of $\begin{bmatrix}1&1&1&1\\1&-1&0&0\end{bmatrix}$. The two rows are independent, so the rank is 2 and $\dim W = 4-2 = 2$.
</details>

**Q3. [NAT, 1M]** The vectors $(1,0,1),\ (0,1,1),\ (1,1,k)$ in $\mathbb{R}^3$ are linearly dependent. The value of $k$ is ______.

<details><summary>Answer</summary>

**Answer:** 2  
**Solution:** $\det\begin{bmatrix}1&0&1\\0&1&1\\1&1&k\end{bmatrix} = 1(k-1) - 0 + 1(0-1) = k-2$. The vectors are dependent iff this is $0$, so $k=2$. (Check: $(1,0,1)+(0,1,1) = (1,1,2)$.)
</details>

**Q4. [MCQ, 1M]** Let $Q$ be a $3\times 3$ real orthogonal matrix. Which of the following is **NOT necessarily** true?

- (A) $Q^\top Q = I$
- (B) $|\det Q| = 1$
- (C) $\|Q\mathbf x\|_2 = \|\mathbf x\|_2$ for every $\mathbf x$
- (D) $Q = Q^\top$

<details><summary>Answer</summary>

**Answer:** (D)  
**Solution:** (A) is the definition. (B): $\det(Q^\top Q) = (\det Q)^2 = 1$. (C): $\|Q\mathbf x\|^2 = \mathbf x^\top Q^\top Q \mathbf x = \|\mathbf x\|^2$. (D) fails for a rotation, e.g. $\begin{bmatrix}0&-1\\1&0\end{bmatrix}\oplus[1]$, which is orthogonal but not symmetric.
</details>

**Q5. [MSQ, 2M]** Let $P$ be an $n\times n$ real matrix with $P^2 = P$ and $P \ne I$. Which of the following are **always** true?

- (A) Every eigenvalue of $P$ is $0$ or $1$
- (B) $I-P$ is also idempotent
- (C) $\operatorname{rank}(P) = \operatorname{trace}(P)$
- (D) $P$ is invertible

<details><summary>Answer</summary>

**Answer:** (A), (B), (C)  
**Solution:** (A) $P\mathbf v=\lambda\mathbf v \Rightarrow P^2\mathbf v = \lambda^2\mathbf v = \lambda \mathbf v$, so $\lambda^2=\lambda$. (B) $(I-P)^2 = I - 2P + P^2 = I-P$. (C) An idempotent matrix is diagonalizable (its minimal polynomial divides $\lambda(\lambda-1)$, which has distinct roots), so it is similar to $\operatorname{diag}(1,\dots,1,0,\dots,0)$. Rank and trace both equal the number of 1s. (D) If $P$ were invertible, $P^2=P$ would give $P=I$, which is excluded.
</details>

**Q6. [NAT, 2M]** Let $V$ be the vector space of all $3\times3$ real **symmetric** matrices with trace $0$. The dimension of $V$ is ______.

<details><summary>Answer</summary>

**Answer:** 5  
**Solution:** $3\times 3$ symmetric matrices have $\frac{3\cdot4}{2}=6$ free entries. The condition $a_{11}+a_{22}+a_{33}=0$ is one independent linear constraint, so $\dim V = 6-1 = 5$.
</details>

**Q7. [NAT, 2M]** Consider the $4\times4$ partitioned matrix
$$M = \begin{bmatrix} A & B \\ 0 & D\end{bmatrix},\quad A = \begin{bmatrix}2&1\\1&1\end{bmatrix},\ B = \begin{bmatrix}5&7\\-1&3\end{bmatrix},\ D = \begin{bmatrix}3&0\\0&4\end{bmatrix},$$
where $0$ is the $2\times2$ zero block. $\det M$ is ______.

<details><summary>Answer</summary>

**Answer:** 12  
**Solution:** For a block upper-triangular matrix, $\det M = \det A \cdot \det D$, whatever $B$ is. $\det A = 2-1 = 1$ and $\det D = 12$, so $\det M = 12$.
</details>

**Q8. [MSQ, 2M]** Let $\mathbf u\in\mathbb R^n$ ($n\ge 2$) be a unit vector and $H = I - 2\mathbf u\mathbf u^\top$ (a Householder reflector). Which of the following are true?

- (A) $H$ is symmetric
- (B) $H$ is orthogonal
- (C) $\det H = -1$
- (D) $H$ is idempotent

<details><summary>Answer</summary>

**Answer:** (A), (B), (C)  
**Solution:** (A) $(\mathbf u\mathbf u^\top)^\top = \mathbf u\mathbf u^\top$. (B) $H^\top H = H^2 = I - 4\mathbf u\mathbf u^\top + 4\mathbf u(\mathbf u^\top\mathbf u)\mathbf u^\top = I$. (C) $H\mathbf u = -\mathbf u$, and $H\mathbf w = \mathbf w$ for every $\mathbf w\perp\mathbf u$ ($n-1$ of them). The eigenvalues are $-1$ (once) and $1$ ($n-1$ times), so $\det H=-1$. (D) $H^2 = I \ne H$.
</details>

---

## D08 — Linear systems, Gaussian elimination, rank, nullity, determinants, LU

**Q1. [MCQ, 1M]** The system
$$x+y+z = 6,\quad x+2y+3z = 10,\quad x+2y+\lambda z = \mu$$
has **infinitely many** solutions if and only if

- (A) $\lambda = 3,\ \mu = 10$
- (B) $\lambda = 3,\ \mu \ne 10$
- (C) $\lambda \ne 3$, $\mu$ arbitrary
- (D) $\lambda = 10,\ \mu = 3$

<details><summary>Answer</summary>

**Answer:** (A)  
**Solution:** $R_3 - R_2$ gives $(\lambda-3)z = \mu-10$. If $\lambda\ne3$, the solution is unique. If $\lambda=3$ and $\mu\ne10$, the system is inconsistent. If $\lambda=3$ and $\mu=10$, then $\operatorname{rank}A = \operatorname{rank}[A|b] = 2 < 3$, so there are infinitely many solutions.
</details>

**Q2. [NAT, 1M]** The nullity (dimension of the null space) of
$$A = \begin{bmatrix}1&2&3&4\\2&4&6&8\\1&0&1&0\\3&2&5&4\end{bmatrix}$$
is ______.

<details><summary>Answer</summary>

**Answer:** 2  
**Solution:** $R_2 = 2R_1$ and $R_4 = R_1 + 2R_3$. $R_1$ and $R_3$ are independent, so $\operatorname{rank}A = 2$ and, by rank–nullity, the nullity is $4-2 = 2$.
</details>

**Q3. [NAT, 1M]** $\det\begin{bmatrix}2&1&0\\1&3&1\\0&1&4\end{bmatrix}$ is ______.

<details><summary>Answer</summary>

**Answer:** 18  
**Solution:** Expanding along row 1: $2(3\cdot4-1\cdot1) - 1(1\cdot4 - 1\cdot0) + 0 = 22 - 4 = 18$.
</details>

**Q4. [MSQ, 1M]** $A$ is a $5\times 7$ real matrix of rank 4. Which of the following are true?

- (A) The null space of $A$ has dimension 3
- (B) $A\mathbf x = \mathbf b$ is consistent for every $\mathbf b\in\mathbb R^5$
- (C) The null space of $A^\top$ has dimension 1
- (D) The columns of $A$ are linearly independent

<details><summary>Answer</summary>

**Answer:** (A), (C)  
**Solution:** (A) Nullity $= 7-4 = 3$. (B) The column space has dimension $4<5$, so some $\mathbf b$ are not reachable. (C) $A^\top$ is $7\times5$ with rank 4, so its nullity is $5-4=1$. (D) 7 columns with rank 4 are dependent.
</details>

**Q5. [NAT, 2M]** Let $A = \begin{bmatrix}2&1&1\\4&3&3\\8&7&9\end{bmatrix} = LU$, where $L$ is unit lower triangular and $U$ is upper triangular (Doolittle LU, no pivoting). Then $\ell_{31} + \ell_{32} + u_{33}$ is ______.

<details><summary>Answer</summary>

**Answer:** 9  
**Solution:** $R_2 \leftarrow R_2 - 2R_1 = (0,1,1)$ gives $\ell_{21}=2$. $R_3\leftarrow R_3-4R_1 = (0,3,5)$ gives $\ell_{31}=4$. $R_3 \leftarrow R_3 - 3R_2 = (0,0,2)$ gives $\ell_{32}=3$ and $u_{33}=2$. Sum $=4+3+2=9$. (Check: $\det A = 2\cdot1\cdot2 = 4$.)
</details>

**Q6. [NAT, 2M]** $A$ is a $3\times3$ real matrix with $\det A = 4$. $\det\big(3\,\operatorname{adj}(A)\big)$ is ______.

<details><summary>Answer</summary>

**Answer:** 432  
**Solution:** For an $n\times n$ matrix, $\det(\operatorname{adj}A) = (\det A)^{n-1} = 4^2 = 16$ and $\det(cB) = c^n\det B$. So the answer is $3^3\cdot16 = 432$.
</details>

**Q7. [NAT, 2M]** The homogeneous system
$$x+y+z=0,\quad x+2y+kz = 0,\quad x+4y+k^2z = 0$$
has a non-trivial solution for some real values of $k$. The **sum** of all such values of $k$ is ______.

<details><summary>Answer</summary>

**Answer:** 3  
**Solution:** A non-trivial solution exists iff $\det = 0$. The columns are $(1,1,1)^\top, (1,2,4)^\top, (1,k,k^2)^\top$, a Vandermonde matrix in the nodes $1,2,k$. Its determinant is $(2-1)(k-1)(k-2)$. So $k\in\{1,2\}$ and the sum is $3$.
</details>

**Q8. [MSQ, 2M]** $A$ is an $m\times n$ real matrix with $m<n$. Which of the following are **always** true?

- (A) $A\mathbf x = \mathbf 0$ has a non-trivial solution
- (B) $A\mathbf x = \mathbf b$ has a solution for every $\mathbf b\in\mathbb R^m$
- (C) If $A\mathbf x = \mathbf b$ is consistent, it has infinitely many solutions
- (D) $\operatorname{rank}(A^\top A) = \operatorname{rank}(A)$

<details><summary>Answer</summary>

**Answer:** (A), (C), (D)  
**Solution:** $\operatorname{rank}A\le m<n$, so the nullity is $\ge 1$. That gives (A), and (C) follows because the solution set is $\mathbf x_p + N(A)$. (B) fails if $\operatorname{rank}A<m$ (e.g. $A=0$). (D): $A^\top A\mathbf x = 0 \Rightarrow \mathbf x^\top A^\top A\mathbf x = \|A\mathbf x\|^2=0 \Rightarrow A\mathbf x=0$, so $N(A^\top A)=N(A)$ and the ranks are equal.
</details>

---

## D09 — Eigenvalues, eigenvectors, diagonalization, Cayley–Hamilton, quadratic forms

**Q1. [MCQ, 1M]** The eigenvalues of $\begin{bmatrix}4&1\\2&3\end{bmatrix}$ are

- (A) $1,\ 6$
- (B) $2,\ 5$
- (C) $3,\ 4$
- (D) $-2,\ -5$

<details><summary>Answer</summary>

**Answer:** (B)  
**Solution:** trace $=7$ and det $=12-2 = 10$, so $\lambda^2 - 7\lambda + 10 = 0$ and $\lambda = 2, 5$.
</details>

**Q2. [NAT, 1M]** A $3\times3$ matrix $A$ has eigenvalues $1,2,3$. $\det(A^2+I)$ is ______.

<details><summary>Answer</summary>

**Answer:** 100  
**Solution:** The eigenvalues of $A^2+I$ are $\lambda^2+1$, i.e. $2, 5, 10$. Their product is $100$.
</details>

**Q3. [NAT, 2M]** A $3\times3$ real matrix $A$ has eigenvalues $1, -1, 2$. $\operatorname{trace}(A^{-1} + A^3)$ is ______.

<details><summary>Answer</summary>

**Answer:** 8.5 (range 8.50 to 8.50)  
**Solution:** The eigenvalues of $A^{-1}$ are $1,-1,\tfrac12$, which sum to $0.5$. The eigenvalues of $A^3$ are $1,-1,8$, which sum to $8$. Total $= 8.5$.
</details>

**Q4. [MSQ, 2M]** Which of the following matrices are diagonalizable **over $\mathbb R$**?

- (A) $\begin{bmatrix}1&1\\0&1\end{bmatrix}$
- (B) $\begin{bmatrix}1&1\\0&2\end{bmatrix}$
- (C) $\begin{bmatrix}2&0\\0&2\end{bmatrix}$
- (D) $\begin{bmatrix}0&1\\-1&0\end{bmatrix}$

<details><summary>Answer</summary>

**Answer:** (B), (C)  
**Solution:** (A) $\lambda=1$ has algebraic multiplicity 2 but geometric multiplicity 1 ($A-I$ has rank 1), so it is not diagonalizable. (B) has distinct eigenvalues $1,2$, so it is diagonalizable. (C) is already diagonal. (D) has eigenvalues $\pm i$, which are not real, so it is not diagonalizable over $\mathbb R$.
</details>

**Q5. [NAT, 2M]** Let $A = \begin{bmatrix}1&2\\3&4\end{bmatrix}$. By the Cayley–Hamilton theorem, $A^{-1} = aA + bI$ for scalars $a,b$. The value of $a+b$ is ______.

<details><summary>Answer</summary>

**Answer:** $-2$ (range $-2.00$ to $-2.00$)  
**Solution:** The characteristic polynomial is $\lambda^2 - 5\lambda - 2$, so $A^2 - 5A - 2I = 0$. Multiplying by $A^{-1}$ gives $A - 5I - 2A^{-1} = 0$, so $A^{-1} = \tfrac12 A - \tfrac52 I$. Then $a+b = 0.5-2.5=-2$. (Check: $A^{-1} = \begin{bmatrix}-2&1\\1.5&-0.5\end{bmatrix}$.)
</details>

**Q6. [NAT, 2M]** Let $Q(x,y,z) = 2x^2+2y^2+2z^2+2xy+2yz+2zx$. The minimum value of $Q$ over all $(x,y,z)$ with $x^2+y^2+z^2 = 1$ is ______.

<details><summary>Answer</summary>

**Answer:** 1  
**Solution:** $Q = \mathbf x^\top A\mathbf x$ with $A = \begin{bmatrix}2&1&1\\1&2&1\\1&1&2\end{bmatrix} = I + J$. Since $J$ has eigenvalues $3,0,0$, $A$ has eigenvalues $4,1,1$. On the unit sphere, the minimum of a quadratic form is $\lambda_{\min} = 1$ (Rayleigh quotient).
</details>

**Q7. [MCQ, 1M]** The quadratic form $Q(x,y) = x^2 + 4xy + k y^2$ is positive definite if and only if

- (A) $k > 4$
- (B) $k > 2$
- (C) $k > 0$
- (D) $k \ge 4$

<details><summary>Answer</summary>

**Answer:** (A)  
**Solution:** The matrix is $\begin{bmatrix}1&2\\2&k\end{bmatrix}$. By Sylvester's criterion, $1>0$ and $k-4>0$. At $k=4$, $Q=(x+2y)^2$ is only positive semidefinite.
</details>

**Q8. [NAT, 2M]** Let $J$ be the $4\times4$ matrix with every entry equal to $1$. $\operatorname{trace}\big((I+J)^{-1}\big)$ is ______.

<details><summary>Answer</summary>

**Answer:** 3.2 (range 3.19 to 3.21)  
**Solution:** $J = \mathbf 1\mathbf 1^\top$ has rank 1 with eigenvalues $4,0,0,0$. So $I+J$ has eigenvalues $5,1,1,1$, and $(I+J)^{-1}$ has eigenvalues $\tfrac15,1,1,1$. Trace $= 3.2$.
</details>

---

## D10 — Projections, orthogonality, Gram–Schmidt, least squares, SVD

**Q1. [NAT, 1M]** Let $\mathbf p$ be the orthogonal projection of $\mathbf b = (1,2,3)$ onto the line spanned by $\mathbf a = (1,1,1)$. $\|\mathbf b - \mathbf p\|^2$ is ______.

<details><summary>Answer</summary>

**Answer:** 2  
**Solution:** $\mathbf p = \frac{\mathbf a^\top\mathbf b}{\mathbf a^\top\mathbf a}\mathbf a = \frac{6}{3}(1,1,1) = (2,2,2)$. Then $\mathbf b-\mathbf p = (-1,0,1)$, which is orthogonal to $\mathbf a$, and its squared norm is $2$.
</details>

**Q2. [MCQ, 1M]** The matrix of orthogonal projection onto the line spanned by $(1,2)^\top$ in $\mathbb R^2$ is

- (A) $\begin{bmatrix}1&2\\2&4\end{bmatrix}$
- (B) $\frac15\begin{bmatrix}1&2\\2&4\end{bmatrix}$
- (C) $\frac15\begin{bmatrix}4&-2\\-2&1\end{bmatrix}$
- (D) $\frac{1}{\sqrt5}\begin{bmatrix}1&2\\2&4\end{bmatrix}$

<details><summary>Answer</summary>

**Answer:** (B)  
**Solution:** $P = \frac{\mathbf a\mathbf a^\top}{\mathbf a^\top\mathbf a} = \frac15\begin{bmatrix}1&2\\2&4\end{bmatrix}$. (C) is $I-P$, the projection onto the orthogonal complement. (A) and (D) are not idempotent.
</details>

**Q3. [MSQ, 2M]** $A$ is an $n\times k$ real matrix with linearly independent columns, $k<n$, and $P = A(A^\top A)^{-1}A^\top$. Which of the following are true?

- (A) $P^2 = P$
- (B) $P^\top = P$
- (C) $\operatorname{rank}(P) = k$
- (D) $\det P = 1$

<details><summary>Answer</summary>

**Answer:** (A), (B), (C)  
**Solution:** (A) $P^2 = A(A^\top A)^{-1}(A^\top A)(A^\top A)^{-1}A^\top = P$. (B) This is immediate because $(A^\top A)^{-1}$ is symmetric. (C) $\operatorname{rank}P = \operatorname{trace}P = \operatorname{trace}\big((A^\top A)^{-1}A^\top A\big) = \operatorname{trace}(I_k) = k$. (D) $k<n$, so $P$ is singular and $\det P = 0$.
</details>

**Q4. [NAT, 2M]** Apply Gram–Schmidt (in the given order) to $\mathbf v_1 = (1,1,0)$ and $\mathbf v_2 = (1,0,1)$ to get orthonormal vectors $\mathbf q_1, \mathbf q_2$. The third component of $\mathbf q_2$ is ______ (round to 2 decimals).

<details><summary>Answer</summary>

**Answer:** 0.82 (range 0.81 to 0.82)  
**Solution:** $\mathbf q_1 = \tfrac{1}{\sqrt2}(1,1,0)$. Then $\mathbf w_2 = \mathbf v_2 - (\mathbf v_2\cdot\mathbf q_1)\mathbf q_1 = (1,0,1) - \tfrac12(1,1,0) = (\tfrac12,-\tfrac12,1)$. Its norm is $\sqrt{3/2}$, so $\mathbf q_2 = \tfrac{1}{\sqrt6}(1,-1,2)$. The third component is $2/\sqrt6 \approx 0.8165$.
</details>

**Q5. [NAT, 2M]** The least-squares line $y = c + mx$ is fitted to the points $(0,1), (1,3), (2,4), (3,4)$. The intercept $c$ is ______.

<details><summary>Answer</summary>

**Answer:** 1.5 (range 1.50 to 1.50)  
**Solution:** $\bar x = 1.5$ and $\bar y = 3$. $S_{xy} = (-1.5)(-2)+(-0.5)(0)+(0.5)(1)+(1.5)(1) = 5$ and $S_{xx} = 5$, so $m = 1$. Then $c = \bar y - m\bar x = 1.5$. (This is the same as solving the normal equations $A^\top A\hat{\mathbf x} = A^\top\mathbf y$.)
</details>

**Q6. [NAT, 1M]** The largest singular value of $A = \begin{bmatrix}3&0\\4&5\end{bmatrix}$ is ______ (round to 2 decimals).

<details><summary>Answer</summary>

**Answer:** 6.71 (range 6.70 to 6.72)  
**Solution:** $A^\top A = \begin{bmatrix}25&20\\20&25\end{bmatrix}$ has eigenvalues $45, 5$, so $\sigma_1 = \sqrt{45} = 3\sqrt5 \approx 6.708$.
</details>

**Q7. [MSQ, 2M]** $A$ is an $m\times n$ real matrix of rank $r$ with SVD $A = U\Sigma V^\top$. Which of the following are true?

- (A) $A$ has exactly $r$ non-zero singular values
- (B) The non-zero singular values are the square roots of the non-zero eigenvalues of $A^\top A$
- (C) If $A$ is square and symmetric, its singular values equal its eigenvalues
- (D) $\|A\|_F^2 = \sum_i \sigma_i^2$

<details><summary>Answer</summary>

**Answer:** (A), (B), (D)  
**Solution:** (A) and (B) are standard: $A^\top A = V\Sigma^\top\Sigma V^\top$. (C) is false. For symmetric $A$, $\sigma_i = |\lambda_i|$, e.g. $\operatorname{diag}(1,-2)$ has singular values $2,1$. (D) $\|A\|_F^2 = \operatorname{trace}(A^\top A) = \sum\sigma_i^2$.
</details>

**Q8. [NAT, 2M]** Let $A = \begin{bmatrix}4&0\\3&-5\end{bmatrix}$ and let $A_1$ be the best rank-1 approximation of $A$ (Eckart–Young). $\|A - A_1\|_F$ is ______ (round to 2 decimals).

<details><summary>Answer</summary>

**Answer:** 3.16 (range 3.15 to 3.17)  
**Solution:** $A^\top A = \begin{bmatrix}25&-15\\-15&25\end{bmatrix}$ has eigenvalues $40, 10$, so $\sigma_1 = \sqrt{40}$ and $\sigma_2 = \sqrt{10}$. Truncating the SVD after one term leaves error $\|A-A_1\|_F = \sqrt{\sigma_2^2} = \sqrt{10} \approx 3.162$.
</details>

---

## Sectional Test — Linear Algebra (D10)

**15 questions · 45 minutes · Total 25 marks (5 × 1M + 10 × 2M).** Do not look at the key until time is up.

**T1. [MCQ, 1M]** Which of the following sets is linearly independent in $\mathbb R^3$?
- (A) $\{(1,2,3), (2,4,6)\}$
- (B) $\{(1,0,0), (0,1,0), (1,1,0)\}$
- (C) $\{(1,0,1), (0,1,1), (1,1,0)\}$
- (D) $\{(0,0,0), (1,0,0)\}$

**T2. [NAT, 1M]** The rank of $\begin{bmatrix}1&2&1\\2&3&1\\3&5&2\end{bmatrix}$ is ______.

**T3. [NAT, 1M]** $A$ is a $3\times3$ matrix with $\det A = 2$. $\det(-2A^\top)$ is ______.

**T4. [MCQ, 1M]** The product of the eigenvalues of $\begin{bmatrix}2&5&7\\0&-1&3\\0&0&4\end{bmatrix}$ is
- (A) $5$
- (B) $8$
- (C) $-8$
- (D) $-5$

**T5. [MSQ, 1M]** $A$ and $B$ are $n\times n$ matrices with $B = P^{-1}AP$ for some invertible $P$. Which of the following are **necessarily** true?
- (A) $A$ and $B$ have the same eigenvalues
- (B) $\operatorname{trace}A = \operatorname{trace}B$
- (C) $A$ and $B$ have the same eigenvectors
- (D) $\operatorname{rank}A = \operatorname{rank}B$

**T6. [NAT, 2M]** The system $x+y+z=3,\ x+2y+2z=5,\ x+3y+\lambda z=\mu$ has infinitely many solutions. $\lambda + \mu$ is ______.

**T7. [NAT, 2M]** For $A = \begin{bmatrix}2&1\\1&2\end{bmatrix}$, $\operatorname{trace}(A^5)$ is ______.

**T8. [NAT, 2M]** Let $P$ be the $3\times3$ matrix of orthogonal projection onto the plane $x+y+z=0$ in $\mathbb R^3$. The $(1,2)$ entry of $P$ is ______ (round to 2 decimals).

**T9. [MCQ, 2M]** The quadratic form $Q(x,y,z) = x^2 + 2y^2 + z^2 + 4xz$ is
- (A) positive definite
- (B) positive semidefinite but not positive definite
- (C) negative definite
- (D) indefinite

**T10. [NAT, 2M]** Let $A = \begin{bmatrix}1&0\\0&1\\1&1\end{bmatrix}$ and $\mathbf b = (1,1,0)^\top$. If $\hat{\mathbf x} = (\hat x_1,\hat x_2)$ is the least-squares solution of $A\mathbf x = \mathbf b$, then $\hat x_1 + \hat x_2$ is ______ (round to 2 decimals).

**T11. [NAT, 2M]** The sum of the singular values of $\begin{bmatrix}1&2\\2&1\end{bmatrix}$ is ______.

**T12. [MSQ, 2M]** $Q$ is a $3\times3$ real orthogonal matrix. Which of the following are true?
- (A) Every real eigenvalue of $Q$ is $+1$ or $-1$
- (B) $Q^{-1} = Q^\top$
- (C) $\det Q = 1$
- (D) The columns of $Q$ form an orthonormal basis of $\mathbb R^3$

**T13. [NAT, 2M]** For $A = \begin{bmatrix}2&1\\0&3\end{bmatrix}$, the Cayley–Hamilton theorem gives $A^3 = pA + qI$. $p+q$ is ______.

**T14. [NAT, 2M]** Let $\mathcal P_4$ be the space of real polynomials of degree at most 4, and $T:\mathcal P_4\to\mathcal P_4$, $T(p) = p''$ (second derivative). The rank of $T$ is ______.

**T15. [NAT, 2M]** $P$ is a $4\times4$ real idempotent matrix ($P^2=P$) with $\operatorname{trace}P = 2$. $\det(P+I)$ is ______.

---

### Sectional Test — Solutions

<details><summary>T1 solution</summary>

**Answer:** (C)  
**Solution:** In (A), the second vector is twice the first. In (B), the third vector is the sum of the first two. (D) contains $\mathbf 0$. For (C), $\det\begin{bmatrix}1&0&1\\0&1&1\\1&1&0\end{bmatrix} = 1(0-1) - 0 + 1(0-1) = -2 \ne 0$.
</details>

<details><summary>T2 solution</summary>

**Answer:** 2  
**Solution:** $R_3 = R_1 + R_2$, and $R_1, R_2$ are not proportional, so the rank is 2.
</details>

<details><summary>T3 solution</summary>

**Answer:** $-16$  
**Solution:** $\det(-2A^\top) = (-2)^3\det A^\top = -8\cdot 2 = -16$.
</details>

<details><summary>T4 solution</summary>

**Answer:** (C)  
**Solution:** The matrix is triangular, so its eigenvalues are the diagonal entries $2,-1,4$. Product $= -8$, which equals the determinant.
</details>

<details><summary>T5 solution</summary>

**Answer:** (A), (B), (D)  
**Solution:** Similar matrices share the characteristic polynomial, so they have the same eigenvalues, trace and determinant. Rank is preserved because $P$ is invertible. The eigenvectors change: if $A\mathbf v = \lambda\mathbf v$, then $B(P^{-1}\mathbf v) = \lambda P^{-1}\mathbf v$.
</details>

<details><summary>T6 solution</summary>

**Answer:** 10  
**Solution:** $R_2-R_1$ gives $y+z=2$. $R_3-R_1$ gives $2y+(\lambda-1)z = \mu-3$. Subtracting twice the previous equation leaves $(\lambda-3)z = \mu-7$. Infinitely many solutions require $\lambda=3$ and $\mu=7$, so $\lambda+\mu = 10$.
</details>

<details><summary>T7 solution</summary>

**Answer:** 244  
**Solution:** The eigenvalues are $3$ and $1$, so $\operatorname{trace}(A^5) = 3^5 + 1^5 = 244$.
</details>

<details><summary>T8 solution</summary>

**Answer:** $-0.33$ (range $-0.34$ to $-0.33$)  
**Solution:** The plane has normal $\mathbf n = (1,1,1)$, so $P = I - \frac{\mathbf n\mathbf n^\top}{\mathbf n^\top\mathbf n} = I - \tfrac13 J$. The off-diagonal entries are $-1/3$.
</details>

<details><summary>T9 solution</summary>

**Answer:** (D)  
**Solution:** The matrix is $\begin{bmatrix}1&0&2\\0&2&0\\2&0&1\end{bmatrix}$. The $y$-block gives eigenvalue $2$. The $(x,z)$ block $\begin{bmatrix}1&2\\2&1\end{bmatrix}$ gives $3, -1$. With eigenvalues of both signs, the form is indefinite. (Check: $(x,z)=(1,-1)$ gives $Q = 1+1-4 = -2<0$.)
</details>

<details><summary>T10 solution</summary>

**Answer:** 0.67 (range 0.66 to 0.67)  
**Solution:** $A^\top A = \begin{bmatrix}2&1\\1&2\end{bmatrix}$ and $A^\top\mathbf b = (1,1)^\top$. By symmetry $\hat x_1=\hat x_2$, and $3\hat x_1 = 1$ gives $\hat x_1 = \hat x_2 = 1/3$. Sum $= 2/3 \approx 0.667$.
</details>

<details><summary>T11 solution</summary>

**Answer:** 4  
**Solution:** The matrix is symmetric with eigenvalues $3$ and $-1$. Its singular values are $|\lambda_i|$, i.e. $3$ and $1$, which sum to $4$. (A common trap is $3+(-1)=2$.)
</details>

<details><summary>T12 solution</summary>

**Answer:** (A), (B), (D)  
**Solution:** (A) $\|Q\mathbf v\| = \|\mathbf v\|$ forces $|\lambda|=1$. (B) and (D) are equivalent to $Q^\top Q = I$. (C) is false because reflections have $\det Q = -1$.
</details>

<details><summary>T13 solution</summary>

**Answer:** $-11$  
**Solution:** The characteristic polynomial is $\lambda^2 - 5\lambda + 6$, so $A^2 = 5A - 6I$. Then $A^3 = 5A^2 - 6A = 25A - 30I - 6A = 19A - 30I$, so $p+q = 19-30 = -11$. (Check: $A^3 = \begin{bmatrix}8&19\\0&27\end{bmatrix} = 19A - 30I$.)
</details>

<details><summary>T14 solution</summary>

**Answer:** 3  
**Solution:** $\dim\mathcal P_4 = 5$. The kernel is the set of polynomials with $p''=0$, i.e. degree $\le1$, which has dimension 2. By rank–nullity the rank is $5-2 = 3$ (the image is $\mathcal P_2$).
</details>

<details><summary>T15 solution</summary>

**Answer:** 4  
**Solution:** $P$ is diagonalizable with eigenvalues in $\{0,1\}$, and trace $2$ means the eigenvalues are $1,1,0,0$. So $P+I$ has eigenvalues $2,2,1,1$ and $\det = 4$.
</details>

### Answer Key — Sectional Test (Linear Algebra)

| Q | Type | Marks | Answer |
|---|---|---|---|
| T1 | MCQ | 1 | (C) |
| T2 | NAT | 1 | 2 |
| T3 | NAT | 1 | −16 |
| T4 | MCQ | 1 | (C) |
| T5 | MSQ | 1 | (A), (B), (D) |
| T6 | NAT | 2 | 10 |
| T7 | NAT | 2 | 244 |
| T8 | NAT | 2 | −0.34 to −0.33 |
| T9 | MCQ | 2 | (D) |
| T10 | NAT | 2 | 0.66 to 0.67 |
| T11 | NAT | 2 | 4 |
| T12 | MSQ | 2 | (A), (B), (D) |
| T13 | NAT | 2 | −11 |
| T14 | NAT | 2 | 3 |
| T15 | NAT | 2 | 4 |
