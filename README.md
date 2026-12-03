# DevLuce App Studio Web Hub

Official unified static web hub deployed on Firebase Hosting at `https://devluce-studio.web.app/`.

## Structure
- `firebase-hosting/public/` — Official unified web hub (`https://devluce-studio.web.app/`):
  - `/` — DevLuce App Studio portfolio hub
  - `/app-ads.txt` — Authorized Digital Sellers (AdMob `pub-2052076226310474`)
  - `/robots.txt`, `/sitemap.xml`, `/studio.css`
  - `/swipeclean/` (EN / KO landing, privacy, support)
  - `/crowngrid/` (EN / KO landing, privacy, support)
  - `/zeroslip/` (EN / KO landing, privacy, support)
- Repository root (`https://devluce.github.io/`):
  - Blank `index.html` (`noindex, nofollow`) and `robots.txt` (`Disallow: /`)
  - Zero-downtime static HTTP 200 preservation for live store URLs (`/swipeclean/*`, `/crowngrid/*`, `/app-ads.txt`) with `canonical` pointing to `https://devluce-studio.web.app/`
  - Lightweight HTTP 200 redirect stubs for `/zeroslip/*` -> `https://devluce-studio.web.app/zeroslip/*`

## Verification & Deploy
```sh
node scripts/verify-site.mjs
firebase deploy --only hosting --project devluce-studio
```
