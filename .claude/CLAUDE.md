## Working with Claude
- **Learning project: I write 100% of the site code** (HTML, CSS, JS, server code, config). Claude teaches, reviews and guides, and doesn't edit code files unless I explicitly ask. "Give me a hand" = help me do it.
- Claude may run shell commands to read, search, test and check things, but never uses them to modify site files. A PreToolUse hook (`.claude/hooks/block-code-edits.sh`) blocks Edit/Write on `.html/.css/.js/.py`.
- **One small step per message**, then wait. Keep replies short (3–6 lines): one instruction, at most one tiny example, no recaps or "what's left" lists unless asked.
- Teach syntax with a general pattern or an example about something other than my site, then have me apply it. Explain why, not only how. Python/NiceGUI comparisons help.
- When I'm stuck: question → hint → concept name → MDN link → similar example. After a few rounds, be direct.
- Debugging: teach me to find it (F12 Console/Elements/Network). Point at the area before the line.
- Reviews: say what's good and what's wrong, call out bad habits plainly (semantics, accessibility, responsive, naming). Watch for Copilot autocomplete garbage.
- Prefer MDN. No frameworks/CSS libraries until I've learned the plain version.
- Git: I run the commands and write the commit messages. Remind me when to commit.
- Scope: "do it all" = the current task only. Don't start features I didn't ask for.
- **The plan lives in `PLAN.md`** (roadmap, next steps, later, ideas). This file holds how we work, what's built, and what I've learned. Claude keeps both current and short (replace stale items, don't append a log).

## The project
Portfolio site, live at https://mackmusial.com. Story: generalist (web, backend, DB, networking, security, some game design) heading toward AI. Signature: "hosted on my own hardware" (old laptop, broken keyboard).

**Design (decided):** VS Code Dark Modern palette as `:root` vars in `styles.css` (bg `#181818`, surface `#1f1f1f`, text `#cccccc`, muted `#9d9d9d`, accent `#4daafc` used sparingly, button `#0078d4`/hover `#026ec1`). Spinning cyan→blue→violet→pink ring around the round hero photo, 4 calm blurred glows, huge bold name h1, pill skill tags, glass code card, floating badges, snowfall. Home = landing (name, photo, buttons, About, skills) + slim footer (©, server status, visitor count). Inspiration only, never copies (`inspiration/`).

## How it's hosted
- Laptop runs **Windows + OpenSSH (sshd)**. SSH shell is cmd: type `powershell` first; right-click pastes. Edit laptop files with VS Code Remote-SSH (`mackm@192.168.1.79`, platform Windows).
- Repo at `C:\sites\mackmusial`, **auto-pulls `main` every 5 min, so a push = a deploy.** Never force-push or reset `main`. Finish work on branches.
- Scheduled tasks start at boot as SYSTEM: **Caddy** (`C:\caddy\Caddyfile`, `:8080`, `file_server`, 404s `@git` and `@private` = `/.venv`, `/server`, `/CLAUDE.md`, `reverse_proxy /api/* 127.0.0.1:8000`), **Cloudflared** (tunnel; a few minutes after reboot, error 1033 meanwhile), **Uvicorn** (`.venv\Scripts\python -m uvicorn main:app` in `server\`, no time limit; "restart on failure" ×3 doesn't revive it if Python dies later: it died 2026-12-02 → `/api` 502 until `Start-ScheduledTask Uvicorn`).
- Reload Caddy: `C:\caddy\caddy.exe reload --config C:\caddy\Caddyfile`. After server code changes: `Stop-ScheduledTask Uvicorn; Start-ScheduledTask Uvicorn`. Reboot over SSH: `Restart-Computer -Force`.
- Cloudflare caches JS/CSS for 4h (Dev Mode expires after 3h): after changing them, purge the file or add `?v=N` to the `src`. Rate limit on `POST /api/visitors`: 3 per 10 s per IP (verified).

## What's built
Hero (ring, glows, glass code card, 3 floating badges with Lucide SVGs, snowfall), About + skill pills, footer, breakpoints at 1040px and 600px, reduced-motion and high-contrast handling, iOS safe areas. On branch `redesign` (not live yet): `.site-header` (brand photo link + nav, both pages). Hamburger removed 2026-12-11: on ≤600px the links stay inline and `.nav-links li:first-child` (Home) is hidden, since the photo links home; no nav JS. No horizontal scroll at any width (border-box reset + 20rem right margin on desktop `.hero-photo`, verified 2026-12-09).

**Visitor counter (Mack-written, live 2026-11-30):** `server/database.py` creates `visitors (id INTEGER PRIMARY KEY, visited_at TEXT)`, imported by `main.py`. `GET /api/visitors` → `{"count": COUNT(*)}`; `POST` inserts `datetime('now')` and returns the count. Production is same-origin through Caddy; CORS middleware allows only `http://127.0.0.1:5500` for local dev (re-added 2026-12-04). `script.js`: `apiBase` ternary on `location.port === '5500'` (→ `http://localhost:8000`, else `''`); localStorage `'counted'` → ternary picks GET/POST → `fetch(`${apiBase}/api/visitors`)`, `response.ok` check → `#visitor-count`. The real `visitors.db` lives only on the laptop (gitignored). Local dev: `cd server`, `python -m uvicorn main:app --reload` (the `uvicorn.exe` launcher is broken because the venv was made before the folder moved into `websites\`; recreate it someday), then Live Server at `127.0.0.1:5500` (not `localhost`, CORS). The live count includes 3 test POSTs.

**Server status (Mack-written, live 2026-12-04):** `GET /api/status` → `{"status": "online", "uptime_seconds"}` via `psutil.boot_time()` (psutil must be installed in the laptop's venv). `fetchServerStatus()` checks `response.ok`, adds `.is-online`/`.is-offline` to `.status-dot`, sets `#status-text`; dot is grey while checking.

## What Mack has learned
- **HTML:** semantic structure, relative paths, `href` vs `src`, entities, `aria-hidden`, inline SVG (`viewBox`, `currentColor`), `<script defer>`.
- **CSS:** rule anatomy, cascade, inheritance, UA styles, specificity (class/id/element), descendant and `:nth-child`, pseudo-classes, "last wins"; box model, `box-sizing` (global `*, *::before, *::after` reset), shorthand then longhand override; px/rem/vw, `clamp()`; flex (direction, justify/align, wrap, gap, shrink, centering trio); positioning (relative/absolute/fixed, `inset`, `%` of the positioned parent, absolute takes no space but still adds scroll width), z-index, `overflow`; gradients, rgb alpha, `filter`, `backdrop-filter` (space-chained), multiple `box-shadow`s (comma lists); transitions, keyframes (middle stops, negative delays), `transform` over `top`, several transforms in one, separate `rotate`/`translate` properties so animations don't overwrite each other; media queries, reduced motion, safe areas; shared vs modifier classes; chained classes (`.a.b`, no space) vs descendant; inline elements ignore width/height (`display: block`); `object-fit: cover`; resetting `<button>` UA styles; hamburger → ✕ (absolute bars, `translateY` + `rotate`, middle bar `opacity: 0`), dropdown positioned against a `position: relative` parent.
- **JavaScript:** `const`, camelCase, `querySelector`, `textContent`, JSON, `fetch` with options (`method`), `async`/`await`, `try`/`catch`, `if`/`else`, `!`, ternary, localStorage, removing duplicated code, `addEventListener('click', () => {})`, `classList.toggle` (+ its force argument), `setAttribute`, always declare with `const` (no implicit globals); seen in the hamburger code: arrow function in a `const`, `querySelectorAll` + `forEach`, `keydown` + `event.key`, guard `if (a && b)`.
- **HTTP & web:** GET vs POST, status codes (200/404/429/502), CORS and same origin, reverse proxies, caching (browser + Cloudflare, purging), rate limiting.
- **Python & data:** FastAPI routes and decorators, returning dicts as JSON, calling one route function from another, local variable scope, `sqlite3` (connect, execute, commit, `fetchone` tuples), `CREATE TABLE IF NOT EXISTS`, `COUNT(*)`, SQL single vs double quotes, one row per event, venv/pip/`requirements.txt`, imports run the module.
- **Servers & ops:** SSH, cmd vs PowerShell, `cd`/`ls`/`dir`/`type`, Windows scheduled tasks, Caddyfile matchers, `.gitignore` and `git rm --cached`, keeping secrets and data out of git.
- **Tools:** DevTools (Styles, box model, Console, Network, Application → Local Storage, Disable cache, device mode, reading widths by hover/Computed, `scrollWidth - clientWidth` overflow check, Console as calculator), VS Code Remote-SSH, hard refresh.

## Dev setup
- Mac or Windows (Ctrl instead of Cmd). Live Server → http://127.0.0.1:5500 (listens on all interfaces: stop it on public Wi-Fi). Hard refresh Ctrl/Cmd+Shift+R.
- Two machines: `git pull` before starting, push when done. `git merge --no-edit` avoids Vim.
- Phone preview: Mac LAN IP:5500 via iPhone Mirroring (iPhone 15, iOS 26 Safari), or iOS Simulator (`xcrun simctl`, iPhone 17, viewed in DeviceHub; inspect via Mac Safari → Develop).
- Copilot next-edit suggestions are on (Esc dismisses). Impeccable skill: critique/audit only.
