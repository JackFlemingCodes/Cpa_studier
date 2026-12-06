/* Interactive two-sided mind map for the REG study sheet. */
(function () {
  const D = window.REG_DATA;
  const SVGNS = "http://www.w3.org/2000/svg";
  const STORE = "cpaStudier.regMastered";

  const svg = document.getElementById("map");
  const panel = document.getElementById("panel");
  const stage = document.getElementById("stage");

  const state = {
    open: new Set(D.areas.map(a => a.id)),
    selected: "root",
    trapMode: false,
    query: "",
    zoom: 1,
    mastered: new Set(load())
  };

  function load() {
    try { return JSON.parse(localStorage.getItem(STORE)) || []; } catch (e) { return []; }
  }
  function save() {
    try { localStorage.setItem(STORE, JSON.stringify([...state.mastered])); } catch (e) { /* storage unavailable */ }
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  const topicId = (a, i) => `${a.id}-${i}`;
  const allTopics = () => D.areas.flatMap(a => a.topics.map((t, i) => ({ area: a, topic: t, id: topicId(a, i) })));

  function matches(t) {
    if (!state.query) return true;
    const hay = [t.name, t.summary, ...t.key, t.example, ...t.traps, ...t.questions.map(q => q.q + " " + q.a)].join(" ").toLowerCase();
    return hay.includes(state.query);
  }

  // ---------- Layout ----------
  const AREA_DX = 215, TOPIC_DX = 360, ROW = 46, GAP = 26;
  let W = 1320, CX = W / 2;
  function labelW(t, id) { return textW((state.mastered.has(id) ? "✓ " : "") + t.name, 15) + 30 + (state.trapMode ? 30 : 0); }
  function sizeCanvas() {
    const maxTw = Math.max(...D.areas.flatMap(a => a.topics.map((t, i) => labelW(t, topicId(a, i)))));
    W = Math.round(2 * (TOPIC_DX + maxTw + 24));
    CX = W / 2;
  }
  const sides = { right: ["a1", "a2", "a3"], left: ["a4", "a5"] };

  function el(tag, attrs, parent) {
    const n = document.createElementNS(SVGNS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  function textW(s, size) { return s.length * size * 0.56; }
  function splitTwo(s) {
    const words = s.split(" ");
    if (s.length < 22) return [s];
    let best = 1, bestDiff = Infinity;
    for (let i = 1; i < words.length; i++) {
      const d = Math.abs(words.slice(0, i).join(" ").length - words.slice(i).join(" ").length);
      if (d < bestDiff) { bestDiff = d; best = i; }
    }
    return [words.slice(0, best).join(" "), words.slice(best).join(" ")];
  }

  function layoutSide(ids) {
    let y = 0;
    const out = [];
    ids.forEach(id => {
      const a = D.areas.find(x => x.id === id);
      const rows = state.open.has(id) ? a.topics.length : 1;
      const ys = [];
      for (let i = 0; i < rows; i++) { ys.push(y); y += ROW; }
      out.push({ a, ys, mid: (ys[0] + ys[ys.length - 1]) / 2 });
      y += GAP;
    });
    return { groups: out, h: y - GAP };
  }

  function render() {
    svg.innerHTML = "";
    sizeCanvas();
    const R = layoutSide(sides.right), L = layoutSide(sides.left);
    const H = Math.max(R.h, L.h, 420) + 60;
    const CY = H / 2;
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.setAttribute("width", W * state.zoom);
    svg.setAttribute("height", H * state.zoom);

    const links = el("g", {}, svg);
    const nodes = el("g", {}, svg);

    // Root
    const rootSel = state.selected === "root";
    const rg = el("g", { class: "node" + (rootSel ? " selected" : "") }, nodes);
    el("rect", { x: CX - 120, y: CY - 40, width: 240, height: 80, rx: 40, fill: "#1f3a68" }, rg);
    const rt = el("text", { x: CX, y: CY - 4, "text-anchor": "middle", fill: "#fff", "font-size": 24, "font-weight": 800 }, rg);
    rt.textContent = "REG";
    const rs = el("text", { x: CX, y: CY + 20, "text-anchor": "middle", fill: "#cfd9ee", "font-size": 13 }, rg);
    rs.textContent = "Taxation & Regulation";
    rg.addEventListener("click", () => select("root"));

    [["right", R], ["left", L]].forEach(([side, S]) => {
      const dir = side === "right" ? 1 : -1;
      const top = CY - S.h / 2;
      S.groups.forEach(g => {
        const a = g.a;
        const ay = top + g.mid;
        const ax = CX + dir * AREA_DX;
        const lines = splitTwo(a.name);
        const aw = 236, ah = 72;
        const areaMatch = a.topics.some(matches);
        const dimArea = state.query && !areaMatch;

        // Root → area link
        const rx = CX + dir * 120, aEdge = ax - dir * aw / 2;
        el("path", { class: "link" + (dimArea ? " dim" : ""), stroke: a.color,
          d: `M${rx},${CY} C${(rx + aEdge) / 2},${CY} ${(rx + aEdge) / 2},${ay} ${aEdge},${ay}` }, links);

        const ag = el("g", { class: "node" + (state.selected === a.id ? " selected" : "") + (dimArea ? " dim" : "") }, nodes);
        el("rect", { x: ax - aw / 2, y: ay - ah / 2, width: aw, height: ah, rx: 14, fill: a.color }, ag);
        lines.forEach((ln, i) => {
          const t = el("text", { x: ax, y: ay - (lines.length - 1) * 8 + i * 17 - 5, "text-anchor": "middle", fill: "#fff", "font-size": 15, "font-weight": 700 }, ag);
          t.textContent = ln;
        });
        const done = a.topics.filter((_, i) => state.mastered.has(topicId(a, i))).length;
        const w = el("text", { x: ax, y: ay + ah / 2 - 9, "text-anchor": "middle", fill: "rgba(255,255,255,.9)", "font-size": 12.5 }, ag);
        const trapCount = a.topics.reduce((n, t) => n + t.traps.length, 0);
        w.textContent = `${a.weight} · ${done}/${a.topics.length} mastered` + (state.trapMode ? ` · ⚠ ${trapCount}` : "") + (state.open.has(a.id) ? "" : "  ▸");
        ag.addEventListener("click", () => {
          if (state.selected === a.id) { state.open.has(a.id) ? state.open.delete(a.id) : state.open.add(a.id); }
          else state.open.add(a.id);
          select(a.id);
        });

        if (!state.open.has(a.id)) return;
        a.topics.forEach((t, i) => {
          const id = topicId(a, i);
          const ty = top + g.ys[i];
          const label = (state.mastered.has(id) ? "✓ " : "") + t.name;
          const tw = labelW(t, id);
          const tx = dir === 1 ? CX + TOPIC_DX : CX - TOPIC_DX - tw;
          const inner = dir === 1 ? tx : tx + tw;
          const outer = ax + dir * aw / 2;
          const hit = matches(t);
          el("path", { class: "link" + (hit ? "" : " dim"), stroke: a.color,
            d: `M${outer},${ay} C${(outer + inner) / 2},${ay} ${(outer + inner) / 2},${ty} ${inner},${ty}` }, links);

          const tg = el("g", { class: "node" + (state.selected === id ? " selected" : "") + (hit ? "" : " dim") }, nodes);
          const mastered = state.mastered.has(id);
          el("rect", { x: tx, y: ty - 17, width: tw, height: 34, rx: 17,
            fill: mastered ? "#e6f6ee" : "#fff", stroke: mastered ? "#1f9d63" : a.color, "stroke-width": 1.6 }, tg);
          const tt = el("text", { x: tx + 15, y: ty + 5, fill: "#1d2030", "font-size": 15, "font-weight": 500 }, tg);
          tt.textContent = label;
          if (state.trapMode) {
            const bx = tx + tw - 20;
            el("circle", { cx: bx, cy: ty, r: 11, fill: "#d64545" }, tg);
            const bt = el("text", { x: bx, y: ty + 4, "text-anchor": "middle", fill: "#fff", "font-size": 11.5, "font-weight": 700 }, tg);
            bt.textContent = t.traps.length;
          }
          tg.addEventListener("click", () => select(id));
        });
      });
    });
  }

  // ---------- Detail panel ----------
  function select(id) {
    state.selected = id;
    render();
    renderPanel();
  }

  function renderPanel() {
    const id = state.selected;
    if (id === "root") {
      const total = allTopics().length;
      panel.innerHTML = `
        <span class="area-chip" style="background:#1f3a68">Overview</span>
        <h2>${esc(D.title)}</h2>
        <div class="muted small">${esc(D.meta)}</div>
        <h4>Blueprint weights</h4>
        ${D.areas.map(a => `
          <div class="row between small" style="margin-bottom:4px"><span><i style="display:inline-block;width:10px;height:10px;border-radius:3px;background:${a.color};margin-right:6px"></i>${esc(a.name)}</span><b>${a.weight}</b></div>`).join("")}
        <h4>How to use this map</h4>
        <ul class="small">
          <li>Click an <b>area</b> to see its topics. Click it again to collapse it.</li>
          <li>Click a <b>topic</b> for key rules, a worked example, common questions and exam traps.</li>
          <li><b>Trap mode</b> shows how many traps each topic has.</li>
          <li>Mark topics <b>mastered</b> as you go (${state.mastered.size}/${total} so far). Your dashboard tracks this.</li>
        </ul>
        <h4>⚠️ Exam traps across REG</h4>
        ${D.rootTraps.map(t => `<div class="trap">${esc(t)}</div>`).join("")}
        <p class="small muted" style="margin-top:14px">Dollar amounts and phase-outs change every tax year, and new tax law phases in six months after it takes effect. Check figures against the current AICPA blueprint for your testing window.</p>`;
      return;
    }
    const area = D.areas.find(a => a.id === id);
    if (area) {
      panel.innerHTML = `
        <span class="area-chip" style="background:${area.color}">${area.weight} of the exam</span>
        <h2>${esc(area.name)}</h2>
        <h4>Topics</h4>
        ${area.topics.map((t, i) => `
          <div class="topic-link" data-go="${topicId(area, i)}">
            ${state.mastered.has(topicId(area, i)) ? "✅ " : ""}<b>${esc(t.name)}</b><br><span class="small muted">${esc(t.summary)}</span>
          </div>`).join("")}`;
      panel.querySelectorAll("[data-go]").forEach(n => n.addEventListener("click", () => select(n.dataset.go)));
      return;
    }
    const [aid, idx] = id.split("-");
    const a = D.areas.find(x => x.id === aid), t = a.topics[+idx];
    const done = state.mastered.has(id);
    panel.innerHTML = `
      <span class="area-chip" style="background:${a.color}">${esc(a.name)}</span>
      <h2>${esc(t.name)}</h2>
      <div class="muted">${esc(t.summary)}</div>
      ${state.trapMode ? trapsHtml(t) : ""}
      <h4>📌 Key rules</h4>
      <ul>${t.key.map(k => `<li>${esc(k)}</li>`).join("")}</ul>
      <h4>🧮 Example</h4>
      <div class="example">${esc(t.example)}</div>
      <h4>❓ Commonly asked</h4>
      ${t.questions.map(q => `<details class="qa"><summary>${esc(q.q)}</summary><div>${esc(q.a)}</div></details>`).join("")}
      ${state.trapMode ? "" : trapsHtml(t)}
      <button class="btn mastered-toggle ${done ? "done" : ""}" id="masterBtn">${done ? "✓ Mastered (click to undo)" : "Mark as mastered"}</button>`;
    document.getElementById("masterBtn").addEventListener("click", () => {
      done ? state.mastered.delete(id) : state.mastered.add(id);
      save();
      select(id);
    });
  }
  function trapsHtml(t) {
    return `<h4>⚠️ Exam traps</h4>${t.traps.map(x => `<div class="trap">${esc(x)}</div>`).join("")}`;
  }

  // ---------- Study sheet ----------
  function renderSheet() {
    const sheet = document.getElementById("sheet");
    sheet.innerHTML = `
      <div class="row between" style="margin-bottom:14px">
        <h2 style="margin:0">REG study sheet</h2>
        <div class="row"><button class="btn" onclick="window.print()">🖨 Print</button><button class="btn primary" id="backMap">← Back to map</button></div>
      </div>
      <div class="card" style="margin-bottom:18px"><h3>⚠️ Exam traps across REG</h3><ul>${D.rootTraps.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>
      ${D.areas.map(a => `
        <div class="sheet-area">
          <h2 style="background:${a.color}">${esc(a.name)} <span style="font-weight:400;opacity:.85">· ${a.weight}</span></h2>
          ${a.topics.map(t => `
            <div class="sheet-topic">
              <h3>${esc(t.name)}</h3>
              <div class="muted small">${esc(t.summary)}</div>
              <ul>${t.key.map(k => `<li>${esc(k)}</li>`).join("")}</ul>
              <div class="example"><b>Example:</b> ${esc(t.example)}</div>
              <p class="small"><b>Q&amp;A:</b> ${t.questions.map(q => `<br><b>Q:</b> ${esc(q.q)} <b>A:</b> ${esc(q.a)}`).join("")}</p>
              ${t.traps.map(x => `<div class="trap">${esc(x)}</div>`).join("")}
            </div>`).join("")}
        </div>`).join("")}`;
    document.getElementById("backMap").addEventListener("click", toggleSheet);
  }
  function toggleSheet() {
    const sheet = document.getElementById("sheet");
    const showing = sheet.classList.toggle("show");
    document.getElementById("mmWrap").style.display = showing ? "none" : "";
    if (showing) { renderSheet(); window.scrollTo(0, 0); }
  }

  // ---------- Flashcards ----------
  let deck = [], pos = 0;
  function openQuiz() {
    deck = allTopics().flatMap(x => [
      ...x.topic.questions.map(q => ({ topic: x.topic.name, q: q.q, a: q.a })),
      ...x.topic.traps.map(tr => ({ topic: x.topic.name + " · trap", q: `What's the trap to watch for in “${x.topic.name}”?`, a: tr }))
    ]).sort(() => Math.random() - 0.5);
    pos = 0;
    document.getElementById("modal").classList.add("open");
    showCard();
  }
  function showCard() {
    const c = deck[pos % deck.length];
    document.getElementById("fTopic").textContent = c.topic;
    document.getElementById("fCount").textContent = `${(pos % deck.length) + 1} / ${deck.length}`;
    document.getElementById("fQ").textContent = c.q;
    const A = document.getElementById("fA");
    A.textContent = c.a;
    A.classList.remove("show");
  }

  // ---------- Wire up ----------
  document.getElementById("meta").textContent = D.meta;
  document.getElementById("legend").innerHTML = D.areas.map(a => `<span><i style="background:${a.color}"></i>${esc(a.name)} (${a.weight})</span>`).join("");
  document.getElementById("expandAll").onclick = () => { D.areas.forEach(a => state.open.add(a.id)); render(); };
  document.getElementById("collapseAll").onclick = () => { state.open.clear(); render(); };
  document.getElementById("trapMode").onclick = e => { state.trapMode = !state.trapMode; e.currentTarget.classList.toggle("on", state.trapMode); render(); renderPanel(); };
  document.getElementById("zoomIn").onclick = () => { state.zoom = Math.min(2, state.zoom + 0.15); render(); };
  document.getElementById("zoomOut").onclick = () => { state.zoom = Math.max(0.4, state.zoom - 0.15); render(); };
  document.getElementById("sheetBtn").onclick = toggleSheet;
  document.getElementById("quiz").onclick = openQuiz;
  document.getElementById("fShow").onclick = () => document.getElementById("fA").classList.add("show");
  document.getElementById("fNext").onclick = () => { pos++; showCard(); };
  document.getElementById("fClose").onclick = () => document.getElementById("modal").classList.remove("open");
  document.getElementById("modal").addEventListener("click", e => { if (e.target.id === "modal") e.target.classList.remove("open"); });
  document.getElementById("search").addEventListener("input", e => {
    state.query = e.target.value.trim().toLowerCase();
    if (state.query) D.areas.forEach(a => { if (a.topics.some(matches)) state.open.add(a.id); });
    render();
  });

  // Fit the map to the stage width on first load.
  sizeCanvas();
  state.zoom = Math.max(0.5, Math.min(1, (stage.clientWidth - 20) / W));
  render();
  renderPanel();
  const deep = location.hash.replace("#", "");
  if (deep) select(deep);
})();
