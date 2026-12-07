// Renders the Short and Detailed CV from the static export in out/ to PDFs
// served next to it. Paths match CV_DATA.pdf in src/data/cv.tsx.
// Needs Chromium: `pnpm exec playwright-core install chromium`.
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";
import { chromium } from "playwright-core";

const OUT = "out";
const PDFS = [
  { variant: "short", file: "igor-tigancov-cv.pdf" },
  { variant: "detailed", file: "igor-tigancov-cv-detailed.pdf" }
];

const TYPES = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".woff2": "font/woff2",
  ".webp": "image/webp",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".svg": "image/svg+xml",
  ".json": "application/json",
  ".txt": "text/plain"
};

if (!existsSync(join(OUT, "index.html"))) {
  console.error(`No ${OUT}/index.html: run next build first.`);
  process.exit(1);
}

const server = createServer((req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname));
  let file = join(OUT, path);
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
  if (!existsSync(file)) {
    res.writeHead(404).end();
    return;
  }
  res.writeHead(200, { "Content-Type": TYPES[extname(file)] ?? "application/octet-stream" });
  createReadStream(file).pipe(res);
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const origin = `http://127.0.0.1:${server.address().port}`;

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  for (const { variant, file } of PDFS) {
    await page.goto(`${origin}/?print=${variant}`, { waitUntil: "networkidle" });
    await page.waitForSelector(`html[data-print-variant="${variant}"]`);
    await page.evaluate(() => document.fonts.ready);
    await page.pdf({ path: join(OUT, file), format: "A4", printBackground: true });
    console.log(`${OUT}/${file}`);
  }
} finally {
  await browser.close();
  server.close();
}
