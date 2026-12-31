# GATE DA Practice Set 05: Programming in Python, Data Structures and Algorithms

**Covers:** D19 (Python, stacks and queues), D20 (linked lists, trees, heaps, hashing), D21 (asymptotics, recurrences, searching and sorting), D22 (graph theory, BFS/DFS, topological sort, shortest paths), plus a **Sectional Test** (20 questions, 60 minutes).

## How to use

1. Do each day's 8 questions in one timed sitting. Aim for about 1.5 min per 1-mark question and 3 min per 2-mark question.
2. Write your answer down before you open the `Answer` block. For output-prediction questions, trace the code by hand first. Run it only to check your answer.
3. Take the Sectional Test in one 60-minute block with no breaks. Check your answers against the **Answer Key** at the end, then read the solutions to the questions you got wrong.
4. Scoring is GATE-style. MCQ wrong answers lose 1/3 of the marks (1-mark) or 2/3 (2-mark). MSQ and NAT have no negative marking, and an MSQ earns credit only if you pick exactly the correct set of options.

**Legend**

- **MCQ**: Multiple Choice Question. Exactly one option is correct.
- **MSQ**: Multiple Select Question. One or more options are correct.
- **NAT**: Numerical Answer Type. Enter a number (integer, or decimal to the stated precision).
- **[1M] / [2M]**: marks for the question.

Unless a question says otherwise, all Python code is Python 3 and runs exactly as shown.

---

## D19 — Programming in Python; Stacks and Queues

### Q1. [MCQ, 1M]

What is the output of the following program?

```python
def add(x, acc=[]):
    acc.append(x)
    return acc

a = add(1)
b = add(2)
c = add(3, [])
print(a, b, c, a is b)
```

- (A) `[1] [2] [3] False`
- (B) `[1, 2] [1, 2] [3] True`
- (C) `[1] [1, 2] [3] False`
- (D) `[1, 2] [1, 2] [1, 2, 3] True`

<details><summary>Answer</summary>

**Answer:** (B)  
**Solution:** A default argument is evaluated only once, when `def` runs. `add(1)` and `add(2)` both append to the same default list, so `a` and `b` refer to the same object `[1, 2]` and `a is b` is `True`. `add(3, [])` is given its own fresh list, so it returns `[3]`.
</details>

### Q2. [MCQ, 1M]

What is the output?

```python
s = "DATASCIENCE"
print(s[-3::-2], s[2:8:3], s[:-8:-3])
```

- (A) `NISTD TC EES`
- (B) `NCSTA TC ECE`
- (C) `NISTD TCE EES`
- (D) `ECIAD TS EES`

<details><summary>Answer</summary>

**Answer:** (A)  
**Solution:** The indices are D0 A1 T2 A3 S4 C5 I6 E7 N8 C9 E10, so the length is 11.
- `s[-3::-2]` starts at index 8 and steps back by 2: indices 8, 6, 4, 2, 0 give `NISTD`.
- `s[2:8:3]` takes indices 2 and 5: `TC`.
- `s[:-8:-3]` starts at the end (index 10) and stops before index -8 = 3, stepping by -3: indices 10, 7, 4 give `EES`.
</details>

### Q3. [NAT, 1M]

What value is printed?

```python
a = [1, 2, 3]
b = a
b += [4]
c = a[:]
c.append(5)
a = a + [6]
print(len(a) + len(b) + len(c))
```

<details><summary>Answer</summary>

**Answer:** 14  
**Solution:** `b += [4]` extends the shared list in place, so `a` and `b` are both `[1,2,3,4]`. `c = a[:]` makes a copy, and after the append `c = [1,2,3,4,5]`. `a = a + [6]` builds a new list `[1,2,3,4,6]` and rebinds `a` to it, while `b` keeps the old list of length 4. Total = 5 + 4 + 5 = 14.
</details>

### Q4. [MCQ, 2M]

What is the output?

```python
x = 5
def outer():
    x = 1
    def inner():
        nonlocal x
        x += 2
        return x
    return inner

f = outer()
g = outer()
print(f(), f(), g(), x)
fs = [lambda: i * i for i in range(3)]
print([h() for h in fs])
```

- (A) `3 5 7 5` and `[0, 1, 4]`
- (B) `3 3 3 5` and `[4, 4, 4]`
- (C) `3 5 3 5` and `[4, 4, 4]`
- (D) `3 5 3 9` and `[0, 1, 4]`

<details><summary>Answer</summary>

**Answer:** (C)  
**Solution:** Each call to `outer()` creates a new enclosing `x = 1`. The closure `f` keeps its own cell, so its calls return 3 and then 5. `g` has a separate cell and returns 3. The global `x` is never changed and stays 5. The lambdas use late binding: they look `i` up when they are called, and by then the loop has finished with `i = 2`, so every lambda returns 4.
</details>

### Q5. [MSQ, 2M]

Consider the program below.

```python
class Counter:
    count = 0
    def __init__(self):
        Counter.count += 1
        self.id = Counter.count
    def bump(self):
        self.count += 10
        return self.count

a = Counter()
b = Counter()
x = a.bump()
c = Counter()
print(x, a.count, b.count, c.count, Counter.count, c.id)
```

Which of the following are TRUE about the printed values?

- (A) `x` is 12
- (B) `b.count` is 2
- (C) `a.count` equals `Counter.count`
- (D) `c.id` is 3

<details><summary>Answer</summary>

**Answer:** (A), (D)  
**Solution:** After `a` and `b` are created, `Counter.count = 2`. Inside `bump`, `self.count += 10` reads the class attribute (2) and then creates an instance attribute `a.count = 12`, so `x = 12`. Creating `c` sets `Counter.count = 3` and `c.id = 3`. `b.count` and `c.count` have no instance attribute, so they read the class value 3, while `a.count` stays 12. The output is `12 12 3 3 3 3`, so (B) and (C) are false.
</details>

### Q6. [NAT, 2M]

The program prints two integers `r` and `calls`. Enter the value of `r + calls`.

```python
calls = 0
def f(n):
    global calls
    calls += 1
    if n <= 1:
        return n
    return f(n - 1) + 2 * f(n - 2)

r = f(5)
print(r, calls)
```

<details><summary>Answer</summary>

**Answer:** 26  
**Solution:** The values are f(0)=0, f(1)=1, f(2)=1, f(3)=1+2·1=3, f(4)=3+2·1=5, f(5)=5+2·3=11.
The number of calls satisfies C(n) = 1 + C(n−1) + C(n−2) with C(0)=C(1)=1. That gives C(2)=3, C(3)=5, C(4)=9, C(5)=15.
The program prints `11 15`, so the answer is 11 + 15 = 26.
</details>

### Q7. [MCQ, 2M]

Use the standard stack-based algorithm to convert the infix expression below to postfix. `^` has the highest precedence and is **right-associative**. `*` and `/` come next and are left-associative. `+` and `-` have the lowest precedence and are left-associative.

`a + b * c ^ d ^ e / ( f - g ) * h`

- (A) `a b c d ^ e ^ * f g - / h * +`
- (B) `a b c d e ^ ^ * f g - / h * +`
- (C) `a b c d e ^ ^ * f g - h * / +`
- (D) `a b c d e ^ ^ f g - / * h * +`

<details><summary>Answer</summary>

**Answer:** (B)  
**Solution:** Because `^` is right-associative, `c ^ d ^ e` becomes `c d e ^ ^`. The product `b * (c^d^e)` is then divided by `(f-g)`, and that result is multiplied by `h`. All of this is evaluated left to right and then added to `a`: `a  [ ((b·X)/(f−g))·h ]  +`, which is `a b c d e ^ ^ * f g - / h * +`. Option (A) treats `^` as left-associative. (The operator stack reaches a maximum of 4 entries, `+ * ^ ^`.)
</details>

### Q8. [NAT, 2M]

A circular queue is stored in an array `Q[0..6]` (size 7) with indices `front` and `rear`, both initially 0.
- `enqueue(x)`: if `(rear+1) % 7 == front`, report overflow. Otherwise set `rear = (rear+1) % 7` and then `Q[rear] = x`.
- `dequeue()`: set `front = (front+1) % 7` and return `Q[front]` (the queue is empty when `front == rear`).

The following operations are performed in order: enqueue 10, 20, 30, 40, 50; dequeue three times; enqueue 60, 70, 80, 90; enqueue 100.

At what array index is 90 stored?

<details><summary>Answer</summary>

**Answer:** 2  
**Solution:** The values 10 to 50 go into indices 1 to 5, so rear = 5. Three dequeues set front = 3. Then 60 goes to index 6, 70 to index 0 (wrap-around), 80 to index 1 and 90 to index 2, leaving rear = 2. Now (rear+1) % 7 = 3 = front, so the queue is full with 6 elements (one slot is always kept empty). Enqueuing 100 reports overflow. 90 is at index **2**.
</details>

---

## D20 — Linked Lists, Trees, Heaps, Hash Tables

### Q1. [NAT, 1M]

A binary tree has 40 nodes with exactly two children and 25 nodes with exactly one child. How many nodes does the tree have in total?

<details><summary>Answer</summary>

**Answer:** 106  
**Solution:** In any binary tree, n₀ = n₂ + 1, so there are 41 leaves. Total = n₀ + n₁ + n₂ = 41 + 25 + 40 = 106.
</details>

### Q2. [MCQ, 1M]

What is the output?

```python
class Node:
    def __init__(self, v, nxt=None):
        self.v, self.nxt = v, nxt

def build(xs):
    head = None
    for x in reversed(xs):
        head = Node(x, head)
    return head

def mystery(head):
    if head is None or head.nxt is None:
        return head
    rest = mystery(head.nxt.nxt)
    second = head.nxt
    second.nxt = head
    head.nxt = rest
    return second

h = mystery(build([1, 2, 3, 4, 5, 6, 7]))
out = []
while h:
    out.append(h.v)
    h = h.nxt
print(out)
```

- (A) `[7, 6, 5, 4, 3, 2, 1]`
- (B) `[2, 1, 4, 3, 6, 5]`
- (C) `[2, 1, 4, 3, 6, 5, 7]`
- (D) `[1, 3, 2, 5, 4, 7, 6]`

<details><summary>Answer</summary>

**Answer:** (C)  
**Solution:** `mystery` swaps adjacent nodes pairwise. It recursively processes the list starting at the third node, then links second → first → rest. The odd node at the end (7) is returned unchanged by the base case, so the result is `[2, 1, 4, 3, 6, 5, 7]`.
</details>

### Q3. [MCQ, 2M]

A binary tree has
- Preorder: `A B D H E C F I G`
- Inorder: `H D B E A F I C G`

What is its postorder traversal?

- (A) `H D E B I F G C A`
- (B) `H D E B F I G C A`
- (C) `D H E B I F G C A`
- (D) `H E D B I F C G A`

<details><summary>Answer</summary>

**Answer:** (A)  
**Solution:** The root is A, with left inorder `H D B E` and right inorder `F I C G`. In the left part, the preorder `B D H E` makes B the root, with left subtree `H D` (D is the root and H its left child) and right child E. In the right part, the preorder `C F I G` makes C the root, with left subtree `F I` (F is the root and I its right child) and right child G. Postorder: H D E B · I F G C · A.
</details>

### Q4. [NAT, 2M]

The keys `45, 22, 67, 12, 30, 55, 80, 27, 35, 60, 25, 28, 62` are inserted in this order into an initially empty binary search tree. Let h be the height of the tree (a single node has height 0) and L the number of leaves. Find h + L.

<details><summary>Answer</summary>

**Answer:** 10  
**Solution:** The tree is 45 → {22, 67}; 22 → {12, 30}; 30 → {27, 35}; 27 → {25, 28}; 67 → {55, 80}; 55 → right 60; 60 → right 62.
The longest paths are 45-22-30-27-25 and 45-67-55-60-62, so h = 4.
The leaves are 12, 25, 28, 35, 62 and 80, so L = 6.
h + L = 10.
</details>

### Q5. [MCQ, 2M]

The keys `10, 20, 15, 30, 40, 25, 5` are inserted one at a time into an initially empty binary **max-heap**, which is stored as an array (root at index 0). One `delete-max` operation is then performed. What is the final array?

- (A) `[30, 25, 20, 10, 5, 15]`
- (B) `[30, 20, 25, 10, 5, 15]`
- (C) `[30, 20, 25, 5, 10, 15]`
- (D) `[25, 20, 15, 10, 5, 30]`

<details><summary>Answer</summary>

**Answer:** (B)  
**Solution:** The inserts with sift-up go as follows: [10] → [20,10] → [20,10,15] → 30 rises to give [30,20,15,10] → 40 rises past 20 and 30 to give [40,30,15,10,20] → 25 rises past 15 to give [40,30,25,10,20,15] → 5 stays put, giving [40,30,25,10,20,15,5].
Delete-max moves the last element 5 to the root. Sift-down then swaps it with 30 (the larger child), and next with 20 (the larger of 10 and 20), which gives `[30, 20, 25, 10, 5, 15]`.
</details>

### Q6. [NAT, 2M]

The keys `43, 23, 12, 54, 34, 65, 1, 76` are inserted in this order into an initially empty hash table of size 11 using h(k) = k mod 11 and **linear probing**. Count each slot examined (including the slot where the key is finally placed) as one probe. What is the total number of probes over all 8 insertions?

<details><summary>Answer</summary>

**Answer:** 28  
**Solution:** The home slots are 43→10, 23→1, 12→1, 54→10, 34→1, 65→10, 1→1, 76→10.
- 43: slot 10 (1 probe). 23: slot 1 (1 probe).
- 12: slots 1, 2, placed at 2 (2 probes).
- 54: slots 10, 0, placed at 0 (2 probes).
- 34: slots 1, 2, 3, placed at 3 (3 probes).
- 65: slots 10, 0, 1, 2, 3, 4, placed at 4 (6 probes).
- 1: slots 1 to 5, placed at 5 (5 probes).
- 76: slots 10, 0 to 6, placed at 6 (8 probes).

Total = 1+1+2+2+3+6+5+8 = **28**. This is a clear case of primary clustering.
</details>

### Q7. [MCQ, 2M]

A hash table of size 13 uses **quadratic probing**: h(k, i) = (k mod 13 + i²) mod 13 for i = 0, 1, 2, … The keys `18, 6, 31, 44, 9, 57` are inserted in this order into an empty table. In which slots do 31, 44, 9 and 57 end up?

- (A) 7, 8, 9, 10
- (B) 9, 1, 10, 8
- (C) 9, 1, 10, 4
- (D) 6, 9, 10, 1

<details><summary>Answer</summary>

**Answer:** (B)  
**Solution:** 18 goes to its home slot 5 and 6 goes to slot 6.
- 31 (home 5): slot 5 is taken, 5+1=6 is taken, so it goes to 5+4=**9**.
- 44 (home 5): slots 5, 6 and 9 are taken, so it goes to (5+9) mod 13=**1**.
- 9 (home 9): slot 9 is taken, so it goes to 9+1=**10**.
- 57 (home 5): slots 5, 6, 9 and 1 are taken, so it goes to (5+16) mod 13=**8**.

Option (A) is what linear probing would produce.
</details>

### Q8. [MSQ, 2M]

Which of the following statements about hash tables are TRUE?

- (A) With separate chaining, the load factor α = n/m can be greater than 1.
- (B) Quadratic probing eliminates secondary clustering.
- (C) With open addressing, simply emptying a deleted slot can cause later searches to fail, so a "deleted" (tombstone) marker is used instead.
- (D) Under the uniform hashing assumption with open addressing and α = 0.75, the expected number of probes in an unsuccessful search is at most 4.

<details><summary>Answer</summary>

**Answer:** (A), (C), (D)  
**Solution:**
- (A) True. Chains can grow without limit.
- (B) False. Quadratic probing removes *primary* clustering, but keys with the same home slot still follow the same probe sequence, which is secondary clustering. Double hashing removes that.
- (C) True. An emptied slot would break the probe chain of keys inserted after it.
- (D) True. The bound is 1/(1−α) = 1/0.25 = 4.
</details>

---

## D21 — Asymptotic Analysis, Recurrences, Searching and Sorting

### Q1. [MCQ, 1M]

Consider f₁(n) = (log n)¹⁰⁰, f₂(n) = n^0.01, f₃(n) = 2^√(log n), f₄(n) = n / log n. Which is the correct increasing order of asymptotic growth?

- (A) f₃ < f₁ < f₂ < f₄
- (B) f₁ < f₃ < f₂ < f₄
- (C) f₁ < f₂ < f₃ < f₄
- (D) f₃ < f₂ < f₁ < f₄

<details><summary>Answer</summary>

**Answer:** (B)  
**Solution:** Compare the logarithms: log f₁ = 100 log log n, log f₃ = √(log n), log f₂ = 0.01 log n, and log f₄ = log n − log log n. For large n, log log n ≪ √(log n) ≪ 0.01 log n ≪ log n − log log n. So f₁ < f₃ < f₂ < f₄.
</details>

### Q2. [MCQ, 1M]

What is the output?

```python
def bsearch(a, key):
    lo, hi = 0, len(a) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        print(a[mid], end=" ")
        if a[mid] == key:
            return mid
        elif a[mid] < key:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1

a = [3, 8, 11, 15, 19, 24, 31, 37, 42, 50, 56, 63]
print(bsearch(a, 40))
```

- (A) `24 42 31 37 -1`
- (B) `24 50 37 42 -1`
- (C) `31 42 37 -1`
- (D) `24 42 37 -1`

<details><summary>Answer</summary>

**Answer:** (A)  
**Solution:**
- lo=0, hi=11: mid=5 (24 < 40), so lo=6.
- lo=6, hi=11: mid=8 (42 > 40), so hi=7.
- lo=6, hi=7: mid=6 (31 < 40), so lo=7.
- mid=7 (37 < 40), so lo=8 > hi and the loop stops. The function returns −1.

The printed values are `24 42 31 37` followed by `-1`.
</details>

### Q3. [NAT, 1M]

Insertion sort (which swaps adjacent elements) is run on `[7, 3, 9, 1, 6, 2]`. How many swaps does it perform?

<details><summary>Answer</summary>

**Answer:** 10  
**Solution:** Each adjacent swap removes exactly one inversion, so the number of swaps equals the number of inversions. Count, for each element, how many later elements are smaller: 7: 4 (3,1,6,2); 3: 2 (1,2); 9: 3 (1,6,2); 1: 0; 6: 1 (2). Total = 4+2+3+0+1 = 10.
</details>

### Q4. [MSQ, 2M]

Which of the following recurrences have solution T(n) = Θ(n²)? Assume T(1) = 1.

- (A) T(n) = 4T(n/2) + n
- (B) T(n) = 2T(n/2) + n²
- (C) T(n) = 4T(n/2) + n²
- (D) T(n) = T(n−1) + n

<details><summary>Answer</summary>

**Answer:** (A), (B), (D)  
**Solution:**
- (A) n^(log₂4) = n² dominates f(n) = n, so this is master theorem case 1: Θ(n²).
- (B) n^(log₂2) = n and f(n) = n² is polynomially larger, with the regularity condition 2(n/2)² = n²/2 ≤ cn² satisfied. This is case 3: Θ(n²).
- (C) f(n) = n² = Θ(n^(log₂4)), which is case 2: Θ(n² log n), so it is not Θ(n²).
- (D) Unrolling gives n + (n−1) + … + 1 = Θ(n²).
</details>

### Q5. [NAT, 2M]

What value is printed?

```python
n = 16
count = 0
for i in range(1, n + 1):
    j = i
    while j <= n:
        count += 1
        j += i
print(count)
```

<details><summary>Answer</summary>

**Answer:** 50  
**Solution:** For each i, the inner loop runs ⌊n/i⌋ times. Σ_{i=1}^{16} ⌊16/i⌋ = 16+8+5+4+3+2+2+2+1·8 (for i = 9 to 16) = 42 + 8 = 50. In general this sum is Θ(n log n), the harmonic sum.
</details>

### Q6. [MCQ, 2M]

The **Lomuto** partition scheme uses the last element as the pivot. It keeps an index i (starting at lo−1), and for each j from lo to hi−1 with `a[j] <= pivot` it increments i and swaps a[i] with a[j]. At the end it swaps a[i+1] with the pivot. What is the array after one partition of `[7, 2, 9, 4, 1, 8, 3, 6]`, and what is the pivot's final index (0-based)?

- (A) `[2, 4, 1, 3, 6, 8, 7, 9]`, index 4
- (B) `[2, 4, 1, 3, 6, 7, 9, 8]`, index 4
- (C) `[3, 2, 1, 4, 6, 8, 9, 7]`, index 4
- (D) `[2, 4, 1, 3, 6, 9, 8, 7]`, index 4

<details><summary>Answer</summary>

**Answer:** (A)  
**Solution:** The pivot is 6. Trace with i starting at −1:
- j=0 (7): no swap. j=1 (2 ≤ 6): i=0, swap → `[2,7,9,4,1,8,3,6]`.
- j=2 (9): no swap. j=3 (4): i=1, swap → `[2,4,9,7,1,8,3,6]`.
- j=4 (1): i=2, swap → `[2,4,1,7,9,8,3,6]`. j=5 (8): no swap.
- j=6 (3): i=3, swap → `[2,4,1,3,9,8,7,6]`.
- Finally swap a[4] with the pivot → `[2,4,1,3,6,8,7,9]`. The pivot ends at index 4.
</details>

### Q7. [MSQ, 2M]

Which of the following statements are TRUE?

- (A) Insertion sort is stable and performs Θ(n) comparisons on an already sorted array.
- (B) Selection sort performs O(n) swaps in the worst case.
- (C) Quicksort that always picks the first element as the pivot runs in Θ(n log n) time on an already sorted array.
- (D) Heap sort is a stable sorting algorithm.

<details><summary>Answer</summary>

**Answer:** (A), (B)  
**Solution:**
- (A) True. Each new element needs one comparison on sorted input, and equal elements are never moved past each other.
- (B) True. It does at most one swap per pass, so at most n−1 swaps.
- (C) False. Every partition is maximally unbalanced, which gives Θ(n²).
- (D) False. The heap operations can reorder equal keys.
</details>

### Q8. [NAT, 2M]

Top-down merge sort splits a subarray of length k into its first ⌊k/2⌋ elements and the remaining elements. Merging repeatedly compares the front elements of the two runs (one comparison each time) until one run is empty, and then copies the rest without comparisons. How many comparisons in total does it make on `[5, 2, 8, 1, 9, 3, 7, 4]`?

<details><summary>Answer</summary>

**Answer:** 17  
**Solution:**
- Level 1 (pairs): [5|2], [8|1], [9|3] and [7|4] each take 1 comparison, for a total of 4.
- Level 2: merging [2,5] and [1,8] gives 1, 2, 5 and then 8 is copied, so 3 comparisons. Merging [3,9] and [4,7] gives 3, 4, 7 and then 9 is copied, so 3 comparisons. Total 6.
- Level 3: merging [1,2,5,8] and [3,4,7,9] outputs 1, 2, 3, 4, 5, 7, 8 using 7 comparisons, and then 9 is copied. Total 7.

Overall: 4 + 6 + 7 = 17.
</details>

---

## D22 — Graph Theory, BFS, DFS, Topological Sort, Shortest Paths

### Q1. [NAT, 1M]

A simple undirected graph has 15 edges. Three of its vertices have degree 4 and every other vertex has degree 3. How many vertices does it have?

<details><summary>Answer</summary>

**Answer:** 9  
**Solution:** By the handshake lemma, the degree sum is 2·15 = 30 = 3·4 + 3k, so k = 6. That gives 3 + 6 = 9 vertices.
</details>

### Q2. [MCQ, 1M]

An undirected graph on vertices 1 to 8 has the edges
1–2, 1–3, 2–4, 2–5, 3–5, 3–6, 4–7, 5–7, 6–8, 7–8.
BFS starts at vertex 4, and neighbours are always visited in increasing order. What is the BFS visiting order?

- (A) 4 2 1 3 5 7 8 6
- (B) 4 2 7 1 5 8 3 6
- (C) 4 2 7 1 5 8 6 3
- (D) 4 7 2 8 5 1 6 3

<details><summary>Answer</summary>

**Answer:** (B)  
**Solution:** Level 0 is {4}. Level 1 is the neighbours of 4, which are 2 and 7. Expanding 2 adds 1 and 5. Expanding 7 adds 8 (5 has already been seen). Expanding 1 adds 3. Expanding 8 adds 6. The order is 4 2 7 1 5 8 3 6, and BFS distances are 4:0; 2,7:1; 1,5,8:2; 3,6:3. Option (A) is the DFS order.
</details>

### Q3. [MSQ, 2M]

A directed graph has the adjacency lists (each processed in the order given):
A: B, C; B: D; C: B, E; D: A, F; E: F; F: G; G: E.
DFS starts at A, and every vertex is reachable from A. Which statements are TRUE?

- (A) The DFS preorder (discovery order) is A B D F G E C.
- (B) Edge C→E is a cross edge.
- (C) Edge C→B is a forward edge.
- (D) The DFS finds exactly 2 back edges.

<details><summary>Answer</summary>

**Answer:** (A), (B), (D)  
**Solution:** The DFS goes A → B → D. The edge D→A goes to A, which is still on the stack, so it is a **back** edge. Then D → F → G → E, and E→F is a **back** edge because F is on the stack. The search backtracks all the way to A and then visits C. At that point B and E are already finished and were discovered before C, so C→B and C→E are **cross** edges. The preorder is A B D F G E C. There are exactly 2 back edges (D→A and E→F), so (C) is false.
</details>

### Q4. [NAT, 2M]

How many distinct topological orderings does the following DAG have?
Vertices: a, b, c, d, e, f. Edges: a→b, a→c, b→d, c→d, c→e, e→f.

<details><summary>Answer</summary>

**Answer:** 9  
**Solution:** a must come first. The remaining constraints are b<d, c<d, c<e<f. Split on which vertex comes second:
- **b second:** then c is the only source and must come third. The vertices d, e and f remain with e<f and d free. d can go in any of 3 positions relative to the sequence e f, giving 3 orders.
- **c second:** the vertices b, d, e and f remain with b<d and e<f, with no constraints between the two pairs. Interleaving the two chains gives C(4,2) = 6 orders.

Total = 3 + 6 = **9**. Checked by brute force over all 720 permutations.
</details>

### Q5. [MCQ, 2M]

Dijkstra's algorithm is run from S on the directed graph with edges (weight in brackets):
S→A(4), S→B(1), B→A(2), B→C(5), B→E(10), A→C(1), A→D(5), C→D(3), C→E(6), D→E(1).
In what order are the vertices finalized (extracted from the priority queue), and what is d(E)?

- (A) S, B, A, C, D, E; d(E) = 8
- (B) S, B, A, C, E, D; d(E) = 10
- (C) S, B, C, A, D, E; d(E) = 8
- (D) S, A, B, C, D, E; d(E) = 9

<details><summary>Answer</summary>

**Answer:** (A)  
**Solution:**
- Extract S(0): d(A)=4, d(B)=1.
- Extract B(1): d(A)=3, d(C)=6, d(E)=11.
- Extract A(3): d(C)=4, d(D)=8.
- Extract C(4): d(D)=7, d(E)=10.
- Extract D(7): d(E)=8.
- Extract E(8).

The shortest path to E is S→B→A→C→D→E, with cost 1+2+1+3+1 = 8.
</details>

### Q6. [NAT, 2M]

Run Bellman-Ford from S on the directed graph with edges
S→A(5), S→B(2), A→C(−4), B→A(1), B→C(6), C→D(3), D→B(1).
The graph has no negative cycle. Find d(S) + d(A) + d(B) + d(C) + d(D), the sum of the shortest distances.

<details><summary>Answer</summary>

**Answer:** 6  
**Solution:** d(S)=0 and d(B)=2. d(A)=min(5, 2+1)=3. d(C)=min(3−4, 2+6)=−1. d(D)=−1+3=2. The edge D→B gives 2+1=3, which does not improve d(B)=2. The only cycle, B→A→C→D→B, has weight 1−4+3+1 = 1 > 0. Sum = 0+3+2−1+2 = 6.
</details>

### Q7. [MSQ, 2M]

Which statements about simple undirected graphs are TRUE?

- (A) Every graph has an even number of vertices of odd degree.
- (B) A connected graph with n vertices and n edges contains exactly one cycle.
- (C) A graph is bipartite if and only if it contains no cycle of odd length.
- (D) A graph in which every vertex has even degree must be connected.

<details><summary>Answer</summary>

**Answer:** (A), (B), (C)  
**Solution:**
- (A) True. The degree sum 2|E| is even.
- (B) True. A spanning tree uses n−1 edges, and adding one more edge creates exactly one cycle.
- (C) True. This is König's characterization.
- (D) False. Two disjoint triangles form a counterexample.
</details>

### Q8. [NAT, 2M]

An unweighted undirected graph has the edges
s–a, s–b, s–c, a–d, b–d, b–e, c–e, a–e, d–t, e–t.
How many distinct shortest paths are there from s to t?

<details><summary>Answer</summary>

**Answer:** 5  
**Solution:** Run BFS and count paths per level. dist(a)=dist(b)=dist(c)=1, with 1 path each. d is at distance 2 with predecessors a and b, giving 2 paths. e is at distance 2 with predecessors a, b and c, giving 3 paths. t is at distance 3 with predecessors d and e, giving 2 + 3 = **5** paths.
</details>

---

## Sectional Test — Python, Data Structures and Algorithms

**20 questions · 60 minutes · 30 marks** (Q1 to Q10 carry 1 mark each, Q11 to Q20 carry 2 marks each). Answers are not shown next to the questions. The solutions come after the test, and the answer key is at the very end.

### S1. [MCQ, 1M]

What is the output?

```python
t = (1, [2, 3])
t[1].append(4)
try:
    t[1] += [5]
except TypeError:
    print("error", end=" ")
print(t)
```

- (A) `(1, [2, 3, 4])`
- (B) `error (1, [2, 3, 4])`
- (C) `error (1, [2, 3, 4, 5])`
- (D) `(1, [2, 3, 4, 5])`

### S2. [NAT, 1M]

What value is printed?

```python
words = ["data", "science", "gate", "ai", "dsa", "graph"]
d = {w[0]: len(w) for w in words}
s = {len(w) % 3 for w in words}
print(sum(d.values()) + len(s))
```

### S3. [NAT, 1M]

What value is printed?

```python
def gen(n):
    for i in range(n):
        if i % 2:
            yield i * i
        else:
            yield -i

g = gen(6)
next(g)
next(g)
print(sum(g))
```

### S4. [MCQ, 1M]

The integers 1, 2, 3, 4, 5 are pushed onto a stack in this order, and pops may happen at any time between pushes. Which of the following pop sequences is **impossible**?

- (A) 3 2 5 4 1
- (B) 2 4 3 5 1
- (C) 4 2 3 1 5
- (D) 1 3 5 4 2

### S5. [NAT, 1M]

A binary max-heap holds 31 distinct keys in an array. In how many different array positions could the smallest key be?

### S6. [MCQ, 1M]

The recurrence T(n) = 2T(√n) + log n, with T(2) = 1, solves to

- (A) Θ(log n)
- (B) Θ(log n · log log n)
- (C) Θ(log² n)
- (D) Θ(√n · log n)

### S7. [NAT, 1M]

How many structurally distinct binary search trees can be built from the 5 distinct keys {1, 2, 3, 4, 5}?

### S8. [NAT, 1M]

How many key comparisons does insertion sort make on an array of 10 distinct elements sorted in **decreasing** order, when the goal is increasing order?

### S9. [NAT, 1M]

A tree has 4 vertices of degree 3 and 3 vertices of degree 2, and every other vertex is a leaf (degree 1). How many leaves does it have?

### S10. [MCQ, 1M]

What is the time complexity of BFS on a graph with V vertices and E edges stored as an **adjacency matrix**?

- (A) Θ(V + E)
- (B) Θ(V²)
- (C) Θ(E log V)
- (D) Θ(V · E)

### S11. [MCQ, 2M]

What is the output?

```python
class A:
    def __init__(self):
        self.v = 1
    def show(self):
        return "A" + str(self.v)
    def run(self):
        return self.show()

class B(A):
    def __init__(self):
        super().__init__()
        self.v += 1
    def show(self):
        return "B" + str(self.v) + super().show()

objs = [A(), B()]
print([o.run() for o in objs])
```

- (A) `['A1', 'A2']`
- (B) `['A1', 'B2A1']`
- (C) `['A1', 'B2A2']`
- (D) `['A1', 'B1A1']`

### S12. [NAT, 2M]

Evaluate the postfix expression `4 2 3 ^ * 6 2 / - 5 +` with a stack (`^` is exponentiation). The operator pops the right operand first.

### S13. [MCQ, 2M]

The keys `50, 30, 70, 20, 40, 60, 80, 35, 45, 65` are inserted into an empty BST. Then 50 is deleted, and the node is replaced by its **inorder successor**. What is the preorder traversal of the resulting tree?

- (A) 45 30 20 40 35 70 60 65 80
- (B) 60 30 20 40 35 45 70 65 80
- (C) 60 30 20 40 35 45 70 80 65
- (D) 65 30 20 40 35 45 70 60 80

### S14. [NAT, 2M]

10 keys are hashed independently and uniformly at random into a chained hash table with 10 slots. What is the expected number of empty slots? (Round to 2 decimal places.)

### S15. [NAT, 2M]

Let T(1) = 1 and T(n) = 3T(n/3) + n for n a power of 3. Find T(81).

### S16. [NAT, 2M]

Quicksort always picks the **first** element as the pivot and partitions a subarray of size k using exactly k − 1 comparisons. How many comparisons does it make in total to sort the already sorted array [1, 2, …, 10]?

### S17. [MSQ, 2M]

Start from A = `[6, 4, 9, 2, 7, 1, 5]` (0-indexed) for each algorithm separately.
- A bubble-sort pass is one left-to-right sweep that swaps adjacent out-of-order pairs over the unsorted part.
- Selection-sort pass i puts the minimum of A[i..] at position i.
- Insertion-sort pass i inserts A[i] into the sorted prefix A[0..i−1] (passes start at i = 1).

Which statements are TRUE?

- (A) After 2 bubble-sort passes, A is `[4, 2, 6, 1, 5, 7, 9]`.
- (B) After 2 selection-sort passes, A is `[1, 2, 9, 4, 7, 6, 5]`.
- (C) After 2 insertion-sort passes, the first three elements are `2, 4, 6`.
- (D) After 2 bubble-sort passes, the element 1 is at index 2.

### S18. [MCQ, 2M]

Kahn's algorithm is run on the DAG with vertices 1 to 7 and edges
5→1, 5→2, 3→2, 2→4, 1→4, 6→3, 6→7, 7→4.
Whenever several vertices have in-degree 0, it always removes the one with the **smallest** label. What topological order does it output?

- (A) 3 5 1 2 6 7 4
- (B) 5 1 6 3 2 7 4
- (C) 5 6 1 3 2 7 4
- (D) 5 1 6 3 7 2 4

### S19. [NAT, 2M]

Find the shortest-path distance from s to t in the DAG with edges
s→a(3), s→b(6), a→b(−2), a→c(4), b→c(1), b→d(5), c→d(−3), c→t(7), d→t(2).

### S20. [MSQ, 2M]

Consider the program below.

```python
import copy
a = [[1, 2], [3, 4]]
b = a
c = a[:]
d = copy.deepcopy(a)
a[0].append(9)
a.append([5])
print(len(b), len(c), c[0], d[0], b is a, c[1] is a[1])
```

Which of the following are TRUE about the printed values?

- (A) `len(b)` is 3
- (B) `len(c)` is 3
- (C) `c[0]` is `[1, 2, 9]`
- (D) `d[0]` is `[1, 2, 9]`

---

### Sectional Test — Solutions

<details><summary>S1</summary>

**Answer:** (C)  
**Solution:** `t[1].append(4)` mutates the list inside the tuple, which is allowed. `t[1] += [5]` runs in two steps. First `list.__iadd__` extends the list in place, so it becomes `[2,3,4,5]`. Then the assignment `t[1] = ...` fails because tuples are immutable, which raises `TypeError`. So `error` is printed, followed by `(1, [2, 3, 4, 5])`.
</details>

<details><summary>S2</summary>

**Answer:** 20  
**Solution:** In the dict, later keys overwrite earlier ones: `d` → 3 (from "dsa"), `s` → 7, `g` → 5 (from "graph"), `a` → 2, so the sum is 17. The lengths 4, 7, 4, 2, 3, 5 mod 3 give 1, 1, 1, 2, 0, 2, so the set is {0, 1, 2} with size 3. 17 + 3 = 20.
</details>

<details><summary>S3</summary>

**Answer:** 28  
**Solution:** The generator yields 0, 1, −2, 9, −4, 25. The two `next` calls consume 0 and 1, so `sum` adds the rest: −2+9−4+25 = 28.
</details>

<details><summary>S4</summary>

**Answer:** (C)  
**Solution:** To pop 4 first, 1, 2 and 3 must already be on the stack, with 3 on top. The next pop must then be 3 or a newly pushed 5, never 2. Sequences (A), (B) and (D) can all be produced.
</details>

<details><summary>S5</summary>

**Answer:** 16  
**Solution:** The smallest key cannot have a child, because a child would have to be smaller than it. So it must be a leaf, and any leaf position is possible. A heap with 31 nodes is a perfect tree of height 4 with ⌈31/2⌉ = 16 leaves (indices 15 to 30).
</details>

<details><summary>S6</summary>

**Answer:** (B)  
**Solution:** Let n = 2^m and S(m) = T(2^m). Then S(m) = 2S(m/2) + m = Θ(m log m), so T(n) = Θ(log n · log log n).
</details>

<details><summary>S7</summary>

**Answer:** 42  
**Solution:** The count is the Catalan number C₅ = (1/6)·C(10,5) = 252/6 = 42.
</details>

<details><summary>S8</summary>

**Answer:** 45  
**Solution:** Reverse-sorted input is the worst case. Inserting the i-th element compares it against all i−1 elements before it. Σ_{i=2}^{10}(i−1) = 45 = n(n−1)/2.
</details>

<details><summary>S9</summary>

**Answer:** 6  
**Solution:** n = 7 + L and the tree has n − 1 = 6 + L edges. The degree sum is 4·3 + 3·2 + L = 18 + L, and it must equal 2(6 + L) = 12 + 2L. So L = 6.
</details>

<details><summary>S10</summary>

**Answer:** (B)  
**Solution:** Finding the neighbours of each vertex means scanning a full row of V entries. Each vertex is dequeued once, so the total is Θ(V²) regardless of E.
</details>

<details><summary>S11</summary>

**Answer:** (C)  
**Solution:** `A().run()` gives `"A1"`. For `B()`, the constructor first sets v=1 through `super().__init__()` and then increments it to 2. `run` is inherited from A, but `self.show()` dispatches to `B.show`, which returns `"B2"` + `A.show(self)`. Since `self.v` is 2, `A.show` returns `"A2"`, so the result is `"B2A2"`.
</details>

<details><summary>S12</summary>

**Answer:** 34  
**Solution:** Push 4, 2, 3. `^` gives 2³ = 8 and the stack is [4, 8]. `*` gives 32. Push 6, 2. `/` gives 3 and the stack is [32, 3]. `-` gives 29. Push 5. `+` gives 34. The stack reaches a maximum depth of 3.
</details>

<details><summary>S13</summary>

**Answer:** (B)  
**Solution:** Before the deletion the tree is 50 → {30, 70}, 30 → {20, 40}, 40 → {35, 45}, 70 → {60, 80}, 60 → right 65. The inorder successor of 50 is 60, the leftmost node of the right subtree. 60 is copied into the root, and 60's old node is replaced by its right child 65, which becomes the left child of 70. Preorder: 60 30 20 40 35 45 70 65 80.
</details>

<details><summary>S14</summary>

**Answer:** 3.49 (accept 3.48 to 3.50)  
**Solution:** A given slot stays empty with probability (1 − 1/10)^10 = 0.9^10 ≈ 0.34868. By linearity of expectation, the expected number of empty slots is 10 × 0.34868 ≈ 3.49.
</details>

<details><summary>S15</summary>

**Answer:** 405  
**Solution:** Unrolling gives T(n) = n·log₃n + n·T(1). With n = 81 and log₃81 = 4, T(81) = 81·4 + 81 = 405.
</details>

<details><summary>S16</summary>

**Answer:** 45  
**Solution:** On sorted input, each partition leaves the left side empty and the right side with k−1 elements. The comparisons add up to 9 + 8 + … + 1 = 45.
</details>

<details><summary>S17</summary>

**Answer:** (A), (B)  
**Solution:**
- Bubble pass 1 gives `[4,6,2,7,1,5,9]` and pass 2 gives `[4,2,6,1,5,7,9]`. So (A) is true, and 1 sits at index 3, which makes (D) false.
- Selection pass 0 swaps 1 into position 0, giving `[1,4,9,2,7,6,5]`. Pass 1 swaps 2 into position 1, giving `[1,2,9,4,7,6,5]`. So (B) is true.
- Insertion pass i=1 gives `[4,6,9,...]` and pass i=2 (inserting 9) leaves it unchanged. The first three elements are 4, 6, 9, so (C) is false.
</details>

<details><summary>S18</summary>

**Answer:** (B)  
**Solution:** The initial in-degree-0 set is {5, 6}.
- Remove 5. Vertex 1 becomes free, and 2 still has in-degree 1. Set {1, 6}.
- Remove 1. Vertex 4 still has in-degree 2. Set {6}.
- Remove 6. Vertices 3 and 7 become free. Set {3, 7}.
- Remove 3. Vertex 2 becomes free. Set {2, 7}.
- Remove 2, then 7, then 4.

The output is 5 1 6 3 2 7 4.
</details>

<details><summary>S19</summary>

**Answer:** 1  
**Solution:** Relax the edges in topological order s, a, b, c, d, t. d(a)=3. d(b)=min(6, 3−2)=1. d(c)=min(3+4, 1+1)=2. d(d)=min(1+5, 2−3)=−1. d(t)=min(2+7, −1+2)=**1**, along the path s→a→b→c→d→t.
</details>

<details><summary>S20</summary>

**Answer:** (A), (C)  
**Solution:** `b` is an alias of `a`, so it sees the appended `[5]` and `len(b) = 3`. `c` is a shallow copy: it is a new outer list (length 2) whose inner lists are shared with `a`, so `c[0]` shows the appended 9. `d` is a deep copy and keeps `[1, 2]`. The output is `3 2 [1, 2, 9] [1, 2] True True`.
</details>

---

### Sectional Test — Answer Key

| Q | Type | Marks | Answer | | Q | Type | Marks | Answer |
|---|---|---|---|---|---|---|---|---|
| S1 | MCQ | 1 | C | | S11 | MCQ | 2 | C |
| S2 | NAT | 1 | 20 | | S12 | NAT | 2 | 34 |
| S3 | NAT | 1 | 28 | | S13 | MCQ | 2 | B |
| S4 | MCQ | 1 | C | | S14 | NAT | 2 | 3.49 (3.48 to 3.50) |
| S5 | NAT | 1 | 16 | | S15 | NAT | 2 | 405 |
| S6 | MCQ | 1 | B | | S16 | NAT | 2 | 45 |
| S7 | NAT | 1 | 42 | | S17 | MSQ | 2 | A, B |
| S8 | NAT | 1 | 45 | | S18 | MCQ | 2 | B |
| S9 | NAT | 1 | 6 | | S19 | NAT | 2 | 1 |
| S10 | MCQ | 1 | B | | S20 | MSQ | 2 | A, C |

**Total: 30 marks.** Benchmarks: 22 or more is strong, 15 to 21 means you should revise the topics you got wrong, and below 15 means you should redo D19 to D22 before moving on.
