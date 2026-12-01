// Imports the informational-guide HTML bundles into data/guides/<slug>.ts as
// `kind: "info"` modules, which app/(site)/guide/[slug]/page.tsx renders
// through components/guide/InfoGuidePage.tsx.
//
// Usage: node scripts/import-info-guides.mjs "<bundle dir>" ["<bundle dir>" ...]
//
// What it does to each article's HTML:
//  - drops the leading metadata comment block
//  - rewrites internal links from the bundle's root-relative form
//    (/some-slug/) to this site's guide path (/guide/some-slug)
//  - repoints Pexels CDN <img> tags at the local webp copies in
//    public/images/info, so no page hotlinks a third-party CDN
//  - marks external links target=_blank rel=noopener
//  - derives readTime from the rendered word count
//
// Metadata (title, slug, description) comes from each bundle's
// SEO-metadata.csv, not from the HTML comment, so the CSV stays the source of
// truth for SEO fields.

import { readFileSync, writeFileSync, readdirSync, existsSync } from "fs";
import { resolve, join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const LAST_UPDATED = new Date().toISOString().slice(0, 10);

const dirs = process.argv.slice(2);
if (dirs.length === 0) {
  console.error('Usage: node scripts/import-info-guides.mjs "<bundle dir>" ...');
  process.exit(1);
}

// ── Minimal CSV reader (quoted fields, embedded commas and newlines) ─────────
function parseCsv(text) {
  const rows = [];
  let row = [], field = "", inQuotes = false;
  text = text.replace(/^﻿/, "").replace(/\r\n/g, "\n");
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; }
        else inQuotes = false;
      } else field += c;
    } else if (c === '"') inQuotes = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n") { row.push(field); rows.push(row); row = []; field = ""; }
    else field += c;
  }
  if (field !== "" || row.length) { row.push(field); rows.push(row); }
  const header = rows.shift();
  return rows
    .filter((r) => r.length === header.length && r.some((v) => v !== ""))
    .map((r) => Object.fromEntries(header.map((h, i) => [h.trim(), r[i]])));
}

// ── Image map: pexels CDN url -> local webp ──────────────────────────────────
function localImage(src) {
  const m = src.match(/photos\/(\d+)\//);
  if (!m) return null;
  const path = `/images/info/pexels-${m[1]}.webp`;
  return existsSync(join(ROOT, "public", path)) ? path : null;
}

const ALL_SLUGS = new Set();
const articles = [];

for (const dir of dirs) {
  const base = resolve(process.cwd(), dir);
  const meta = parseCsv(readFileSync(join(base, "SEO-metadata.csv"), "utf-8"));
  const files = readdirSync(base).filter((f) => f.endsWith(".html"));

  for (const row of meta) {
    const slug = row.slug?.trim();
    if (!slug) continue;
    // Match the HTML file by the Slug: line in its comment header.
    const file = files.find((f) =>
      new RegExp(`^Slug:\\s*${slug}\\s*$`, "m").test(readFileSync(join(base, f), "utf-8"))
    );
    if (!file) { console.error(`✗ ${slug}: no HTML file carries this slug, skipping`); continue; }
    if (ALL_SLUGS.has(slug)) { console.error(`✗ ${slug}: duplicate slug, skipping`); continue; }
    ALL_SLUGS.add(slug);
    articles.push({ slug, file: join(base, file), title: row.title.trim(), description: row.meta_description.trim() });
  }
}

let missingImages = 0;

for (const a of articles) {
  let html = readFileSync(a.file, "utf-8");

  // 1. drop the leading metadata comment
  html = html.replace(/^\s*<!--[\s\S]*?-->\s*/, "");

  // 2. internal links: /slug/ -> /guide/slug (only for slugs in this import)
  html = html.replace(/href="\/([a-z0-9-]+)\/?"/g, (full, s) =>
    ALL_SLUGS.has(s) ? `href="/guide/${s}"` : full
  );

  // 3. images: repoint at the local webp copy
  html = html.replace(/src="(https:\/\/images\.pexels\.com\/[^"]+)"/g, (full, url) => {
    const local = localImage(url);
    if (!local) { missingImages++; return full; }
    return `src="${local}"`;
  });

  // 4. external links open in a new tab
  html = html.replace(/<a href="(https?:\/\/[^"]+)"(?![^>]*target=)/g,
    '<a href="$1" target="_blank" rel="noopener noreferrer"');

  // 5. read time from the rendered word count
  const words = html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  const readTime = `${Math.max(1, Math.round(words / 225))} min`;

  // hero: the article's first image
  const hero = html.match(/src="(\/images\/info\/[^"]+)"/)?.[1] ?? "";

  // related: up to 4 other articles this one links to, else the next ones in order
  const linked = [...new Set([...html.matchAll(/href="\/guide\/([a-z0-9-]+)"/g)].map((m) => m[1]))]
    .filter((s) => s !== a.slug);
  const fallback = articles.map((x) => x.slug).filter((s) => s !== a.slug && !linked.includes(s));
  const related = [...linked, ...fallback].slice(0, 4)
    .map((s) => articles.find((x) => x.slug === s))
    .filter(Boolean)
    .map((x) => ({ title: x.title, href: `/guide/${x.slug}` }));

  const j = JSON.stringify;
  const out = `// Imported from the informational-guide bundle by
// scripts/import-info-guides.mjs. The article body is pre-sanitised HTML.
export const kind = "info" as const;
export const guideSlug = ${j(a.slug)};
export const guideTitle = ${j(a.title)};
export const metaTitle = ${j(a.title)};
export const metaDescription = ${j(a.description)};
export const categorySlug = "office-chairs";
export const lastUpdated = ${j(LAST_UPDATED)};
export const readTime = ${j(readTime)};
export const heroImage = ${j(hero)};
export const wordCount = ${words};
export const relatedGuides: { title: string; href: string }[] = ${j(related, null, 2)};
export const html = ${j(html)};
`;
  writeFileSync(join(ROOT, "data", "guides", `${a.slug}.ts`), out, "utf-8");
  console.log(`✓ ${a.slug.padEnd(42)} ${String(words).padStart(5)} words, ${readTime}`);
}

console.log(`\nWrote ${articles.length} info guides.`);
if (missingImages) console.error(`! ${missingImages} image(s) still point at the Pexels CDN, no local copy found`);
