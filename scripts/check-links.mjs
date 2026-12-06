// Checks every internal href/src in the built site resolves to a file in dist/.
// Usage: node scripts/check-links.mjs [distDir] [basePath]   e.g. dist /pikirin-website
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const dist = process.argv[2] ?? 'dist';
const base = (process.argv[3] ?? '/').replace(/\/?$/, '/');
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const pages = walk(dist).filter((f) => f.endsWith('.html'));
const bad = [];
let checked = 0;

for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  for (const [, url] of html.matchAll(/(?:href|src)="([^"#?]+)[^"]*"/g)) {
    if (/^(https?:|mailto:|data:|\/\/)/.test(url)) continue;
    if (!url.startsWith('/')) { bad.push(`${page}: relative URL ${url}`); continue; }
    if (!url.startsWith(base)) { bad.push(`${page}: missing base ${base} → ${url}`); continue; }
    const rel = decodeURI(url.slice(base.length));
    const file = join(dist, rel, extname(rel) ? '' : 'index.html');
    checked++;
    if (!existsSync(file)) bad.push(`${page}: broken ${url}`);
  }
}
console.log(`${pages.length} pages, ${checked} internal links checked, ${bad.length} problems`);
bad.forEach((b) => console.log('  ' + b));
process.exit(bad.length ? 1 : 0);
