# StudentOS — Study, Plan, Focus

A free, calm, offline-first **study operating system for students** — in plain HTML, CSS and JavaScript. No build step, no backend, no account, no trackers.

> **Sample data only.** This public version ships with generic example subjects, tasks, notes, projects and goals, clearly labelled `SAMPLE DATA` in the app. It contains **no personal information** about any real person. Your own data stays in your browser only.

## Features

All 11 screens work and save automatically (localStorage):

- **Home** — greeting, date, daily briefing, today's agenda, one clear priority, quick actions, subject progress, deadlines, recent activity
- **My Study** — Mathematics, Physics, Chemistry, Biology, English, Computer Science, each with sample chapters you can tick off; progress updates everywhere
- **Planner** — day / week / month / agenda views, create / edit / delete / repeat (weekly) events, Today chip, current-time line, upcoming tasks and suggested study blocks
- **Notes** — library with search, folders, tags, pinned & favourites, distraction-free editor with autosave, and local Summarise / Key ideas / Flashcards / Questions tools that never overwrite your original text
- **Focus** — real Pomodoro timer (25/5) with 5 / 10 / 20 / 25 / 50-minute pills, glowing progress ring, break mode, sessions logged to Analytics
- **Buddy AI** — a local, rule-based study helper. It answers only from your own tasks, notes, planner and goals, and shows its sources. No fake agents, no internet needed
- **Projects** — sample projects (Science Fair Project, Coding Club App, Revision Guide) with milestone timelines, tasks and resources
- **Goals** — goals with milestones, progress slider and a next action
- **Skills** — progress comes only from practice you log — no invented percentages
- **Analytics** — computed only from your real local records (focus minutes, task completion, focus by subject, last 7 days)
- **Future Path** — a generic preparation timeline. Suggestions only — never presented as guaranteed outcomes

Plus: command palette (`Ctrl/Cmd+K` — type to run any action, ↑/↓ + Enter), universal search (`Enter` in the top search jumps to Notes), a floating glass quick-action dock on desktop, notifications for overdue items, activity timeline, light + dark themes (saved, with a crossfade switch), and a mobile-first layout with a curved glass bottom nav and a raised centre Focus button.

Design: **Calm Intelligence + Gen Z liquid glass** — warm `#F7F4EE` background, graphite sidebar, lavender `#A999DC` / blue `#96B8DA` / mint `#A8CDB8` / coral `#E88F85` / yellow `#EACB7F` accents, frosted-glass sidebar, cards, top bar, dock and modals over a soft aurora gradient, bold display type, big numbers, smooth 150–250 ms transitions with spring press feedback, and reduced-motion support.

## How to use

Just open `index.html` in a browser — or serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Add tasks, tick chapters, create events, write notes, start a focus session. Everything saves in your browser automatically.

### Reset demo data

Settings → **Reset demo data** (or clear localStorage key `studentos-public-v1`). This restores the original sample content.

### Export your data

Settings → **Export my data (JSON)** downloads everything you entered.

## Install as a PWA (on your phone)

This is a real installable PWA: `manifest.json` + `sw.js` cache the app shell so it works offline once installed.

- **Android (Chrome):** menu → *Add to Home screen* / *Install app*
- **iPhone (Safari):** Share → *Add to Home Screen*
- **Desktop (Chrome/Edge):** address-bar install icon

Note: the service worker only runs over `https://` or `http://localhost` — opening the file directly (`file://`) works for the app, but install/offline needs a server (GitHub Pages is fine).

## Deploy on GitHub Pages (new repo)

1. Create a **new public repo** (e.g. `student-os`) on GitHub.
2. Upload / push the contents of this folder to the repo root (`main` branch):
   ```bash
   git init
   git add .
   git commit -m "StudentOS public PWA"
   git branch -M main
   git remote add origin https://github.com/<your-username>/student-os.git
   git push -u origin main
   ```
3. Repo → **Settings → Pages** → Source: *Deploy from a branch* → Branch `main`, folder `/ (root)` → Save.
4. Your app is live at `https://<your-username>.github.io/student-os/` — share that link, install it from your phone, and it works offline.

## Privacy

- No accounts, no analytics, no ads, no external requests.
- All data lives in `localStorage` under the key `studentos-public-v1`.
- Buddy AI and the note tools run entirely in your browser.
- This repo contains no personal data.

## Tech

- `index.html` — single-page app shell
- `styles.css` — Calm Intelligence + liquid-glass design system
- `app.js` — vanilla JavaScript, no dependencies
- `manifest.json` + `sw.js` — installable PWA, offline app-shell cache
- `icons/icon-192.png`, `icons/icon-512.png` (+ `icon.svg` source)

## License

MIT — free to use, copy, modify and share. See `LICENSE` if you add one, or just keep this note: do what you like, no warranty.
