/* GATE DA 2027 tracker. Vanilla JS, no dependencies, works from file:// or GitHub Pages.
 * Data comes from data/schedule.js (generated from schedule/schedule.json).
 * State is kept in localStorage under STORE_KEY:
 *   { checks: {itemId: true}, notes: {dayNum: "text"}, scores: {testKey: {score, max, date}},
 *     extra: [{id, name, date, score, max}], examDate: "YYYY-MM-DDTHH:MM", theme: "light"|"dark" }
 */
(function () {
  "use strict";

  const STORE_KEY = "gateda-tracker-v1";
  const S = window.SCHEDULE;
  const SUBJ = Object.fromEntries(S.subjects.map((s) => [s.id, s]));
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const pad = (n) => String(n).padStart(2, "0");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ---------- state ----------
  let state = load();
  function load() {
    try {
      const s = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
      return { checks: {}, notes: {}, scores: {}, extra: [], ...s };
    } catch (e) {
      return { checks: {}, notes: {}, scores: {}, extra: [] };
    }
  }
  function save() { localStorage.setItem(STORE_KEY, JSON.stringify(state)); renderHeadline(); }

  // ---------- items ----------
  // Every checkable item of a day gets a stable id: d<NN>:<kind>:<index>
  function dayItems(d) {
    const k = "d" + pad(d.day);
    const items = [];
    d.topics.forEach((t, i) => items.push({ id: `${k}:t:${i}`, kind: "Topics", text: t }));
    d.practice.forEach((t, i) => items.push({ id: `${k}:p:${i}`, kind: "Practice", text: t }));
    items.push({ id: `${k}:g:0`, kind: "General Aptitude", text: d.ga });
    d.revision.forEach((t, i) => items.push({ id: `${k}:r:${i}`, kind: "Spaced Revision", text: t }));
    if (d.test) items.push({ id: `${k}:x:0`, kind: "Test", text: `${d.test.name} (${d.test.duration_min} min, ${d.test.questions} Qs)` });
    return items;
  }
  const ALL = S.days.map((d) => ({ day: d, items: dayItems(d) }));
  const FS = (S.final_stretch && S.final_stretch.days) || [];

  function dayPct(entry) {
    const done = entry.items.filter((i) => state.checks[i.id]).length;
    return entry.items.length ? Math.round((done / entry.items.length) * 100) : 0;
  }
  function todayISO() { const t = new Date(); return `${t.getFullYear()}-${pad(t.getMonth() + 1)}-${pad(t.getDate())}`; }
  function examDate() {
    const v = state.examDate || S.meta.exam_date;
    return v ? new Date(v) : null;
  }

  // ---------- headline ----------
  function renderHeadline() {
    const total = ALL.reduce((a, e) => a + e.items.length, 0);
    const done = ALL.reduce((a, e) => a + e.items.filter((i) => state.checks[i.id]).length, 0);
    const daysDone = ALL.filter((e) => dayPct(e) === 100).length;
    const ex = examDate();
    let countdown = "—";
    if (ex && !isNaN(ex)) {
      const ms = ex - new Date();
      countdown = ms > 0 ? Math.ceil(ms / 86400000) : "0";
    }
    // streak: consecutive past days (ending today or yesterday) with >= 50% done
    const t = todayISO();
    const past = ALL.filter((e) => e.day.date <= t).reverse();
    let streak = 0;
    for (let i = 0; i < past.length; i++) {
      const p = dayPct(past[i]);
      if (p >= 50) streak++;
      else if (i === 0 && past[i].day.date === t) continue; // today still in progress
      else break;
    }
    $("#headline-stats").innerHTML = [
      [countdown, "days to exam"],
      [Math.round((done / total) * 100) + "%", "overall"],
      [`${daysDone}/${ALL.length}`, "days done"],
      [streak, "day streak"],
    ].map(([v, l]) => `<div class="stat"><b>${v}</b><span>${l}</span></div>`).join("");
  }

  // ---------- day card ----------
  function dayCard(entry, open) {
    const d = entry.day;
    const s = SUBJ[d.subject];
    const pct = dayPct(entry);
    const isToday = d.date === todayISO();
    const groups = {};
    entry.items.forEach((it) => (groups[it.kind] = groups[it.kind] || []).push(it));
    const date = new Date(d.date + "T00:00:00");
    const dateLabel = date.toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" });
    return `
    <details class="day ${isToday ? "today" : ""} ${pct === 100 ? "done" : ""}" style="--chip:${s.color}" data-day="${d.day}" ${open ? "open" : ""}>
      <summary>
        <div class="dnum">Day ${d.day}<small>${dateLabel}</small></div>
        <div>
          <div class="dtitle">${esc(d.title)}</div>
          <div class="dmeta">
            <span class="chip" style="--chip:${s.color}">${esc(s.name)}</span>
            ${d.test ? `<span class="badge test">📝 ${esc(d.test.name)}</span>` : ""}
            ${isToday ? `<span class="badge">Today</span>` : ""}
          </div>
        </div>
        <div class="ring" style="--p:${pct}" title="${pct}% complete">${pct}%</div>
      </summary>
      <div class="day-body">
        ${Object.entries(groups).map(([kind, its]) => `
          <div class="section">
            <h3>${kind}</h3>
            <ul class="checks">
              ${its.map((it) => `<li><input type="checkbox" id="${it.id}" data-item="${it.id}" ${state.checks[it.id] ? "checked" : ""}/><label for="${it.id}">${linkify(it.text)}</label></li>`).join("")}
            </ul>
          </div>`).join("")}
        <div class="section">
          <h3>Notes &amp; error log</h3>
          <textarea data-note="${d.day}" placeholder="Mistakes, weak spots, formulas to remember…">${esc(state.notes[d.day] || "")}</textarea>
        </div>
      </div>
    </details>`;
  }
  // Turn repo-relative paths into links (works on GitHub Pages and locally).
  // On GitHub Pages (<user>.github.io/<repo>/) only the tracker is deployed, so link to the repo on github.com.
  const REPO_BASE = (() => {
    const h = location.hostname, seg = location.pathname.split("/").filter(Boolean);
    if (h.endsWith(".github.io") && seg.length) return `https://github.com/${h.split(".")[0]}/${seg[0]}/blob/main/`;
    return "../";
  })();
  function linkify(text) {
    return esc(text).replace(/\b((?:practice|papers|mocks|resources|docs)\/[\w.\-\/]*)/g, (m) => `<a href="${REPO_BASE}${m}" target="_blank" rel="noopener">${m}</a>`);
  }

  // ---------- Today tab ----------
  function renderToday() {
    const t = todayISO();
    const el = $("#tab-today");
    let entry = ALL.find((e) => e.day.date === t);
    let banner = "";
    if (!entry) {
      if (t < S.days[0].date) {
        const n = Math.ceil((new Date(S.days[0].date) - new Date(t)) / 86400000);
        banner = `<div class="card"><b>The plan starts in ${n} day${n > 1 ? "s" : ""}</b> (${S.days[0].date}). Here's Day 1 so you can get ready.</div>`;
        entry = ALL[0];
      } else {
        const fs = FS.find((r) => r.date === t);
        const next = ALL.find((e) => dayPct(e) < 100);
        banner = `<div class="card"><b>The 30-day plan is over.</b> ${fs ? `Final stretch for today: <b>${esc(fs.plan)}</b>` : "Keep taking mocks and revising."}
          ${next ? `<br><span class="muted">First incomplete day: Day ${next.day.day}. Catch up below.</span>` : ""}</div>`;
        entry = next;
      }
    }
    const blocks = S.meta.daily_blocks.map((b) => `<tr><td>${b.time}</td><td><b>${esc(b.block)}</b><br><span class="muted">${esc(b.what)}</span></td></tr>`).join("");
    el.innerHTML = `${banner}
      <div class="today-hero">
        <div>${entry ? dayCard(entry, true) : ""}</div>
        <div class="card" style="max-width:340px">
          <h2>Daily time blocks</h2>
          <table class="blocks">${blocks}</table>
        </div>
      </div>
      <div class="card"><h2>Ground rules</h2><ul>${S.meta.rules.map((r) => `<li>${esc(r)}</li>`).join("")}</ul></div>`;
  }

  // ---------- Schedule tab ----------
  function initFilters() {
    const sub = $("#filter-subject");
    [...new Set(S.days.map((d) => d.subject))].forEach((id) => sub.insertAdjacentHTML("beforeend", `<option value="${id}">${esc(SUBJ[id].name)}</option>`));
    const wk = $("#filter-week");
    [...new Set(S.days.map((d) => d.week))].forEach((w) => wk.insertAdjacentHTML("beforeend", `<option value="${w}">Week ${w}</option>`));
    ["#filter-subject", "#filter-week", "#filter-status"].forEach((s) => $(s).addEventListener("change", renderSchedule));
    $("#expand-all").onclick = () => $$("#day-list details").forEach((d) => (d.open = true));
    $("#collapse-all").onclick = () => $$("#day-list details").forEach((d) => (d.open = false));
  }
  function renderSchedule() {
    const fs = $("#filter-subject").value, fw = $("#filter-week").value, st = $("#filter-status").value;
    const openNow = new Set($$("#day-list details[open]").map((d) => d.dataset.day));
    const list = ALL.filter((e) =>
      (!fs || e.day.subject === fs) && (!fw || String(e.day.week) === fw) &&
      (!st || (st === "done" ? dayPct(e) === 100 : dayPct(e) < 100)));
    $("#day-list").innerHTML = list.map((e) => dayCard(e, openNow.has(String(e.day.day)))).join("") || `<p class="muted">No days match.</p>`;
    if (FS.length) {
      $("#final-stretch").innerHTML = `<div class="card"><h2>Final stretch: after Day 30</h2>
        ${S.final_stretch.intro ? `<p class="muted">${esc(S.final_stretch.intro)}</p>` : ""}
        <ul class="checks">${FS.map((r) => { const id = "fs:" + r.date; return `<li><input type="checkbox" id="${id}" data-item="${id}" ${state.checks[id] ? "checked" : ""}/><label for="${id}"><b>${r.date}</b>: ${linkify(r.plan)}</label></li>`; }).join("")}</ul></div>`;
    }
  }

  // ---------- Tests tab ----------
  const TESTS = S.days.filter((d) => d.test).map((d) => ({ key: "D" + pad(d.day), day: d, test: d.test }));
  function renderTests() {
    const rows = TESTS.map(({ key, day, test }) => {
      const sc = state.scores[key] || {};
      const max = sc.max ?? test.max_marks;
      const pct = sc.score != null && max ? ((sc.score / max) * 100).toFixed(1) + "%" : "—";
      return `<tr>
        <td>Day ${day.day}<br><span class="muted small">${day.date}</span></td>
        <td><b>${esc(test.name)}</b><br><span class="muted small">${linkify(test.source)}</span></td>
        <td>${test.type === "full" ? "Full mock" : "Sectional"}</td>
        <td class="num">${test.duration_min} min</td>
        <td class="num"><input type="number" step="0.01" data-score="${key}" data-f="score" value="${sc.score ?? ""}" aria-label="Score for ${esc(test.name)}"/></td>
        <td class="num"><input type="number" step="0.01" data-score="${key}" data-f="max" value="${sc.max ?? (test.max_marks ?? "")}" aria-label="Maximum marks"/></td>
        <td class="num">${pct}</td></tr>`;
    }).join("");
    $("#tests-table").innerHTML = `<thead><tr><th>Day</th><th>Test</th><th>Type</th><th class="num">Time</th><th class="num">Score</th><th class="num">Out of</th><th class="num">%</th></tr></thead><tbody>${rows}</tbody>`;
    const ex = [...state.extra].sort((a, b) => a.date.localeCompare(b.date));
    $("#extra-table").innerHTML = ex.length
      ? `<thead><tr><th>Date</th><th>Mock</th><th class="num">Score</th><th class="num">%</th><th></th></tr></thead><tbody>${ex.map((m) =>
          `<tr><td>${m.date}</td><td>${esc(m.name)}</td><td class="num">${m.score} / ${m.max}</td><td class="num">${((m.score / m.max) * 100).toFixed(1)}%</td><td><button class="btn ghost" data-del="${m.id}">Delete</button></td></tr>`).join("")}</tbody>`
      : "";
  }

  // ---------- Progress tab ----------
  function renderProgress() {
    // Subject bars (one series, so a single hue; subject named in text)
    const agg = {};
    ALL.forEach((e) => {
      const a = (agg[e.day.subject] = agg[e.day.subject] || { done: 0, total: 0 });
      e.items.forEach((i) => { a.total++; if (state.checks[i.id]) a.done++; });
    });
    $("#subject-bars").innerHTML = Object.entries(agg).map(([id, a]) => {
      const p = Math.round((a.done / a.total) * 100);
      return `<div class="bar-row" data-tip="${esc(SUBJ[id].name)}: ${a.done}/${a.total} items">
        <span class="chip" style="--chip:${SUBJ[id].color}">${esc(SUBJ[id].name)}</span>
        <div class="bar-track"><div class="bar-fill" style="width:${p}%"></div></div><span class="pct">${p}%</span></div>`;
    }).join("");

    // Day heat grid
    $("#day-grid").innerHTML = ALL.map((e) => {
      const p = dayPct(e);
      const q = p === 0 ? 0 : p < 34 ? 1 : p < 67 ? 2 : p < 100 ? 3 : 4;
      return `<div class="cell q${q}" data-tip="Day ${e.day.day} (${e.day.date}): ${esc(e.day.title)}. ${p}% done">${e.day.day}</div>`;
    }).join("");

    // Scores
    const pts = [];
    TESTS.forEach(({ key, day, test }) => {
      const sc = state.scores[key];
      const max = sc && (sc.max ?? test.max_marks);
      if (sc && sc.score != null && max) pts.push({ date: day.date, name: test.name, full: test.type === "full", pct: (sc.score / max) * 100, raw: `${sc.score}/${max}` });
    });
    state.extra.forEach((m) => pts.push({ date: m.date, name: m.name, full: true, pct: (m.score / m.max) * 100, raw: `${m.score}/${m.max}` }));
    pts.sort((a, b) => a.date.localeCompare(b.date));
    drawLineChart($("#score-chart"), pts.filter((p) => p.full), pts.filter((p) => !p.full));
    $("#score-table").innerHTML = pts.length
      ? `<table class="data-table"><thead><tr><th>Date</th><th>Test</th><th>Type</th><th class="num">Score</th><th class="num">%</th></tr></thead><tbody>${pts.map((p) =>
          `<tr><td>${p.date}</td><td>${esc(p.name)}</td><td>${p.full ? "Full" : "Sectional"}</td><td class="num">${p.raw}</td><td class="num">${p.pct.toFixed(1)}</td></tr>`).join("")}</tbody></table>`
      : `<p class="muted">No scores yet.</p>`;
  }

  // Full mocks are the line; sectional tests are hollow points on the same 0–100% axis.
  // Both are percentages on one scale, and the legend plus the table view name them.
  function drawLineChart(host, full, sect) {
    const all = [...full, ...sect];
    if (!all.length) { host.innerHTML = `<div class="empty">Enter test scores on the Tests &amp; Mocks tab to see your trend.</div>`; return; }
    const W = Math.max(host.clientWidth || 600, 320), H = 280, m = { l: 40, r: 16, t: 28, b: 34 };
    const dates = all.map((p) => +new Date(p.date));
    let x0 = Math.min(...dates), x1 = Math.max(...dates);
    if (x0 === x1) { x0 -= 86400000 * 3; x1 += 86400000 * 3; }
    const X = (d) => m.l + ((+new Date(d) - x0) / (x1 - x0)) * (W - m.l - m.r);
    const Y = (v) => m.t + (1 - v / 100) * (H - m.t - m.b);
    let g = "";
    for (let v = 0; v <= 100; v += 25) g += `<line class="gridline" x1="${m.l}" x2="${W - m.r}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${m.l - 6}" y="${Y(v) + 4}" text-anchor="end">${v}</text>`;
    const uniqDates = [...new Set(all.map((p) => p.date))];
    const step = Math.ceil(uniqDates.length / 8);
    uniqDates.forEach((d, i) => { if (i % step === 0) g += `<text x="${X(d)}" y="${H - 10}" text-anchor="middle">${d.slice(5)}</text>`; });
    const path = full.map((p, i) => `${i ? "L" : "M"}${X(p.date).toFixed(1)},${Y(p.pct).toFixed(1)}`).join("");
    const legend = `<g class="axis"><line x1="${m.l}" x2="${m.l + 18}" y1="12" y2="12" class="line"/><text x="${m.l + 24}" y="16">Full mocks</text>
      ${sect.length ? `<circle cx="${m.l + 120}" cy="12" r="4.5" fill="none" stroke="var(--series-1)" stroke-width="2"/><text x="${m.l + 130}" y="16">Sectional tests</text>` : ""}</g>`;
    host.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Test scores over time">
      <g class="axis">${g}</g>${legend}
      ${full.length > 1 ? `<path class="line" d="${path}"/>` : ""}
      ${full.map((p) => `<circle class="pt" cx="${X(p.date)}" cy="${Y(p.pct)}" r="5"/>`).join("")}
      ${sect.map((p) => `<circle cx="${X(p.date)}" cy="${Y(p.pct)}" r="4.5" fill="var(--surface-1)" stroke="var(--series-1)" stroke-width="2"/>`).join("")}
      ${full.length ? `<text x="${X(full[full.length - 1].date) + 8}" y="${Y(full[full.length - 1].pct) - 8}" class="axis" fill="var(--text-primary)" font-size="12">${full[full.length - 1].pct.toFixed(0)}%</text>` : ""}
      <line class="crosshair" y1="${m.t}" y2="${H - m.b}" x1="-10" x2="-10" visibility="hidden"/>
      <rect x="${m.l}" y="${m.t}" width="${W - m.l - m.r}" height="${H - m.t - m.b}" fill="transparent" class="hit"/>
    </svg>`;
    const svg = $("svg", host), cross = $(".crosshair", svg), hit = $(".hit", svg), tip = $("#tooltip");
    hit.addEventListener("mousemove", (ev) => {
      const r = svg.getBoundingClientRect(), mx = ((ev.clientX - r.left) / r.width) * W;
      let best = null, bd = Infinity;
      all.forEach((p) => { const dx = Math.abs(X(p.date) - mx); if (dx < bd) { bd = dx; best = p; } });
      if (!best) return;
      const same = all.filter((p) => p.date === best.date);
      cross.setAttribute("x1", X(best.date)); cross.setAttribute("x2", X(best.date)); cross.setAttribute("visibility", "visible");
      tip.innerHTML = `<b>${best.date}</b><br>${same.map((p) => `${esc(p.name)}: <b>${p.pct.toFixed(1)}%</b> (${p.raw})`).join("<br>")}`;
      showTip(ev);
    });
    hit.addEventListener("mouseleave", () => { cross.setAttribute("visibility", "hidden"); tip.hidden = true; });
  }

  function showTip(ev) {
    const tip = $("#tooltip");
    tip.hidden = false;
    const x = Math.min(ev.clientX + 14, window.innerWidth - tip.offsetWidth - 8);
    tip.style.left = x + "px";
    tip.style.top = ev.clientY + 14 + "px";
  }

  // ---------- events ----------
  document.addEventListener("change", (ev) => {
    const t = ev.target;
    if (t.dataset.item) {
      if (t.checked) state.checks[t.dataset.item] = true; else delete state.checks[t.dataset.item];
      save();
      // sync duplicates (Today + Schedule) and rings
      $$(`[data-item="${CSS.escape(t.dataset.item)}"]`).forEach((c) => (c.checked = t.checked));
      const card = t.closest(".day");
      if (card) refreshRings(+card.dataset.day);
    } else if (t.dataset.score) {
      const k = t.dataset.score, f = t.dataset.f;
      const s = (state.scores[k] = state.scores[k] || {});
      s[f] = t.value === "" ? null : parseFloat(t.value);
      if (f === "max" && s.max == null) delete s.max;
      save(); renderTests();
    }
  });
  document.addEventListener("input", (ev) => {
    const t = ev.target;
    if (t.dataset.note) {
      state.notes[t.dataset.note] = t.value;
      $$(`[data-note="${t.dataset.note}"]`).forEach((n) => { if (n !== t) n.value = t.value; });
      clearTimeout(t._tm); t._tm = setTimeout(save, 300);
    }
  });
  document.addEventListener("mousemove", (ev) => {
    const el = ev.target.closest("[data-tip]");
    const tip = $("#tooltip");
    if (el) { tip.textContent = el.dataset.tip; showTip(ev); }
    else if (!ev.target.closest(".chart")) tip.hidden = true;
  });
  function refreshRings(dayNum) {
    const entry = ALL.find((e) => e.day.day === dayNum);
    const p = dayPct(entry);
    $$(`.day[data-day="${dayNum}"]`).forEach((c) => {
      const r = $(".ring", c); r.style.setProperty("--p", p); r.textContent = p + "%"; r.title = p + "% complete";
      c.classList.toggle("done", p === 100);
    });
  }

  $$(".tabs button").forEach((b) => b.addEventListener("click", () => {
    $$(".tabs button").forEach((x) => x.classList.toggle("active", x === b));
    $$(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === "tab-" + b.dataset.tab));
    location.hash = b.dataset.tab;
    render(b.dataset.tab);
  }));

  $("#extra-mock-form").addEventListener("submit", (ev) => {
    ev.preventDefault();
    const f = new FormData(ev.target);
    state.extra.push({ id: Date.now().toString(36), name: f.get("name"), date: f.get("date"), score: parseFloat(f.get("score")), max: parseFloat(f.get("max")) });
    save(); ev.target.reset(); renderTests();
  });
  $("#extra-table").addEventListener("click", (ev) => {
    const id = ev.target.dataset.del;
    if (id && confirm("Delete this mock entry?")) { state.extra = state.extra.filter((m) => m.id !== id); save(); renderTests(); }
  });

  $("#theme-toggle").onclick = () => {
    const cur = document.documentElement.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    state.theme = cur === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = state.theme;
    save();
  };

  const ed = $("#exam-date");
  const exd = examDate();
  if (exd && !isNaN(exd)) ed.value = `${exd.getFullYear()}-${pad(exd.getMonth() + 1)}-${pad(exd.getDate())}T${pad(exd.getHours())}:${pad(exd.getMinutes())}`;
  $("#save-exam-date").onclick = () => { state.examDate = ed.value || null; save(); alert("Exam date saved."); };

  $("#export-btn").onclick = () => {
    const blob = new Blob([JSON.stringify({ app: STORE_KEY, exported: new Date().toISOString(), state }, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `gate-da-progress-${todayISO()}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };
  $("#import-file").onchange = async (ev) => {
    const file = ev.target.files[0];
    if (!file) return;
    try {
      const obj = JSON.parse(await file.text());
      const s = obj.state || obj;
      if (typeof s !== "object" || !s.checks) throw new Error("Not a tracker backup");
      state = { checks: {}, notes: {}, scores: {}, extra: [], ...s };
      save(); renderAll(); alert("Progress imported.");
    } catch (e) { alert("Import failed: " + e.message); }
    ev.target.value = "";
  };
  $("#reset-btn").onclick = () => {
    if (confirm("Erase ALL progress, notes and scores? Export a backup first if unsure.")) {
      const theme = state.theme; state = { checks: {}, notes: {}, scores: {}, extra: [], theme }; save(); renderAll();
    }
  };

  // ---------- render ----------
  function render(tab) {
    if (tab === "today") renderToday();
    if (tab === "schedule") renderSchedule();
    if (tab === "tests") renderTests();
    if (tab === "progress") renderProgress();
  }
  function renderAll() { renderHeadline(); ["today", "schedule", "tests", "progress"].forEach(render); }

  initFilters();
  renderAll();
  window.addEventListener("resize", () => { if ($("#tab-progress").classList.contains("active")) renderProgress(); });
  const initial = location.hash.slice(1);
  if (initial) { const b = $(`.tabs button[data-tab="${initial}"]`); if (b) b.click(); }
})();
