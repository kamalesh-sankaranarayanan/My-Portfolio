# Kamalesh Sankaranarayanan — Premium Software Engineering Portfolio

This is the rebuilt portfolio version with real profile links, real live demos, stronger project storytelling, and a more premium recruiter-facing UI.

## What changed in this version

- Rebuilt hero section with stronger backend/software-engineer positioning.
- Added real GitHub profile: `kamalesh-sankaranarayanan`.
- Added real LeetCode profile: `JePcaCbI3d`.
- Added real live demos for AI Meeting-to-Execution, MindCare AI, AQI Dashboard, and IoT Water Monitoring.
- Added product-style project cards with architecture, features, challenges, and roadmap.
- Added achievement/proof section.
- Added GitHub + coding profile section.
- Refined graphite surfaces, cyan/amber accents, responsive navigation, and reduced-motion support.

## Portfolio interactions

- Project search and live/repository filters retain all project content.
- Linked skills open matching projects; technical details expand into architecture flows.
- The local terminal accepts `help`, `whoami`, `projects`, `resume`, `clear`, and section names. It does not execute code or call an AI service.
- Image certificates have previews; all credentials and the current resume remain downloadable.
- Mobile navigation supports Escape; contact includes clipboard feedback.

## Browser checks

`scripts/verify-portfolio.mjs` uses Playwright with installed Microsoft Edge. It checks project filters, terminal commands, mobile navigation, downloads, certificate assets, console errors, and four viewport widths. Screenshots are written to the operating system's temporary directory.

Run the dev server first, then run `node scripts/verify-portfolio.mjs <path-to-playwright-index.mjs>` using a separate Playwright installation. No browser-testing library is added to the application dependencies. Set `PORTFOLIO_URL` to test a different local port.

## Run locally

```bash
npm config set registry https://registry.npmjs.org/
npm install
npm run dev
```

Open the local URL shown by Vite, usually:

```text
http://localhost:5173/
```

## Build for deployment

```bash
npm run build
```

The production output will be inside `dist/`.

## Deploy on Vercel

1. Push this folder to your GitHub.
2. Go to Vercel.
3. Import the GitHub repository.
4. Framework: Vite.
5. Build command: `npm run build`.
6. Output directory: `dist`.
