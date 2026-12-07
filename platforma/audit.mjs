import fs from 'node:fs';
import path from 'node:path';

const root = process.argv[2];
if (!root) { console.error('Falta directorio'); process.exit(2); }

const files = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) { if (e.name !== 'node_modules') walk(p); }
    else files.push(p);
  }
})(root);

let html = 0; let bytes = 0; let imgsNoAlt = 0; let inputsNoLabel = 0; let ariaLive = 0; let focusVisible = 0;
for (const f of files) {
  bytes += fs.statSync(f).size;
  if (f.endsWith('.html')) {
    html += 1;
    const s = fs.readFileSync(f, 'utf8');
    for (const m of s.matchAll(/<img\b[^>]*>/g)) if (!/\balt=/.test(m[0])) imgsNoAlt += 1;
    for (const m of s.matchAll(/<input\b[^>]*>/g)) if (!/aria-label=/.test(m[0]) && !/\bid=/.test(m[0])) inputsNoLabel += 1;
    if (/aria-live/.test(s)) ariaLive += 1;
  }
  if (f.endsWith('.css')) {
    const s = fs.readFileSync(f, 'utf8');
    if (/focus-visible/.test(s)) focusVisible += 1;
  }
}
console.log(JSON.stringify({ root, html, totalKB: Math.round(bytes / 1024), imgsNoAlt, inputsNoLabel, pagesWithAriaLive: ariaLive, cssWithFocusVisible: focusVisible }, null, 2));