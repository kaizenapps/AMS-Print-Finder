# AMS Color Match

Find multicolor 3D prints that match your loaded Bambu Lab AMS filament colors. Uses CIEDE2000 perceptual color matching.

## Features

- **Filament Inventory** — manage your full filament collection, pick from Bambu Lab presets or custom colors
- **AMS Slot Loading** — drag & drop filaments into 4 AMS slots (swap anytime)
- **CIEDE2000 Matching** — perceptually accurate color distance, not naive RGB
- **55+ Curated Prints** — from MakerWorld and Printables with verified colors
- **Community Submissions** — users can add prints (rate limited, no deletions)
- **Live Preview** — click any print to see it embedded from the source site
- **Quick Palettes** — one-click load popular color combos

## Tech Stack

- **Frontend**: React 18 + Tailwind CSS + Vite
- **Backend**: Cloudflare Pages Functions
- **Database**: Cloudflare D1 (SQLite at edge)
- **CI/CD**: GitHub Actions → Cloudflare Pages

## Setup

```bash
# Install
npm install

# Dev server
npm run dev

# Create D1 database
npx wrangler d1 create ams-color-match-db
# Copy the database_id into wrangler.toml

# Run migrations
npm run db:migrate

# Seed data
npm run db:seed

# Deploy
npm run deploy
```

## GitHub Actions Deployment

Add these secrets to your GitHub repo:
- `CLOUDFLARE_API_TOKEN` — API token with Pages + D1 permissions
- `CLOUDFLARE_ACCOUNT_ID` — your Cloudflare account ID

Every push to `main` auto-deploys.

## Color Science

Uses CIEDE2000 (ΔE*00) in CIE LAB color space:
- **ΔE < 5** — Perfect (indistinguishable to most people)
- **ΔE < 12** — Great (very close match)
- **ΔE < 20** — Good (acceptable for most prints)
- **ΔE < 30** — Close (noticeable but usable)

---

Powered by [Kaizen Apps](https://kaizenapps.com)
