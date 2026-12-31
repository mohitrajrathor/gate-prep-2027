# GATE DA Practice: Calculus & Optimization (D11–D12)

**How to use**
1. Attempt each day's 8 questions in one timed sitting (about 3 min per question).
2. Commit to all answers before opening any answer block.
3. Check your answers, study the solutions, and record each error with its cause (concept / algebra / misread).
4. The sectional test at the end is **10 questions in 30 minutes**, in one sitting. Its key and solutions are at the very end.

**Legend**
- **MCQ**: single correct option. Negative marking: −1/3 (1M), −2/3 (2M).
- **MSQ**: one or more options correct. No negative marking, no partial credit.
- **NAT**: numerical answer. The accepted range is given, e.g. "Answer: 2.40 to 2.45".
- **[1M] / [2M]**: marks for the question.

---

## D11 — Limits, continuity, differentiability, Taylor/Maclaurin series

**Q1. [NAT, 1M]** $\displaystyle\lim_{x\to0}\frac{1-\cos x}{x^2}$ is ______.

<details><summary>Answer</summary>

**Answer:** 0.5 (range 0.50 to 0.50)  
**Solution:** $1-\cos x = \frac{x^2}{2} - \frac{x^4}{24}+\dots$, so the ratio tends to $\tfrac12$. (Equivalently, apply L'Hôpital twice: $\frac{\sin x}{2x}\to\frac12$.)
</details>

**Q2. [NAT, 1M]** $\displaystyle\lim_{x\to\infty}\left(1+\frac{2}{x}\right)^{3x}$ is ______ (round to 1 decimal).

<details><summary>Answer</summary>

**Answer:** 403.4 (range 403.0 to 404.0)  
**Solution:** This is a $1^\infty$ form, so the limit is $\exp\left(\lim 3x\cdot\frac2x\right) = e^6 \approx 403.43$.
</details>

**Q3. [MCQ, 1M]** For $f(x) = x|x|$, which statement about the point $x=0$ is correct?

- (A) $f$ is not continuous at $0$
- (B) $f$ is continuous but not differentiable at $0$
- (C) $f$ is differentiable at $0$, but $f''(0)$ does not exist
- (D) $f$ is twice differentiable at $0$

<details><summary>Answer</summary>

**Answer:** (C)  
**Solution:** $f(x) = x^2$ for $x\ge0$ and $-x^2$ for $x<0$. $f'(0) = \lim_{h\to0}\frac{h|h|}{h} = 0$, and $f'(x) = 2|x|$ everywhere. Since $2|x|$ is not differentiable at $0$, $f''(0)$ does not exist.
</details>

**Q4. [NAT, 2M]** $\displaystyle\lim_{x\to0}\frac{x-\sin x}{x^3}$ is ______ (round to 3 decimals).

<details><summary>Answer</summary>

**Answer:** 0.167 (range 0.16 to 0.17)  
**Solution:** $\sin x = x - \frac{x^3}{6} + O(x^5)$, so $x - \sin x = \frac{x^3}{6}+O(x^5)$ and the limit is $\tfrac16\approx0.1667$. (L'Hôpital three times gives $\frac{\cos x}{6}\to\frac16$.)
</details>

**Q5. [NAT, 2M]** The function
$$f(x) = \begin{cases} ax^2 + b, & x<2\\ 4x-1, & x\ge 2\end{cases}$$
is differentiable at $x=2$. The value of $b$ is ______.

<details><summary>Answer</summary>

**Answer:** 3  
**Solution:** Continuity requires $4a+b = 7$. Equal one-sided derivatives require $2a\cdot2 = 4$, so $a = 1$. Then $b = 7-4 = 3$.
</details>

**Q6. [NAT, 2M]** The coefficient of $x^4$ in the Maclaurin series of $e^x\cos x$ is ______ (round to 3 decimals).

<details><summary>Answer</summary>

**Answer:** $-0.167$ (range $-0.17$ to $-0.16$)  
**Solution:** $e^x\cos x = \operatorname{Re}\,e^{(1+i)x}$, so the coefficient of $x^n$ is $\operatorname{Re}(1+i)^n/n!$. Since $(1+i)^4 = (2i)^2 = -4$, the coefficient is $-4/24 = -1/6$. (Series: $1 + x - \tfrac{x^3}{3} - \tfrac{x^4}{6} - \dots$)
</details>

**Q7. [NAT, 2M]** Using the second-order Taylor polynomial of $f(x) = \sqrt x$ about $x=4$, the approximate value of $\sqrt{4.2}$ is ______ (round to 3 decimals).

<details><summary>Answer</summary>

**Answer:** 2.049 (range 2.049 to 2.050)  
**Solution:** $f(4)=2$, $f'(4) = \frac{1}{2\sqrt4} = \tfrac14$ and $f''(4) = -\frac{1}{4}\cdot4^{-3/2} = -\tfrac1{32}$. Then $T_2(4.2) = 2 + \tfrac14(0.2) - \tfrac1{64}(0.04) = 2.049375$. (The true value is $2.04939$.)
</details>

**Q8. [MSQ, 2M]** Which of the following functions are continuous at $x=0$ but **not** differentiable at $x=0$?

- (A) $f(x) = |x|$
- (B) $f(x) = x^{1/3}$
- (C) $f(x) = x^2\sin(1/x)$ for $x\ne0$, $f(0)=0$
- (D) $f(x) = \sin|x|$

<details><summary>Answer</summary>

**Answer:** (A), (B), (D)  
**Solution:** (A) The one-sided derivatives are $\pm1$. (B) $\frac{h^{1/3}}{h} = h^{-2/3}\to\infty$, so the tangent is vertical and $f'(0)$ does not exist. (C) $\frac{h^2\sin(1/h)}{h} = h\sin(1/h)\to0$, so it is differentiable with $f'(0)=0$. (D) The right derivative is $\cos0 = 1$ and the left derivative is $-1$.
</details>

---

## D12 — Maxima/minima, convexity, gradient, Hessian, gradient descent

**Q1. [NAT, 1M]** The local maximum value of $f(x) = x^3 - 6x^2 + 9x + 1$ is ______.

<details><summary>Answer</summary>

**Answer:** 5  
**Solution:** $f'(x) = 3x^2-12x+9 = 3(x-1)(x-3)$ and $f''(x) = 6x - 12$. At $x=1$, $f''=-6<0$, so this is a local max with $f(1) = 1-6+9+1 = 5$. ($x=3$ is a local min with $f(3)=1$.)
</details>

**Q2. [MCQ, 1M]** Which of the following functions is convex on all of $\mathbb R$?

- (A) $e^x$
- (B) $x^3$
- (C) $\sin x$
- (D) $-x^2$

<details><summary>Answer</summary>

**Answer:** (A)  
**Solution:** $(e^x)'' = e^x > 0$ everywhere. $(x^3)'' = 6x$ changes sign, $\sin x$ has $f''=-\sin x$ which changes sign, and $-x^2$ is concave.
</details>

**Q3. [NAT, 2M]** The maximum value of $f(x) = x e^{-x}$ on $[0,\infty)$ is ______ (round to 3 decimals).

<details><summary>Answer</summary>

**Answer:** 0.368 (range 0.36 to 0.37)  
**Solution:** $f'(x) = e^{-x}(1-x) = 0$ gives $x=1$, and $f''(1) = -e^{-1}<0$. $f(0)=0$ and $f\to0$ as $x\to\infty$, so the max is $f(1) = 1/e\approx0.3679$.
</details>

**Q4. [NAT, 2M]** Let $f(x) = x^4 - 8x^2$ on $[-1, 3]$. (global maximum value) − (global minimum value) is ______.

<details><summary>Answer</summary>

**Answer:** 25  
**Solution:** $f'(x) = 4x(x^2-4)$, so the critical points in $[-1,3]$ are $0$ and $2$. Values: $f(-1) = -7$, $f(0)=0$, $f(2) = -16$, $f(3) = 81-72 = 9$. Max $9$, min $-16$, difference $25$. (Note that $x=-2$ lies outside the interval.)
</details>

**Q5. [MSQ, 2M]** For $f(x,y) = x^3 - 3x + y^2$, which of the following are true?

- (A) $(1,0)$ is a local minimum
- (B) $(-1,0)$ is a local maximum
- (C) $(-1,0)$ is a saddle point
- (D) $f$ is convex on $\mathbb R^2$

<details><summary>Answer</summary>

**Answer:** (A), (C)  
**Solution:** $\nabla f = (3x^2-3,\ 2y) = 0$ gives $(\pm1, 0)$. The Hessian is $\operatorname{diag}(6x, 2)$. At $(1,0)$ it is $\operatorname{diag}(6,2)\succ0$, a local min. At $(-1,0)$ it is $\operatorname{diag}(-6,2)$, which is indefinite, so the point is a saddle. $f$ is not convex because the Hessian is not PSD for $x<0$.
</details>

**Q6. [NAT, 2M]** Gradient descent with constant step size $\eta = 0.1$ is applied to $f(x,y) = x^2 + 4y^2$, starting from $(x_0,y_0) = (2,1)$. The value of $f$ after **one** iteration is ______ (round to 2 decimals).

<details><summary>Answer</summary>

**Answer:** 2.72 (range 2.72 to 2.72)  
**Solution:** $\nabla f = (2x, 8y) = (4, 8)$ at $(2,1)$. Then $(x_1,y_1) = (2,1) - 0.1(4,8) = (1.6,\ 0.2)$, and $f = 2.56 + 4(0.04) = 2.72$ (down from $f_0 = 8$).
</details>

**Q7. [NAT, 2M]** Gradient descent $x_{k+1} = x_k - \eta f'(x_k)$ with constant step size $\eta>0$ is applied to $f(x) = 5x^2$. The iterates converge to the minimizer from every starting point if and only if $0<\eta<\eta^*$. The value of $\eta^*$ is ______.

<details><summary>Answer</summary>

**Answer:** 0.2 (range 0.20 to 0.20)  
**Solution:** $x_{k+1} = x_k - 10\eta x_k = (1-10\eta)x_k$. Convergence requires $|1-10\eta|<1$, i.e. $0<\eta<0.2$. In general, for an $L$-smooth quadratic the condition is $\eta<2/L$, and here $L = f'' = 10$.
</details>

**Q8. [MSQ, 2M]** Which of the following statements are true?

- (A) The sum of two convex functions is convex
- (B) The pointwise maximum of two convex functions is convex
- (C) The product of two convex functions on $\mathbb R$ is convex
- (D) A twice-differentiable $f:\mathbb R\to\mathbb R$ is convex if and only if $f''(x)\ge0$ for all $x$

<details><summary>Answer</summary>

**Answer:** (A), (B), (D)  
**Solution:** (A) and (B) follow directly from the definition (epigraph intersection for max). (C) is false: $x$ and $x^2$ are convex, but $x^3$ is not. (D) is the standard second-order characterization.
</details>

---

## Sectional Test — Calculus & Optimization (D12)

**10 questions · 30 minutes · Total 16 marks (4 × 1M + 6 × 2M).**

**C1. [NAT, 1M]** $\displaystyle\lim_{x\to0^+} x^x$ is ______.

**C2. [MCQ, 1M]** $\displaystyle\lim_{x\to0}\frac{\tan x - x}{x^3}$ equals
- (A) $0$
- (B) $1/6$
- (C) $1/3$
- (D) $1/2$

**C3. [NAT, 1M]** For $f(x) = x^2\ln x$, $f'(e)$ is ______ (round to 2 decimals).

**C4. [MCQ, 1M]** For $f(x) = |x-1| + |x-3|$ on $\mathbb R$:
- (A) the minimum value is 2, attained only at $x=2$
- (B) the minimum value is 2, attained at every $x\in[1,3]$
- (C) the minimum value is 0
- (D) the minimum value is 4

**C5. [NAT, 2M]** The coefficient of $x^3$ in the Maclaurin series of $\dfrac{\ln(1+x)}{1-x}$ is ______ (round to 2 decimals).

**C6. [NAT, 2M]** One step of Newton's method for minimization, $x_1 = x_0 - f'(x_0)/f''(x_0)$, is applied to $f(x) = x^2 - \ln x$ ($x>0$) from $x_0 = 1$. $x_1$ is ______ (round to 2 decimals).

**C7. [NAT, 2M]** The minimum value of $f(x,y) = x^2 + y^2 + xy - 2x - 4y$ over $\mathbb R^2$ is ______.

**C8. [NAT, 2M]** The maximum value of $f(x) = 2x^3 - 9x^2 + 12x$ on $[0,3]$ is ______.

**C9. [MSQ, 2M]** Which of the following functions are convex on $(0,\infty)$?
- (A) $x\ln x$
- (B) $-\ln x$
- (C) $\sqrt x$
- (D) $1/x$

**C10. [NAT, 2M]** Gradient descent with step size $\eta = 0.25$ is applied to $f(w) = (w-3)^2$ starting at $w_0 = 0$. $w_2$ (after two iterations) is ______ (round to 2 decimals).

---

### Sectional Test — Solutions

<details><summary>C1 solution</summary>

**Answer:** 1  
**Solution:** $x^x = e^{x\ln x}$. By L'Hôpital, $\lim_{x\to0^+} x\ln x = \lim \frac{\ln x}{1/x} = \lim\frac{1/x}{-1/x^2} = \lim(-x) = 0$. So the limit is $e^0 = 1$.
</details>

<details><summary>C2 solution</summary>

**Answer:** (C)  
**Solution:** $\tan x = x + \frac{x^3}{3} + O(x^5)$, so the limit is $\tfrac13$. (Do not confuse this with $\frac{x-\sin x}{x^3}\to\frac16$.)
</details>

<details><summary>C3 solution</summary>

**Answer:** 8.15 (range 8.15 to 8.16)  
**Solution:** $f'(x) = 2x\ln x + x$, so $f'(e) = 2e + e = 3e \approx 8.155$.
</details>

<details><summary>C4 solution</summary>

**Answer:** (B)  
**Solution:** For $1\le x\le3$, $f(x) = (x-1)+(3-x) = 2$. Outside $[1,3]$, $f>2$. So the minimum is $2$ on the whole interval $[1,3]$.
</details>

<details><summary>C5 solution</summary>

**Answer:** 0.83 (range 0.83 to 0.84)  
**Solution:** $\ln(1+x) = x - \tfrac{x^2}2 + \tfrac{x^3}3 - \dots$ and $\frac1{1-x} = 1+x+x^2+\dots$. The coefficient of $x^3$ in the product is $\tfrac13 - \tfrac12 + 1 = \tfrac56 \approx 0.833$.
</details>

<details><summary>C6 solution</summary>

**Answer:** 0.67 (range 0.66 to 0.67)  
**Solution:** $f'(x) = 2x - \frac1x$, so $f'(1) = 1$. $f''(x) = 2 + \frac1{x^2}$, so $f''(1) = 3$. Then $x_1 = 1 - \tfrac13 = 0.667$. (The true minimizer is $1/\sqrt2\approx0.707$.)
</details>

<details><summary>C7 solution</summary>

**Answer:** $-4$  
**Solution:** $\nabla f = (2x + y - 2,\ 2y + x - 4) = 0$ gives $x=0$, $y=2$. The Hessian $\begin{bmatrix}2&1\\1&2\end{bmatrix}\succ0$, so $f$ is strictly convex and this is the global min: $f(0,2) = 4 - 8 = -4$.
</details>

<details><summary>C8 solution</summary>

**Answer:** 9  
**Solution:** $f'(x) = 6(x-1)(x-2)$. Values: $f(0)=0$, $f(1)=5$ (local max), $f(2)=4$, $f(3)=54-81+36 = 9$. The global max on $[0,3]$ is $9$, at the endpoint, not at the local max.
</details>

<details><summary>C9 solution</summary>

**Answer:** (A), (B), (D)  
**Solution:** Second derivatives on $x>0$: (A) $1/x>0$. (B) $1/x^2>0$. (C) $-\tfrac14x^{-3/2}<0$, so it is concave. (D) $2/x^3>0$.
</details>

<details><summary>C10 solution</summary>

**Answer:** 2.25 (range 2.25 to 2.25)  
**Solution:** $f'(w) = 2(w-3)$, so $w_{k+1} = w_k - 0.5(w_k-3) = 0.5w_k + 1.5$. Then $w_1 = 1.5$ and $w_2 = 2.25$, approaching $w^*=3$.
</details>

### Answer Key — Sectional Test (Calculus & Optimization)

| Q | Type | Marks | Answer |
|---|---|---|---|
| C1 | NAT | 1 | 1 |
| C2 | MCQ | 1 | (C) |
| C3 | NAT | 1 | 8.15 to 8.16 |
| C4 | MCQ | 1 | (B) |
| C5 | NAT | 2 | 0.83 to 0.84 |
| C6 | NAT | 2 | 0.66 to 0.67 |
| C7 | NAT | 2 | −4 |
| C8 | NAT | 2 | 9 |
| C9 | MSQ | 2 | (A), (B), (D) |
| C10 | NAT | 2 | 2.25 |
