# Igor Tigancov — CV

Senior Frontend Engineer based in Tbilisi. I care about architecture, scalable systems and engineering quality.

**Live:** https://itigancov.github.io · [LinkedIn](https://www.linkedin.com/in/igortigancov/) · [Telegram](https://t.me/itigancov)

## About

- Building scalable, maintainable frontend systems with React and TypeScript
- Large monorepos, shared libraries and internal tooling
- Previously a Tech Lead, now most effective hands-on
- Background in UI/UX design

## Development

```bash
pnpm install
pnpm dev     # http://localhost:3000
pnpm build   # static export to out/, then both CV PDFs
```

`pnpm build` renders the PDFs with Chromium: run `pnpm exec playwright-core install chromium-headless-shell` once. In `pnpm dev` the PDF links 404.

Content lives in `src/data/cv.tsx`. Terms: [GLOSSARY.md](GLOSSARY.md).

Built with Next.js and Tailwind CSS. Pushing to `master` deploys to GitHub Pages.

Analytics is enabled only when `CF_BEACON_TOKEN` is set at build time.
