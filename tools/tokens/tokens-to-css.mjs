#!/usr/bin/env node
// Turns a product tokens.json into a Tailwind v4 theme that contains ONLY the tokens: every default namespace is reset,
// so utilities outside the tokens do not exist. Usage: node tokens-to-css.mjs <tokens.json> <out.css>
import fs from 'node:fs';

const [, , inFile, outFile] = process.argv;
if (!inFile || !outFile) { console.error('usage: tokens-to-css.mjs <tokens.json> <out.css>'); process.exit(2); }
const t = JSON.parse(fs.readFileSync(inFile, 'utf8'));
const L = [];
const px = v => (typeof v === 'number' ? `${v}px` : v);
L.push(`/* Generated from ${inFile} by tools/tokens/tokens-to-css.mjs. Do not edit; change tokens.json instead. */`);
L.push('@theme {');
L.push('  --color-*: initial;', '  --font-*: initial;', '  --text-*: initial;', '  --font-weight-*: initial;', '  --radius-*: initial;',
  '  --shadow-*: initial;', '  --inset-shadow-*: initial;', '  --drop-shadow-*: initial;', '  --spacing: initial;', '  --spacing-*: initial;',
  '  --tracking-*: initial;', '  --leading-*: initial;', '  --ease-*: initial;', '  --animate-*: initial;', '  --blur-*: initial;');
for (const [k, v] of Object.entries(t.color || {})) L.push(`  --color-${k}: ${v};`);
L.push('  --color-transparent: transparent;', '  --color-current: currentColor;');
for (const [k, v] of Object.entries(t.fontFamily || {})) L.push(`  --font-${k}: ${v};`);
for (const [k, v] of Object.entries(t.fontSize || {})) {
  L.push(`  --text-${k}: ${px(v)};`);
  if (t.lineHeight?.[k] != null) L.push(`  --text-${k}--line-height: ${t.lineHeight[k]};`);
  if (t.letterSpacing?.[k] != null) L.push(`  --text-${k}--letter-spacing: ${t.letterSpacing[k]};`);
}
for (const [k, v] of Object.entries(t.fontWeight || {})) L.push(`  --font-weight-${k}: ${v};`);
// Named letter spacings (e.g. display, caps) that are not tied to a font size become tracking-<name> utilities.
for (const [k, v] of Object.entries(t.letterSpacing || {})) if (!(k in (t.fontSize || {}))) L.push(`  --tracking-${k}: ${v};`);
L.push('  --spacing-0: 0px;');
for (const v of t.space || []) L.push(`  --spacing-${v}: ${v}px;`);
for (const [k, v] of Object.entries(t.radius || {})) L.push(`  --radius-${k}: ${v === 'full' ? '9999px' : px(v)};`);
for (const [k, v] of Object.entries(t.shadow || {})) L.push(`  --shadow-${k}: ${v};`);
for (const [k, v] of Object.entries(t.blur || {})) L.push(`  --blur-${k}: ${px(v)};`);
for (const [k, v] of Object.entries(t.breakpoint || {})) L.push(`  --breakpoint-${k}: ${px(v)};`);
for (const [k, v] of Object.entries(t.container || {})) L.push(`  --container-${k}: ${px(v)};`);
for (const [k, v] of Object.entries(t.motion?.easing || {})) L.push(`  --ease-${k}: ${v};`);
L.push('}');
L.push('', '/* Motion durations as plain variables: use duration-(--duration-<name>). */', ':root {');
for (const [k, v] of Object.entries(t.motion?.duration || {})) L.push(`  --duration-${k}: ${v};`);
L.push('}');
fs.writeFileSync(outFile, L.join('\n') + '\n');
console.log(`wrote ${outFile}`);
