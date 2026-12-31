# GATE DA 2027 — 30-Day Preparation Kit

A complete, self-contained plan for **GATE 2027 Data Science & Artificial Intelligence (DA)**. It contains the official syllabus and exam info, previous-year papers, mock-test plan, a **day-by-day 30-day schedule with exact topics**, 360+ verified practice questions, and a **web progress tracker**.

| | |
|---|---|
| **Exam** | GATE 2027, paper **DA**, organised by **IIT Madras** |
| **DA exam date** | **Sun 14 Feb 2027** (tentative). Two sessions: DA1 09:30–12:30 / DA2 14:30–17:30 |
| **Plan window** | 1 Jan → 30 Jan 2027 (30 days), then a final stretch to 13 Feb |
| **Pattern** | 3 h · 65 Q · 100 marks (GA 15 + DA 85) · MCQ / MSQ / NAT |

> Dates verified on 31 Dec 2026 from [gate2027.iitm.ac.in](https://gate2027.iitm.ac.in). Always re-check the official site.

---

## Quick start

```bash
git clone https://github.com/<your-username>/<repo-name>.git
cd <repo-name>
python3 -m http.server 8000      # then open http://localhost:8000/tracker/
```

…or just open `tracker/index.html` in a browser. To get it online, enable GitHub Pages (see [tracker/README.md](tracker/README.md#publish-on-github-pages)).

**Every day:** open the tracker → **Today** tab → work through the blocks → tick items → log mistakes in *Notes*.

---

## Repository map

```
.
├── README.md                  ← you are here
├── docs/
│   ├── 01-exam-info.md        dates, pattern, marking, cutoffs, official links
│   ├── 02-syllabus.md         official 2027 syllabus, verbatim, mapped to plan days
│   ├── 03-weightage-analysis.md   section-wise marks in 2024/25/26 papers
│   └── 04-exam-strategy.md    study method, daily routine, exam-hall strategy
├── schedule/
│   ├── schedule.json          ★ single source of truth for the plan
│   ├── README.md              overview + calendar (generated)
│   ├── week-1.md … week-5.md  day-by-day topics, practice, GA, revision (generated)
│   └── test-schedule.md       all sectional tests + full mocks (generated)
├── practice/                  original GATE-style problem sets per day + sectional tests
├── papers/                    official DA question papers + answer keys 2024–2026
├── mocks/README.md            which mock on which day + all mock-series options
├── resources/
│   ├── README.md              best courses, playlists & books per subject
│   └── github-repos.md        vetted GitHub repos for GATE DA
├── tracker/                   progress-tracker web app (HTML/CSS/JS, no build)
├── scripts/build.py           regenerates schedule/*.md + tracker data from schedule.json
├── Books/                     your local PDFs (git-ignored)
└── .github/workflows/pages.yml    deploys the tracker to GitHub Pages
```

---

## The 30-day plan at a glance

| Days | Dates (Jan 2027) | Subject | Test |
|---|---|---|---|
| 1–6 | 1–6 | Probability & Statistics | Sectional 1 (Day 6) |
| 7–10 | 7–10 | Linear Algebra | Sectional 2 (Day 10) |
| 11–12 | 11–12 | Calculus & Optimization | Sectional 3 (Day 12) |
| 13 | 13 | **Full Mock 1** + maths consolidation | |
| 14–18 | 14–18 | Machine Learning | Sectional 4 (Day 18) |
| 19–22 | 19–22 | Python, Data Structures & Algorithms | Sectional 5 (Day 22) |
| 23 | 23 | **Full Mock 2** + ML/DSA consolidation | |
| 24–26 | 24–26 | DBMS & Data Warehousing | Sectional 6 (Day 26) |
| 27–29 | 27–29 | Artificial Intelligence | Sectional 7 (Day 29) |
| 30 | 30 | **Full Mock 3: actual GATE DA 2026 paper** | |
| Final stretch | 31 Jan – 13 Feb | Mocks 4–9 on alternate days + targeted revision | |

General Aptitude gets a 45-minute slot **every day**, and each day has a spaced-revision block (D−1, D−3, D−7).

➡ **Full day-by-day detail:** [schedule/README.md](schedule/README.md) · [Week 1](schedule/week-1.md) · [Week 2](schedule/week-2.md) · [Week 3](schedule/week-3.md) · [Week 4](schedule/week-4.md) · [Week 5](schedule/week-5.md) · [Tests](schedule/test-schedule.md)

### Why this order?
- **Maths first.** P&S, LA and Calculus carry ≈34/85 marks, and ML builds on them.
- **ML right after** while the maths is fresh.
- **PDSA, DBMS and AI** are more self-contained, so they come later. DBMS gets extra final-stretch time because it rose from 7 to 18 marks between 2024 and 2026 (see [weightage analysis](docs/03-weightage-analysis.md)).

---

## What's inside

| Component | Highlights |
|---|---|
| **[Exam info](docs/01-exam-info.md)** | IIT Madras dates, two-session DA + normalisation, marking scheme, 2024–26 cutoffs (37.1 / 29.0 / 26.4) and AIR-1 marks |
| **[Syllabus](docs/02-syllabus.md)** | Verbatim 2027 DA + GA syllabus (unchanged in content from 2025/26), each sub-topic → day checklist |
| **[Weightage](docs/03-weightage-analysis.md)** | Section-wise marks for 2024/2025/2026 and the sub-topics that keep recurring |
| **[Schedule](schedule/README.md)** | 30 days with exact topics in learning order, practice targets, GA topic, revision items and tests, plus the final stretch |
| **[Practice](practice/README.md)** | 8 files, 8 GATE-style questions per day, 7 sectional tests, MCQ/MSQ/NAT, collapsible answers and solutions, computationally verified |
| **[Papers](papers/README.md)** | Official DA 2024 (+ sample), 2025 and 2026 papers with answer keys, plus links to overlapping CS/ST/MA papers |
| **[Mocks](mocks/README.md)** | 9 full mocks scheduled, plus free and paid DA test-series options with prices |
| **[Resources](resources/README.md)** | One recommended (⭐) source per subject, NPTEL/MIT/Stanford/Berkeley courses, free books, [GitHub repos](resources/github-repos.md) |
| **[Tracker](tracker/README.md)** | Today view, filterable schedule, score entry, subject progress, heat-grid, score trend chart, countdown, streak, dark mode, JSON backup |

---

## Customising the plan

1. Edit [`schedule/schedule.json`](schedule/schedule.json) (topics, dates, tests, final stretch).
2. Run `python3 scripts/build.py`. This regenerates `schedule/*.md` and `tracker/data/schedule.js`.
3. Commit. On GitHub, the Pages workflow also runs the build before deploying.

Starting late? `python3 scripts/build.py --start 2027-01-05` re-dates all 30 days from the new start and rebuilds. Adjust the final-stretch dates by hand.

## Privacy

`forms/` (your GATE application form) and `Books/` (copyrighted PDFs) are **git-ignored** and will not be uploaded. Tracker progress lives only in your browser's localStorage. Use *Settings → Export* for backups.

## License

Plan, docs, practice questions and code: [MIT](LICENSE). Official GATE papers, keys and syllabus text © the respective IITs/IISc, included for personal exam preparation. Linked third-party resources belong to their owners.
