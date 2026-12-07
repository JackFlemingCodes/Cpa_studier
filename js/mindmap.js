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
    mastered: new Set(load()),
    showLinks: true,   // faint background of every cross-link
    theme: null,       // connection theme filter
    view: "tree",      // "tree" or "web"
    hover: null
  };
  const LK = window.REG_LINKS || { themes: [], links: [] };
  const themeOf = id => LK.themes.find(t => t.id === id);
  const isTopic = id => /^a\d+-\d+$/.test(id || "");
  function topicInfo(id) { const [aid, i] = id.split("-"); const a = D.areas.find(x => x.id === aid); return { a, t: a.topics[+i] }; }
  const linksOf = id => LK.links.filter(l => l.from === id || l.to === id);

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
    svg.classList.toggle("web", state.view === "web");
    if (state.view === "web") renderWeb(); else renderTree();
    applyHighlight();
  }

  function renderTree() {
    sizeCanvas();
    const R = layoutSide(sides.right), L = layoutSide(sides.left);
    const H = Math.max(R.h, L.h, 420) + 60;
    const CY = H / 2;
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.setAttribute("width", W * state.zoom);
    svg.setAttribute("height", H * state.zoom);

    const links = el("g", { class: "tree-links" }, svg);
    const cross = el("g", {}, svg);
    const nodes = el("g", {}, svg);
    const anchors = {};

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

        const ag = el("g", { class: "node" + (state.selected === a.id ? " selected" : "") + (dimArea ? " dim" : ""), "data-area": a.id }, nodes);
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

        if (!state.open.has(a.id)) {
          a.topics.forEach((_, i) => { anchors[topicId(a, i)] = { x: ax + dir * aw / 2, y: ay, dir: -dir }; });
          return;
        }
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

          anchors[id] = { x: inner, y: ty, dir };
          const tg = el("g", { class: "node topic" + (state.selected === id ? " selected" : "") + (hit ? "" : " dim"), "data-id": id }, nodes);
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
          hoverable(tg, id);
        });
      });
    });

    // Cross-links between related topics.
    LK.links.forEach(l => {
      const p1 = anchors[l.from], p2 = anchors[l.to];
      if (!p1 || !p2 || (p1.x === p2.x && p1.y === p2.y)) return;
      let d;
      if (p1.dir === p2.dir) {
        const k = 70 + Math.abs(p2.y - p1.y) * 0.45;
        d = `M${p1.x},${p1.y} C${p1.x - p1.dir * k},${p1.y} ${p2.x - p2.dir * k},${p2.y} ${p2.x},${p2.y}`;
      } else {
        const k = Math.abs(p1.x - p2.x) * 0.38;
        d = `M${p1.x},${p1.y} C${p1.x - p1.dir * k},${p1.y} ${p2.x - p2.dir * k},${p2.y} ${p2.x},${p2.y}`;
      }
      crossPath(cross, d, l);
    });
  }

  function crossPath(parent, d, l) {
    const th = themeOf(l.theme);
    const p = el("path", { class: "xlink", d, stroke: th ? th.color : "#888", "data-from": l.from, "data-to": l.to, "data-theme": l.theme }, parent);
    const t = el("title", {}, p);
    t.textContent = `${topicInfo(l.from).t.name} → ${topicInfo(l.to).t.name}: ${l.why}`;
  }

  function hoverable(g, id) {
    g.addEventListener("mouseenter", () => { state.hover = id; applyHighlight(); });
    g.addEventListener("mouseleave", () => { state.hover = null; applyHighlight(); });
  }

  // ---------- Web (circular) view ----------
  function renderWeb() {
    const S = 1360, C = S / 2, R = 360;
    const SHORT = { a1: "Ethics & Procedures", a2: "Business Law", a3: "Property Transactions", a4: "Individuals", a5: "Entities" };
    svg.setAttribute("viewBox", `0 0 ${S} ${S}`);
    const fit = Math.min(stage.clientWidth - 20, Math.max(560, stage.clientHeight - 20));
    svg.setAttribute("width", fit * state.zoom / baseZoom);
    svg.setAttribute("height", fit * state.zoom / baseZoom);

    const slots = [];
    D.areas.forEach(a => { a.topics.forEach((t, i) => slots.push({ a, t, id: topicId(a, i) })); slots.push(null); });
    const step = 2 * Math.PI / slots.length;
    const ang = i => -Math.PI / 2 + (i + 0.5) * step;
    const pt = (r, t) => [C + r * Math.cos(t), C + r * Math.sin(t)];
    const pos = {};
    slots.forEach((s, i) => { if (s) pos[s.id] = ang(i); });

    const bg = el("g", {}, svg), cross = el("g", {}, svg), nodes = el("g", {}, svg);
    const ct = el("text", { x: C, y: C + 22, "text-anchor": "middle", "font-size": 64, "font-weight": 800, fill: "#1f3a68", opacity: .08 }, bg);
    ct.textContent = "REG";

    // Area arcs + curved labels
    D.areas.forEach((a, k) => {
      const ids = a.topics.map((_, i) => topicId(a, i));
      const t0 = pos[ids[0]] - step * 0.42, t1 = pos[ids[ids.length - 1]] + step * 0.42;
      const r = R - 20;
      const [x0, y0] = pt(r, t0), [x1, y1] = pt(r, t1);
      const g = el("g", { class: "node" + (state.selected === a.id ? " selected" : ""), "data-area": a.id }, bg);
      el("path", { d: `M${x0},${y0} A${r},${r} 0 0 1 ${x1},${y1}`, stroke: a.color, "stroke-width": 12, fill: "none", "stroke-linecap": "round", class: "web-arc" }, g);
      const mid = (t0 + t1) / 2, bottom = Math.sin(mid) > 0.15;
      const lr = bottom ? R - 34 : R - 44;
      const [lx0, ly0] = pt(lr, t0), [lx1, ly1] = pt(lr, t1);
      const pid = `arcpath-${a.id}`;
      el("path", { id: pid, d: bottom ? `M${lx1},${ly1} A${lr},${lr} 0 0 0 ${lx0},${ly0}` : `M${lx0},${ly0} A${lr},${lr} 0 0 1 ${lx1},${ly1}`, fill: "none" }, g);
      const tx = el("text", { "font-size": 15, "font-weight": 700, fill: a.color }, g);
      const tp = el("textPath", { href: `#${pid}`, startOffset: "50%", "text-anchor": "middle" }, tx);
      tp.textContent = `${SHORT[a.id] || a.name} · ${a.weight}`;
      g.addEventListener("click", () => select(a.id));
    });

    // Chords
    LK.links.forEach(l => {
      if (pos[l.from] === undefined || pos[l.to] === undefined) return;
      const [x1, y1] = pt(R - 30, pos[l.from]), [x2, y2] = pt(R - 30, pos[l.to]);
      const cx = C + ((x1 + x2) / 2 - C) * 0.18, cy = C + ((y1 + y2) / 2 - C) * 0.18;
      crossPath(cross, `M${x1},${y1} Q${cx},${cy} ${x2},${y2}`, l);
    });

    // Topic dots + radial labels
    slots.forEach(s => {
      if (!s) return;
      const t = pos[s.id], deg = t * 180 / Math.PI, left = Math.cos(t) < 0;
      const [x, y] = pt(R, t), [lx, ly] = pt(R + 22, t);
      const mastered = state.mastered.has(s.id);
      const g = el("g", { class: "node topic" + (state.selected === s.id ? " selected" : "") + (matches(s.t) ? "" : " dim"), "data-id": s.id }, nodes);
      el("circle", { cx: x, cy: y, r: 22, fill: "transparent" }, g);
      const n = linksOf(s.id).length;
      el("circle", { cx: x, cy: y, r: 6 + n * 1.2, fill: mastered ? "#1f9d63" : "#fff", stroke: s.a.color, "stroke-width": 3.5, class: "web-dot" }, g);
      const label = el("text", { x: lx, y: ly + 5, "font-size": 16, "font-weight": 500, fill: "#1d2030",
        "text-anchor": left ? "end" : "start", transform: `rotate(${left ? deg + 180 : deg} ${lx} ${ly})` }, g);
      label.textContent = (mastered ? "✓ " : "") + s.t.name;
      g.addEventListener("click", () => select(s.id));
      hoverable(g, s.id);
    });
  }

  // ---------- Highlighting ----------
  function applyHighlight() {
    const f = state.hover || (isTopic(state.selected) ? state.selected : null);
    const th = state.theme;
    const related = new Set();
    svg.querySelectorAll(".xlink").forEach(p => {
      const a = p.getAttribute("data-from"), b = p.getAttribute("data-to"), t = p.getAttribute("data-theme");
      let cls = "xlink";
      if (th && t !== th) cls += " off";
      else if (f) { if (a === f || b === f) { cls += " hot"; related.add(a); related.add(b); } else cls += " off"; }
      else if (th) { cls += " hot"; related.add(a); related.add(b); }
      else if (!state.showLinks) cls += " off";
      p.setAttribute("class", cls);
    });
    const active = !!(f || th);
    svg.classList.toggle("focusing", active);
    svg.querySelectorAll(".topic").forEach(n => {
      const id = n.getAttribute("data-id");
      n.classList.toggle("fade", active && id !== f && !related.has(id));
      n.classList.toggle("linked", active && id !== f && related.has(id));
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
        <h4>🔗 How REG connects</h4>
        <p class="small muted" style="margin-top:0">Dashed lines link related topics across areas. Click a theme to trace it through the whole exam.</p>
        ${LK.themes.map(t => `<div class="theme-row ${state.theme === t.id ? "on" : ""}" data-theme="${t.id}" style="--tc:${t.color}">
          <b>${esc(t.name)}</b> <span class="small muted">· ${LK.links.filter(l => l.theme === t.id).length} links</span><div class="small">${esc(t.desc)}</div></div>`).join("")}
        <h4>How to use this map</h4>
        <ul class="small">
          <li>Click an <b>area</b> to see its topics. Click it again to collapse it.</li>
          <li><b>Hover</b> over a topic to light up everything it connects to. <b>Click</b> it for key rules, a worked example, connections, common questions and exam traps.</li>
          <li>Switch to <b>🕸 Web view</b> to see every connection at once on a circle.</li>
          <li><b>Trap mode</b> shows how many traps each topic has.</li>
          <li>Mark topics <b>mastered</b> as you go (${state.mastered.size}/${total} so far). Your dashboard tracks this.</li>
        </ul>
        <h4>⚠️ Exam traps across REG</h4>
        ${D.rootTraps.map(t => `<div class="trap">${esc(t)}</div>`).join("")}
        <p class="small muted" style="margin-top:14px">Dollar amounts and phase-outs change every tax year, and new tax law phases in six months after it takes effect. Check figures against the current AICPA blueprint for your testing window.</p>`;
      panel.querySelectorAll("[data-theme]").forEach(n => n.addEventListener("click", () => setTheme(n.getAttribute("data-theme"))));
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
          </div>`).join("")}
        ${(() => {
          const out = LK.links.filter(l => (l.from.split("-")[0] === area.id) !== (l.to.split("-")[0] === area.id));
          if (!out.length) return "";
          return `<h4>🔗 Links to other areas (${out.length})</h4>` + out.map(l => {
            const mine = l.from.split("-")[0] === area.id ? l.from : l.to, other = mine === l.from ? l.to : l.from;
            const o = topicInfo(other), th = themeOf(l.theme);
            return `<div class="conn" data-go="${other}" style="--tc:${th.color}"><div class="conn-head"><b>${esc(topicInfo(mine).t.name)}</b> <span class="muted">↔</span> <b>${esc(o.t.name)}</b></div><div class="small muted">${esc(o.a.name)} · ${esc(th.name)}</div></div>`;
          }).join("");
        })()}`;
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
      ${connHtml(id)}
      ${state.trapMode ? trapsHtml(t) : ""}
      <h4>📌 Key rules</h4>
      <ul>${t.key.map(k => `<li>${esc(k)}</li>`).join("")}</ul>
      <h4>🧮 Example</h4>
      <div class="example">${esc(t.example)}</div>
      <h4>❓ Commonly asked</h4>
      ${t.questions.map(q => `<details class="qa"><summary>${esc(q.q)}</summary><div>${esc(q.a)}</div></details>`).join("")}
      ${state.trapMode ? "" : trapsHtml(t)}
      <button class="btn mastered-toggle ${done ? "done" : ""}" id="masterBtn">${done ? "✓ Mastered (click to undo)" : "Mark as mastered"}</button>`;
    panel.querySelectorAll("[data-go]").forEach(n => {
      n.addEventListener("click", () => select(n.dataset.go));
      n.addEventListener("mouseenter", () => { state.hover = n.dataset.go; applyHighlight(); });
      n.addEventListener("mouseleave", () => { state.hover = null; applyHighlight(); });
    });
    document.getElementById("masterBtn").addEventListener("click", () => {
      done ? state.mastered.delete(id) : state.mastered.add(id);
      save();
      select(id);
    });
  }
  function connHtml(id) {
    const ls = linksOf(id);
    if (!ls.length) return "";
    return `<h4>🔗 How it connects (${ls.length})</h4>` + ls.map(l => {
      const other = l.from === id ? l.to : l.from, o = topicInfo(other), th = themeOf(l.theme);
      return `<div class="conn" data-go="${other}" style="--tc:${th.color}">
        <div class="conn-head"><b>${esc(o.t.name)}</b><span class="conn-theme">${esc(th.name)}</span></div>
        <div class="small muted" style="margin-bottom:3px">${esc(o.a.name)}</div>
        <div class="small">${esc(l.why)}</div></div>`;
    }).join("");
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
              ${(() => { const id = topicId(a, a.topics.indexOf(t)), ls = linksOf(id); return ls.length ? `<p class="small"><b>🔗 Connects to:</b>${ls.map(l => { const o = l.from === id ? l.to : l.from; return `<br>• <b>${esc(topicInfo(o).t.name)}</b>: ${esc(l.why)}`; }).join("")}</p>` : ""; })()}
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
    ]).concat(LK.links.map(l => ({ topic: "Connection · " + themeOf(l.theme).name, q: `How does “${topicInfo(l.from).t.name}” connect to “${topicInfo(l.to).t.name}”?`, a: l.why })))
      .sort(() => Math.random() - 0.5);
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
  function setTheme(id) {
    state.theme = state.theme === id ? null : id;
    renderThemeBar(); applyHighlight();
    if (state.selected === "root") renderPanel();
  }
  function renderThemeBar() {
    const bar = document.getElementById("themeBar");
    if (!bar) return;
    bar.innerHTML = `<span class="small muted" style="font-weight:600">🔗 Connections:</span>` +
      `<button class="tchip ${state.theme ? "" : "on"}" data-t="">All</button>` +
      LK.themes.map(t => `<button class="tchip ${state.theme === t.id ? "on" : ""}" data-t="${t.id}" style="--tc:${t.color}"><i></i>${esc(t.name)}</button>`).join("");
    bar.querySelectorAll(".tchip").forEach(b => b.onclick = () => b.dataset.t ? setTheme(b.dataset.t) : (state.theme = null, renderThemeBar(), applyHighlight(), state.selected === "root" && renderPanel()));
  }
  document.getElementById("linksBtn").onclick = e => { state.showLinks = !state.showLinks; e.currentTarget.classList.toggle("on", state.showLinks); applyHighlight(); };
  document.getElementById("viewBtn").onclick = e => {
    state.view = state.view === "tree" ? "web" : "tree";
    e.currentTarget.textContent = state.view === "tree" ? "🕸 Web view" : "🌳 Tree view";
    ["expandAll", "collapseAll", "trapMode"].forEach(b => document.getElementById(b).disabled = state.view === "web");
    state.zoom = baseZoom;
    render();
  };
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
  const baseZoom = state.zoom;
  renderThemeBar();
  render();
  renderPanel();
  const deep = location.hash.replace("#", "");
  if (deep) select(deep);
})();
