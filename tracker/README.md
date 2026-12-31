# Progress Tracker (web app)

A single-page app with no dependencies: plain HTML, CSS and JS. Open `index.html` directly or host it on GitHub Pages.

## Run locally

```bash
# Option 1: just open it
xdg-open tracker/index.html        # Linux  (macOS: open, Windows: start)

# Option 2: serve it, so links to ../practice open correctly in every browser
python3 -m http.server 8000        # from the repo root, then visit http://localhost:8000/tracker/
```

## Publish on GitHub Pages

1. Push the repo to GitHub.
2. Go to **Settings → Pages → Source: GitHub Actions**.
3. The workflow [`.github/workflows/pages.yml`](../.github/workflows/pages.yml) rebuilds the schedule and deploys `tracker/` on every push to `main`.
4. Open `https://<your-username>.github.io/<repo-name>/`. Links to practice sets automatically point to the files on github.com.

## Features

| Tab | What it does |
|---|---|
| **Today** | Shows today's day card (topics, practice, GA, revision, test), the daily time blocks and the ground rules. Before Jan 1 it previews Day 1; after Day 30 it shows the final-stretch plan and the first unfinished day. |
| **Schedule** | All 30 days as expandable cards, filterable by subject, week and status, plus the final-stretch checklist. |
| **Tests & Mocks** | Score entry for the 7 sectional tests and 3 full mocks, plus a log for extra mocks. |
| **Progress** | Completion by subject, a daily completion heat-grid, and a score trend chart with hover tooltips and a table view. |
| **Settings** | Exam date for the countdown, JSON export/import backup, reset. |

Header stats: days to exam, overall %, days fully done, and the streak (consecutive days with at least 50% done).

## Where data lives

- **Plan:** `data/schedule.js` is **generated** from [`../schedule/schedule.json`](../schedule/schedule.json) by `python3 scripts/build.py`. Don't edit it by hand.
- **Your progress:** the browser's `localStorage` (key `gateda-tracker-v1`). It is per browser and per device. Use **Settings → Export** to back it up or move it to another device.

Item IDs are `d<day>:<kind>:<index>` (e.g. `d05:t:2` is Day 5, topic 3). If you reorder topics inside a day in `schedule.json`, the existing checkmarks for that day will shift, so append new items at the end instead.
