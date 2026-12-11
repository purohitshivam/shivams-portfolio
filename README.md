# STILL CLIMBING. — Shivam Purohit

> **ONE MOUNTAIN. TWO ROUTES.**
> *A journey of building and becoming.*

An interactive 3D alpine portfolio website for **Shivam Purohit**, combining a single continuous 3D mountain environment, an articulated terrain-aware mountaineer, physical flag-planting sequences with persistence, editorial expedition journals, a 30-second recruiter-friendly Quick Portfolio Index, and photorealistic fallback support.

---

## Architecture & Tech Stack

- **Framework**: Next.js 15 (App Router), React 19, TypeScript
- **Styling**: Tailwind CSS + custom CSS design tokens (`The Cinematic Ascent` palette)
- **Typography**: Montserrat (display/nav), Manrope (body/metrics), IBM Plex Mono (expedition metadata)
- **3D Engine**: Three.js, React Three Fiber, Drei, GSAP (constrained cinematic camera transitions)
- **State & Persistence**: Zustand with `localStorage` flag persistence (`still-climbing-expedition-v1`)
- **Deployment**: Vercel-ready zero-config Next.js deployment

---

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Typecheck & Production Build

```bash
npm run typecheck
npm run build
npm run start
```

---

## Vercel Deployment

1. Push this repository to GitHub (`https://github.com/purohitshivam/shivams-portfolio`).
2. Import the repository in [Vercel](https://vercel.com/new) (Framework Preset: **Next.js**).
3. Optional environment variables:
   - `NEXT_PUBLIC_SITE_URL` — canonical production domain (e.g. `https://shivampurohit.com`) for Open Graph, `sitemap.xml`, and `robots.txt`.
   - `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` — optional server-side email delivery for `/api/contact`. If omitted, the contact form honestly validates input and provides a pre-filled `mailto:` fallback without pretending an email was sent.

---

## Content Editing Guide (No 3D Code Changes Needed)

All portfolio content is centralized under `src/content/` and shared automatically by the 3D mountain, Expedition Journals, Quick Portfolio Index, Resume view, and SEO routes:

| What to Edit | File / Folder |
|---|---|
| Bio, education, positioning quote, skills, LinkedIn/email | `src/content/profile.ts` |
| Professional camps (Base Camp 00 + Camps 01–06, metrics, field notes, Masters' Union projects) | `src/content/professional.ts` |
| Personal camps (Athlete, Fan, Storyteller, Creator, Observer, Adventurer, Experimenter: Floopee, SpaceSync, Float) | `src/content/personal.ts` |
| Shared Summit copy (`THE NEXT FRONTIER.`) | `src/content/summit.ts` |
| Official company logo SVG/PNG overrides (`frontrow.svg`, `furlenco.svg`, `unlmtd.svg`, `yocket.svg`, `rapido.svg`, `masters-union.svg`) | `public/logos/` |
| Original photography | `public/photography/` + register in `photos[]` inside `src/content/personal.ts` |
| Owned audio tracks / AI music experiments | `public/audio/` + register in `audioTracks[]` inside `src/content/personal.ts` |
| Venture / project screenshots | `public/projects/` |
| Updated Resume PDF | Replace `public/resume/Shivam-Purohit-Resume.pdf` |
| Optional Blender GLB mountain / rigged GLB mountaineer drop-in | `public/models/` (see `ASSET_MANIFEST.md`) |

### Deep-Link URLs

Every chapter has a direct, shareable URL that opens immediately without forcing sequential unlocking:

- `/` — Landing Landscape
- `/journey/professional/foundations` — Base Camp 00 (The Foundations)
- `/journey/professional/frontrow` — Camp 01 (Understanding People)
- `/journey/professional/furlenco-category` — Camp 02 (Learning to Build)
- `/journey/professional/furlenco-growth` — Camp 03 (Owning Growth)
- `/journey/professional/yocket` — Camp 04 (Solving Complexity)
- `/journey/professional/rapido` — Camp 05 (Scaling Ecosystems)
- `/journey/professional/masters-union` — Camp 06 (Connecting the Dots)
- `/journey/personal/athlete` — Explorer 01 (The Athlete)
- `/journey/personal/fan` — Explorer 02 (The Fan)
- `/journey/personal/storyteller` — Explorer 03 (The Storyteller)
- `/journey/personal/creator` (alias `/journey/personal/music`) — Explorer 04 (The Creator)
- `/journey/personal/observer` (alias `/journey/personal/photography`) — Explorer 05 (The Observer)
- `/journey/personal/adventurer` — Explorer 06 (The Adventurer)
- `/journey/personal/experimenter` (alias `/journey/personal/projects`) — Explorer 07 (The Experimenter)
- `/summit` — Shared Summit (`THE NEXT FRONTIER.`)
- `/overview` (and `/index` rewrite) — Quick Portfolio Index (30-second recruiter view)
- `/resume` — Resume Viewer & PDF Download
- `/contact` — Contact & About

---

## Documentation

- [`ASSET_MANIFEST.md`](./ASSET_MANIFEST.md) — Complete asset inventory, licensing, and drop-in replacement specifications.
- [`TESTING_REPORT.md`](./TESTING_REPORT.md) — Actual build and multi-viewport browser verification report.
