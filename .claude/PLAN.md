# Plan

## Roadmap
1. HTML ✅
2. CSS ✅
3. Responsive (mostly done)
4. Resume ✅ (project cards moved to Later)
5. Animations (in progress)
6. JavaScript basics ✅
7. Visitor counter API ✅ + live server status ✅
8. Self-hosting on the laptop ✅
9. Polish: accessibility, Lighthouse, SEO/social tags

## Now: redesign (branch `redesign`)
**Scope (2026-12-24): keep it clean.** Just a short About and contact info. No new pages or features before the merge.

Mockup (chosen 2026-12-23), page "Your pick": https://claude.ai/artifact/4Ew3kFs66N2BpfYmjJi6YA. The other page holds the 3 directions it came from. The first mockup (2026-12-09) is replaced. Use it for the look only: its door cards, Projects and How it works parts are out of scope. Every page: dev banner, glows, snow, footer (©, server status, visitors, social links).

1. **`about.html`** ✅ (2026-12-16). Left: remove the Projects nav link and shorten the About text.
2. **`index.html`**: one screen, no top nav. Photo + ring + 3 badges ✅, `const hello` ✅, gradient last name ✅, terminal HTML + CSS + cursor ✅ (2026-12-22). **Next:**
   - Typing tagline ✅ (2026-12-23): `typeTagline()` loops every 5 s, types on phones too, off with reduced motion, window locked at full size, text left-aligned. It takes no commands.
   - (a) In `typeTagline()`, the `minWidth` line: `2.25rem` → `2.125rem` (2px jump on phones) and add the missing `;`.
   - (b) Full tagline for screen readers in a visually hidden span, and `aria-hidden` on the typed text.
   - (c) Swap the "View My Projects" button for "About me" (`about.html`), and add a "Let's talk" link (`about.html#contact`). Then delete unused `.code-card` CSS (`.apple-dots` stays, the terminal uses it).
3. **Phone + finish:** name on 2 lines, tagline wraps and still types. Delete the empty `projects.html`. Reduced-motion check, `?v=` bump, merge.

## Later
- **Projects page:** one row per project, with filter buttons by layer (Front end, Back end, Data, Networking, AI) that dim the rest. 7 projects: Pristine Pools, this website, Golf Swing Analyzer, MACTE, DoctorLawn, IrishHillsMX, llama-lab.
- **Snow that dodges the mouse:** one `<canvas>` + JS replaces the 26 `.flake-*` spans and their CSS. New ideas: canvas context, array of flake objects, `requestAnimationFrame`, `pointermove`, distance with `Math.hypot`. Off with reduced motion.
- **Cloudflare Turnstile** on `POST /api/visitors` (~2–3 h), so scripts can't inflate the count (the rate limit only slows them down, and cookies don't help). The page gets a token → sends it with the POST → FastAPI verifies it with Cloudflare's siteverify using a secret key (env var on the laptop, never in git) → only then insert. Optional: one count per hashed IP per day.
- **Unique visitors via a random-ID cookie** (~2–4 h): Python `uuid` → `set_cookie` (HttpOnly, Secure, SameSite=Lax), `ALTER TABLE` to add `visitor_id`, show visits + `COUNT(DISTINCT visitor_id)`, JS always POSTs. Never tie the ID to an IP.
- **Server hardening:** SSH keys only, review Windows Firewall, automatic updates, run Uvicorn under a less powerful account than SYSTEM.
- **Cleanup:** badge hex colors mix case, and `#8B5CF6` isn't the ring's `#7c3aed` (consider `:root` vars).
- **After the holidays:** delete the `.flake-near` spans (both pages), so only the dust dots stay.

## Ideas (not decided)
- Scroll reveal with `IntersectionObserver` + reduced motion.
- Footer year updated by JS.
- "Ask about Mack" AI chat on the laptop with a local model (Llama 3.2 3B, ~21 tok/s). Needs rate limiting, answers limited to real facts, an "AI-generated, may be wrong" note, and parameterized SQL.
- Christmas: Santa hat on the ring, red/green glows, string of lights.

## Before calling it done
- About says "I wrote every line": practice or rewrite the parts Claude wrote.
- The "AI" tagline depends on the chatbot existing.
- Decide on a public email.
