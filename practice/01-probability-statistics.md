# GATE DA Practice — Probability & Statistics (D01–D06)

## How to use

1. Attempt each day's 8 questions **timed**: about 1.5 min for a 1-mark question and 3 min for a 2-mark question (roughly 20 min per day).
2. Write down your answers first. Then open the collapsed **Answer** blocks to check and read the worked solution.
3. Re-attempt anything you got wrong 2–3 days later, without looking at the solution.
4. On D06, after finishing the D06 set, take the **Sectional Test** (15 questions, 45 min) in a single sitting.

## Legend

| Tag | Meaning |
|---|---|
| **MCQ** | Multiple choice, exactly **one** correct option. Negative marking in GATE: −1/3 (1-mark), −2/3 (2-mark). |
| **MSQ** | Multiple select, **one or more** options correct. Full marks only if you select exactly the correct set. No negative marking. |
| **NAT** | Numerical answer type. Type a number; any value in the stated range is accepted (e.g. "Answer: 0.32 to 0.34"). No negative marking. |
| **[1M] / [2M]** | Marks for the question. |
| **Difficulty** | Easy / Medium / Hard (GATE-hard) |

Standard values used (consistent with `scipy.stats`): $z_{0.05}=1.645$, $z_{0.025}=1.960$, $z_{0.005}=2.576$, $\Phi(1)=0.8413$, $\Phi(1.5)=0.9332$, $\Phi(0.5)=0.6915$.

---

## D01 — Counting, Probability Axioms, Independent & Mutually Exclusive Events

### Q1. [NAT] [1M] Easy
In how many distinct ways can the letters of the word **STATISTICS** be arranged?

<details><summary>Answer</summary>

**Answer:** 50400  
**Solution:** There are 10 letters: S×3, T×3, I×2, A×1, C×1. The number of arrangements is $\dfrac{10!}{3!\,3!\,2!} = \dfrac{3628800}{72} = 50400$.
</details>

### Q2. [MCQ] [1M] Easy
How many integer solutions does $x_1+x_2+x_3+x_4 = 10$ have with $x_1 \ge 2$ and $x_2, x_3, x_4 \ge 0$?

(A) 84 (B) 120 (C) 165 (D) 286

<details><summary>Answer</summary>

**Answer:** (C) 165  
**Solution:** Substitute $y_1 = x_1 - 2 \ge 0$, which gives $y_1+x_2+x_3+x_4 = 8$. By stars and bars the count is $\binom{8+4-1}{4-1} = \binom{11}{3} = 165$.
</details>

### Q3. [MCQ] [1M] Easy
$A$ and $B$ are independent events with $P(A)=0.5$ and $P(B)=0.4$. What is $P(A \cup B)$?

(A) 0.9 (B) 0.7 (C) 0.2 (D) 0.6

<details><summary>Answer</summary>

**Answer:** (B) 0.7  
**Solution:** $P(A\cap B) = 0.5 \times 0.4 = 0.2$. So $P(A\cup B) = 0.5 + 0.4 - 0.2 = 0.7$.
</details>

### Q4. [MSQ] [2M] Medium
Let $A$ and $B$ be events in a sample space. Which of the following statements is/are **always** true?

(A) If $A$ and $B$ are mutually exclusive and $P(A)>0$, $P(B)>0$, then $A$ and $B$ are **not** independent.  
(B) If $A$ and $B$ are independent, then $A$ and $B^c$ are independent.  
(C) If $A$ and $B$ are independent, then they are mutually exclusive.  
(D) If $P(A) = 0$, then $A$ is independent of every event $B$.

<details><summary>Answer</summary>

**Answer:** (A), (B), (D)  
**Solution:**
- (A) True. Mutual exclusivity gives $P(A\cap B)=0$, but $P(A)P(B)>0$, so the product rule fails.
- (B) True. $P(A\cap B^c) = P(A) - P(A)P(B) = P(A)\,P(B^c)$.
- (C) False. In Q3, for example, $P(A\cap B)=0.2 \ne 0$.
- (D) True. $0 \le P(A\cap B) \le P(A) = 0$, so $P(A\cap B) = 0 = P(A)P(B)$.
</details>

### Q5. [NAT] [2M] Medium
A committee of 5 is chosen uniformly at random from 6 men and 4 women. What is the probability that the committee has **at least 2 women**? (Round to 3 decimals.)

<details><summary>Answer</summary>

**Answer:** 0.735 to 0.741  
**Solution:** The total number of committees is $\binom{10}{5} = 252$. The favourable committees are
$\binom{4}{2}\binom{6}{3} + \binom{4}{3}\binom{6}{2} + \binom{4}{4}\binom{6}{1} = 120 + 60 + 6 = 186$.
So $P = 186/252 = 0.738$.
</details>

### Q6. [NAT] [2M] Medium
Five people are chosen at random. Assume each person's birth month is equally likely to be any of the 12 months, independently of the others. What is the probability that at least two of them share a birth month? (Round to 3 decimals.)

<details><summary>Answer</summary>

**Answer:** 0.615 to 0.621  
**Solution:** $P(\text{all different}) = \dfrac{12\cdot 11\cdot 10\cdot 9\cdot 8}{12^5} = \dfrac{95040}{248832} = 0.3819$.
So the required probability is $1 - 0.3819 = 0.618$.
</details>

### Q7. [NAT] [2M] Hard
Five letters are placed at random into five addressed envelopes, one letter per envelope. What is the probability that **no** letter goes into its correct envelope? (Round to 3 decimals.)

<details><summary>Answer</summary>

**Answer:** 0.365 to 0.369  
**Solution:** The number of derangements is $D_5 = 5!\left(1 - \frac{1}{1!} + \frac{1}{2!} - \frac{1}{3!} + \frac{1}{4!} - \frac{1}{5!}\right) = 44$.
So $P = 44/120 = 0.3667$. (For large $n$ this tends to $1/e \approx 0.368$.)
</details>

### Q8. [NAT] [1M] Medium
How many integers in $\{1, 2, \dots, 1000\}$ are divisible by at least one of 3, 5, or 7?

<details><summary>Answer</summary>

**Answer:** 543  
**Solution:** By inclusion–exclusion, $\lfloor\tfrac{1000}{3}\rfloor + \lfloor\tfrac{1000}{5}\rfloor + \lfloor\tfrac{1000}{7}\rfloor - \lfloor\tfrac{1000}{15}\rfloor - \lfloor\tfrac{1000}{21}\rfloor - \lfloor\tfrac{1000}{35}\rfloor + \lfloor\tfrac{1000}{105}\rfloor$
$= 333 + 200 + 142 - 66 - 47 - 28 + 9 = 543$.
</details>

---

## D02 — Joint/Marginal/Conditional Probability, Bayes, Descriptive Statistics, Covariance & Correlation

Use this joint PMF of $X$ and $Y$ for **Q1 and Q2**:

| | $Y=0$ | $Y=1$ | $Y=2$ |
|---|---|---|---|
| $X=0$ | 0.1 | 0.2 | 0.1 |
| $X=1$ | 0.2 | 0.1 | 0.3 |

### Q1. [MCQ] [1M] Easy
What is $P(Y=2 \mid X=1)$?

(A) 0.30 (B) 0.40 (C) 0.50 (D) 0.75

<details><summary>Answer</summary>

**Answer:** (C) 0.50  
**Solution:** $P(X=1) = 0.2+0.1+0.3 = 0.6$. So $P(Y=2\mid X=1) = 0.3/0.6 = 0.5$.
</details>

### Q2. [NAT] [2M] Medium
For the joint PMF above, find the correlation coefficient $\rho(X,Y)$. (Round to 2 decimals.)

<details><summary>Answer</summary>

**Answer:** 0.09 to 0.11  
**Solution:**
- $E[X]=0.6$ and $E[X^2]=0.6$, so $\operatorname{Var}(X)=0.24$.
- The marginal of $Y$ is $(0.3, 0.3, 0.4)$. So $E[Y]=1.1$, $E[Y^2]=0.3+1.6=1.9$, and $\operatorname{Var}(Y)=1.9-1.21=0.69$.
- $E[XY] = 1\cdot1\cdot0.1 + 1\cdot2\cdot0.3 = 0.7$, so $\operatorname{Cov}=0.7-0.66=0.04$.
- $\rho = 0.04/\sqrt{0.24\times0.69} = 0.04/0.4069 = 0.098$.
</details>

### Q3. [NAT] [2M] Medium
A disease affects 1% of a population. A test has sensitivity $P(+\mid D)=0.95$ and specificity $P(-\mid D^c)=0.90$. A randomly chosen person tests positive. What is the probability that the person has the disease? (Round to 3 decimals.)

<details><summary>Answer</summary>

**Answer:** 0.086 to 0.089  
**Solution:** $P(+) = 0.01(0.95) + 0.99(0.10) = 0.0095 + 0.099 = 0.1085$.
So $P(D\mid +) = 0.0095/0.1085 = 0.0876$.
</details>

### Q4. [NAT] [2M] Medium
Machines $M_1$, $M_2$ and $M_3$ produce 50%, 30% and 20% of a factory's output. Their defect rates are 2%, 3% and 5%. An item picked at random is defective. What is the probability that it came from $M_3$? (Round to 3 decimals.)

<details><summary>Answer</summary>

**Answer:** 0.343 to 0.347  
**Solution:** By total probability, $P(\text{def}) = 0.5(0.02)+0.3(0.03)+0.2(0.05) = 0.010+0.009+0.010 = 0.029$.
By Bayes, $P(M_3\mid\text{def}) = 0.010/0.029 = 0.3448$.
</details>

### Q5. [MCQ] [1M] Easy
For the data set $2, 3, 3, 5, 7, 8, 8, 8, 10$, which statement is correct?

(A) mean < median < mode (B) mode < median < mean (C) mean = median < mode (D) median < mean < mode

<details><summary>Answer</summary>

**Answer:** (A)  
**Solution:** Mean $= 54/9 = 6$. Median (the 5th of 9 sorted values) $= 7$. Mode $= 8$. So $6 < 7 < 8$.
</details>

### Q6. [NAT] [1M] Easy
Find the **sample variance** (with divisor $n-1$) of $4, 8, 6, 5, 7$.

<details><summary>Answer</summary>

**Answer:** 2.5  
**Solution:** The mean is 6. The squared deviations are $4, 4, 0, 1, 1$, which sum to 10. So $s^2 = 10/4 = 2.5$.
</details>

### Q7. [MSQ] [2M] Medium
For random variables $X$ and $Y$ with finite, nonzero variances, which of the following is/are **always** true?

(A) $\operatorname{Var}(X-Y) = \operatorname{Var}(X)+\operatorname{Var}(Y)-2\operatorname{Cov}(X,Y)$  
(B) $\rho(aX+b,\,cY+d) = \rho(X,Y)$ for all constants $a>0$, $c>0$  
(C) $\operatorname{Cov}(X,Y)=0$ implies $X$ and $Y$ are independent  
(D) $\operatorname{Cov}(X,X) = \operatorname{Var}(X)$

<details><summary>Answer</summary>

**Answer:** (A), (B), (D)  
**Solution:**
- (A) True. Expand $\operatorname{Var}(X + (-1)Y)$.
- (B) True. The covariance scales by $ac$ and the standard deviations by $|a||c| = ac$, so the ratio is unchanged.
- (C) False. Counterexample: $X\sim U(-1,1)$ and $Y=X^2$ have $\operatorname{Cov}=E[X^3]=0$, but $Y$ depends on $X$.
- (D) True by definition.
</details>

### Q8. [NAT] [2M] Hard
$\operatorname{Var}(X)=4$, $\operatorname{Var}(Y)=9$ and $\rho(X,Y)=0.5$. Find $\operatorname{Var}(2X - 3Y + 5)$.

<details><summary>Answer</summary>

**Answer:** 61  
**Solution:** $\operatorname{Cov}(X,Y) = 0.5\cdot2\cdot3 = 3$.
So $\operatorname{Var}(2X-3Y+5) = 4\cdot4 + 9\cdot9 - 2\cdot2\cdot3\cdot3 = 16+81-36 = 61$. The constant 5 does not affect the variance.
</details>

---

## D03 — Random Variables, PMF/CDF, Expectation & Variance; Discrete Distributions

### Q1. [MCQ] [1M] Easy
A discrete RV $X$ has PMF $p(x) = kx$ for $x = 1,2,3,4$ (and 0 otherwise). Find $E[X]$.

(A) 2.5 (B) 3.0 (C) 3.2 (D) 3.5

<details><summary>Answer</summary>

**Answer:** (B) 3.0  
**Solution:** $k(1+2+3+4)=1$ gives $k=1/10$. Then $E[X] = \sum x\cdot kx = (1+4+9+16)/10 = 3$.
</details>

### Q2. [NAT] [1M] Easy
$X \sim \text{Binomial}(n=10, p=0.3)$. Find $P(X=3)$. (Round to 3 decimals.)

<details><summary>Answer</summary>

**Answer:** 0.265 to 0.269  
**Solution:** $\binom{10}{3}(0.3)^3(0.7)^7 = 120 \times 0.027 \times 0.0823543 = 0.2668$.
</details>

### Q3. [NAT] [2M] Medium
The number of server crashes per week follows a Poisson distribution with mean 2. What is the probability of **at least 2** crashes in a week? (Round to 3 decimals.)

<details><summary>Answer</summary>

**Answer:** 0.592 to 0.596  
**Solution:** $P(X\ge2) = 1 - e^{-2}(1 + 2) = 1 - 3e^{-2} = 1 - 0.4060 = 0.5940$.
</details>

### Q4. [MCQ] [1M] Medium
Each independent trial succeeds with probability 0.2. Let $X$ be the trial number of the first success (geometric distribution on $\{1,2,\dots\}$). What is $P(X > 7 \mid X > 4)$?

(A) 0.2097 (B) 0.4096 (C) 0.512 (D) 0.8

<details><summary>Answer</summary>

**Answer:** (C) 0.512  
**Solution:** $P(X>k) = 0.8^k$. By memorylessness, $P(X>7\mid X>4) = P(X>3) = 0.8^3 = 0.512$.
</details>

### Q5. [MSQ] [2M] Medium
Which of the following is/are true?

(A) $\operatorname{Var}(aX+b) = a^2\operatorname{Var}(X)$  
(B) If $X$ and $Y$ are independent, then $E[XY] = E[X]E[Y]$  
(C) $\operatorname{Var}(X+Y) = \operatorname{Var}(X)+\operatorname{Var}(Y)$ for any $X$ and $Y$  
(D) For $X\sim\text{Poisson}(\lambda)$, $E[X]=\operatorname{Var}(X)$

<details><summary>Answer</summary>

**Answer:** (A), (B), (D)  
**Solution:** (C) needs $\operatorname{Cov}(X,Y)=0$, which is guaranteed when $X$ and $Y$ are independent but not in general. The other three are standard identities. Note also that for a binomial, $\operatorname{Var} = np(1-p) \le np = $ mean.
</details>

### Q6. [NAT] [2M] Medium
The CDF of a discrete RV $X$ is
$$F(x)=\begin{cases}0 & x<0\\ 0.2 & 0\le x<1\\ 0.5 & 1\le x<3\\ 0.9 & 3\le x<5\\ 1 & x\ge5\end{cases}$$
Find $\operatorname{Var}(X)$.

<details><summary>Answer</summary>

**Answer:** 2.4  
**Solution:** The jumps give the PMF: $P(0)=0.2$, $P(1)=0.3$, $P(3)=0.4$, $P(5)=0.1$.
- $E[X] = 0.3 + 1.2 + 0.5 = 2.0$.
- $E[X^2] = 0.3 + 3.6 + 2.5 = 6.4$.
- $\operatorname{Var} = 6.4 - 4 = 2.4$.
</details>

### Q7. [NAT] [1M] Medium
$X$ is uniformly distributed on $\{2, 4, 6, \dots, 20\}$ (10 equally likely values). Find $\operatorname{Var}(X)$.

<details><summary>Answer</summary>

**Answer:** 33  
**Solution:** Write $X = 2Y$ with $Y$ discrete uniform on $\{1,\dots,10\}$. Then $\operatorname{Var}(Y) = (n^2-1)/12 = 99/12$, so $\operatorname{Var}(X) = 4\times 99/12 = 33$.
</details>

### Q8. [NAT] [2M] Hard
Calls arrive at desk A as Poisson with rate 3 per hour and at desk B as Poisson with rate 2 per hour, independently. In a particular hour, exactly 4 calls arrived in total. What is the probability that exactly 3 of them were at desk A? (Round to 3 decimals.)

<details><summary>Answer</summary>

**Answer:** 0.343 to 0.348  
**Solution:** Given the total $A+B=n$, $A \sim \text{Binomial}\!\left(n, \frac{3}{3+2}\right)$.
So $P = \binom{4}{3}(0.6)^3(0.4) = 4\times0.216\times0.4 = 0.3456$.
</details>

---

## D04 — Continuous RVs, Uniform/Exponential/Normal, Joint & Conditional PDFs, Conditional Expectation/Variance

### Q1. [MCQ] [1M] Easy
$f(x) = c x^2$ for $0 \le x \le 3$ (and 0 otherwise) is a valid PDF. What is $c$?

(A) 1/3 (B) 1/9 (C) 1/27 (D) 3

<details><summary>Answer</summary>

**Answer:** (B) 1/9  
**Solution:** $\int_0^3 c x^2\,dx = 9c = 1$, so $c = 1/9$.
</details>

### Q2. [NAT] [1M] Easy
$X\sim U(2, 8)$. Find $P(X > 5 \mid X > 3)$.

<details><summary>Answer</summary>

**Answer:** 0.6  
**Solution:** $P(X>5)/P(X>3) = (3/6)/(5/6) = 3/5 = 0.6$.
</details>

### Q3. [NAT] [2M] Medium
Waiting time at a help desk is exponential with mean 10 minutes. A customer has already waited 5 minutes. What is the probability the customer waits **more than 15 minutes in total**? (Round to 3 decimals.)

<details><summary>Answer</summary>

**Answer:** 0.366 to 0.370  
**Solution:** $\lambda = 1/10$. By memorylessness, $P(X>15\mid X>5) = P(X>10) = e^{-10/10} = e^{-1} = 0.3679$.
</details>

### Q4. [NAT] [2M] Medium
$X \sim N(50, 10^2)$. Find $P(45 < X < 65)$. (Round to 2 decimals.)

<details><summary>Answer</summary>

**Answer:** 0.62 to 0.63  
**Solution:** Standardising, $P(-0.5 < Z < 1.5) = \Phi(1.5) - \Phi(-0.5) = 0.9332 - 0.3085 = 0.6247$.
</details>

### Q5. [NAT] [2M] Medium
The joint PDF of $(X,Y)$ is $f(x,y) = x + y$ for $0\le x\le1$, $0\le y\le1$. Find $P(X+Y\le 1)$. (Round to 2 decimals.)

<details><summary>Answer</summary>

**Answer:** 0.33 to 0.34  
**Solution:**
$\int_0^1\!\int_0^{1-x}(x+y)\,dy\,dx = \int_0^1\left[x(1-x) + \tfrac{(1-x)^2}{2}\right]dx = \tfrac16 + \tfrac16 = \tfrac13 \approx 0.333$.
</details>

### Q6. [MCQ] [2M] Medium
$(X,Y)$ has joint PDF $f(x,y) = 2$ on $0 < y < x < 1$. What is $E[Y \mid X = x]$ for $0<x<1$?

(A) $x$ (B) $x/2$ (C) $(1+x)/2$ (D) $x^2/2$

<details><summary>Answer</summary>

**Answer:** (B) $x/2$  
**Solution:** The marginal is $f_X(x) = \int_0^x 2\,dy = 2x$. So $f_{Y\mid X}(y\mid x) = 2/(2x) = 1/x$ on $(0,x)$, which means $Y\mid X=x \sim U(0,x)$. Its mean is $x/2$.
</details>

### Q7. [NAT] [2M] Hard
$Y \sim U(0,1)$, and given $Y=y$, $X \sim \text{Binomial}(10, y)$. Find $\operatorname{Var}(X)$.

<details><summary>Answer</summary>

**Answer:** 10  
**Solution:** By the law of total variance, $\operatorname{Var}(X) = E[\operatorname{Var}(X\mid Y)] + \operatorname{Var}(E[X\mid Y])$.
- $E[10Y(1-Y)] = 10\left(\tfrac12 - \tfrac13\right) = \tfrac{10}{6}$.
- $\operatorname{Var}(10Y) = 100\cdot\tfrac1{12} = \tfrac{100}{12}$.
- Total: $\tfrac{20}{12} + \tfrac{100}{12} = 10$.

As a check, $X$ is in fact discrete uniform on $\{0,\dots,10\}$, whose variance is $(11^2-1)/12 = 10$.
</details>

### Q8. [MSQ] [2M] Medium
Which of the following is/are true?

(A) If $X\sim N(\mu,\sigma^2)$, then $(X-\mu)/\sigma \sim N(0,1)$  
(B) The sum of two independent normal RVs is normal  
(C) The variance of $U(0,1)$ is $1/6$  
(D) Among continuous distributions on $(0,\infty)$, the exponential is the only memoryless one

<details><summary>Answer</summary>

**Answer:** (A), (B), (D)  
**Solution:** (C) is false: $\operatorname{Var}(U(a,b)) = (b-a)^2/12$, which is $1/12$ for $U(0,1)$. (A), (B) and (D) are standard results.
</details>

---

## D05 — CLT, Sampling Distributions, t and χ² Distributions, Confidence Intervals

### Q1. [MCQ] [1M] Easy
A random sample of size 36 is drawn from a population with standard deviation 12. What is the standard error of the sample mean?

(A) 0.33 (B) 2 (C) 4 (D) 12

<details><summary>Answer</summary>

**Answer:** (B) 2  
**Solution:** $SE = \sigma/\sqrt n = 12/6 = 2$.
</details>

### Q2. [NAT] [2M] Medium
A population has mean 100 and standard deviation 15. For a random sample of size 25, use the CLT to approximate $P(\bar X > 105)$. (Round to 3 decimals.)

<details><summary>Answer</summary>

**Answer:** 0.046 to 0.050  
**Solution:** $SE = 15/5 = 3$, so $z = 5/3 = 1.667$. Then $P(Z>1.667) = 1 - 0.9522 = 0.0478$.
</details>

### Q3. [NAT] [1M] Easy
A sample of $n=64$ from a population with known $\sigma=8$ gives $\bar x = 72$. Find the **upper limit** of the 95% confidence interval for $\mu$. (Round to 2 decimals.)

<details><summary>Answer</summary>

**Answer:** 73.95 to 73.97  
**Solution:** $72 + 1.96\times 8/\sqrt{64} = 72 + 1.96 = 73.96$.
</details>

### Q4. [NAT] [2M] Medium
A sample of $n=16$ from a normal population gives $\bar x = 20$ and $s = 4$. Find the **width** of the 95% confidence interval for $\mu$ (σ unknown). Use $t_{0.025,15} = 2.131$. (Round to 2 decimals.)

<details><summary>Answer</summary>

**Answer:** 4.24 to 4.28  
**Solution:** The margin is $t_{0.025,15}\cdot s/\sqrt n = 2.131\times4/4 = 2.131$. The width is $2\times2.131 = 4.262$.
</details>

### Q5. [MCQ] [1M] Easy
If $X\sim\chi^2_k$, then $E[X]$ and $\operatorname{Var}(X)$ are, respectively:

(A) $k,\ k$ (B) $k,\ 2k$ (C) $k-1,\ 2(k-1)$ (D) $2k,\ k$

<details><summary>Answer</summary>

**Answer:** (B)  
**Solution:** $\chi^2_k$ is a sum of $k$ squared iid standard normals. Each $Z_i^2$ has mean 1 and variance $E[Z^4]-1 = 3-1 = 2$, so the sum has mean $k$ and variance $2k$.
</details>

### Q6. [MSQ] [2M] Medium
$X_1,\dots,X_n$ are iid $N(\mu,\sigma^2)$ with sample mean $\bar X$ and sample variance $S^2$. Which is/are true?

(A) $\dfrac{\bar X-\mu}{S/\sqrt n}$ follows a $t$-distribution with $n-1$ degrees of freedom  
(B) $\dfrac{(n-1)S^2}{\sigma^2}\sim\chi^2_{n-1}$  
(C) The $t_\nu$ distribution has a variance smaller than 1 for every $\nu>2$  
(D) As $\nu\to\infty$, $t_\nu$ converges in distribution to $N(0,1)$

<details><summary>Answer</summary>

**Answer:** (A), (B), (D)  
**Solution:** (C) is false: $\operatorname{Var}(t_\nu) = \nu/(\nu-2) > 1$ because the $t$-distribution has heavier tails than the normal. (A), (B) and (D) are standard results.
</details>

### Q7. [NAT] [2M] Medium
What is the minimum sample size needed so that a 95% confidence interval for $\mu$ has margin of error at most 2, when $\sigma = 10$?

<details><summary>Answer</summary>

**Answer:** 97  
**Solution:** We need $n \ge (z_{0.025}\sigma/E)^2 = (1.96\times10/2)^2 = 96.04$. Rounding up to the next integer gives $n = 97$.
</details>

### Q8. [NAT] [2M] Hard
A sample of size 10 from a normal population has sample variance $s^2 = 4$. Find the **upper limit** of the 95% confidence interval for $\sigma^2$. Use $\chi^2_{0.975,9} = 2.700$ (lower-tail 2.5% point) and $\chi^2_{0.025,9} = 19.023$ (upper-tail 2.5% point). (Round to 2 decimals.)

<details><summary>Answer</summary>

**Answer:** 13.30 to 13.36  
**Solution:** The CI is $\left[\dfrac{(n-1)s^2}{19.023},\ \dfrac{(n-1)s^2}{2.700}\right] = [36/19.023,\ 36/2.700] = [1.89,\ 13.33]$.
</details>

---

## D06 — Hypothesis Testing (z, t, paired, two-sample, χ²)

### Q1. [MCQ] [1M] Easy
A test gives a p-value of 0.03. Which conclusion is correct?

(A) Reject $H_0$ at both $\alpha=0.05$ and $\alpha=0.01$  
(B) Reject $H_0$ at $\alpha=0.05$ but not at $\alpha=0.01$  
(C) Reject $H_0$ at $\alpha=0.01$ but not at $\alpha=0.05$  
(D) $P(H_0 \text{ is true}) = 0.03$

<details><summary>Answer</summary>

**Answer:** (B)  
**Solution:** Reject $H_0$ when $p \le \alpha$, and $0.01 < 0.03 \le 0.05$. (D) is a common misconception: the p-value is $P(\text{data at least this extreme}\mid H_0)$, not the probability that $H_0$ is true.
</details>

### Q2. [NAT] [2M] Medium
100 users are classified by device and whether they clicked an ad:

| | Clicked | Not clicked |
|---|---|---|
| Mobile | 30 | 20 |
| Desktop | 20 | 30 |

Compute the Pearson χ² statistic for independence, **without** continuity correction.

<details><summary>Answer</summary>

**Answer:** 4.0  
**Solution:** Every row and column total is 50 and $N=100$, so each expected count is $50\cdot50/100=25$.
$\chi^2 = 4\times(5^2/25) = 4.0$ with $df=(2-1)(2-1)=1$. Since $4.0 > \chi^2_{0.05,1}=3.841$, we reject independence at the 5% level.
</details>

### Q3. [NAT] [2M] Medium
$H_0:\mu=500$ vs $H_1:\mu\ne500$, with known $\sigma=40$. A sample of $n=64$ gives $\bar x=510$. Find the two-sided p-value. (Round to 3 decimals.)

<details><summary>Answer</summary>

**Answer:** 0.044 to 0.047  
**Solution:** $z = (510-500)/(40/8) = 2.0$. The two-sided p-value is $2(1-\Phi(2)) = 2(0.02275) = 0.0455$.
</details>

### Q4. [MCQ] [2M] Medium
A sample of $n=9$ from a normal population gives $\bar x = 52$ and $s = 6$. Test $H_0:\mu=48$ vs $H_1:\mu\ne48$ at $\alpha=0.05$ ($t_{0.025,8}=2.306$). Which is correct?

(A) $t=0.67$, fail to reject $H_0$ (B) $t=2.0$, reject $H_0$ (C) $t=2.0$, fail to reject $H_0$ (D) $t=6.0$, reject $H_0$

<details><summary>Answer</summary>

**Answer:** (C)  
**Solution:** $t = (52-48)/(6/\sqrt9) = 4/2 = 2.0$. Since $|2.0| < 2.306$, we fail to reject $H_0$.
</details>

### Q5. [NAT] [2M] Medium
Two independent samples from normal populations with equal variances:

- Group 1: $n_1=10$, $\bar x_1=25$, $s_1=4$
- Group 2: $n_2=12$, $\bar x_2=22$, $s_2=5$

Compute the pooled two-sample $t$-statistic for $H_0:\mu_1=\mu_2$. (Round to 2 decimals.)

<details><summary>Answer</summary>

**Answer:** 1.51 to 1.55  
**Solution:**
- $s_p^2 = \dfrac{9(16)+11(25)}{20} = \dfrac{419}{20} = 20.95$.
- $SE = \sqrt{20.95\left(\tfrac1{10}+\tfrac1{12}\right)} = \sqrt{3.8408} = 1.9598$.
- $t = 3/1.9598 = 1.531$ with $df=20$. This is below $t_{0.025,20}=2.086$, so we do not reject $H_0$.
</details>

### Q6. [NAT] [2M] Medium
Five students take a test before and after a training session. The score improvements (after − before) are $3, 1, 4, 2, 5$. Compute the paired $t$-statistic for $H_0: \mu_d = 0$. (Round to 2 decimals.)

<details><summary>Answer</summary>

**Answer:** 4.22 to 4.26  
**Solution:** $\bar d = 3$ and $s_d^2 = (0+4+1+1+4)/4 = 2.5$, so $s_d = 1.5811$.
$t = 3/(1.5811/\sqrt5) = 3/0.7071 = 4.243$ with $df=4$. This exceeds $t_{0.025,4}=2.776$, so we reject $H_0$.
</details>

### Q7. [NAT] [1M] Easy
A die is rolled 60 times. The observed counts for faces 1–6 are $8, 9, 12, 11, 6, 14$. Compute the χ² goodness-of-fit statistic for testing whether the die is fair.

<details><summary>Answer</summary>

**Answer:** 4.2  
**Solution:** Each expected count is 10. $\chi^2 = (4+1+4+1+16+16)/10 = 4.2$ with $df=5$. Since $4.2 < 11.07$, we do not reject fairness.
</details>

### Q8. [NAT] [2M] Hard
$X_1,\dots,X_{25}$ are iid $N(\mu, 5^2)$. Test $H_0:\mu=50$ vs $H_1:\mu>50$ at $\alpha=0.05$ (reject when $\bar X > c$). If the true mean is $\mu=53$, find the probability of a **Type II error**. (Round to 3 decimals.)

<details><summary>Answer</summary>

**Answer:** 0.085 to 0.090  
**Solution:** $SE = 5/5 = 1$, so $c = 50 + 1.645(1) = 51.645$.
$\beta = P(\bar X \le 51.645 \mid \mu=53) = \Phi(51.645-53) = \Phi(-1.355) = 0.0877$. The power is $1 - \beta \approx 0.912$.
</details>

---

## Sectional Test — Probability & Statistics (D06)

**Time:** 45 minutes  **Questions:** 15  **Total marks:** 25 (Q1–Q5: 1 mark each; Q6–Q15: 2 marks each)  
Apply GATE negative marking to MCQs only (−1/3 for 1M, −2/3 for 2M). Do not open any answers until the 45 minutes are up.

### S1. [MCQ] [1M]
In how many ways can 3 books, chosen from 8 distinct books, be arranged in a row on a shelf?

(A) 56 (B) 336 (C) 512 (D) 40320

### S2. [MCQ] [1M]
$P(A)=0.6$, $P(B)=0.5$ and $P(A\cap B)=0.3$. Which is correct?

(A) $A$ and $B$ are mutually exclusive (B) $A$ and $B$ are independent (C) $P(A\mid B)=0.5$ (D) $P(A\cup B)=1.1$

### S3. [MCQ] [1M]
For $Z\sim N(0,1)$ and any $a>0$, $P(Z<-a)$ equals:

(A) $\Phi(a)$ (B) $1-\Phi(a)$ (C) $2\Phi(a)-1$ (D) $\Phi(a)-0.5$

### S4. [MCQ] [1M]
Which test is appropriate for checking whether *payment method* (UPI / card / cash) is associated with *customer region* (North / South / East / West), given a table of counts?

(A) Paired t-test (B) One-sample z-test (C) χ² test of independence (D) Two-sample t-test

### S5. [NAT] [1M]
$X\sim\text{Exponential}(\lambda = 0.5)$. Find the median of $X$. (Round to 2 decimals.)

### S6. [NAT] [2M]
$X\sim\text{Poisson}(\lambda)$ with $E[X^2]=6$. Find $P(X=0)$. (Round to 3 decimals.)

### S7. [NAT] [2M]
Urn I has 3 red and 2 blue balls. Urn II has 2 red and 4 blue balls. A fair coin picks the urn, and one ball is drawn at random from it. The ball is red. Find the probability that it came from Urn I. (Round to 3 decimals.)

### S8. [NAT] [2M]
In how many ways can 12 identical chocolates be distributed among 4 children so that each child gets at least 2?

### S9. [NAT] [2M]
$S = U_1+\dots+U_{48}$, where the $U_i$ are iid $U(0,1)$. Using the CLT, approximate $P(S > 26)$. (Round to 3 decimals.)

### S10. [NAT] [2M]
$X$ has PDF $f(x)=2x$ for $0\le x\le1$. Find $\operatorname{Var}(X)$. (Round to 3 decimals.)

### S11. [NAT] [2M]
With $\sigma = 20$ known and $n=100$, find the **width** of the 99% z-confidence interval for $\mu$. Use $z_{0.005}=2.576$. (Round to 2 decimals.)

### S12. [NAT] [2M]
A survey of 200 people gives:

| | Plan A | Plan B | Plan C |
|---|---|---|---|
| Male | 20 | 30 | 50 |
| Female | 30 | 30 | 40 |

Compute the χ² statistic for independence of gender and plan. (Round to 2 decimals.)

### S13. [NAT] [2M]
To test $H_0: p=0.5$ (fair coin) vs $H_1: p>0.5$, a coin is tossed 10 times and $H_0$ is rejected if the number of heads is at least 9. Find the probability of a Type I error. (Round to 4 decimals.)

### S14. [MSQ] [2M]
Which of the following statements about confidence intervals for $\mu$ is/are correct (all else held fixed)?

(A) Increasing the confidence level from 95% to 99% makes the interval wider.  
(B) Increasing the sample size makes the interval narrower.  
(C) For a computed 95% interval $[a,b]$, $P(a\le\mu\le b)=0.95$, where $\mu$ is treated as random.  
(D) For the same $n$ and with $s=\sigma$, a 95% $t$-interval is wider than a 95% $z$-interval.

### S15. [NAT] [2M]
The number of eggs a bird lays is $N\sim\text{Poisson}(10)$. Each egg hatches independently with probability 0.3. Let $H$ be the number of eggs that hatch. Find $\operatorname{Var}(H)$.

---

### Sectional Test — Solutions

<details><summary>S1 Solution</summary>

**Answer:** (B) 336  
**Solution:** Order matters, so the count is $P(8,3) = 8\cdot7\cdot6 = 336$.
</details>

<details><summary>S2 Solution</summary>

**Answer:** (B)  
**Solution:** $P(A)P(B) = 0.3 = P(A\cap B)$, so $A$ and $B$ are independent. They are not mutually exclusive since $P(A\cap B)\neq0$. Also $P(A\mid B)=0.6$ and $P(A\cup B)=0.8$.
</details>

<details><summary>S3 Solution</summary>

**Answer:** (B)  
**Solution:** By symmetry of the standard normal, $\Phi(-a) = 1-\Phi(a)$.
</details>

<details><summary>S4 Solution</summary>

**Answer:** (C)  
**Solution:** Both variables are categorical and the data are counts, so a χ² test of independence on the 3×4 contingency table is appropriate ($df = 2\times3 = 6$).
</details>

<details><summary>S5 Solution</summary>

**Answer:** 1.37 to 1.40  
**Solution:** Solve $1 - e^{-\lambda m} = 0.5$, which gives $m = \ln 2/\lambda = 0.6931/0.5 = 1.386$.
</details>

<details><summary>S6 Solution</summary>

**Answer:** 0.133 to 0.137  
**Solution:** $E[X^2] = \lambda + \lambda^2 = 6$, so $\lambda = 2$ (rejecting $\lambda=-3$). Then $P(X=0) = e^{-2} = 0.1353$.
</details>

<details><summary>S7 Solution</summary>

**Answer:** 0.640 to 0.645  
**Solution:** $P(R) = \tfrac12\cdot\tfrac35 + \tfrac12\cdot\tfrac13 = 0.3 + 0.1667 = 0.4667$.
So $P(\text{I}\mid R) = 0.3/0.4667 = 9/14 = 0.6429$.
</details>

<details><summary>S8 Solution</summary>

**Answer:** 35  
**Solution:** Give each child 2 first, which uses 8 chocolates. Distribute the remaining 4 freely: $\binom{4+3}{3} = \binom73 = 35$.
</details>

<details><summary>S9 Solution</summary>

**Answer:** 0.157 to 0.160  
**Solution:** $E[S] = 48/2 = 24$ and $\operatorname{Var}(S) = 48/12 = 4$, so $\sigma_S = 2$.
$P(S>26) \approx P(Z>1) = 1 - 0.8413 = 0.1587$.
</details>

<details><summary>S10 Solution</summary>

**Answer:** 0.055 to 0.056  
**Solution:** $E[X] = \int_0^1 2x^2\,dx = 2/3$ and $E[X^2] = \int_0^1 2x^3\,dx = 1/2$.
So $\operatorname{Var} = 1/2 - 4/9 = 1/18 = 0.0556$.
</details>

<details><summary>S11 Solution</summary>

**Answer:** 10.28 to 10.32  
**Solution:** Width $= 2\times2.576\times20/\sqrt{100} = 2\times2.576\times2 = 10.30$.
</details>

<details><summary>S12 Solution</summary>

**Answer:** 3.09 to 3.13  
**Solution:** Row totals are 100 and 100; column totals are 50, 60, 90; $N=200$. The expected counts in each row are $25, 30, 45$.
$\chi^2 = 2\left[\tfrac{(5)^2}{25} + 0 + \tfrac{(5)^2}{45}\right] = 2[1 + 0.5556] = 3.111$ with $df=2$. Since $3.11 < \chi^2_{0.05,2}=5.991$, we do not reject independence.
</details>

<details><summary>S13 Solution</summary>

**Answer:** 0.0105 to 0.0110  
**Solution:** $\alpha = P(X\ge9\mid p=0.5) = \dfrac{\binom{10}{9}+\binom{10}{10}}{2^{10}} = \dfrac{11}{1024} = 0.01074$.
</details>

<details><summary>S14 Solution</summary>

**Answer:** (A), (B), (D)  
**Solution:**
- (A) True. A larger $z$ (or $t$) multiplier widens the interval.
- (B) True. The SE $\propto 1/\sqrt n$.
- (C) False. $\mu$ is fixed; "95%" refers to the long-run coverage of the procedure, not to one computed interval.
- (D) True. $t_{0.025,n-1} > z_{0.025}$ for every finite $n$.
</details>

<details><summary>S15 Solution</summary>

**Answer:** 3  
**Solution:** By the law of total variance,
$\operatorname{Var}(H) = E[\operatorname{Var}(H\mid N)] + \operatorname{Var}(E[H\mid N]) = E[N(0.3)(0.7)] + \operatorname{Var}(0.3N) = 0.21(10) + 0.09(10) = 3$.
This agrees with the Poisson thinning result: $H\sim\text{Poisson}(3)$.
</details>

---

### Answer Key — Sectional Test

| Q | Type | Marks | Answer |
|---|---|---|---|
| S1 | MCQ | 1 | (B) 336 |
| S2 | MCQ | 1 | (B) |
| S3 | MCQ | 1 | (B) |
| S4 | MCQ | 1 | (C) |
| S5 | NAT | 1 | 1.37 to 1.40 |
| S6 | NAT | 2 | 0.133 to 0.137 |
| S7 | NAT | 2 | 0.640 to 0.645 |
| S8 | NAT | 2 | 35 |
| S9 | NAT | 2 | 0.157 to 0.160 |
| S10 | NAT | 2 | 0.055 to 0.056 |
| S11 | NAT | 2 | 10.28 to 10.32 |
| S12 | NAT | 2 | 3.09 to 3.13 |
| S13 | NAT | 2 | 0.0105 to 0.0110 |
| S14 | MSQ | 2 | (A), (B), (D) |
| S15 | NAT | 2 | 3 |
| | | **25** | |
