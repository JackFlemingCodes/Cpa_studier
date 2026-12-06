/* REG practice page: MCQ quizzes (study or exam mode) and a searchable common-questions list. */
(function () {
  const D = window.REG_DATA, BANK = window.REG_MCQ, FAQ = window.REG_FAQ;
  const KEY = "cpaStudier.regPractice";
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const areaOf = id => D.areas.find(a => a.id === id);
  const LETTERS = "ABCD";

  // Each question's stable id is its index in the bank.
  BANK.forEach((q, i) => { q.id = i; });

  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  const store = Object.assign({ history: {}, attempts: [] }, load());
  function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { /* storage unavailable */ } }

  // ---------- Tabs ----------
  document.querySelectorAll(".tab").forEach(t => t.onclick = () => {
    document.querySelectorAll(".tab").forEach(x => x.classList.toggle("on", x === t));
    $("tab-mcq").hidden = t.dataset.tab !== "mcq";
    $("tab-faq").hidden = t.dataset.tab !== "faq";
  });
  if (location.hash === "#faq") document.querySelector('[data-tab="faq"]').click();

  // ---------- Setup ----------
  const areaOpts = `<option value="all">All areas</option>` + D.areas.map(a => `<option value="${a.id}">${esc(a.name)} (${a.weight})</option>`).join("");
  $("area").innerHTML = areaOpts;
  $("faqArea").innerHTML = areaOpts.replace("All areas", "All areas + exam format");
  $("bankInfo").textContent = `${BANK.length} questions in the bank. Each one explains the right answer and the trap answer most people pick.`;

  function renderStats() {
    $("stats").innerHTML = D.areas.map(a => {
      const qs = BANK.filter(q => q.area === a.id);
      const seen = qs.filter(q => store.history[q.id]);
      const right = seen.filter(q => store.history[q.id].last).length;
      const pct = seen.length ? Math.round(right / seen.length * 100) : null;
      return `<div class="stat" style="border-top:4px solid ${a.color}">
        <div class="small muted">${esc(a.name)}</div>
        <div class="stat-num">${pct === null ? "—" : pct + "%"}</div>
        <div class="small muted">${seen.length}/${qs.length} attempted · ${right} correct last try</div></div>`;
    }).join("");
  }

  // ---------- Quiz ----------
  let quiz = null;
  function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  $("start").onclick = () => {
    let pool = BANK.filter(q => $("area").value === "all" || q.area === $("area").value);
    if ($("missedOnly").checked) pool = pool.filter(q => store.history[q.id] && !store.history[q.id].last);
    if (!pool.length) { $("bankInfo").textContent = "No questions match. Try another area, or turn off “Only questions I've missed.”"; return; }
    const n = $("count").value === "all" ? pool.length : Math.min(+$("count").value, pool.length);
    // Shuffle answer order too, so the right letter isn't predictable.
    const mix = q => { const order = shuffle([0, 1, 2, 3]); return { ...q, choices: order.map(o => q.choices[o]), answer: order.indexOf(q.answer) }; };
    quiz = { qs: shuffle(pool.slice()).slice(0, n).map(mix), i: 0, picks: [], mode: $("mode").value };
    $("setup").hidden = true; $("results").hidden = true; $("quiz").hidden = false;
    showQ();
  };

  function showQ() {
    const q = quiz.qs[quiz.i], a = areaOf(q.area);
    $("qTopic").textContent = `${a.name} · ${q.topic}`;
    $("qTopic").style.background = a.color; $("qTopic").style.color = "#fff";
    $("qCount").textContent = `Question ${quiz.i + 1} of ${quiz.qs.length}`;
    $("qBar").style.width = `${quiz.i / quiz.qs.length * 100}%`;
    $("qText").textContent = q.q;
    $("feedback").innerHTML = "";
    $("next").disabled = true;
    $("next").textContent = quiz.i === quiz.qs.length - 1 ? "Finish ✓" : "Next →";
    $("choices").innerHTML = q.choices.map((c, k) => `<button class="choice" data-k="${k}"><b>${LETTERS[k]}</b><span>${esc(c)}</span></button>`).join("");
    $("choices").querySelectorAll(".choice").forEach(b => b.onclick = () => pick(+b.dataset.k));
  }

  function pick(k) {
    const q = quiz.qs[quiz.i];
    const buttons = $("choices").querySelectorAll(".choice");
    if (quiz.mode === "exam") {
      quiz.picks[quiz.i] = k;
      buttons.forEach((b, j) => b.classList.toggle("picked", j === k));
      $("next").disabled = false;
      return;
    }
    if (quiz.picks[quiz.i] !== undefined) return; // study mode: one answer per question
    quiz.picks[quiz.i] = k;
    buttons.forEach((b, j) => {
      b.disabled = true;
      if (j === q.answer) b.classList.add("right");
      else if (j === k) b.classList.add("wrong");
    });
    $("feedback").innerHTML = explainHtml(q, k);
    $("next").disabled = false;
  }

  function explainHtml(q, k) {
    const ok = k === q.answer;
    return `<div class="verdict ${ok ? "ok" : "no"}">${ok ? "✅ Correct" : `❌ Not quite. The answer is ${LETTERS[q.answer]}.`}</div>
      <div class="example" style="margin-top:10px"><b>Why:</b> ${esc(q.explain)}</div>
      ${q.trap ? `<div class="trap" style="margin-top:8px"><b>⚠️ Exam trap:</b> ${esc(q.trap)}</div>` : ""}`;
  }

  $("next").onclick = () => {
    if (quiz.i < quiz.qs.length - 1) { quiz.i++; showQ(); } else finish();
  };
  $("quit").onclick = () => finish(true);

  function finish(early) {
    const answered = quiz.qs.map((q, i) => ({ q, k: quiz.picks[i] })).filter(x => x.k !== undefined);
    answered.forEach(({ q, k }) => {
      const h = store.history[q.id] || { tries: 0, right: 0 };
      h.tries++; if (k === q.answer) h.right++;
      h.last = k === q.answer;
      store.history[q.id] = h;
    });
    const right = answered.filter(x => x.k === x.q.answer).length;
    const pct = answered.length ? Math.round(right / answered.length * 100) : 0;
    if (answered.length) store.attempts.push({ t: Date.now(), n: answered.length, right });
    save();

    const byArea = D.areas.map(a => {
      const xs = answered.filter(x => x.q.area === a.id);
      return xs.length ? `<div class="row between small"><span>${esc(a.name)}</span><b>${xs.filter(x => x.k === x.q.answer).length}/${xs.length}</b></div>` : "";
    }).join("");
    const missed = answered.filter(x => x.k !== x.q.answer);

    $("quiz").hidden = true; $("results").hidden = false;
    $("results").innerHTML = `
      <div class="row between">
        <div><h2 style="margin:0">${early ? "Quiz ended" : "Quiz complete"}</h2>
        <div class="muted small">${answered.length} answered</div></div>
        <div class="score ${pct >= 75 ? "pass" : "fail"}">${pct}%</div>
      </div>
      <p class="small muted">${pct >= 75 ? "At or above 75. Keep it up." : "Below 75. Review the explanations below, then retry with “Only questions I've missed.”"} (A quiz percentage isn't the same as the AICPA's 0–99 scaled score.)</p>
      ${byArea}
      ${missed.length ? `<h3 style="margin-top:20px">Review what you missed (${missed.length})</h3>` +
        missed.map(({ q, k }) => `<div class="sheet-topic">
          <div class="small muted">${esc(q.topic)}</div>
          <b>${esc(q.q)}</b>
          <div class="small" style="margin:6px 0">Your answer: <span style="color:var(--bad)">${LETTERS[k]}. ${esc(q.choices[k])}</span><br>
          Correct: <span style="color:var(--good)">${LETTERS[q.answer]}. ${esc(q.choices[q.answer])}</span></div>
          ${explainHtml(q, k).replace(/<div class="verdict[^]*?<\/div>/, "")}</div>`).join("")
        : (answered.length ? `<p>🎉 No misses!</p>` : "")}
      <div class="row" style="margin-top:16px">
        <button class="btn primary" id="again">New quiz</button>
        <a class="btn" href="reg-mindmap.html">Review on the mind map</a>
      </div>`;
    $("again").onclick = () => { $("results").hidden = true; $("setup").hidden = false; renderStats(); window.scrollTo(0, 0); };
    window.scrollTo(0, 0);
  }

  // ---------- Common questions ----------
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

  renderStats();
  renderFaq();
})();
