/* Dashboard logic: exam countdown, study-hours log, section progress. All saved in localStorage. */
(function () {
  const SECTIONS = [
    { code: "AUD", name: "Auditing & Attestation", type: "core", color: "#7c5cff" },
    { code: "FAR", name: "Financial Accounting & Reporting", type: "core", color: "#00a6a6" },
    { code: "REG", name: "Taxation & Regulation", type: "core", color: "#2f80ed", link: "reg-mindmap.html" },
    { code: "BAR", name: "Business Analysis & Reporting", type: "disc", color: "#e8833a" },
    { code: "ISC", name: "Information Systems & Controls", type: "disc", color: "#d64570" },
    { code: "TCP", name: "Tax Compliance & Planning", type: "disc", color: "#1f9d63" }
  ];
  const KEY = "cpaStudier.dashboard";

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
  }
  const S = Object.assign({ exam: { section: "REG", date: "" }, log: [], progress: {}, status: {} }, load());
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage unavailable */ } }
  function regMastered() {
    try { return JSON.parse(localStorage.getItem("cpaStudier.regMastered")) || []; } catch (e) { return []; }
  }
  const $ = id => document.getElementById(id);

  // Greeting
  const h = new Date().getHours();
  $("greeting").textContent = h < 12 ? "Good morning 👋" : h < 18 ? "Good afternoon 👋" : "Good evening 👋";

  // Section selects
  const opts = SECTIONS.map(s => `<option value="${s.code}">${s.code}</option>`).join("");
  $("examSection").innerHTML = opts;
  $("logSection").innerHTML = opts;
  $("examSection").value = S.exam.section;
  $("logSection").value = S.exam.section;
  $("examDate").value = S.exam.date;

  function renderCountdown() {
    if (!S.exam.date) { $("countdown").textContent = "Pick a date"; $("countdownSub").textContent = ""; return; }
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const d = new Date(S.exam.date + "T00:00:00");
    const days = Math.round((d - today) / 86400000);
    $("countdown").textContent = days >= 0 ? `${days} day${days === 1 ? "" : "s"}` : "Exam date passed";
    $("countdownSub").textContent = days >= 0 ? `until ${S.exam.section} on ${d.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })}` : "Set your next exam date.";
  }
  $("examSection").onchange = e => { S.exam.section = e.target.value; save(); renderCountdown(); };
  $("examDate").onchange = e => { S.exam.date = e.target.value; save(); renderCountdown(); };

  // Hours log
  function renderLog() {
    const weekAgo = Date.now() - 7 * 86400000;
    const week = S.log.filter(l => l.t >= weekAgo).reduce((n, l) => n + l.h, 0);
    const total = S.log.reduce((n, l) => n + l.h, 0);
    $("weekHours").textContent = +week.toFixed(2);
    $("totalHours").textContent = +total.toFixed(2);
    $("logList").innerHTML = S.log.slice().reverse().slice(0, 30).map((l) => `
      <li><span><b>${l.s}</b> · ${new Date(l.t).toLocaleDateString()}</span><span>${l.h} h <button data-t="${l.t}" title="Remove">✕</button></span></li>`).join("")
      || `<li class="muted">No sessions logged yet.</li>`;
    $("logList").querySelectorAll("button").forEach(b => b.onclick = () => {
      S.log = S.log.filter(l => String(l.t) !== b.dataset.t); save(); renderLog(); renderSections();
    });
  }
  $("logAdd").onclick = () => {
    const hrs = parseFloat($("logHours").value);
    if (!(hrs > 0)) return;
    S.log.push({ s: $("logSection").value, h: hrs, t: Date.now() });
    $("logHours").value = "";
    save(); renderLog(); renderSections();
  };

  // Section cards
  function renderSections() {
    const regTotal = window.REG_DATA.areas.reduce((n, a) => n + a.topics.length, 0);
    $("sectionGrid").innerHTML = SECTIONS.map(s => {
      const hours = S.log.filter(l => l.s === s.code).reduce((n, l) => n + l.h, 0);
      const pct = s.code === "REG" ? Math.round(regMastered().length / regTotal * 100) : (S.progress[s.code] || 0);
      const status = S.status[s.code] || "Not started";
      return `
        <div class="card section-card">
          <div class="stripe" style="background:${s.color}"></div>
          <div class="row between"><span class="code">${s.code}</span><span class="badge ${s.type}">${s.type === "core" ? "Core" : "Discipline"}</span></div>
          <div class="name">${s.name}</div>
          <div class="row between small"><span>Progress</span><b>${pct}%</b></div>
          <div class="progress"><span style="width:${pct}%;background:${s.color}"></span></div>
          ${s.code === "REG"
            ? `<div class="small muted">Tracked from topics you mark mastered in the mind map</div>`
            : `<input type="range" min="0" max="100" step="5" value="${pct}" data-p="${s.code}" aria-label="${s.code} progress">`}
          <div class="row between small" style="margin-top:8px">
            <span>${+hours.toFixed(2)} h logged</span>
            <select data-s="${s.code}" style="padding:3px 6px;font-size:12px">
              ${["Not started", "Studying", "Scheduled", "Passed ✅"].map(o => `<option ${o === status ? "selected" : ""}>${o}</option>`).join("")}
            </select>
          </div>
          ${s.link ? `<a class="btn" style="margin-top:10px;width:100%;justify-content:center" href="${s.link}">Open REG mind map</a>` : ""}
        </div>`;
    }).join("");
    $("sectionGrid").querySelectorAll("[data-p]").forEach(r => r.oninput = e => {
      S.progress[r.dataset.p] = +e.target.value; save();
      const card = r.closest(".card");
      card.querySelector("b").textContent = e.target.value + "%";
      card.querySelector(".progress span").style.width = e.target.value + "%";
    });
    $("sectionGrid").querySelectorAll("[data-s]").forEach(sel => sel.onchange = e => { S.status[sel.dataset.s] = e.target.value; save(); });
  }

  // REG area progress
  function renderReg() {
    const m = new Set(regMastered());
    $("regAreas").innerHTML = window.REG_DATA.areas.map(a => {
      const done = a.topics.filter((_, i) => m.has(`${a.id}-${i}`)).length;
      const pct = Math.round(done / a.topics.length * 100);
      return `<div style="margin-bottom:10px">
        <div class="row between small"><span>${a.name} <span class="muted">(${a.weight})</span></span><b>${done}/${a.topics.length}</b></div>
        <div class="progress"><span style="width:${pct}%;background:${a.color}"></span></div></div>`;
    }).join("");
  }

  // Practice stats
  try {
    const p = JSON.parse(localStorage.getItem("cpaStudier.regPractice")) || {};
    const h = Object.values(p.history || {});
    const right = h.filter(x => x.last).length;
    $("practiceStat").textContent = h.length
      ? `Practice: ${h.length}/${window.REG_MCQ.length} questions attempted · ${Math.round(right / h.length * 100)}% correct on your latest try`
      : `Practice: ${window.REG_MCQ.length} multiple-choice questions ready.`;
  } catch (e) { /* ignore */ }

  renderCountdown(); renderLog(); renderSections(); renderReg();
})();
