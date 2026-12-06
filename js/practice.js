/* REG practice page: MCQ quizzes (study or timed exam mode) and a searchable common-questions list. */
(function () {
  const D = window.REG_DATA, BANK = window.REG_MCQ, FAQ = window.REG_FAQ;
  const KEY = "cpaStudier.regPractice";
  const SECS_PER_Q = 90;
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const areaOf = id => D.areas.find(a => a.id === id);
  const L = "ABCD";

  BANK.forEach((q, i) => { q.id = i; });

  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  const store = Object.assign({ history: {}, attempts: [] }, load());
  function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { /* storage unavailable */ } }
  function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  const fmtTime = s => `${Math.floor(Math.max(0, s) / 60)}:${String(Math.max(0, s) % 60).padStart(2, "0")}`;

  // ---------- Tabs ----------
  document.querySelectorAll(".tab").forEach(t => t.onclick = () => {
    document.querySelectorAll(".tab").forEach(x => x.classList.toggle("on", x === t));
    $("tab-mcq").hidden = t.dataset.tab !== "mcq";
    $("tab-faq").hidden = t.dataset.tab !== "faq";
  });
  if (location.hash === "#faq") document.querySelector('[data-tab="faq"]').click();

  // ---------- Setup ----------
  const setup = { areas: new Set(D.areas.map(a => a.id)), count: "20", mode: "study" };

  function renderChips() {
    const all = setup.areas.size === D.areas.length;
    $("areaChips").innerHTML =
      `<button class="chip ${all ? "on" : ""}" data-a="all">All areas <span>${BANK.length}</span></button>` +
      D.areas.map(a => {
        const on = !all && setup.areas.has(a.id);
        const n = BANK.filter(q => q.area === a.id).length;
        return `<button class="chip ${on ? "on" : ""}" data-a="${a.id}" style="--c:${a.color}"><i style="background:${a.color}"></i>${esc(a.name)} <span>${n}</span></button>`;
      }).join("");
    $("areaChips").querySelectorAll(".chip").forEach(c => c.onclick = () => {
      const id = c.dataset.a;
      if (id === "all") D.areas.forEach(a => setup.areas.add(a.id));
      else if (setup.areas.size === D.areas.length) { setup.areas.clear(); setup.areas.add(id); }
      else {
        setup.areas.has(id) ? setup.areas.delete(id) : setup.areas.add(id);
        if (!setup.areas.size) D.areas.forEach(a => setup.areas.add(a.id));
      }
      renderChips(); updateInfo();
    });
  }
  $("countSeg").querySelectorAll("button").forEach(b => b.onclick = () => {
    setup.count = b.dataset.v;
    $("countSeg").querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b));
    updateInfo();
  });
  $("modes").querySelectorAll(".mode").forEach(m => m.onclick = () => {
    setup.mode = m.dataset.v;
    $("modes").querySelectorAll(".mode").forEach(x => x.classList.toggle("on", x === m));
    updateInfo();
  });
  $("missedOnly").onchange = updateInfo;

  function pool() {
    let p = BANK.filter(q => setup.areas.has(q.area));
    if ($("missedOnly").checked) p = p.filter(q => store.history[q.id] && !store.history[q.id].last);
    return p;
  }
  function updateInfo() {
    const n = pool().length;
    const take = setup.count === "all" ? n : Math.min(+setup.count, n);
    $("bankInfo").innerHTML = n
      ? `<b>${take}</b> question${take === 1 ? "" : "s"} from a pool of ${n}` + (setup.mode === "exam" ? ` · ⏱ ${fmtTime(take * SECS_PER_Q)} time limit` : "")
      : `No questions match. Pick another area, or turn off “Only questions I've missed.”`;
    $("start").disabled = !n;
  }

  function renderStats() {
    $("stats").innerHTML = D.areas.map(a => {
      const qs = BANK.filter(q => q.area === a.id);
      const seen = qs.filter(q => store.history[q.id]);
      const right = seen.filter(q => store.history[q.id].last).length;
      const pct = seen.length ? Math.round(right / seen.length * 100) : null;
      return `<div class="stat" style="--c:${a.color}">
        <div class="stat-top"><span class="small">${esc(a.name)}</span><span class="small muted">${a.weight}</span></div>
        <div class="stat-num">${pct === null ? "—" : pct + "%"}</div>
        <div class="progress"><span style="width:${seen.length / qs.length * 100}%;background:${a.color}"></span></div>
        <div class="small muted">${seen.length} of ${qs.length} attempted</div></div>`;
    }).join("");
  }

  // ---------- Quiz ----------
  let quiz = null, tick = null;

  $("start").onclick = () => {
    const p = pool();
    const n = setup.count === "all" ? p.length : Math.min(+setup.count, p.length);
    // Shuffle answer order too, so the right letter isn't predictable.
    const mix = q => { const o = shuffle([0, 1, 2, 3]); return { ...q, choices: o.map(k => q.choices[k]), answer: o.indexOf(q.answer) }; };
    quiz = { qs: shuffle(p.slice()).slice(0, n).map(mix), i: 0, picks: [], flags: new Set(), mode: setup.mode, started: Date.now(), limit: n * SECS_PER_Q, confirming: false };
    $("setup").hidden = true; $("results").hidden = true; $("quiz").hidden = false;
    const exam = quiz.mode === "exam";
    $("flag").hidden = !exam; $("flagHint").hidden = !exam; $("timer").hidden = !exam;
    $("submit").textContent = exam ? "Submit exam" : "End quiz";
    clearInterval(tick);
    if (exam) { tick = setInterval(updateTimer, 1000); updateTimer(); }
    showQ();
    window.scrollTo(0, 0);
  };

  function updateTimer() {
    if (!quiz) return;
    const left = quiz.limit - Math.floor((Date.now() - quiz.started) / 1000);
    $("timer").textContent = `⏱ ${fmtTime(left)} left`;
    $("timer").classList.toggle("low", left <= 60);
    if (left <= 0) finish("Time's up");
  }

  function showQ() {
    const q = quiz.qs[quiz.i], a = areaOf(q.area), pick = quiz.picks[quiz.i];
    const revealed = quiz.mode === "study" && pick !== undefined;
    $("qStripe").style.background = a.color;
    $("qArea").textContent = a.name;
    $("qArea").style.color = a.color;
    $("qTopic").textContent = q.topic;
    $("qNum").innerHTML = `Question <b>${quiz.i + 1}</b> of ${quiz.qs.length}`;
    $("qText").textContent = q.q;
    $("choices").innerHTML = q.choices.map((c, k) => {
      let cls = "", tag = "";
      if (revealed) {
        if (k === q.answer) { cls = "right"; tag = `<em>${k === pick ? "Your answer · Correct" : "Correct answer"}</em>`; }
        else if (k === pick) { cls = "wrong"; tag = `<em>Your answer</em>`; }
        else cls = "faded";
      } else if (k === pick) cls = "picked";
      return `<button class="choice ${cls}" data-k="${k}" role="radio" aria-checked="${k === pick}" ${revealed ? "disabled" : ""}>
        <span class="letter">${revealed && k === q.answer ? "✓" : revealed && k === pick ? "✕" : L[k]}</span>
        <span class="ctext">${esc(c)}</span>${tag}</button>`;
    }).join("");
    $("choices").querySelectorAll(".choice").forEach(b => b.onclick = () => pickChoice(+b.dataset.k));
    $("feedback").innerHTML = revealed ? explainHtml(q, pick) : "";
    $("prev").disabled = quiz.i === 0;
    const last = quiz.i === quiz.qs.length - 1;
    $("next").textContent = last ? (quiz.mode === "exam" ? "Review & submit" : "Finish ✓") : "Next →";
    $("next").disabled = quiz.mode === "study" && pick === undefined;
    $("flag").classList.toggle("on", quiz.flags.has(quiz.i));
    $("flag").textContent = quiz.flags.has(quiz.i) ? "🚩 Flagged" : "🚩 Flag";
    renderNav();
  }

  function pickChoice(k) {
    if (quiz.mode === "study" && quiz.picks[quiz.i] !== undefined) return;
    quiz.picks[quiz.i] = k;
    quiz.confirming = false;
    showQ();
    if (quiz.mode === "study") $("feedback").scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function explainHtml(q, k) {
    const ok = k === q.answer;
    return `<div class="explain ${ok ? "ok" : "no"}">
      <div class="explain-head">${ok ? "✅ Correct!" : `❌ Incorrect. The correct answer is <b>${L[q.answer]}</b>.`}</div>
      <div class="explain-body">
        <div class="ex-row"><span class="ex-label">💡 Why</span><p>${esc(q.explain)}</p></div>
        ${q.trap ? `<div class="ex-row trap-row"><span class="ex-label">⚠️ Trap</span><p>${esc(q.trap)}</p></div>` : ""}
      </div></div>`;
  }

  function renderNav() {
    const study = quiz.mode === "study";
    $("navgrid").innerHTML = quiz.qs.map((q, i) => {
      const p = quiz.picks[i];
      let cls = p === undefined ? "" : study ? (p === q.answer ? "ok" : "no") : "done";
      if (i === quiz.i) cls += " cur";
      if (quiz.flags.has(i)) cls += " flagged";
      return `<button class="${cls}" data-i="${i}" aria-label="Question ${i + 1}">${i + 1}</button>`;
    }).join("");
    $("navgrid").querySelectorAll("button").forEach(b => b.onclick = () => { quiz.i = +b.dataset.i; showQ(); });
    $("navLegend").innerHTML = study
      ? `<span><i class="ok"></i>Correct</span><span><i class="no"></i>Incorrect</span><span><i></i>Unanswered</span>`
      : `<span><i class="done"></i>Answered</span><span><i></i>Unanswered</span><span><i class="fl"></i>Flagged</span>`;
    const answered = quiz.picks.filter(p => p !== undefined).length;
    if (study) {
      const right = quiz.qs.filter((q, i) => quiz.picks[i] === q.answer).length;
      $("liveScore").innerHTML = `<div class="ls-num">${right}<span> / ${answered}</span></div><div class="small muted">correct so far</div>`;
    } else {
      $("liveScore").innerHTML = `<div class="ls-num">${answered}<span> / ${quiz.qs.length}</span></div><div class="small muted">answered · ${quiz.flags.size} flagged</div>`;
    }
    $("confirmBox").innerHTML = "";
    if (quiz.confirming) {
      const un = quiz.qs.length - answered;
      const msg = un
        ? `You have <b>${un}</b> unanswered question${un === 1 ? "" : "s"}${quiz.flags.size ? ` and <b>${quiz.flags.size}</b> flagged` : ""}.`
        : quiz.flags.size ? `You still have <b>${quiz.flags.size}</b> flagged question${quiz.flags.size === 1 ? "" : "s"}.` : "All questions answered.";
      $("confirmBox").innerHTML = `<div class="confirm">${msg} Submit now?
        <div class="row" style="margin-top:8px"><button class="btn" id="cancelSubmit">Keep working</button><button class="btn danger" id="confirmSubmit">Submit</button></div></div>`;
      $("cancelSubmit").onclick = () => { quiz.confirming = false; renderNav(); };
      $("confirmSubmit").onclick = () => finish();
    }
  }

  function go(d) {
    const n = quiz.i + d;
    if (n < 0) return;
    if (n >= quiz.qs.length) { requestSubmit(); return; }
    quiz.i = n; showQ();
  }
  function requestSubmit() {
    const answered = quiz.picks.filter(p => p !== undefined).length;
    if (quiz.mode === "study" && answered === quiz.qs.length) return finish();
    quiz.confirming = true; renderNav();
    $("confirmBox").scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  $("next").onclick = () => go(1);
  $("prev").onclick = () => go(-1);
  $("submit").onclick = requestSubmit;
  $("flag").onclick = () => { quiz.flags.has(quiz.i) ? quiz.flags.delete(quiz.i) : quiz.flags.add(quiz.i); showQ(); };

  document.addEventListener("keydown", e => {
    if (!quiz || $("quiz").hidden || e.target.matches("input, select, textarea")) return;
    const k = e.key.toLowerCase();
    const idx = "abcd".includes(k) && k.length === 1 ? "abcd".indexOf(k) : "1234".includes(k) && k.length === 1 ? "1234".indexOf(k) : -1;
    if (idx >= 0) { pickChoice(idx); e.preventDefault(); }
    else if (k === "arrowright" || k === "enter") { if (!$("next").disabled) go(1); e.preventDefault(); }
    else if (k === "arrowleft") { go(-1); e.preventDefault(); }
    else if (k === "f" && quiz.mode === "exam") $("flag").click();
  });

  function finish(reason) {
    clearInterval(tick);
    if (!quiz) return;
    const elapsed = Math.round((Date.now() - quiz.started) / 1000);
    const rows = quiz.qs.map((q, i) => ({ q, k: quiz.picks[i], n: i + 1 }));
    const answered = rows.filter(x => x.k !== undefined);
    answered.forEach(({ q, k }) => {
      const h = store.history[q.id] || { tries: 0, right: 0 };
      h.tries++; if (k === q.answer) h.right++;
      h.last = k === q.answer;
      store.history[q.id] = h;
    });
    const exam = quiz.mode === "exam";
    const right = answered.filter(x => x.k === x.q.answer).length;
    // Exam mode scores blanks as wrong; study mode scores only what you answered.
    const denom = exam ? rows.length : answered.length;
    const pct = denom ? Math.round(right / denom * 100) : 0;
    if (answered.length) store.attempts.push({ t: Date.now(), n: denom, right, mode: quiz.mode });
    save();

    const R = 52, C = 2 * Math.PI * R;
    const ring = `<svg viewBox="0 0 130 130" class="ring"><circle cx="65" cy="65" r="${R}" class="ring-bg"/>
      <circle cx="65" cy="65" r="${R}" class="ring-fg ${pct >= 75 ? "pass" : "fail"}" stroke-dasharray="${C * pct / 100} ${C}" transform="rotate(-90 65 65)"/>
      <text x="65" y="73" text-anchor="middle">${pct}%</text></svg>`;
    const byArea = D.areas.map(a => {
      const xs = rows.filter(x => x.q.area === a.id && (exam || x.k !== undefined));
      if (!xs.length) return "";
      const r = xs.filter(x => x.k === x.q.answer).length, p = Math.round(r / xs.length * 100);
      return `<div class="area-bar"><div class="row between small"><span>${esc(a.name)}</span><b>${r}/${xs.length}</b></div>
        <div class="progress"><span style="width:${p}%;background:${a.color}"></span></div></div>`;
    }).join("");
    const review = rows.filter(x => x.k !== x.q.answer && (exam || x.k !== undefined));

    $("quiz").hidden = true; $("results").hidden = false;
    $("results").innerHTML = `
      <div class="card results-top">
        ${ring}
        <div class="results-main">
          <div class="small muted">${reason ? esc(reason) + " · " : ""}${exam ? "Exam mode" : "Study mode"}</div>
          <h2>${pct >= 75 ? "Nice work! 🎉" : "Keep going 💪"}</h2>
          <div class="results-facts">
            <div><b>${right}</b><span>correct</span></div>
            <div><b>${denom - right}</b><span>${exam ? "missed or blank" : "missed"}</span></div>
            <div><b>${fmtTime(elapsed)}</b><span>time</span></div>
          </div>
          <p class="small muted">${pct >= 75 ? "You're at or above 75." : "Below 75. Work through the review below, then retry with “Only questions I've missed.”"} A quiz percentage isn't the same as the AICPA's 0–99 scaled score.</p>
        </div>
        <div class="results-areas">${byArea}</div>
      </div>
      ${review.length ? `<h2 class="sub-head">Review what you missed (${review.length})</h2>` + review.map(({ q, k, n }) => {
        const a = areaOf(q.area);
        return `<div class="review-card" style="--c:${a.color}">
          <div class="row between small"><span class="q-area" style="color:${a.color}">${esc(a.name)} · ${esc(q.topic)}</span><span class="muted">Q${n}</span></div>
          <div class="review-q">${esc(q.q)}</div>
          <div class="review-choices">${q.choices.map((c, j) => `<div class="rc ${j === q.answer ? "right" : j === k ? "wrong" : ""}"><span class="letter">${j === q.answer ? "✓" : j === k ? "✕" : L[j]}</span><span>${esc(c)}${j === k ? ` <em>your answer</em>` : ""}</span></div>`).join("")}
          ${k === undefined ? `<div class="small muted" style="margin-top:4px">Not answered</div>` : ""}</div>
          ${explainHtml(q, k).replace(/<div class="explain-head">[^]*?<\/div>/, "")}
        </div>`;
      }).join("") : (answered.length ? `<div class="card" style="margin-top:18px;text-align:center">🎉 Perfect score, nothing to review!</div>` : "")}
      <div class="row" style="margin-top:18px">
        <button class="btn primary big" id="again">New quiz</button>
        <a class="btn big" href="reg-mindmap.html">Review on the mind map</a>
      </div>`;
    $("again").onclick = () => { $("results").hidden = true; $("setup").hidden = false; renderStats(); updateInfo(); window.scrollTo(0, 0); };
    quiz = null;
    window.scrollTo(0, 0);
  }

  // ---------- Common questions ----------
  $("faqArea").innerHTML = `<option value="all">All areas + exam format</option>` + D.areas.map(a => `<option value="${a.id}">${esc(a.name)} (${a.weight})</option>`).join("");
  function renderFaq() {
    const term = $("faqSearch").value.trim().toLowerCase();
    const area = $("faqArea").value;
    const hit = (q, a) => !term || (q + " " + a).toLowerCase().includes(term);
    let html = "";
    if (area === "all") {
      const f = FAQ.filter(x => hit(x.q, x.a));
      if (f.length) html += `<div class="sheet-area"><h2 style="background:#1f3a68">About the REG exam</h2>${f.map(qa).join("")}</div>`;
    }
    D.areas.filter(a => area === "all" || a.id === area).forEach(a => {
      const items = a.topics.flatMap(t => t.questions.map(x => ({ ...x, topic: t.name }))).filter(x => hit(x.q, x.a + " " + x.topic));
      if (items.length) html += `<div class="sheet-area"><h2 style="background:${a.color}">${esc(a.name)} <span style="font-weight:400;opacity:.85">· ${a.weight}</span></h2>${items.map(qa).join("")}</div>`;
    });
    $("faqList").innerHTML = html || `<p class="muted">No questions match “${esc(term)}”.</p>`;
  }
  const qa = x => `<details class="qa"><summary>${x.topic ? `<span class="badge" style="margin-right:6px">${esc(x.topic)}</span>` : ""}${esc(x.q)}</summary><div>${esc(x.a)}</div></details>`;
  $("faqSearch").oninput = renderFaq;
  $("faqArea").onchange = renderFaq;
  $("expandFaq").onclick = () => {
    const all = [...document.querySelectorAll("#faqList details")];
    const open = all.some(d => !d.open);
    all.forEach(d => d.open = open);
    $("expandFaq").textContent = open ? "Collapse all" : "Expand all";
  };

  renderChips(); updateInfo(); renderStats(); renderFaq();
})();
