// Checks internal links and #anchors in the built site (dist/). Run after `npm run build`.
import { readdirSync, statSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const root = 'dist';
const bad = [];
const idCache = new Map();

function fileFor(url) {
  const clean = decodeURIComponent(url.split('#')[0].split('?')[0]);
  const target = join(root, clean);
  if (existsSync(target) && statSync(target).isFile()) return target;
  const index = join(target, 'index.html');
  return existsSync(index) ? index : null;
}
function ids(file) {
  if (!idCache.has(file)) idCache.set(file, new Set([...readFileSync(file, 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  return idCache.get(file);
}
function check(file) {
  const html = readFileSync(file, 'utf8');
  for (const m of html.matchAll(/\s(?:href|src)="([^"]*)"/g)) {
    const u = m[1];
    if (!u || u.startsWith('//') || /^[a-z]+:/i.test(u)) continue;
    if (u.startsWith('#')) { if (u.length > 1 && !ids(file).has(decodeURIComponent(u.slice(1)))) bad.push(`${file}: missing anchor ${u}`); continue; }
    if (!u.startsWith('/')) continue;
    const t = fileFor(u);
    if (!t) { bad.push(`${file}: broken link ${u}`); continue; }
    const frag = u.split('#')[1];
    if (frag && t.endsWith('.html') && !ids(t).has(frag)) bad.push(`${file}: ${u} has no matching id`);
  }
}
(function walk(d) {
  for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) walk(p); else if (p.endsWith('.html')) check(p); }
})(root);

if (bad.length) { console.error(`Found ${bad.length} broken internal link(s):\n` + bad.join('\n')); process.exit(1); }
console.log('Internal links and anchors OK.');
