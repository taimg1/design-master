// Measures WCAG contrast of every label against the lightest pixel actually rendered behind it
// (glass composited over the backdrop, blur and saturate included). Usage:
//   LINT_DIR=tools/design-lint [PW_EXE=<chromium>] [STRESS='<css background>'] node measure-contrast.mjs <index.html> <out.json>
// Text, icons, dots and focus rings are made transparent, the page is shot, and each label's text box is compared with
// the lightest (and darkest) pixel under it. STRESS replaces every .stage backdrop with a flat colour (worst-case test).
// Text hidden under another layer (occluded) and disabled items are reported but not counted. Results: results.json.
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const require = createRequire(path.join(process.env.LINT_DIR, 'package.json'));
const { chromium } = require('playwright');

const [file, out] = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: process.env.PW_EXE || undefined });
const results = {};
for (const [vp, size] of [['desktop', { width: 1280, height: 800 }], ['mobile', { width: 390, height: 844 }]]) {
  const page = await browser.newPage({ viewport: size, deviceScaleFactor: 1 });
  await page.goto('file://' + path.resolve(file));
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(600);
  if (process.env.STRESS) { await page.addStyleTag({ content: `.stage{background:${process.env.STRESS} !important}` }); await page.waitForTimeout(300); }
  const targets = await page.evaluate(() => {
    const cv = document.createElement('canvas'); cv.width = cv.height = 1;
    const cx = cv.getContext('2d', { willReadFrequently: true });
    const rgb = c => { cx.clearRect(0, 0, 1, 1); cx.fillStyle = c; cx.fillRect(0, 0, 1, 1); return [...cx.getImageData(0, 0, 1, 1).data]; };
    const scope = [...document.querySelectorAll('[data-section="nav"], [data-section="side-nav"], .stage')];
    const seen = new Set(); const list = [];
    for (const root of scope) {
      const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      for (let n = w.nextNode(); n; n = w.nextNode()) {
        if (!n.textContent.trim() || seen.has(n)) continue; seen.add(n);
        const el = n.parentElement;
        if (!el.closest('.stage')) continue;               // only text that sits over the backdrop
        if (el.closest('svg')) continue;
        const s = getComputedStyle(el);
        if (s.visibility === 'hidden' || +s.opacity === 0) continue;
        let o = el, hidden = false; while (o) { if (+getComputedStyle(o).opacity === 0 || getComputedStyle(o).display === 'none') { hidden = true; break; } o = o.parentElement; }
        if (hidden) continue;
        el.scrollIntoView({ block: 'center' });
        const r = document.createRange(); r.selectNodeContents(n);
        const rects = [...r.getClientRects()].filter(q => q.width > 1 && q.height > 1)
          .map(q => ({ x: q.x + scrollX, y: q.y + scrollY, w: q.width, h: q.height }));
        if (!rects.length) continue;
        const c0 = rects[0]; const hit = document.elementFromPoint(c0.x - scrollX + c0.w / 2, c0.y - scrollY + c0.h / 2);
        const occluded = !el.closest('.tip') && !!hit && !el.contains(hit) && hit !== el && !hit.contains(el);
        const disabled = !!el.closest('[aria-disabled="true"], :disabled');
        const onSolid = el.closest('.btn-primary, .logo-tile, .badge-dot, .ritem[aria-current="page"]');
        const layer = el.closest('.control') ? 'surface-control' : el.closest('.glass-strong') ? 'surface-glass-strong' : el.closest('.glass') ? 'surface-glass' : 'backdrop (no glass)';
        const sec = el.closest('[data-section]');
        list.push({ occluded, text: n.textContent.trim().slice(0, 40), color: rgb(s.color), size: parseFloat(s.fontSize), weight: +s.fontWeight,
          disabled, solid: onSolid ? rgb(getComputedStyle(onSolid).backgroundColor) : null, layer,
          where: (sec ? sec.dataset.section : '') + ' > ' + [...el.classList].concat(el.getAttribute('aria-current') ? ['current'] : []).join('.'), rects });
      }
    }
    return list;
  });
  // Hide all text, icons and dots, keep every surface, then shoot.
  await page.addStyleTag({ content: '*{color:transparent !important;text-shadow:none !important} svg,.cur-dot,.news{visibility:hidden !important} :focus-visible,.is-focus{outline-color:transparent !important}' });
  await page.waitForTimeout(300);
  const png = await page.screenshot({ fullPage: true });
  const probe = await browser.newPage();
  const measured = await probe.evaluate(async ({ b64, targets }) => {
    const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode();
    const cv = document.createElement('canvas'); cv.width = img.width; cv.height = img.height;
    const cx = cv.getContext('2d', { willReadFrequently: true }); cx.drawImage(img, 0, 0);
    const lin = c => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
    const L = (r, g, b) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
    return targets.map(t => {
      let max = -1, maxPx = null, min = 2, minPx = null;
      for (const q of t.rects) {
        const x0 = Math.max(0, Math.floor(q.x)), y0 = Math.max(0, Math.floor(q.y));
        const w = Math.min(cv.width - x0, Math.ceil(q.w)), h = Math.min(cv.height - y0, Math.ceil(q.h));
        if (w <= 0 || h <= 0) continue;
        const d = cx.getImageData(x0, y0, w, h).data;
        for (let i = 0; i < d.length; i += 4) { const l = L(d[i], d[i + 1], d[i + 2]); if (l > max) { max = l; maxPx = [d[i], d[i + 1], d[i + 2]]; } if (l < min) { min = l; minPx = [d[i], d[i + 1], d[i + 2]]; } }
      }
      const lt = L(...t.color);
      const bgL = t.solid ? L(...t.solid) : null;
      const vs = l => (Math.max(lt, l) + 0.05) / (Math.min(lt, l) + 0.05);
      // light text on dark glass: the lightest background pixel is the worst case
      const worst = t.solid ? vs(bgL) : Math.min(vs(max), vs(min));
      const large = t.size >= 24 || (t.size >= 18.66 && t.weight >= 700);
      return { ...t, rects: undefined, lightestBg: maxPx, darkestBg: minPx, contrast: +worst.toFixed(2), need: large ? 3 : 4.5 };
    });
  }, { b64: png.toString('base64'), targets });
  await probe.close();
  results[vp] = measured;
  await page.close();
}
await browser.close();
fs.writeFileSync(out, JSON.stringify(results, null, 1));
for (const [vp, list] of Object.entries(results)) {
  const active = list.filter(t => !t.disabled && !t.occluded);
  const fails = active.filter(t => t.contrast < t.need);
  console.log(`${vp}: ${active.length} labels, ${fails.length} below AA, min ${Math.min(...active.map(t => t.contrast))}`);
  for (const f of fails) console.log('  FAIL', f.contrast, f.need, f.layer, f.where, JSON.stringify(f.text), 'bg', f.lightestBg);
}
