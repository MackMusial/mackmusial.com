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
Mockup (approved 2026-12-09): https://claude.ai/artifact/S335M5qeGnSeSGjMHAW7Kj. Every page: dev banner, glows, snowfall, footer (©, online · hosted on my own hardware, visitors).
1. `about.html`: centered nav, no brand photo ✅, About text (open, no card) ✅, status card ✅, footer social icons ✅ (2026-12-11), glows + snowfall ✅, widths checked ✅, phone-query leftovers fixed ✅ (2026-12-15), skill pills + Let's talk matched to mockup ✅ (2026-12-16; Let's talk = flex row, stacks ≤600px, bar = text width, no bottom `p` margin).
2. `index.html` → one screen, no top nav ✅ (grid background tried and dropped 2026-12-20), centered photo + ring + 3 badges, `const hello = "Hey there! I'm"`, huge name ("Musial" in gradient), typed tagline in a small terminal window with macOS dots (option A: window grows as it types), 3 door cards (About me / Projects / Let's talk: icon, title, one line, →) in liquid glass (glass only on these), small résumé link. Code card removed ✅, photo + text centered ✅. Keep the `.code-card`/`.apple-dots` CSS until the terminal window and door cards reuse it. Badges ✅, `const hello` line ✅, gradient last name ✅ (2026-12-20). Terminal window HTML + CSS + blinking cursor ✅ (2026-12-22). **Next:** (a) in the reduced-motion block, `.terminal-text::after` should be `animation: none`, not `display: none`; (b) check the terminal at ≤600px (text wraps, no horizontal scroll); (c) JS `typeTagline()` in `script.js`: save the text, empty `.terminal-text`, add one letter at a time (`slice`, `setTimeout` awaited in an `async` loop). Guard for pages without the element, skip at ≤600px and with reduced motion (`matchMedia`), and give screen readers the full sentence in a visually hidden span. Before the merge: `projects.html` is empty (0 bytes), so it needs at least a "coming soon" page.
3. Phone: name on 2 lines, tagline wraps (no typing), door cards become rows. Then reduced motion, `?v=` bump and merge.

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
