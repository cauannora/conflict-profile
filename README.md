# Conflict Profile Card

Upload a profile photo and your birth year to get a "declassified military dossier" card showing the U.S. military conflict closest to your birth year.

Fully client-side — no backend, no API keys, no env vars required.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS
- `html-to-image` for PNG export

## Setup

1. Install dependencies: `npm install`
2. Run the dev server: `npm run dev`
3. Open [http://localhost:3000](http://localhost:3000)

## How it works

1. User uploads a photo and enters a birth year (1980–2020) in `UploadForm`. The photo is read locally via `URL.createObjectURL` — it never leaves the browser.
2. `getConflictForYear` (`data/conflicts.ts`) looks up the closest matching conflict for that year from a fixed dataset (operation name, date, narrative, duration, cost, outcome).
3. The result renders in `ProfileCard` as a circular avatar plus the conflict details, downloadable as a PNG via `DownloadButton` (uses `html-to-image`'s `toBlob` + an object URL, not a `data:` URI, for reliable cross-browser downloads).
