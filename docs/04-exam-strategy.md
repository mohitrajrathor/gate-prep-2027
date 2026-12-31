# Exam Strategy & Study Method

[← Back to README](../README.md)

## 1. How the 30-day plan is built

| Principle | How the plan applies it |
|---|---|
| **Foundations first** | P&S → Linear Algebra → Calculus are done first because ML (regression, PCA, naive Bayes, SVM, NN) depends on them. |
| **Highest-yield next** | ML comes right after the maths so it can reuse it while it's fresh, and it gets 5 full days. |
| **Interleaving** | 45 min of General Aptitude every day, so GA (15 marks) never needs a separate cram. |
| **Spaced repetition** | Each day's revision block revisits *D−1, D−3 and D−7* topics. |
| **Testing effect** | 7 timed sectional tests plus 3 full mocks inside the 30 days, then more mocks in the final stretch. |
| **One source of truth** | Everything comes from [`schedule/schedule.json`](../schedule/schedule.json). The tracker and the markdown schedules are generated from it. |

## 2. Daily routine (≈10 h)

| Time | Block |
|---|---|
| 06:30–09:30 | Concept Study A: first half of the day's topics |
| 10:00–13:00 | Concept Study B: second half of the topics plus solved examples |
| 14:00–16:30 | Practice: the day's set in `/practice` (timed), then topic-wise PYQs |
| 17:00–17:45 | General Aptitude |
| 18:00–19:00 | Spaced revision: formula sheet and error log |
| 20:00–21:30 | Extra practice and error-log entry |

If you have fewer hours (e.g. college or a job), keep **Practice + GA + Revision** fixed and shrink the concept blocks. Never skip practice.

## 3. The three artifacts you maintain

1. **Formula sheet** (one page per subject). Write it during the concept blocks and polish it in the revision block. This is your final-week revision material.
2. **Error log** (tracker → each day's *Notes & error log*). For every wrong or guessed question, record:
   `topic | what I did | why it's wrong (Concept / Silly / Time / Guess) | the fix in one line`
3. **Mock log** (tracker → *Tests & Mocks*). Record scores and section-wise time.

## 4. In the exam hall (3 hours, 65 questions, 100 marks)

**Suggested order of attack**
1. **GA first (≈20–25 min).** 10 questions for 15 marks, usually the easiest marks in the paper.
2. **Technical 1-markers (≈50 min).** Answer the ones you are sure of; *mark for review* anything that will take more than 3 minutes.
3. **Technical 2-markers (≈80 min).** Do your strongest subjects first (from your mock analysis).
4. **Review pass (≈20 min).** Revisit marked questions; NAT and MSQ first, since they carry no negative marks.

**Marking rules to exploit**
- MCQ wrong answer: −1/3 (1-mark) or −2/3 (2-mark).
- **MSQ and NAT: no negative marking.** Never leave one blank if you have a reasonable estimate.
- MSQ needs *all* correct options and no wrong option to score; there is no partial credit.
- Guess an MCQ only if you can eliminate at least 2 options.

**Calculator.** Only the on-screen virtual calculator is allowed. Practise every numeric problem in this repo with it.

## 5. Mock analysis template

After each full mock, fill this in (in the day's Notes):

```
Mock: ____  Score: __/100  Attempted: __  Correct: __  Negative: __
Time per section: GA __ | Maths __ | ML __ | DSA __ | DBMS __ | AI __
Lost marks by cause:  Concept __  Silly __  Time __  Guess __
Top 3 topics to fix before the next mock:
 1.
 2.
 3.
Change to exam-hall strategy:
```

## 6. Final 48 hours before the exam

- No new topics. Read only the formula sheets and the error log.
- One light, *short* timed practice (GA + 10 technical questions) to stay warm.
- Check the admit card, ID, centre route and reporting time. Sleep 7–8 hours.
