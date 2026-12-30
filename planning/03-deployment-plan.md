# 3. Deployment Plan

> Updated for decision A (build-time render + browser refresh — see `planning/01-folder-layout.md`): the "Content update flow" section below now reflects that rendering model, which also resolves the SEO/empty-shell risk previously flagged here.

## Where each part runs

| Component | Runs on | Notes |
|---|---|---|
| Frontend | Static export (`next build`, `output: "export"`) uploaded over **SFTP** to the institute's own web root for `/ccd` | Served by whatever web server already sits in front of `iitg.ac.in` (institute-managed, not ours) |
| Backend API | **Separate server/VPS**, Node 22, Express 4, under **pm2**, behind **nginx** | Not co-located with the frontend's host |
| Admin (AdminJS) | Same backend host, mounted at `/admin` | Shares the Express process with the public API |
| Database | **MongoDB Atlas M0** (managed, external) | Not self-hosted |

## Ports and routing

- Express listens **internally only** on `127.0.0.1:4000` (not exposed to the internet directly).
- nginx listens on `80` (redirects to `443`) and `443` (TLS), reverse-proxying to `127.0.0.1:4000`.
- `/admin` is reachable through the same nginx/HTTPS front door as the public API, same origin — AdminJS's own session-cookie auth is the gate. **Recommend** (needs institute approval, not assumed) an additional nginx-level IP allowlist or VPN requirement on `/admin`, since it is an administrative surface.
- The frontend never talks to the backend over anything but `https://<backend-host>/api/...` — no server-side proxying needed since it's a static export; all API calls happen in the browser.

## HTTPS

- Both the frontend's host (institute-managed) and the backend VPS must serve over HTTPS. For the backend, certificates via Let's Encrypt (certbot) renewed automatically, terminated at nginx.
- No mixed content: every asset/API reference from the static export must be `https://`.

## CORS

- Backend's CORS middleware allows **only** the public frontend's exact origin (e.g. `https://iitg.ac.in`), read from an environment variable (`CORS_ORIGIN`) — never a wildcard, never hardcoded in source.
- `/admin` does not need CORS opened beyond same-origin, since it's a server-rendered admin UI, not called cross-origin from the static frontend.

## Secrets and environment

- `JWT_SECRET`, `SESSION_SECRET`, `ADMIN_PASSWORD` (seed-time only, not stored in cleartext after hashing), `MONGO_URI`, `CORS_ORIGIN` — all backend-only, in a `.env` file on the backend server, never committed, never present in the frontend bundle (static exports ship to the public internet as plain files — nothing secret can go in `NEXT_PUBLIC_*`).
- Frontend's only environment value is `NEXT_PUBLIC_API_BASE_URL` (the backend's public HTTPS URL) — not a secret.

## Content update flow (decision A: build-time + browser refresh)

Pages are **pre-rendered with real content at build time** (server components fetch from the API during `next build`, so the static HTML that ships is never an empty shell) — then a client component **re-fetches from the API in the browser** after the page loads, so a visitor sees anything edited after the last build too. Practical effect: CCD staff edit content in AdminJS → saved to Mongo Atlas → any visitor whose browser runs the refresh sees it immediately, **and** a scheduled rebuild (recommend nightly, or triggered on-demand from AdminJS) keeps the build-time snapshot itself current for crawlers, link-preview bots, and visitors with JavaScript disabled or slow to load. A rebuild/re-upload is needed for code changes (always) and, on this schedule, periodically for content freshness in the no-JS/crawler case — not for every routine edit to reach a normal visitor.

## What the institute must approve before go-live

1. **SFTP credentials/access** to the web root that serves `/ccd`, and confirmation of exactly which path the static export should be uploaded into.
2. **A VPS or server** for the backend (Node 22, outbound internet for MongoDB Atlas, a public IP or subdomain), and whatever subdomain/DNS record will point to it (e.g. `ccd-api.iitg.ac.in`, or a path proxied through the institute's existing reverse proxy — institute's call).
3. **Firewall rule** opening 443 (and temporarily 80, for ACME HTTP-01 cert challenges) on that backend host.
4. **The `CORS_ORIGIN` value** — i.e., confirmation of the exact public-facing frontend origin once it's live.
5. ~~The URL-structure decision~~ — **resolved** (decision B): old flat `.html` URLs are generated as real files directly by the static export, not handled via a separate redirect rule in the institute's web server config. Nothing further needed from the institute on this specific point, though they should still know the export now produces both the old filenames and the new clean routes, in case their web server has its own `.html`-handling quirks to account for.
6. **A decision on `/admin` access restriction** (IP allowlist / VPN / open-to-internet-behind-login) — security posture call that should sit with the institute's IT security policy, not be assumed by this project.
7. **MongoDB Atlas account ownership** — whose institutional/organizational Atlas account this cluster lives under, for continuity after this project's involvement ends.
