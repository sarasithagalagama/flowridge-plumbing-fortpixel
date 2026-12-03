# FLOWRIDGE — Plumbing & Home Services

**Expert solutions. Everyday peace of mind.**

An independent local service business website & interactive quotation system concept, designed & developed by [FortPixel](https://fortpixel.com/).

- **Production Domain:** `https://flowridge.fortpixel.com/`
- **Repository:** `flowridge-plumbing-fortpixel`

## Technology Stack

- **Framework:** Next.js App Router (`output: "export"`)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 + Plus Jakarta Sans & DM Sans
- **State Management:** Zustand (persisting non-sensitive estimator selections locally)
- **Icons & Motion:** Lucide React & Motion

## Local Development

```bash
npm install
npm run dev
```

## Static Build & Cloudflare Deployment

```bash
npm run build
```

The static export is generated into `./out` and configured for Cloudflare Workers Static Assets via `wrangler.jsonc`.

## Concept-Project Disclosure

FLOWRIDGE is a self-initiated portfolio concept project by FortPixel. All USD pricing in the Cost Estimator is illustrative, technician profiles are fictional, and the Service Request workflow generates a local preview summary without dispatching technicians or transmitting personal data.
