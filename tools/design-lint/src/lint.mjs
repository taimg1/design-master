import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { chromium } from 'playwright';
import { serveDir } from './serve.mjs';

const require = createRequire(import.meta.url);
const COLLECT = fs.readFileSync(new URL('./collect.js', import.meta.url), 'utf8');
const AXE = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');

export const VIEWPORTS = { desktop: { width: 1280, height: 800 }, mobile: { width: 390, height: 844 } };

const list = v => (v == null ? null : Array.isArray(v) ? v : Object.values(v));
const num = v => (v === 'full' ? 'full' : typeof v === 'number' ? v : parseFloat(String(v)));
const radiusVal = v => (v === 'full' || num(v) >= 999 ? 'full' : num(v));

/** Normalises a tokens.json into sets of allowed values. Absent keys are not checked. */
export function loadTokens(file) {
  const t = JSON.parse(fs.readFileSync(file, 'utf8'));
  return {
    raw: t,
    color: list(t.color),
    fontFamily: list(t.fontFamily) && new Set(list(t.fontFamily).map(f => String(f).split(',')[0].replace(/["']/g, '').trim().toLowerCase())),
    fontSize: list(t.fontSize) && new Set(list(t.fontSize).map(num)),
    fontWeight: list(t.fontWeight) && new Set(list(t.fontWeight).map(Number)),
    space: list(t.space) && new Set([0, ...list(t.space).map(num)]),
    radius: list(t.radius) && new Set([0, ...list(t.radius).map(radiusVal)]),
    shadow: list(t.shadow) && new Set(list(t.shadow).map(String)),
    gradient: list(t.gradient) || [],
  };
}

function loadCatalog(file) {
  if (!file) return null;
  const c = JSON.parse(fs.readFileSync(file, 'utf8'));
  const types = Array.isArray(c) ? c : Array.isArray(c.sections) ? c.sections : Object.keys(c.sections || c);
  return new Set(types.map(x => (typeof x === 'string' ? x : x.type)));
}

function judgeSection(sec, tokens, allowedColors, catalog) {
  const errors = [];
  const off = new Map();
  const note = (kind, value, where, extra = {}) => {
    const key = `${kind}|${value}`;
    if (!off.has(key)) off.set(key, { check: 'off-token', kind, value, count: 0, examples: [], ...extra });
    const o = off.get(key);
    o.count++;
    if (o.examples.length < 3 && !o.examples.includes(where)) o.examples.push(where);
  };
  const fonts = new Map();
  let gradient = null;

  for (const v of sec.values) {
    switch (v.kind) {
      case 'color': if (tokens.color && !allowedColors.has(v.value)) note('color', v.value, v.where, { prop: v.prop }); break;
      case 'fontSize': if (tokens.fontSize && !tokens.fontSize.has(v.value)) note('fontSize', v.value, v.where); break;
      case 'fontWeight': if (tokens.fontWeight && !tokens.fontWeight.has(v.value)) note('fontWeight', v.value, v.where); break;
      case 'space': if (tokens.space && !tokens.space.has(Math.abs(v.value))) note('space', v.value, v.where); break;
      case 'radius': if (tokens.radius && !tokens.radius.has(v.value)) note('radius', v.value, v.where); break;
      case 'shadow': if (tokens.shadow && !tokens.shadow.has(v.value)) note('shadow', v.value, v.where); break;
      case 'fontFamily':
        if (tokens.fontFamily && !tokens.fontFamily.has(v.value.toLowerCase())) note('fontFamily', v.value, v.where);
        if (!v.rendered && !fonts.has(v.value)) fonts.set(v.value, v.where);
        break;
      case 'gradient': if (!tokens.gradient.some(g => v.value.includes(g))) gradient ??= v; break;
    }
  }
  errors.push(...off.values());
  for (const [family, where] of fonts) errors.push({ check: 'font-not-rendered', value: family, examples: [where], hint: 'declared but a fallback font is drawn; load the font or fix the name' });
  if (gradient) errors.push({ check: 'gradient', value: gradient.value, examples: [gradient.where], hint: 'gradients are not in the tokens' });
  if (!sec.type) errors.push({ check: 'empty-type', value: '', examples: [] });
  else if (catalog && !catalog.has(sec.type)) errors.push({ check: 'unknown-type', value: sec.type, examples: [], hint: 'add it to catalog/ deliberately or use an existing type' });
  return errors;
}

/**
 * Lints a rendered page. target: http(s) URL, an .html file or a directory with index.html.
 * Returns the report object; writes screenshots and report files into outDir when given.
 */
export async function lint({ target, tokensFile, catalogFile, outDir, viewports = ['desktop', 'mobile'] }) {
  const tokens = loadTokens(tokensFile);
  const catalog = loadCatalog(catalogFile);
  let server = null;
  let url = target;
  if (!/^https?:\/\//.test(target)) {
    const abs = path.resolve(target);
    const dir = fs.statSync(abs).isDirectory() ? abs : path.dirname(abs);
    server = await serveDir(dir);
    url = server.url + '/' + (fs.statSync(abs).isDirectory() ? '' : path.basename(abs));
  }
  const browser = await chromium.launch(process.env.PW_EXE ? { executablePath: process.env.PW_EXE } : {});
  const report = { target, url, tokens: tokensFile, catalog: catalogFile || null, viewports: [], summary: { errors: 0, warnings: 0 } };
  try {
    for (const name of viewports) {
      const vp = VIEWPORTS[name];
      if (!vp) throw new Error(`unknown viewport "${name}"`);
      const page = await browser.newPage({ viewport: vp, deviceScaleFactor: 1 });
      const pageErrors = [];
      page.on('pageerror', e => pageErrors.push(String(e.message || e)));
      await page.goto(url, { waitUntil: 'networkidle' });
      await page.addScriptTag({ content: COLLECT });
      const data = await page.evaluate(colors => window.__designLintCollect(colors), tokens.color || []);
      const allowedColors = new Set(data.tokenColors.map(c => c.norm).filter(Boolean));

      await page.addScriptTag({ content: AXE });
      const axe = await page.evaluate(async () => {
        const r = await window.axe.run(document, { runOnly: ['color-contrast'] });
        const map = (nodes, kind) => nodes.map(n => {
          const sel = Array.isArray(n.target) ? n.target.flat().join(' ') : String(n.target);
          let section = null;
          try { section = [...document.querySelectorAll('[data-section]')].indexOf(document.querySelector(sel)?.closest('[data-section]')); } catch { /* selector from axe may not re-parse */ }
          return { kind, selector: sel, section, message: (n.any[0] || n.all[0] || n.none[0] || {}).message || n.failureSummary };
        });
        return [...r.violations.flatMap(v => map(v.nodes, 'violation')), ...r.incomplete.flatMap(v => map(v.nodes, 'incomplete'))];
      });

      const vpReport = { name, ...vp, title: data.title, lang: data.lang, pageErrors, unmarked: data.unmarked, sections: [], pageLevel: [] };
      if (!data.sections.length) vpReport.pageLevel.push({ check: 'no-sections', hint: 'no [data-section] markers on the page' });
      for (const u of data.unmarked) vpReport.pageLevel.push({ check: 'unmarked', value: u, hint: 'visible content outside any [data-section]' });

      for (const sec of data.sections) {
        const errors = judgeSection(sec, tokens, allowedColors, catalog);
        const warnings = [];
        for (const a of axe.filter(a => a.section === sec.index)) {
          (a.kind === 'violation' ? errors : warnings).push({ check: a.kind === 'violation' ? 'contrast' : 'contrast-needs-review', value: a.message, examples: [a.selector] });
        }
        vpReport.sections.push({ index: sec.index, type: sec.type, components: sec.components, errors, warnings });
      }
      for (const a of axe.filter(a => a.section == null || a.section < 0)) {
        vpReport.pageLevel.push({ check: a.kind === 'violation' ? 'contrast' : 'contrast-needs-review', value: a.message, examples: [a.selector] });
      }

      if (outDir) {
        const dir = path.join(outDir, name);
        fs.mkdirSync(dir, { recursive: true });
        await page.screenshot({ path: path.join(dir, 'page.png'), fullPage: true });
        const loc = page.locator('[data-section]');
        for (const sec of vpReport.sections) {
          const file = `${String(sec.index + 1).padStart(2, '0')}-${sec.type || 'untyped'}.png`;
          try { await loc.nth(sec.index).screenshot({ path: path.join(dir, file) }); sec.screenshot = path.join(name, file); } catch { /* zero-size block */ }
        }
      }
      report.viewports.push(vpReport);
      await page.close();
    }
  } finally {
    await browser.close();
    if (server) await server.close();
  }
  for (const vp of report.viewports) {
    const pageErr = vp.pageLevel.filter(p => p.check !== 'contrast-needs-review').length;
    report.summary.errors += pageErr + vp.sections.reduce((n, s) => n + s.errors.length, 0);
    report.summary.warnings += vp.pageLevel.length - pageErr + vp.sections.reduce((n, s) => n + s.warnings.length, 0);
  }
  return report;
}
