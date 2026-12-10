# Plan

## Roadmap
1. HTML ✅
2. CSS ✅
3. Responsive (mostly done)
4. Project cards + resume (resume ✅)
5. Animations (in progress)
6. JavaScript basics ✅
7. Visitor counter API ✅ + live server status ✅
8. Self-hosting on the laptop ✅
9. Polish: accessibility, Lighthouse, SEO/social tags

## Now: hero-only redesign (branch `redesign`)
Mockup (approved 2026-12-09): https://claude.ai/artifact/S335M5qeGnSeSGjMHAW7Kj
1. `about.html`: shared banner/footer, top nav, About text, server-status card, skill pills, Let's talk. *Done so far:* structure, nav, brand photo link, `.site-header` flex (both pages), hamburger ≤600px: bars morph to ✕ with a transition, vertical dropdown panel (absolute under `.site-header nav`), `setMenuOpen()` syncs `.is-open` + `aria-expanded` + label, closes on link click and Escape. *Next:* bar transition off in reduced motion → optional glass + staggered links on the dropdown → status card and contact.
2. `index.html` → one screen: centered photo + ring + badges, huge name ("Musial" in gradient), typed tagline inside a small terminal window with macOS dots (window grows as it types = option A; B "fixed width" kept on the mockup's Typing artboard in case), 3 door cards (About / Projects / Let's talk) in liquid glass (glass only on these), small résumé link, footer. Snowfall stays.
3. Phone layout (cards become rows), reduced motion, then `?v=` bump and merge.
(The old "badge placement" / "code card" items are replaced by this; the code card goes away on the home page.)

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
- Decide on a public email.
