# Use Next.js App Router for a single-page portfolio

Despite being a single-page static showcase with no backend, CMS, or subpages, this project uses **Next.js (App Router)** with **Tailwind CSS** due to an explicit project requirement mandating Next.js. All game and profile data lives in structured local TypeScript files without dynamic server routes, configured with `output: 'export'` for static GitHub Pages deployment.

## Considered Options

- **React + Vite + Tailwind CSS**: Simpler build and smaller SPA footprint, rejected due to the mandatory Next.js constraint.
- **Astro / Plain HTML & CSS**: Zero-runtime static output, rejected for the same constraint.

## Consequences

- Deployment uses Next.js static export (`out/`) via GitHub Actions to GitHub Pages with `NEXT_PUBLIC_BASE_PATH` handling subpath assets cleanly.
