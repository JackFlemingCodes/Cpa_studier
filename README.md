# CPA Studier

A free, static CPA exam study site, inspired by the dashboard layout of commercial review courses. All of its content is original.

## What's inside

| Page | What it does |
| --- | --- |
| `index.html`: Dashboard | Exam countdown, a study-hours log, progress cards for all six sections (AUD, FAR, REG + BAR/ISC/TCP), and REG mastery by blueprint area. |
| `practice.html`: REG practice | 80 multiple-choice questions, 16 per area. Study mode explains each answer right away. Timed exam mode adds a question navigator and flags for review, and scores you at the end. Keyboard shortcuts work in both modes. Every explanation calls out the trap answer. Includes a "missed questions only" retry, per-area scores, and a searchable **Common questions** tab (exam-format FAQ plus topic Q&A). |
| `reg-mindmap.html`: REG mind map | An interactive mind map of the five REG blueprint areas for visual learners. Click a topic for key rules, a worked example, commonly asked questions and **exam traps**. |

Mind map features:
- **Connections**: 43 cross-links between related topics in 6 color-coded themes (Basis, the Form 1040 flow, character of gain & loss, loss limits, business law ↔ entity tax, ethics & penalties). Hover over or click a topic to light up what it connects to, and the side panel explains each link. Filter by theme to trace one idea across the whole exam.
- **🕸 Web view**: every topic on a circle, grouped by area, with each connection drawn across it. Bigger dots have more connections.
- **Trap mode**: badges on every topic showing how many exam traps it has.
- **Search**: highlights matching topics, e.g. "basis", "DRD", "§1031".
- **Quiz me**: shuffled flashcards built from every Q&A and trap.
- **Study sheet / print**: the whole map as a linear, printable study sheet.
- **Mark as mastered**: progress is saved in your browser and shown on the dashboard.

## Run it

No build step. Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

To host it free on GitHub Pages: **Settings → Pages → Deploy from branch → `main` / root**.

## Editing content

All REG content lives in `js/reg-data.js`, connections in `js/reg-connections.js` and practice questions in `js/reg-mcq.js` (areas → topics → `key`, `example`, `questions`, `traps`). Add a topic to an area's `topics` array and it appears on the map automatically.

> **Note:** Tax dollar amounts and phase-outs change every year, and new law becomes testable six months after it takes effect. Check figures against the current [AICPA CPA Exam Blueprints](https://www.aicpa-cima.com/resources/download/learn-what-is-tested-on-the-cpa-exam) for your testing window. This project is not affiliated with Becker, the AICPA or NASBA.

## Updating the site

Every page loads its CSS and JS with a version tag (for example `js/practice.js?v=20261206c`). When you change any CSS or JS file, bump the tag in **all three** HTML files. Otherwise browsers may keep using cached old files alongside the new HTML, which can break a page.
