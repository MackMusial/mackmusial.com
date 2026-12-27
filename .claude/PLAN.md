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

## Before launch: redesign (branch `redesign`)
Cut down 2026-12-26 to launch sooner. Mockup (chosen 2026-12-23), page "Your pick": https://claude.ai/artifact/4Ew3kFs66N2BpfYmjJi6YA. The other page holds the 3 directions it came from. Every page: dev banner, glows, snow, footer (©, server status, visitors, social links).

`about.html` ✅. Hero photo, ring, badges, name, terminal and typing tagline ✅.

1. **Finish the hero** (`index.html`, one screen, no top nav)
   - (a) 3 glass door cards (About me / Projects / Let's talk: icon, title, one line, →) replace the two buttons, plus a small résumé link. Glass only on these. Let's talk → `about.html#contact`. Then delete unused CSS: `.code-card`, and whatever the old buttons leave behind (`.apple-dots` and `.button` stay: the terminal and contact section use them).
   - (b) Full tagline for screen readers in a visually hidden span, and `aria-hidden` on the typed text. Add the missing `;` on the `minWidth` line in `typeTagline()`.
2. **`projects.html` v1** (0 bytes now): shared parts copied from `about.html` (`aria-current` moves to Projects), then one simple card per project: title, short description, tech pills, links. 7 projects: Pristine Pools, this website, Golf Swing Analyzer, MACTE, DoctorLawn, IrishHillsMX, llama-lab.
3. **Check and ship:** phone (name on 2 lines, tagline wraps and still types, door cards become rows), reduced motion, keyboard focus, all links, no console errors. `?v=` bump on every page, merge.

## After launch
1. **`how-it-works.html`** (new): intro + "Send a request" button, 6 stops in an `<ol>` of buttons (Browser → Cloudflare → Tunnel → Caddy → FastAPI → SQLite, the last 4 grouped as "On the laptop"), terminal log below.
   - Order: HTML → CSS grid → vertical list ≤600px → click a stop to print what it does → real `GET /api/visitors` timed with `performance.now()` → moving dot.
   - The browser can only time the full round trip, so never show per-stop times.
   - Add "How it works" to the nav on every page that has one, and a "See how" link in the footer next to "hosted on my own hardware".
2. **Projects v2:** draw each project as the path its data takes, then filter buttons by layer (Front end, Back end, Data, Networking, AI) that dim the rest.
3. **Snow that dodges the mouse** (all pages): one `<canvas>` + JS replaces the 26 `.flake-*` spans and their CSS. New ideas: canvas context, array of flake objects, `requestAnimationFrame`, `pointermove`, distance with `Math.hypot`. Off with reduced motion. After the holidays, don't draw the ❄ crystals, so only the dust dots stay.

## Later
- **Cloudflare Turnstile** on `POST /api/visitors` (~2–3 h), so scripts can't inflate the count (the rate limit only slows them down, and cookies don't help). The page gets a token → sends it with the POST → FastAPI verifies it with Cloudflare's siteverify using a secret key (env var on the laptop, never in git) → only then insert. Optional: one count per hashed IP per day.
- **Unique visitors via a random-ID cookie** (~2–4 h): Python `uuid` → `set_cookie` (HttpOnly, Secure, SameSite=Lax), `ALTER TABLE` to add `visitor_id`, show visits + `COUNT(DISTINCT visitor_id)`, JS always POSTs. Never tie the ID to an IP.
- **Server hardening:** SSH keys only, review Windows Firewall, automatic updates, run Uvicorn under a less powerful account than SYSTEM.
- **Cleanup:** badge hex colors mix case, and `#8B5CF6` isn't the ring's `#7c3aed` (consider `:root` vars).

## Ideas (not decided)
- Scroll reveal with `IntersectionObserver` + reduced motion.
- Footer year updated by JS.
- "Ask about Mack" AI chat on the laptop with a local model (Llama 3.2 3B, ~21 tok/s). Needs rate limiting, answers limited to real facts, an "AI-generated, may be wrong" note, and parameterized SQL.
- Christmas: Santa hat on the ring, red/green glows, string of lights.

## Before calling it done
- About says "I wrote every line": practice or rewrite the parts Claude wrote.
- The "AI" tagline depends on the chatbot existing.
- Decide on a public email.
