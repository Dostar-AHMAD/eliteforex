// Runs after `vite build`. Saves every page as real HTML so Google can read it without running JavaScript.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";

process.env.NODE_ENV = "production";
const dist = path.join(import.meta.dirname, "dist");
const out = path.join(dist, "public");
const { SITE_URL, businessSchema, pageMeta, render } = await import("./dist/server/entry-server.js");

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const swap = (html, from, to) => {
  if (!html.includes(from)) throw new Error(`index.html no longer contains: ${from}`);
  return html.replace(from, () => to);
};
const template = await readFile(path.join(out, "index.html"), "utf8");

for (const [route, { title, description }] of Object.entries(pageMeta)) {
  const url = SITE_URL + route;
  const head = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${SITE_URL}/logo.png" />`,
    ...(route === "/" ? [`<script type="application/ld+json">${JSON.stringify(businessSchema).replace(/</g, "\\u003c")}</script>`] : []),
  ].join("\n    ");
  let html = swap(template, "<!--seo-->", head);
  html = swap(html, '<div id="root"></div>', `<div id="root">${render(route)}</div>`);
  const dir = path.join(out, route);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, "index.html"), html);
}

const urls = Object.entries(pageMeta).filter(([, m]) => !m.hidden).map(([r]) => `  <url><loc>${SITE_URL}${r}</loc></url>`);
await writeFile(
  path.join(out, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
);
await rm(path.join(dist, "server"), { recursive: true });
console.log(`Prerendered ${Object.keys(pageMeta).length} pages and wrote sitemap.xml`);
