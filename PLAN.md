# Plan

## Roadmap
1. HTML ✅
2. CSS ✅
3. Responsive (mostly done)
4. Project cards + resume (resume ✅)
5. Animations (in progress)
6. JavaScript basics ✅
7. Visitor counter API ✅ (status route next)
8. Self-hosting on the laptop ✅
9. Polish: accessibility, Lighthouse, SEO/social tags

## When home (laptop)
- **Restart Uvicorn** so it drops the CORS middleware (removed 2026-12-01, pushed but the running process has the old code): SSH in → `powershell` → `Stop-ScheduledTask Uvicorn; Start-ScheduledTask Uvicorn` → check the footer count on mackmusial.com.

## Next (pick one)
- **Live server status + uptime (in progress, branch `server-status-light`):** `/api/status` route ✅, footer span + `.is-online` CSS ✅. Next: `.is-offline`, laptop uptime via `psutil.boot_time()`, JS that checks `response.ok` (Caddy returns 502 when Uvicorn is down, and `fetch` doesn't throw on that), toggles the class and shows "Online · up 3 days".
- **Counter polish:** make the local dev footer show a number (the relative path hits Live Server); check `response.ok` before `.json()`; rename `alreadycounted` → `alreadyCounted`.
- **Badge placement:** move the badges from the square's corners onto the ring's edge; mind the code card on phones.
- **Code card fixes:** phone text is 0.45rem, aim for ≥0.65rem; check it doesn't cover the pills/buttons from 451 to 1231px.

## Later
- **Cloudflare Turnstile** on `POST /api/visitors` (~2–3 h), so scripts can't inflate the count (the rate limit only slows them down, and cookies don't help). The page gets a token → sends it with the POST → FastAPI verifies it with Cloudflare's siteverify using a secret key (env var on the laptop, never in git) → only then insert. Optional: one count per hashed IP per day.
- **Unique visitors via a random-ID cookie** (~2–4 h): Python `uuid` → `set_cookie` (HttpOnly, Secure, SameSite=Lax), `ALTER TABLE` to add `visitor_id`, show visits + `COUNT(DISTINCT visitor_id)`, JS always POSTs. Never tie the ID to an IP.
- **Server hardening:** SSH keys only, review Windows Firewall, automatic updates, run Uvicorn under a less powerful account than SYSTEM.
- **Projects page:** `projects.html` is still empty. Project cards (screenshot, one-liner, tech tags, Code/Live Demo links).
- **Cleanup:** badge hex colors mix case, and `#8B5CF6` isn't the ring's `#7c3aed` (consider `:root` vars); `.badge` has no `color`, so the icons inherit grey.
- **After the holidays:** delete the `.flake-near` spans so only the dust dots stay. Reread the snowfall code (per-element custom props, two animations, `translate` vs `transform`).

## Ideas (not decided)
- Scroll reveal with `IntersectionObserver` + reduced motion.
- Footer year updated by JS.
- "Ask about Mack" AI chat on the laptop with a local model (Llama 3.2 3B, ~21 tok/s). Needs rate limiting, answers limited to real facts, an "AI-generated, may be wrong" note, and parameterized SQL.
- Christmas: Santa hat on the ring, red/green glows, string of lights.

## Before calling it done
- About says "I wrote every line": practice or rewrite the parts Claude wrote.
- The "AI" tagline depends on the chatbot existing.
- "Server online" must be real (status route).
- Decide on a public email.
