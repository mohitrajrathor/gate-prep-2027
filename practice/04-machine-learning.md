# GATE DA Practice Set 04: Machine Learning (D14 to D18 + Sectional Test)

**How to use**
1. Attempt each day's 8 questions in one sitting with a timer (about 2.5 min per 1-mark and 4 min per 2-mark question). Keep the answers collapsed.
2. Write down your answer before you expand the `Answer` block, then check it against the worked solution.
3. Take the **Sectional Test** under exam conditions (20 questions, 60 minutes, no notes). Use the answer key table at the end to score it, then read the solutions.
4. Log every wrong answer and its cause (concept, arithmetic, or misreading) in your error notebook.

**Legend**
- **MCQ**: single correct option. GATE negative marking is $-1/3$ for a 1-mark and $-2/3$ for a 2-mark question.
- **MSQ**: one or more options correct. You score only if you select exactly the correct set. No negative marking.
- **NAT**: numerical answer, no options, no negative marking. Answers are given as a GATE-style range, e.g. "Answer: 0.32 to 0.34".
- Unless a question says otherwise, $\log$ means the natural log in loss functions and $\log_2$ in entropy and information gain.

---

## D14 — Regression: SLR, MLR (OLS, normal equations), ridge, bias–variance, cross-validation, MSE/R²

### Q14.1 (NAT, 1 mark)
A simple linear regression $\hat y = \beta_0 + \beta_1 x$ is fitted by ordinary least squares to the data

| $x$ | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| $y$ | 2 | 3 | 5 | 6 |

What is the predicted value $\hat y$ at $x = 5$?

<details><summary>Answer</summary>

**Answer:** 7.5 (range 7.49 to 7.51)  
**Solution:** $\bar x = 2.5,\ \bar y = 4$. $S_{xy} = \sum (x_i-\bar x)(y_i-\bar y) = 3+0.5+0.5+3 = 7$ and $S_{xx} = 2.25+0.25+0.25+2.25 = 5$. So $\beta_1 = 7/5 = 1.4$ and $\beta_0 = 4 - 1.4(2.5) = 0.5$, giving $\hat y(5) = 0.5 + 7 = 7.5$.
</details>

### Q14.2 (NAT, 2 marks)
For the fit in Q14.1, compute the coefficient of determination $R^2$.

<details><summary>Answer</summary>

**Answer:** 0.98 (range 0.97 to 0.99)  
**Solution:** The fitted values are $1.9, 3.3, 4.7, 6.1$, so the residuals are $0.1, -0.3, 0.3, -0.1$ and $SSE = 0.01+0.09+0.09+0.01 = 0.2$. $SST = \sum(y_i-\bar y)^2 = 4+1+1+4 = 10$. Then $R^2 = 1 - 0.2/10 = 0.98$.
</details>

### Q14.3 (MCQ, 1 mark)
$X \in \mathbb{R}^{n\times d}$ is a design matrix with full column rank and $y \in \mathbb{R}^n$. Which of the following minimises $\lVert y - X\beta\rVert_2^2$?

- (A) $\beta = X^\top (X X^\top)^{-1} y$
- (B) $\beta = (X^\top X)^{-1} X^\top y$
- (C) $\beta = (X^\top X)^{-1} y$
- (D) $\beta = X^{-1} y$

<details><summary>Answer</summary>

**Answer:** (B)  
**Solution:** Set the gradient $-2X^\top(y - X\beta)$ to zero. This gives the normal equations $X^\top X\beta = X^\top y$, and $X^\top X$ is invertible under full column rank. (A) is the minimum-norm solution of an underdetermined system ($n<d$). (C) does not even have matching dimensions. (D) needs $X$ to be square and invertible.
</details>

### Q14.4 (NAT, 2 marks)
A ridge regression **without intercept**, $\hat y = wx$, minimises $\sum_i (y_i - w x_i)^2 + \lambda w^2$ with $\lambda = 1$ on the data $(x,y) = (1,1), (2,2), (3,2)$. Find $w$ (to 3 decimals).

<details><summary>Answer</summary>

**Answer:** 0.733 (range 0.73 to 0.74)  
**Solution:** Setting the derivative to zero gives $w = \dfrac{\sum x_i y_i}{\sum x_i^2 + \lambda} = \dfrac{1+4+6}{14+1} = \dfrac{11}{15} \approx 0.733$. The OLS value without the penalty would be $11/14 \approx 0.786$, so ridge shrinks $w$ toward 0.
</details>

### Q14.5 (MSQ, 1 mark)
Which of the following statements about the bias–variance trade-off are correct?

- (A) Increasing the ridge penalty $\lambda$ typically increases bias and decreases variance.
- (B) For squared loss, expected test error $=$ bias$^2$ $+$ variance $+$ irreducible noise.
- (C) A 1-nearest-neighbour regressor has lower variance than a 20-nearest-neighbour regressor.
- (D) Fitting a degree-15 polynomial to 20 noisy points usually gives low bias and high variance.

<details><summary>Answer</summary>

**Answer:** (A), (B), (D)  
**Solution:** (A) More shrinkage gives a simpler model, so bias rises and variance falls. (B) This is the standard decomposition. (C) is false: 1-NN averages over a single point, so its prediction is highly variable, and averaging over 20 neighbours reduces variance. (D) A very flexible model fits the noise, which is the high-variance regime.
</details>

### Q14.6 (NAT, 2 marks)
A "model" predicts every point as the mean of its training targets, ignoring $x$. The targets are $y = 2, 4, 6, 8$. Compute the **leave-one-out cross-validation MSE** of this model.

<details><summary>Answer</summary>

**Answer:** 8.889 (range 8.88 to 8.90)  
**Solution:** When $y_i$ is left out, the prediction is the mean of the other three values.
- Leave out 2: predict 6, squared error 16.
- Leave out 4: predict $16/3$, squared error $16/9$.
- Leave out 6: predict $14/3$, squared error $16/9$.
- Leave out 8: predict 4, squared error 16.

Average: $(32 + 32/9)/4 = 80/9 \approx 8.889$. Shortcut: the LOO residual is $\frac{n}{n-1}(y_i-\bar y)$.
</details>

### Q14.7 (NAT, 2 marks)
A multiple linear regression $\hat y = \beta_0 + \beta_1 x_1 + \beta_2 x_2$ is fitted by OLS to

| $x_1$ | 0 | 1 | 0 | 1 |
|---|---|---|---|---|
| $x_2$ | 0 | 0 | 1 | 1 |
| $y$ | 1 | 3 | 2 | 5 |

Find $\beta_1$.

<details><summary>Answer</summary>

**Answer:** 2.5 (range 2.49 to 2.51)  
**Solution:** $X^\top X = \begin{pmatrix}4&2&2\\2&2&1\\2&1&2\end{pmatrix}$ and $X^\top y = (11, 8, 7)^\top$. Solving gives $\beta = (0.75, 2.5, 1.5)$. Quick check: in this balanced $2\times2$ design, $\beta_1 = \text{mean}(y\mid x_1{=}1) - \text{mean}(y\mid x_1{=}0) = 4 - 1.5 = 2.5$.
</details>

### Q14.8 (MSQ, 2 marks)
Which of the following are correct?

- (A) For any $\lambda > 0$, the ridge solution $(X^\top X + \lambda I)^{-1}X^\top y$ exists and is unique, even if $X^\top X$ is singular.
- (B) As $\lambda \to \infty$, the ridge coefficients (no intercept) tend to $0$.
- (C) Leave-one-out CV is $k$-fold CV with $k = n$.
- (D) On the training set, the MSE of ridge regression decreases as $\lambda$ increases.

<details><summary>Answer</summary>

**Answer:** (A), (B), (C)  
**Solution:** (A) $X^\top X$ is positive semidefinite, so $X^\top X + \lambda I$ is positive definite and hence invertible. (B) The penalty dominates, so $w \to 0$. (C) is true by definition. (D) is false: OLS minimises training MSE, so adding a penalty can only keep the training MSE the same or raise it (it is non-decreasing in $\lambda$).
</details>

---

## D15 — Classification: logistic regression, k-NN, naive Bayes, confusion-matrix metrics

### Q15.1 (NAT, 1 mark)
A logistic regression model has $w = (2, -1)$ and $b = -1$. Compute $P(y=1\mid x)$ for $x = (1, 0.5)$.

<details><summary>Answer</summary>

**Answer:** 0.622 (range 0.61 to 0.63)  
**Solution:** $z = 2(1) - 1(0.5) - 1 = 0.5$, and $\sigma(0.5) = 1/(1+e^{-0.5}) \approx 0.6225$.
</details>

### Q15.2 (NAT, 2 marks)
A binary classifier outputs $\hat p = P(y=1)$ for three samples.

| sample | 1 | 2 | 3 |
|---|---|---|---|
| true $y$ | 1 | 0 | 1 |
| $\hat p$ | 0.8 | 0.3 | 0.6 |

Compute the average log-loss (binary cross-entropy, natural log).

<details><summary>Answer</summary>

**Answer:** 0.364 (range 0.36 to 0.37)  
**Solution:** $L = -\frac13\left[\ln 0.8 + \ln(1-0.3) + \ln 0.6\right] = \frac13(0.2231 + 0.3567 + 0.5108) = 1.0906/3 \approx 0.3635$.
</details>

### Q15.3 (MCQ, 1 mark)
A logistic regression in 2-D has $w = (3,-2)$ and $b = 6$, and predicts class 1 iff $\sigma(w^\top x + b) \ge 0.5$. Which point lies **exactly on** the decision boundary?

- (A) $(0, 0)$
- (B) $(2, 0)$
- (C) $(0, 3)$
- (D) $(-2, 3)$

<details><summary>Answer</summary>

**Answer:** (C)  
**Solution:** $\sigma(z) = 0.5$ exactly when $z = 0$, so the boundary is the line $3x_1 - 2x_2 + 6 = 0$. Check $(0,3)$: $0 - 6 + 6 = 0$. The other options give $6$, $12$ and $-6$.
</details>

### Q15.4 (NAT, 2 marks)
On 100 test samples a classifier gives $TP = 40$, $FP = 10$, $FN = 20$, $TN = 30$. Compute the F1-score of the positive class (to 3 decimals).

<details><summary>Answer</summary>

**Answer:** 0.727 (range 0.72 to 0.73)  
**Solution:** Precision $= 40/50 = 0.8$ and recall $= 40/60 = 0.667$. $F1 = \dfrac{2PR}{P+R} = \dfrac{2TP}{2TP+FP+FN} = \dfrac{80}{110} \approx 0.727$. Accuracy is $70/100 = 0.7$.
</details>

### Q15.5 (MSQ, 1 mark)
Which statements are correct?

- (A) If 99% of samples are negative, a classifier that always predicts "negative" has 99% accuracy but zero recall on the positive class.
- (B) F1 is the harmonic mean of precision and recall.
- (C) Raising the decision threshold of a probabilistic classifier can never decrease precision.
- (D) Recall $= TP/(TP+FN)$.

<details><summary>Answer</summary>

**Answer:** (A), (B), (D)  
**Solution:** (C) is false. Precision is not monotonic in the threshold: raising it can drop a true positive while keeping the false positives, which lowers precision. Recall, by contrast, is non-increasing as the threshold rises.
</details>

### Q15.6 (MCQ, 2 marks)
Training data in 2-D:
- Class P: $(2,2), (1,1), (5,0)$
- Class N: $(3,4), (4,3), (5,3)$

A k-NN classifier with Euclidean distance and majority vote classifies the query $q = (3,2)$. What are its predictions for $k = 1, 3, 5$ respectively?

- (A) P, P, P
- (B) P, N, P
- (C) P, N, N
- (D) N, N, P

<details><summary>Answer</summary>

**Answer:** (C)  
**Solution:** Distances from $q$:
- $(2,2)$P: 1
- $(4,3)$N: $\sqrt2 \approx 1.414$
- $(3,4)$N: 2
- $(1,1)$P: $\sqrt5$
- $(5,3)$N: $\sqrt5$
- $(5,0)$P: $\sqrt8$

$k=1$ gives P. $k=3$ gives {P, N, N}, so N. $k=5$ includes both $\sqrt5$ points, so there is no tie ambiguity, and the votes are {P, N, N, P, N}, so N.
</details>

### Q15.7 (NAT, 2 marks)
A Bernoulli naive Bayes classifier is trained on 7 samples with binary features $(x_1, x_2)$:
- Class $+$: $(1,1), (1,0), (0,1), (1,1)$
- Class $-$: $(0,0), (0,1), (1,0)$

Class priors are the plain relative frequencies. Each feature likelihood uses Laplace (add-one) smoothing: $P(x_j = v\mid c) = \dfrac{\text{count}(x_j=v, c)+1}{N_c + 2}$. Compute $P(+\mid x = (1,0))$.

<details><summary>Answer</summary>

**Answer:** 0.552 (range 0.54 to 0.56)  
**Solution:**
- Class $+$ ($N_+ = 4$): $P(x_1{=}1\mid+) = (3+1)/6 = 2/3$ and $P(x_2{=}0\mid+) = (1+1)/6 = 1/3$. Score $= \frac47\cdot\frac23\cdot\frac13 = 8/63 \approx 0.1270$.
- Class $-$ ($N_- = 3$): $P(x_1{=}1\mid-) = (1+1)/5 = 0.4$ and $P(x_2{=}0\mid-) = (2+1)/5 = 0.6$. Score $= \frac37\cdot0.4\cdot0.6 \approx 0.1029$.

Posterior $= 0.1270/(0.1270+0.1029) \approx 0.5525$.
</details>

### Q15.8 (MSQ, 2 marks)
Which statements are correct?

- (A) For logistic regression with log-loss, the gradient with respect to $w$ for one sample is $(\sigma(w^\top x + b) - y)\,x$.
- (B) Naive Bayes assumes the features are conditionally independent given the class.
- (C) If all training points are distinct, the training error of 1-NN is 0.
- (D) Logistic regression has a closed-form solution analogous to the normal equations.

<details><summary>Answer</summary>

**Answer:** (A), (B), (C)  
**Solution:** (A) is the standard result, since $\partial L/\partial z = \hat p - y$. (B) is the defining assumption of naive Bayes. (C) Each training point is its own nearest neighbour at distance 0. (D) is false: the log-loss is minimised iteratively (gradient descent or Newton/IRLS), and there is no closed form.
</details>

---

## D16 — LDA, SVM (hard/soft margin, kernels), decision trees (entropy, IG, Gini)

### Q16.1 (NAT, 1 mark)
A node contains 9 positive and 5 negative examples. Compute its entropy in bits ($\log_2$).

<details><summary>Answer</summary>

**Answer:** 0.940 (range 0.93 to 0.95)  
**Solution:** $H = -\frac{9}{14}\log_2\frac{9}{14} - \frac{5}{14}\log_2\frac{5}{14} = 0.4098 + 0.5305 \approx 0.940$.
</details>

### Q16.2 (NAT, 2 marks)
A parent node has 8 positives and 4 negatives. A binary split sends (6+, 1−) to the left child and (2+, 3−) to the right child. Compute the information gain in bits.

<details><summary>Answer</summary>

**Answer:** 0.169 (range 0.16 to 0.18)  
**Solution:** $H(\text{parent}) = H(2/3,1/3) = 0.9183$. $H(\text{left}) = H(6/7,1/7) = 0.5917$ and $H(\text{right}) = H(2/5,3/5) = 0.9710$. Weighted child entropy $= \frac{7}{12}(0.5917) + \frac{5}{12}(0.9710) = 0.7497$. $IG = 0.9183 - 0.7497 \approx 0.1686$.
</details>

### Q16.3 (NAT, 1 mark)
A node has class counts 3, 3, 4 for three classes. Compute its Gini impurity.

<details><summary>Answer</summary>

**Answer:** 0.66 (range 0.65 to 0.67)  
**Solution:** $G = 1 - (0.3^2 + 0.3^2 + 0.4^2) = 1 - 0.34 = 0.66$.
</details>

### Q16.4 (NAT, 2 marks)
A hard-margin linear SVM is trained on three points: $(1,1)$ and $(0,0)$ with label $+1$, and $(3,3)$ with label $-1$. Compute the margin width $2/\lVert w\rVert$ (to 3 decimals).

<details><summary>Answer</summary>

**Answer:** 2.828 (range 2.82 to 2.84)  
**Solution:** The closest opposite-class pair is $(1,1)$ and $(3,3)$, and these are the support vectors. The optimal hyperplane is their perpendicular bisector, $x_1 + x_2 = 4$. Imposing $w^\top x + b = \pm1$ at the support vectors gives $w = (-0.5,-0.5)$ and $b = 2$. Margin $= 2/\lVert w\rVert = 2/(1/\sqrt2) = 2\sqrt2 \approx 2.828$, which equals the distance between the two support vectors. The point $(0,0)$ has $w^\top x + b = 2 > 1$, so it is not a support vector. Verified with a linear SVC at $C = 10^6$.
</details>

### Q16.5 (MSQ, 1 mark)
Which statements about SVMs are correct?

- (A) In a soft-margin SVM, increasing $C$ penalises margin violations more heavily and tends to narrow the margin.
- (B) Removing a training point that is not a support vector and retraining leaves the hard-margin decision boundary unchanged.
- (C) The RBF kernel $K(x,z) = \exp(-\gamma\lVert x-z\rVert^2)$ corresponds to an infinite-dimensional feature map.
- (D) $K(x,z) = -\lVert x - z\rVert^2$ is a valid (positive semidefinite) kernel.

<details><summary>Answer</summary>

**Answer:** (A), (B), (C)  
**Solution:** (D) is false: $K(x,x) = 0$ for every $x$. For two points with $x \ne z$, the Gram matrix $\begin{pmatrix}0 & -a\\ -a & 0\end{pmatrix}$ with $a>0$ has eigenvalue $-a<0$, so it is not PSD.
</details>

### Q16.6 (MCQ, 2 marks)
For $x, z \in \mathbb{R}^3$, the dimension of the explicit feature space of the polynomial kernel $K(x,z) = (x^\top z + 1)^2$ is $D$. Also let $V = K(x,z)$ for $x = (1,2,0)$ and $z = (3,1,0)$. Which option gives $(D, V)$?

- (A) $(9, 25)$
- (B) $(10, 36)$
- (C) $(6, 36)$
- (D) $(10, 25)$

<details><summary>Answer</summary>

**Answer:** (B)  
**Solution:** $(x^\top z+1)^2$ includes all monomials of degree $\le 2$ in 3 variables: 1 constant, 3 linear, 3 squares and 3 cross terms, so $D = \binom{3+2}{2} = 10$. $x^\top z = 3 + 2 = 5$, so $V = 6^2 = 36$.
</details>

### Q16.7 (NAT, 2 marks)
1-D LDA: class 1 is $N(2, 4)$ with prior $0.8$ and class 2 is $N(6, 4)$ with prior $0.2$, sharing the same variance $\sigma^2 = 4$. Find the decision threshold $x^*$ above which class 2 is predicted.

<details><summary>Answer</summary>

**Answer:** 5.386 (range 5.37 to 5.40)  
**Solution:** Setting $\delta_1(x) = \delta_2(x)$ with $\delta_k = \dfrac{x\mu_k}{\sigma^2} - \dfrac{\mu_k^2}{2\sigma^2} + \ln\pi_k$ gives
$x^* = \dfrac{\mu_1+\mu_2}{2} + \dfrac{\sigma^2 \ln(\pi_1/\pi_2)}{\mu_2-\mu_1} = 4 + \dfrac{4\ln 4}{4} = 4 + 1.386 = 5.386$.
The larger prior on class 1 pushes the threshold toward class 2's mean.
</details>

### Q16.8 (MCQ, 2 marks)
Two classes have means $m_1 = (3, 4)$ and $m_2 = (1, 2)$ and pooled within-class scatter $S_W = \begin{pmatrix}2&0\\0&1\end{pmatrix}$. Fisher's LDA projection direction is proportional to

- (A) $(1, 1)$
- (B) $(1, 2)$
- (C) $(2, 1)$
- (D) $(4, 2)$

<details><summary>Answer</summary>

**Answer:** (B)  
**Solution:** $w \propto S_W^{-1}(m_1 - m_2) = \begin{pmatrix}1/2&0\\0&1\end{pmatrix}(2,2)^\top = (1, 2)$. Note that the direction is not simply $m_1 - m_2 = (2,2) \propto (1,1)$, because $S_W$ is not isotropic.
</details>

---

## D17 — Perceptron, MLP / feed-forward networks, activations, forward pass, backprop, parameter counting

### Q17.1 (MCQ, 1 mark)
Which Boolean function **cannot** be represented by a single perceptron (one linear threshold unit) on inputs $x_1, x_2 \in \{0,1\}$?

- (A) AND
- (B) OR
- (C) NAND
- (D) XOR

<details><summary>Answer</summary>

**Answer:** (D)  
**Solution:** XOR is not linearly separable: the points $(0,1)$ and $(1,0)$ belong to one class, and $(0,0)$ and $(1,1)$ to the other, so no single line separates them. AND, OR and NAND are all linearly separable.
</details>

### Q17.2 (NAT, 2 marks)
A perceptron starts with $w = (0,0)$ and $b = 0$ and uses learning rate 1. It predicts $\hat y = +1$ if $w^\top x + b \ge 0$ and $-1$ otherwise. On a mistake it updates $w \leftarrow w + yx$ and $b \leftarrow b + y$. It processes, in order, $x^{(1)} = (2,-1)$ with $y = +1$, then $x^{(2)} = (1,3)$ with $y = -1$. After these two samples, what is $w_1 + w_2 + b$?

<details><summary>Answer</summary>

**Answer:** −5 (range −5 to −5)  
**Solution:**
- Sample 1: $w^\top x + b = 0 \ge 0$, so $\hat y = +1 = y$. No update.
- Sample 2: $w^\top x + b = 0$, so $\hat y = +1 \ne -1$, a mistake. Update: $w = (0,0) - (1,3) = (-1,-3)$ and $b = -1$.

Sum $= -1 - 3 - 1 = -5$.
</details>

### Q17.3 (NAT, 1 mark)
A fully connected feed-forward network has layer sizes $10 \to 20 \to 5 \to 3$, with a bias in every non-input unit. How many trainable parameters does it have?

<details><summary>Answer</summary>

**Answer:** 343 (range 343 to 343)  
**Solution:** $(10\cdot20+20) + (20\cdot5+5) + (5\cdot3+3) = 220 + 105 + 18 = 343$.
</details>

### Q17.4 (NAT, 2 marks)
A 2-2-1 network has a ReLU hidden layer and a sigmoid output unit.
- Input: $x = (1, 2)$
- Hidden layer: $W_1 = \begin{pmatrix}1 & -1\\ 0.5 & 1\end{pmatrix}$ (row $i$ holds the weights into hidden unit $i$) and $b_1 = (0, -1)$
- Output: $w_2 = (2, -1)$ and $b_2 = 0.5$

Compute the output $\hat y$.

<details><summary>Answer</summary>

**Answer:** 0.269 (range 0.26 to 0.28)  
**Solution:** Pre-activations: $W_1 x + b_1 = (1-2+0,\ 0.5+2-1) = (-1, 1.5)$. ReLU gives $h = (0, 1.5)$. Output pre-activation: $z = 2(0) - 1(1.5) + 0.5 = -1$, so $\hat y = \sigma(-1) \approx 0.2689$.
</details>

### Q17.5 (MSQ, 1 mark)
Which statements about activation functions are correct?

- (A) The maximum value of the derivative of the logistic sigmoid is $0.25$.
- (B) $\tanh(z) = 2\sigma(2z) - 1$.
- (C) The derivative of ReLU is 0 for all $z < 0$.
- (D) Softmax outputs can be negative for negative logits.

<details><summary>Answer</summary>

**Answer:** (A), (B), (C)  
**Solution:** (A) $\sigma' = \sigma(1-\sigma)$, which is maximised at $\sigma = 0.5$, giving $0.25$. (B) is a standard identity. (C) is true. (D) is false: softmax outputs are $e^{z_i}/\sum_j e^{z_j} > 0$, whatever the sign of the logits.
</details>

### Q17.6 (NAT, 2 marks)
A single sigmoid neuron computes $\hat y = \sigma(wx + b)$ and is trained with binary cross-entropy loss. The current values are $w = 0.5$, $b = 0$, and the training sample is $x = 2$, $y = 1$. After **one** gradient-descent step on $w$ with learning rate $0.1$, what is the new $w$?

<details><summary>Answer</summary>

**Answer:** 0.554 (range 0.55 to 0.56)  
**Solution:** $\hat y = \sigma(1) = 0.7311$. Then $\partial L/\partial w = (\hat y - y)x = (-0.2689)(2) = -0.5379$, so $w_{\text{new}} = 0.5 - 0.1(-0.5379) = 0.5538$.
</details>

### Q17.7 (NAT, 2 marks)
A network computes $h = \mathrm{ReLU}(w_1 x)$ and $\hat y = w_2 h$, with loss $L = \frac12(\hat y - y)^2$. The values are $x = 1.5$, $w_1 = 2$, $w_2 = -1$ and $y = 1$. Compute $\partial L / \partial w_1$ by backpropagation.

<details><summary>Answer</summary>

**Answer:** 6 (range 5.99 to 6.01)  
**Solution:** Forward pass: $w_1 x = 3 > 0$, so $h = 3$ and $\hat y = -3$. Backward pass: $\partial L/\partial \hat y = \hat y - y = -4$, then $\partial L/\partial h = -4\cdot w_2 = 4$, and $\mathrm{ReLU}'(3) = 1$. So $\partial L/\partial w_1 = 4\cdot1\cdot x = 6$. For comparison, $\partial L/\partial w_2 = -4\cdot h = -12$.
</details>

### Q17.8 (MCQ, 2 marks)
A feed-forward network has 5 hidden layers of 100 units each, all with **identity (linear)** activations, followed by a single sigmoid output unit trained with log-loss. In terms of the set of decision boundaries it can represent, this network is equivalent to

- (A) a degree-5 polynomial classifier
- (B) logistic regression on the raw inputs
- (C) a 5-NN classifier
- (D) an RBF-kernel SVM

<details><summary>Answer</summary>

**Answer:** (B)  
**Solution:** A composition of affine maps is affine: $W_5\cdots W_1 x + c = \tilde W x + \tilde b$. The output is therefore $\sigma(\tilde w^\top x + \tilde b)$, which is logistic regression with a linear decision boundary. Depth adds nothing without nonlinear activations.
</details>

---

## D18 — Unsupervised: k-means, k-medoids, hierarchical clustering, PCA

### Q18.1 (NAT, 2 marks)
Run k-means ($k=2$, squared Euclidean distance) on the 1-D points $\{1, 2, 3, 8, 9, 10, 25\}$, starting from centroids $c_1 = 2$ and $c_2 = 3$. A point equidistant from both centroids goes to $c_1$. Iterate until the assignments stop changing. What is the final within-cluster sum of squares (SSE)?

<details><summary>Answer</summary>

**Answer:** 196 (range 196 to 196)  
**Solution:**
- Iteration 1: $\{1,2\} \to c_1$ and $\{3,8,9,10,25\} \to c_2$. New centroids $c_1 = 1.5$ and $c_2 = 11$.
- Iteration 2: point 3 is 1.5 from $c_1$ and 8 from $c_2$, so it moves to $c_1$. Point 8 is 6.5 from $c_1$ and 3 from $c_2$, so it stays. New centroids $c_1 = 2$ and $c_2 = 13$.
- Iteration 3: the assignments are unchanged, so the algorithm stops.

SSE $= (1+0+1) + (25+16+9+144) = 2 + 194 = 196$. The outlier 25 pulls $c_2$ away from the dense group $\{8,9,10\}$.
</details>

### Q18.2 (MCQ, 1 mark)
Which statement about k-medoids (PAM), compared with k-means, is correct?

- (A) Each cluster representative must be one of the data points, which makes it less sensitive to outliers.
- (B) It can be used only with squared Euclidean distance.
- (C) Its per-iteration cost is lower than that of k-means.
- (D) It always finds the global optimum.

<details><summary>Answer</summary>

**Answer:** (A)  
**Solution:** A medoid is an actual data point, and k-medoids works with any dissimilarity, so (B) is wrong. Its swap step costs roughly $O(k(n-k)^2)$ per iteration, more than the $O(nk)$ of k-means, so (C) is wrong. It is also a local search, so (D) is wrong.
</details>

### Q18.3 (NAT, 2 marks)
A 1-D cluster contains the points $\{1, 2, 3, 8, 20\}$. Its medoid is the member that minimises the sum of absolute distances to all members. What is that minimum sum?

<details><summary>Answer</summary>

**Answer:** 25 (range 25 to 25)  
**Solution:** Cost of each candidate medoid: $1 \to 29$, $2 \to 26$, $3 \to 2+1+0+5+17 = 25$, $8 \to 30$, $20 \to 66$. The medoid is 3 (the median) with cost 25. The mean, $6.8$, is dragged toward the outlier 20.
</details>

### Q18.4 (NAT, 2 marks)
Five points have the pairwise distance matrix below. Agglomerative (bottom-up) clustering with **single linkage** runs until one cluster remains. At what height (distance) does the **final** merge occur?

|   | A | B | C | D | E |
|---|---|---|---|---|---|
| A | 0 | 2 | 6 | 10 | 9 |
| B | 2 | 0 | 5 | 9 | 8 |
| C | 6 | 5 | 0 | 4 | 5 |
| D | 10 | 9 | 4 | 0 | 3 |
| E | 9 | 8 | 5 | 3 | 0 |

<details><summary>Answer</summary>

**Answer:** 5 (range 5 to 5)  
**Solution:** The merges are $\{A,B\}$ at 2 and $\{D,E\}$ at 3. Next, C joins $\{D,E\}$ at $\min(4,5) = 4$, which beats $d(C,\{A,B\}) = 5$. Finally, $d(\{A,B\},\{C,D,E\}) = \min(6,10,9,5,9,8) = 5$. Verified with `scipy.cluster.hierarchy.linkage`.
</details>

### Q18.5 (NAT, 2 marks)
Using the same distance matrix as Q18.4 with **average linkage** (UPGMA), find the height of the final merge (to 2 decimals).

<details><summary>Answer</summary>

**Answer:** 7.83 (range 7.82 to 7.85)  
**Solution:** $\{A,B\}$ merge at 2 and $\{D,E\}$ at 3. Then $d(C,\{A,B\}) = (6+5)/2 = 5.5$, $d(C,\{D,E\}) = (4+5)/2 = 4.5$ and $d(\{A,B\},\{D,E\}) = (10+9+9+8)/4 = 9$, so C joins $\{D,E\}$ at 4.5. The final merge height is the mean of the 6 cross distances: $(6+10+9+5+9+8)/6 = 47/6 \approx 7.83$. Complete linkage would give 10.
</details>

### Q18.6 (NAT, 1 mark)
2-D data has sample covariance matrix $\Sigma = \begin{pmatrix}5 & 2\\ 2 & 2\end{pmatrix}$. What fraction of the total variance does the first principal component explain?

<details><summary>Answer</summary>

**Answer:** 0.857 (range 0.85 to 0.86)  
**Solution:** $\operatorname{tr}\Sigma = 7$ and $\det\Sigma = 6$, so the eigenvalues are the roots of $\lambda^2 - 7\lambda + 6 = 0$, i.e. $6$ and $1$. Fraction $= 6/7 \approx 0.857$.
</details>

### Q18.7 (NAT, 2 marks)
Four 2-D points $(-3,-1), (-1,-1), (1,1), (3,1)$ are already mean-centred. PCA is performed on them. What fraction of the total variance does the first principal component capture (to 3 decimals)?

<details><summary>Answer</summary>

**Answer:** 0.971 (range 0.96 to 0.98)  
**Solution:** The scatter matrix is $X^\top X = \begin{pmatrix}20 & 8\\ 8 & 4\end{pmatrix}$. Dividing by $n$ or $n-1$ does not change the ratio. Its eigenvalues are $12 \pm \sqrt{144-16} = 12 \pm 11.314$, i.e. $23.314$ and $0.686$. Fraction $= 23.314/24 \approx 0.971$. Equivalently, if the singular values of $X$ are $s_i$, the fraction is $s_1^2/\sum_i s_i^2$.
</details>

### Q18.8 (MSQ, 2 marks)
Which statements about PCA and clustering are correct?

- (A) The principal components are orthogonal, and the first one maximises the variance of the projected data.
- (B) Projecting onto the top-$k$ principal components minimises the mean squared reconstruction error among all rank-$k$ linear projections.
- (C) If the features are on very different scales, standardising them before PCA can change the principal components.
- (D) Divisive (top-down) hierarchical clustering starts with each point as its own cluster.

<details><summary>Answer</summary>

**Answer:** (A), (B), (C)  
**Solution:** (D) is false. Divisive clustering starts with all points in **one** cluster and splits it recursively. It is agglomerative (bottom-up) clustering that starts with singletons.
</details>

---

## Sectional Test — Machine Learning (D18)

**20 questions · 60 minutes · 30 marks.** Q1–Q10 carry 1 mark each and Q11–Q20 carry 2 marks each. Negative marking applies to MCQs only ($-1/3$ for 1-mark, $-2/3$ for 2-mark). There is no negative marking for MSQ or NAT. Do not expand the answers until time is up.

**T1 (MCQ, 1 mark).** In OLS regression with an intercept, adding one more feature (any feature) to the model causes the **training** $R^2$ to
- (A) always strictly increase
- (B) never decrease
- (C) always decrease
- (D) change unpredictably

**T2 (NAT, 1 mark).** A node has class proportions $(1/2, 1/4, 1/4)$. What is its entropy in bits?

**T3 (MCQ, 1 mark).** As $k$ increases in a k-NN classifier (with $k$ much smaller than $n$), the decision boundary typically becomes
- (A) more jagged, with higher variance
- (B) smoother, with higher bias
- (C) unchanged
- (D) linear for every $k > 1$

**T4 (NAT, 1 mark).** A classifier has $TP = 15$, $FN = 5$, $FP = 25$ and $TN = 55$. Compute its precision.

**T5 (MCQ, 1 mark).** For the logistic sigmoid $\sigma$, which identity holds for all $z$?
- (A) $\sigma(-z) = -\sigma(z)$
- (B) $\sigma(-z) = 1 - \sigma(z)$
- (C) $\sigma(-z) = 1/\sigma(z)$
- (D) $\sigma'(z) = \sigma(z)^2$

**T6 (NAT, 1 mark).** An MLP has layer sizes $784 \to 128 \to 10$ with biases in every non-input unit. How many trainable parameters does it have?

**T7 (MSQ, 1 mark).** Which of the following are valid (PSD) kernels for $x, z \in \mathbb{R}^d$?
- (A) $K(x,z) = x^\top z$
- (B) $K(x,z) = (x^\top z + 1)^3$
- (C) $K(x,z) = \exp(-\lVert x - z\rVert^2)$
- (D) $K(x,z) = \lVert x - z\rVert$

**T8 (MCQ, 1 mark).** Which linkage criterion is most prone to the "chaining" effect, producing long, straggly clusters?
- (A) Single linkage
- (B) Complete linkage
- (C) Average linkage
- (D) Ward's method

**T9 (NAT, 1 mark).** The covariance matrix of a dataset has eigenvalues $9, 4, 2, 1$. What fraction of the total variance do the first two principal components retain?

**T10 (MSQ, 1 mark).** Each change below is made with everything else held fixed. Which ones typically **increase** model variance?
- (A) Decreasing $\lambda$ in ridge regression
- (B) Decreasing $k$ in k-NN
- (C) Increasing the maximum depth of a decision tree
- (D) Increasing the training set size

**T11 (NAT, 2 marks).** OLS simple linear regression is fitted to the data $(1,2), (2,4), (3,5), (4,4), (5,5)$. What is the predicted $\hat y$ at $x = 6$?

**T12 (NAT, 2 marks).** For a ridge regression without intercept, $X^\top X = \begin{pmatrix}2&1\\1&2\end{pmatrix}$ and $X^\top y = (3,3)^\top$, with $\lambda = 1$. Find $w_1$ of the ridge solution $(X^\top X + \lambda I)^{-1}X^\top y$.

**T13 (NAT, 2 marks).** A dataset has 6 Yes and 4 No labels. Attribute $A$ takes three values: $a$ gives (3 Yes, 0 No), $b$ gives (2 Yes, 2 No) and $c$ gives (1 Yes, 2 No). Compute the information gain of $A$ in bits (to 3 decimals).

**T14 (NAT, 2 marks).** A multinomial naive Bayes classifier has vocabulary {good, bad, movie} and equal class priors. Word counts in the training data are Positive: good 4, bad 1, movie 3; and Negative: good 1, bad 4, movie 3. Likelihoods use add-one smoothing: $P(w\mid c) = (n_{w,c}+1)/(n_c + 3)$. For the document "good good bad movie", compute $P(\text{Positive}\mid \text{doc})$.

**T15 (NAT, 2 marks).** A network has a tanh hidden layer and a softmax output.
- Input: $x = (1,-1)$
- Hidden layer: $W_1 = \begin{pmatrix}1&1\\2&1\end{pmatrix}$ (rows are hidden units), $b_1 = 0$, with tanh activation
- Output layer: $W_2 = \begin{pmatrix}1&2\\-1&0\end{pmatrix}$ (rows are output classes), $b_2 = 0$, with softmax

Compute the predicted probability of class 1 (the first row of $W_2$).

**T16 (NAT, 2 marks).** Run k-means ($k=2$, Euclidean distance) on the points $(1,1), (1,2), (2,1), (5,4), (6,5), (4,5)$ with initial centroids $c_1 = (1,1)$ and $c_2 = (1,2)$. Ties go to $c_1$. Iterate to convergence. What is the final SSE?

**T17 (MSQ, 2 marks).** A hard-margin linear SVM is trained on Class $+1$: $(2,2), (3,3), (2,4)$ and Class $-1$: $(0,0), (1,0), (0,1)$. Which points are support vectors?
- (A) $(2,2)$
- (B) $(1,0)$
- (C) $(0,1)$
- (D) $(0,0)$

**T18 (NAT, 2 marks).** 1-D labelled data: $1{:}A,\ 2{:}A,\ 4{:}B,\ 5{:}A,\ 7{:}B,\ 8{:}B,\ 10{:}A$. A 1-NN classifier (absolute distance) is evaluated by leave-one-out CV. How many of the 7 points are misclassified?

**T19 (NAT, 2 marks).** PCA is performed on the points $(2,0), (0,2), (-2,0), (0,-2), (1,1), (-1,-1)$. What fraction of the total variance does the first principal component explain?

**T20 (MSQ, 2 marks).** Which statements are correct?
- (A) Naive Bayes and LDA are generative classifiers, and logistic regression is discriminative.
- (B) LDA with a shared covariance matrix yields linear decision boundaries.
- (C) Training a deep network with sigmoid activations throughout can suffer from vanishing gradients, because $\sigma'(z) \le 0.25$.
- (D) Backpropagation computes exact gradients only for networks with a single hidden layer.

---

### Sectional Test — Answer Key

| Q | Type | Marks | Answer |
|---|---|---|---|
| T1 | MCQ | 1 | (B) |
| T2 | NAT | 1 | 1.5 (1.49 to 1.51) |
| T3 | MCQ | 1 | (B) |
| T4 | NAT | 1 | 0.375 (0.37 to 0.38) |
| T5 | MCQ | 1 | (B) |
| T6 | NAT | 1 | 101770 (101770 to 101770) |
| T7 | MSQ | 1 | (A), (B), (C) |
| T8 | MCQ | 1 | (A) |
| T9 | NAT | 1 | 0.8125 (0.81 to 0.82) |
| T10 | MSQ | 1 | (A), (B), (C) |
| T11 | NAT | 2 | 5.8 (5.79 to 5.81) |
| T12 | NAT | 2 | 0.75 (0.74 to 0.76) |
| T13 | NAT | 2 | 0.295 (0.29 to 0.30) |
| T14 | NAT | 2 | 0.714 (0.71 to 0.72) |
| T15 | NAT | 2 | 0.821 (0.81 to 0.83) |
| T16 | NAT | 2 | 4 (3.99 to 4.01) |
| T17 | MSQ | 2 | (A), (B), (C) |
| T18 | NAT | 2 | 3 (3 to 3) |
| T19 | NAT | 2 | 0.6 (0.59 to 0.61) |
| T20 | MSQ | 2 | (A), (B), (C) |

### Sectional Test — Solutions

<details><summary>T1</summary>

**Answer:** (B)  
**Solution:** The larger model contains the smaller one (set the new coefficient to 0), so the minimum SSE cannot rise and $R^2$ cannot fall. $R^2$ stays the same if the new feature is a linear combination of the existing ones, so (A) is wrong.
</details>

<details><summary>T2</summary>

**Answer:** 1.5  
**Solution:** $H = \frac12(1) + \frac14(2) + \frac14(2) = 1.5$ bits.
</details>

<details><summary>T3</summary>

**Answer:** (B)  
**Solution:** Voting over more neighbours averages out local noise, so the boundary becomes smoother, with lower variance and higher bias.
</details>

<details><summary>T4</summary>

**Answer:** 0.375  
**Solution:** Precision $= TP/(TP+FP) = 15/40 = 0.375$. Accuracy is $0.70$ and recall is $0.75$, both distractors.
</details>

<details><summary>T5</summary>

**Answer:** (B)  
**Solution:** $\sigma(-z) = \dfrac{1}{1+e^{z}} = \dfrac{e^{-z}}{1+e^{-z}} = 1 - \sigma(z)$. The correct derivative is $\sigma' = \sigma(1-\sigma)$, so (D) is wrong.
</details>

<details><summary>T6</summary>

**Answer:** 101770  
**Solution:** $(784\cdot128 + 128) + (128\cdot10 + 10) = 100480 + 1290 = 101770$.
</details>

<details><summary>T7</summary>

**Answer:** (A), (B), (C)  
**Solution:** The linear, polynomial and Gaussian kernels are all PSD. $\lVert x-z\rVert$ is 0 on the diagonal and positive off it, so for two distinct points the Gram matrix $\begin{pmatrix}0&a\\a&0\end{pmatrix}$ has eigenvalue $-a$. It is not PSD.
</details>

<details><summary>T8</summary>

**Answer:** (A)  
**Solution:** Single linkage merges two clusters on the basis of their closest pair of points. A chain of close points can therefore link far-apart groups into one cluster.
</details>

<details><summary>T9</summary>

**Answer:** 0.8125  
**Solution:** $(9+4)/(9+4+2+1) = 13/16 = 0.8125$.
</details>

<details><summary>T10</summary>

**Answer:** (A), (B), (C)  
**Solution:** (A), (B) and (C) each make the model more flexible, which raises variance. (D) is wrong: more training data reduces variance.
</details>

<details><summary>T11</summary>

**Answer:** 5.8  
**Solution:** $\bar x = 3$ and $\bar y = 4$. $S_{xy} = (-2)(-2)+(-1)(0)+0+(1)(0)+(2)(1) = 6$ and $S_{xx} = 10$, so $\beta_1 = 0.6$ and $\beta_0 = 4 - 1.8 = 2.2$. Then $\hat y(6) = 2.2 + 3.6 = 5.8$.
</details>

<details><summary>T12</summary>

**Answer:** 0.75  
**Solution:** $(X^\top X + I) = \begin{pmatrix}3&1\\1&3\end{pmatrix}$, whose inverse is $\frac18\begin{pmatrix}3&-1\\-1&3\end{pmatrix}$. So $w = \frac18(9-3,\ -3+9) = (0.75, 0.75)$. The OLS solution would be $(1,1)$, so ridge shrinks it.
</details>

<details><summary>T13</summary>

**Answer:** 0.295  
**Solution:** $H(\text{parent}) = H(0.6, 0.4) = 0.9710$. The child entropies are $H(a) = 0$, $H(b) = 1$ and $H(c) = H(1/3, 2/3) = 0.9183$. Weighted child entropy $= 0.3(0) + 0.4(1) + 0.3(0.9183) = 0.6755$. $IG = 0.9710 - 0.6755 = 0.2955$.
</details>

<details><summary>T14</summary>

**Answer:** 0.714  
**Solution:** Each class has 8 words, so the smoothing denominator is $8 + 3 = 11$.
- Positive: $P(\text{good}) = 5/11$, $P(\text{bad}) = 2/11$, $P(\text{movie}) = 4/11$.
- Negative: $P(\text{good}) = 2/11$, $P(\text{bad}) = 5/11$, $P(\text{movie}) = 4/11$.

Likelihood ratio Positive : Negative $= \dfrac{5^2\cdot2\cdot4}{2^2\cdot5\cdot4} = \dfrac{200}{80} = 2.5$. With equal priors, $P(\text{Pos}\mid \text{doc}) = 2.5/3.5 = 5/7 \approx 0.714$.
</details>

<details><summary>T15</summary>

**Answer:** 0.821  
**Solution:** $W_1 x = (1-1,\ 2-1) = (0, 1)$, so $h = (\tanh 0, \tanh 1) = (0, 0.7616)$. Logits: $z = (0 + 2(0.7616),\ 0) = (1.5232, 0)$. Softmax for class 1: $e^{1.5232}/(e^{1.5232}+1) = \sigma(1.5232) \approx 0.821$.
</details>

<details><summary>T16</summary>

**Answer:** 4  
**Solution:**
- Iteration 1: $(1,1)$ and $(2,1)$ go to $c_1$; $(1,2), (5,4), (6,5), (4,5)$ go to $c_2$. For example, $(5,4)$ has squared distance 25 to $c_1$ and 20 to $c_2$. New centroids $c_1 = (1.5, 1)$ and $c_2 = (4,4)$.
- Iteration 2: $(1,2)$ moves to $c_1$ (squared distance 1.25 versus 13). New centroids $c_1 = (4/3, 4/3)$ and $c_2 = (5, 14/3)$.
- Iteration 3: the assignments are unchanged.

SSE $= (2/9 + 5/9 + 5/9) + (4/9 + 10/9 + 10/9) = 12/9 + 24/9 = 4$.
</details>

<details><summary>T17</summary>

**Answer:** (A), (B), (C)  
**Solution:** By symmetry the separator is $x_1 + x_2 = c$. The closest positive point is $(2,2)$ with sum 4, and the closest negatives are $(1,0)$ and $(0,1)$ with sum 1, so the max-margin separator is $x_1 + x_2 = 2.5$. Scaling to get $\pm1$ at the support vectors gives $w = (2/3, 2/3)$ and $b = -5/3$. Then $(2,2)$, $(1,0)$ and $(0,1)$ all satisfy $|w^\top x + b| = 1$. $(0,0)$ gives $-5/3$, and $(3,3)$ and $(2,4)$ give $7/3$, so none of these is a support vector. Verified with a linear SVC at $C = 10^6$.
</details>

<details><summary>T18</summary>

**Answer:** 3  
**Solution:** Each point's nearest neighbour (none of them are tied):
- $1 \to 2$ (A), correct
- $2 \to 1$ (A), correct
- $4 \to 5$ (A), wrong
- $5 \to 4$ (B), wrong
- $7 \to 8$ (B), correct
- $8 \to 7$ (B), correct
- $10 \to 8$ (B), wrong

That is 3 errors, so the LOO error rate is $3/7 \approx 0.43$.
</details>

<details><summary>T19</summary>

**Answer:** 0.6  
**Solution:** The mean is $(0,0)$. $\sum x^2 = 10$, $\sum y^2 = 10$ and $\sum xy = 1 + 1 = 2$, so the scatter matrix is $\begin{pmatrix}10&2\\2&10\end{pmatrix}$ with eigenvalues $12$ and $8$. Fraction $= 12/20 = 0.6$. PC1 is along $(1,1)/\sqrt2$.
</details>

<details><summary>T20</summary>

**Answer:** (A), (B), (C)  
**Solution:** (A) Naive Bayes and LDA model $p(x\mid y)p(y)$, while logistic regression models $p(y\mid x)$ directly. (B) With a shared covariance, the quadratic terms cancel. (C) Each sigmoid layer multiplies the gradient by at most 0.25. (D) is false: backpropagation is just the chain rule and gives exact gradients for any depth of differentiable network.
</details>
