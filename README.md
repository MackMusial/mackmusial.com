# mackmusial.com

My portfolio site, and the project I'm using to learn how the web works from end to end: the HTML and CSS, the API and database behind it, and the server it runs on.

**Live site:** https://mackmusial.com

## Why I built it this way

A template would have been faster, but the goal was to learn. So I set a few rules:

- **Plain HTML, CSS and JavaScript.** No frameworks or CSS libraries until I understand what they do for me.
- **Host it myself.** The site runs on an old laptop with a broken keyboard.
- **Use AI as a tutor.** I use Claude to explain concepts, review my work and help me debug, while I write the site code myself.

## What I'm learning

| Area | Tools | What I've used them for |
| --- | --- | --- |
| Front end | HTML, CSS, JavaScript | Semantic pages, flexbox and grid, responsive layouts, animations, reduced-motion support, `fetch` |
| Back end | Python, FastAPI, Uvicorn | A small JSON API for the visitor count and server status |
| Data | SQLite, SQL | Storing one row per counted visit |
| Hosting | Windows, OpenSSH, Caddy | Serving the site, proxying the API, starting everything on boot |
| Networking | Cloudflare Tunnel | HTTPS, caching and rate limiting |
| Workflow | Git, GitHub, DevTools | Branches, debugging, deploying with a push |

## How it works

```
Browser → Cloudflare → Tunnel → Caddy ─┬→ HTML, CSS, JS
                                       └→ /api/* → FastAPI → SQLite
```

Everything from Caddy onward runs on the laptop. It pulls the `main` branch every 5 minutes, so pushing to `main` deploys the site.

| Endpoint | What it does |
| --- | --- |
| `GET /api/visitors` | Returns the visitor count |
| `POST /api/visitors` | Adds a visit and returns the new count |
| `GET /api/status` | Returns the server's status and uptime |

The count is approximate: each browser is remembered with `localStorage`, so clearing it or switching devices counts again.

## What's next

- Finish the redesign
- A projects page
- A "How it works" page that follows a real request through the stack
- Stronger protection against fake visits
- An accessibility and performance pass
