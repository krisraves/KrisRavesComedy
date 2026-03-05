# Kris Raves Comedy Website (Next.js)

Production-ready personal comedy site for **Kris Reeves / Kris Raves**.

## Stack
- Next.js 14 App Router + TypeScript
- Tailwind CSS
- Content-first JSON data layer in `src/content`
- HTML5 Canvas minigames (no external game engine)

## Quickstart
1. `npm install`
2. `cp .env.example .env.local`
3. Optional: set `YOUTUBE_API_KEY` + `YOUTUBE_CHANNEL_ID`
4. `npm run dev`
5. Open `http://localhost:3000`

## Scripts
- `npm run dev` – local development
- `npm run build` – production build
- `npm run start` – run built app
- `npm run export` – static export for static hosting (`STATIC_EXPORT=true`)
- `npm run media:manifest` – auto-refresh `src/content/media.json` image lists

## Content Editing Guide
All site copy/data is editable in `src/content`:
- `site.json`: global brand copy, social links, booking email, YouTube defaults
- `about.json`: biography content
- `credits.json`: comedy credits + references
- `shows.json`: show list or Google Calendar embed mode
- `merch.json`: merch catalog
- `media.json`: headshots, on-stage photos, fallback clips

### Add photos
1. Add files to:
   - `public/images/headshots`
   - `public/images/onstage`
2. Run `npm run media:manifest` to update `src/content/media.json`.
3. Adjust alt text manually if needed.

### Add merch
Edit `src/content/merch.json` with:
- `name`, `description`, `price`, `image`, `purchaseUrl`, `featured`

### Add shows
Edit `src/content/shows.json`:
- List mode: `mode: "list"`
- Calendar mode: `mode: "calendar"` and provide `googleCalendarEmbedUrl`

### Credits & references
Edit `src/content/credits.json`.
Use `"Available upon request"` for sensitive contact info.

## Hidden Minigames
Each page includes a hidden 24x24 trigger in the bottom-right corner + hotkey **Ctrl+Shift+G**.
- Home/About/Contact → Fire-inspired rescue game
- Media/Merch → Flappy-like diving game
- Credits/Shows → FallDown-style game

Overlay features:
- Esc closes
- Restart + Back to Site buttons
- Keyboard + mouse + mobile touch controls
- Best scores saved in `localStorage`
- Reduced-motion respected

To remap games by page, edit `src/lib/game-map.ts`.

## Contact Form + Spam Protection
- API endpoint: `src/app/api/contact/route.ts`
- Honeypot field (`website`) + in-memory rate limiting (5 req/min/IP)
- If backend unavailable, users can use `mailto:` fallback

## SEO + Analytics
- Metadata template and OG image in `src/app/layout.tsx`
- Sitemap at `src/app/sitemap.ts`
- Robots at `src/app/robots.ts`
- Analytics placeholders:
  - Plausible: `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`
  - Google Analytics: `NEXT_PUBLIC_GA_ID`


## Environment Variables
- `YOUTUBE_API_KEY` (optional): YouTube Data API v3 key used to fetch latest clips at build/runtime.
- `YOUTUBE_CHANNEL_ID` (optional): Channel ID paired with `YOUTUBE_API_KEY`.
- `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` (optional): Plausible analytics domain.
- `NEXT_PUBLIC_GA_ID` (optional): Google Analytics measurement ID.
- `STATIC_EXPORT` (optional): Set to `true` only for static export workflows. Keep `false` for Cloudflare Pages Next.js builds.

If YouTube variables are unset, the app safely falls back to `src/content/media.json` clip data.

## Deployment Checks
Run these before pushing/deploying:
1. `npm run lint`
2. `npx tsc --noEmit`
3. `npm run build`

### Cloudflare Pages Recommended Settings
- **Framework preset:** Next.js
- **Build command:** `npm run build`
- **Build output directory:** `.next`
- **Node.js version:** `18` or `20` (recommended: `20`)
- **Environment variables:** set `YOUTUBE_API_KEY` and `YOUTUBE_CHANNEL_ID` only if you want live YouTube data; otherwise omit both and fallback clips are used.

## GoDaddy Deploy Options

### Option A (recommended for shared hosting): Static Export
1. Set `STATIC_EXPORT=true` in env.
2. Run `npm run export`.
3. Upload `out/` contents to `public_html` in GoDaddy File Manager/FTP.
4. Ensure domain DNS points to hosting account.

### Option B (VPS/Node hosting on GoDaddy)
1. Keep `STATIC_EXPORT=false`.
2. Run `npm run build`.
3. Start with `npm run start` behind PM2/Nginx.
4. Configure SSL and reverse proxy to port 3000.

## Notes
- Replace placeholder images under `public/images/*`.
- Replace sample YouTube clip IDs in `src/content/media.json` fallback list.
- Replace placeholder purchase and ticket links.
