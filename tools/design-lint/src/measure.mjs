#!/usr/bin/env node
// Measures a reference page for the library: marks blocks by CSS selector (or automatically), then records which
// colors, font sizes, families, weights, spacing and radii each block really uses, with frequencies and screenshots.
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';
import { VIEWPORTS } from './lint.mjs';

const COLLECT = fs.readFileSync(new URL('./collect.js', import.meta.url), 'utf8');
const HELP = `design-measure <url> [--section "<type>=<css selector>"]... [--auto] --out <dir> [--viewports desktop,mobile]

Marks blocks of a reference page and measures the values each block uses.
  --section type=selector   mark the first element matching selector as data-section=type (repeatable)
  --auto                    mark large top-level blocks as auto-1, auto-2, ... when no --section is given
  --out <dir>               writes measurements.json, measurements.md and one screenshot per block (required)
Env PW_EXE: path to a Chromium binary to use instead of Playwright's own.`;

const args = process.argv.slice(2);
if (!args.length || args.includes('--help')) { console.log(HELP); process.exit(args.length ? 0 : 2); }
const url = args.find((a, i) => !a.startsWith('--') && !['--section', '--out', '--viewports'].includes(args[i - 1]));
const outDir = args[args.indexOf('--out') + 1];
const sections = args.flatMap((a, i) => (a === '--section' ? [args[i + 1]] : [])).map(s => {
  const eq = s.indexOf('=');
  return { type: s.slice(0, eq).trim(), selector: s.slice(eq + 1).trim() };
});
const viewports = ((args.includes('--viewports') && args[args.indexOf('--viewports') + 1]) || 'desktop,mobile').split(',');
if (!url || !args.includes('--out')) { console.error(HELP); process.exit(2); }

const tally = values => {
  const by = {};
  for (const v of values) {
    const k = v.kind;
    by[k] ??= new Map();
    const key = String(v.value);
    by[k].set(key, (by[k].get(key) || 0) + 1);
  }
  return Object.fromEntries(Object.entries(by).map(([k, m]) => [k, [...m.entries()].sort((a, b) => b[1] - a[1]).map(([value, count]) => ({ value, count }))]));
};

const browser = await chromium.launch(process.env.PW_EXE ? { executablePath: process.env.PW_EXE } : {});
const result = { url, measuredAt: new Date().toISOString(), viewports: [] };
try {
  for (const name of viewports) {
    const page = await browser.newPage({ viewport: VIEWPORTS[name], deviceScaleFactor: 1 });
    await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 }).catch(() => page.waitForTimeout(3000));
    await page.waitForTimeout(1500);
    const marked = await page.evaluate(({ sections, auto }) => {
      const done = [];
      for (const s of sections) {
        const el = document.querySelector(s.selector);
        if (el) { el.dataset.section = s.type; done.push(s.type); } else done.push(`${s.type} (selector not found)`);
      }
      if (!sections.length && auto) {
        const root = document.querySelector('main') || document.body;
        let i = 0;
        for (const el of root.children) {
          if (el.getBoundingClientRect().height > 120) { el.dataset.section = `auto-${++i}`; done.push(el.dataset.section); }
        }
      }
      return done;
    }, { sections, auto: args.includes('--auto') });
    await page.addScriptTag({ content: COLLECT });
    const data = await page.evaluate(() => window.__designLintCollect([]));
    const dir = path.join(outDir, name);
    fs.mkdirSync(dir, { recursive: true });
    const loc = page.locator('[data-section]');
    const vp = { name, ...VIEWPORTS[name], marked, sections: [] };
    for (const s of data.sections) {
      const file = `${String(s.index + 1).padStart(2, '0')}-${s.type}.png`;
      try { await loc.nth(s.index).screenshot({ path: path.join(dir, file) }); } catch { /* off-screen or zero-size */ }
      const fonts = [...new Set(s.values.filter(v => v.kind === 'fontFamily').map(v => `${v.value}${v.rendered ? '' : ' (fallback drawn)'}`))];
      vp.sections.push({ type: s.type, screenshot: path.join(name, file), components: s.components, fonts, values: tally(s.values.filter(v => v.kind !== 'fontFamily')) });
    }
    vp.page = tally(data.sections.flatMap(s => s.values.filter(v => v.kind !== 'fontFamily')));
    result.viewports.push(vp);
    await page.close();
  }
} finally {
  await browser.close();
}

const top = (list, n = 12) => (list || []).slice(0, n).map(x => `\`${x.value}\`×${x.count}`).join(' ');
const md = [`# Measurements: ${url}`, '', `Measured ${result.measuredAt}.`];
for (const vp of result.viewports) {
  md.push('', `## ${vp.name} (${vp.width}×${vp.height})`, '', `Page palette: ${top(vp.page.color)}`, `Font sizes: ${top(vp.page.fontSize)}`, `Spacing: ${top(vp.page.space, 16)}`, `Radii: ${top(vp.page.radius)}`, `Weights: ${top(vp.page.fontWeight)}`);
  for (const s of vp.sections) {
    md.push('', `### ${s.type}`, `- screenshot \`${s.screenshot}\``, `- fonts: ${s.fonts.join(', ') || '—'}`, `- colors: ${top(s.values.color)}`, `- sizes: ${top(s.values.fontSize)}`, `- spacing: ${top(s.values.space, 16)}`, `- radii: ${top(s.values.radius)}`);
  }
}
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'measurements.json'), JSON.stringify(result, null, 2));
fs.writeFileSync(path.join(outDir, 'measurements.md'), md.join('\n') + '\n');
console.log(md.join('\n'));
