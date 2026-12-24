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

## Now: redesign (branch `redesign`)
Mockup (chosen 2026-12-23), page "Your pick": https://claude.ai/artifact/4Ew3kFs66N2BpfYmjJi6YA. The other page holds the 3 directions it came from. The first mockup (2026-12-09) is replaced. Every page: dev banner, glows, snow, footer (©, server status, visitors, social links).

1. **`about.html`** ✅ (2026-12-16). Only the new nav link is left (step 4).
2. **`index.html`**: one screen, no top nav. Photo + ring + 3 badges ✅, `const hello` ✅, gradient last name ✅, terminal HTML + CSS + cursor ✅ (2026-12-22). **Next:**
   - (a) In the reduced-motion block, `.terminal-text::after` should be `animation: none`, not `display: none`.
   - (b) Check the terminal at ≤600px (text wraps, no horizontal scroll).
   - (c) JS `typeTagline()`: save the text, empty `.terminal-text`, add one letter at a time (`slice`, `setTimeout` awaited in an `async` loop). Guard for pages without the element, skip at ≤600px and with reduced motion (`matchMedia`), full sentence for screen readers in a visually hidden span. The window grows as it types. It takes no commands (decided 2026-12-23).
   - (d) 3 glass door cards (About me / Projects / Let's talk: icon, title, one line, →) replace the two buttons, plus a small résumé link. Glass only on these. Then delete unused `.code-card` CSS (`.apple-dots` stays, the terminal uses it).
   - (e) Footer: "See how" link to the How it works page, next to "hosted on my own hardware".
3. **Snow that dodges the mouse** (all pages): one `<canvas>` + JS replaces the 26 `.flake-*` spans and their CSS. New ideas: canvas context, array of flake objects, `requestAnimationFrame`, `pointermove`, distance with `Math.hypot`. Off with reduced motion.
4. **`how-it-works.html`** (new): intro + "Send a request" button, 6 stops in an `<ol>` of buttons (Browser → Cloudflare → Tunnel → Caddy → FastAPI → SQLite, the last 4 grouped as "On the laptop"), terminal log below.
   - Order: HTML → CSS grid → vertical list ≤600px → click a stop to print what it does → real `GET /api/visitors` timed with `performance.now()` → moving dot.
   - The browser can only time the full round trip, so never show per-stop times.
   - Add "How it works" to the nav on every page that has one.
5. **`projects.html`** (0 bytes now): one row per project, drawn as the path its data takes, with filter buttons by layer (Front end, Back end, Data, Networking, AI) that dim the rest. 7 projects: Pristine Pools, this website, Golf Swing Analyzer, MACTE, DoctorLawn, IrishHillsMX, llama-lab. Must have content before the merge, since a door card links to it.
6. **Phone + finish:** name on 2 lines, tagline wraps (no typing), door cards become rows. Reduced-motion check, `?v=` bump, merge.

## Later
- **Cloudflare Turnstile** on `POST /api/visitors` (~2–3 h), so scripts can't inflate the count (the rate limit only slows them down, and cookies don't help). The page gets a token → sends it with the POST → FastAPI verifies it with Cloudflare's siteverify using a secret key (env var on the laptop, never in git) → only then insert. Optional: one count per hashed IP per day.
- **Unique visitors via a random-ID cookie** (~2–4 h): Python `uuid` → `set_cookie` (HttpOnly, Secure, SameSite=Lax), `ALTER TABLE` to add `visitor_id`, show visits + `COUNT(DISTINCT visitor_id)`, JS always POSTs. Never tie the ID to an IP.
- **Server hardening:** SSH keys only, review Windows Firewall, automatic updates, run Uvicorn under a less powerful account than SYSTEM.
- **Cleanup:** badge hex colors mix case, and `#8B5CF6` isn't the ring's `#7c3aed` (consider `:root` vars).
- **After the holidays:** stop drawing the ❄ crystals in the snow canvas, so only the dust dots stay.

## Ideas (not decided)
- Scroll reveal with `IntersectionObserver` + reduced motion.
- Footer year updated by JS.
- "Ask about Mack" AI chat on the laptop with a local model (Llama 3.2 3B, ~21 tok/s). Needs rate limiting, answers limited to real facts, an "AI-generated, may be wrong" note, and parameterized SQL.
- Christmas: Santa hat on the ring, red/green glows, string of lights.

## Before calling it done
- About says "I wrote every line": practice or rewrite the parts Claude wrote.
- The "AI" tagline depends on the chatbot existing.
- Decide on a public email.
