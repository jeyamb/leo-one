# Leo-Focus

A private office notes app where **daily targets cascade** up through sprint,
quarter and end-goal targets, so it's always visible how today's work connects
to the bigger picture.

Goal → Quarterly target → Sprint target → Daily target, top to bottom.

## The app

Single `index.html` (everything inlined) + `manifest.json` + `sw.js` + two icons.
No build step needed — just open `index.html`, or the live URL once deployed.
All data lives in the browser's `localStorage` — nothing leaves the device.

Features:

- **Today view** — 1-3 daily targets, notes, tags, and a breadcrumb up to the
  sprint/quarter/goal it serves
- **Sprints / Quarters / Goals** — create, link child → parent, and see a
  roll-up progress bar (% of logged targets completed, aggregated down the chain)
- **Calendar** — month grid, color-coded by day, click any date to view/edit
- **Tags** — freeform tagging, click a tag to see every entry that carries it
- **End-of-day review** — "what moved the needle / what didn't", saved per day
- **Reminders** — in-app + browser notifications for the daily-target and
  end-of-day prompts, *while the tab is open* (this is a static offline app —
  no server, so there's no push when the tab/browser is closed)
- **Export / Import JSON** for backup (localStorage can be cleared by the browser)
- Installable **PWA**, offline via a cache-first service worker

## Rebuilding icons

```
cd build-scripts
python make_icons.py ..
```
