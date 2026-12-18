// Capture script for rules/proposed/2026-12-18-*.md (rule batch 1). Kept for reproducibility, not a tool.
// Each design PR's first and final heads were checked out as detached worktrees under one folder, built with
// `vite build`, and served over http on 127.0.0.1:8765 (python3 -m http.server). Shot names in this script use two
// earlier slugs: component-consistency = one-component-one-look, disabled-states = disabled-loading-hover.
import { chromium } from 'playwright';
import fs from 'node:fs';

const exe = process.env.HOME + '/Library/Caches/ms-playwright/chromium_headless_shell-1259/chrome-headless-shell-mac-arm64/chrome-headless-shell';
const out = process.argv[2];
const only = process.argv[3];
const base = 'http://127.0.0.1:8765';
const car = (c, page = 'index.html') => `${base}/${c}/products/carshare/prototype/dist/${page}`;
const nav = (c, page = 'index.html') => `${base}/${c}/products/nav-gallery/prototype/dist/${page}`;
const VP = { desktop: { width: 1280, height: 800 }, tablet: { width: 768, height: 1024 }, mobile: { width: 390, height: 844 } };

async function open(browser, url, vp) {
  const page = await browser.newPage({ viewport: VP[vp], deviceScaleFactor: 1, reducedMotion: 'reduce' });
  await page.goto(url, { waitUntil: 'load' });
  await page.evaluate(async () => {
    document.querySelectorAll('img').forEach(i => { i.loading = 'eager'; i.decoding = 'sync'; });
    const h = document.documentElement.scrollHeight;
    for (let y = 0; y < h; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 30)); }
    window.scrollTo(0, 0);
    await document.fonts.ready;
    await Promise.all([...document.images].map(i => i.complete ? null : new Promise(r => { i.onload = i.onerror = r; })));
  });
  await page.waitForTimeout(400);
  return page;
}

async function clipOf(page, sel, pad = 16, maxH = 1400) {
  const r = await page.evaluate(s => { const e = typeof s === 'string' ? document.querySelector(s) : null; if (!e) return null; e.scrollIntoView({ block: 'center' }); const b = e.getBoundingClientRect(); return { x: b.x, y: b.y + scrollY, w: b.width, h: b.height }; }, sel);
  if (!r) throw new Error('no element ' + sel);
  const W = page.viewportSize().width;
  const x = Math.max(0, r.x - pad), y = Math.max(0, r.y - pad);
  return { x, y, width: Math.min(W - x, r.w + 2 * pad), height: Math.min(maxH, r.h + 2 * pad) };
}

async function shot(page, file, clip) {
  await page.screenshot({ path: `${out}/${file}`, type: 'jpeg', quality: 85, fullPage: !!clip, clip });
}

// Draw boxes around interactive elements inside root: red under 44px, green otherwise.
async function markTargets(page, rootSel) {
  return page.evaluate(rootSel => {
    const root = document.querySelector(rootSel);
    const els = [...root.querySelectorAll('a[href], button, input, select, textarea, [role="button"], [role="tab"]')].filter(e => { const b = e.getBoundingClientRect(); return b.width > 0 && b.height > 0 && getComputedStyle(e).visibility !== 'hidden'; });
    const small = [];
    for (const e of els) {
      const b = e.getBoundingClientRect();
      const bad = b.width < 44 || b.height < 44;
      if (bad) small.push(`${(e.textContent || e.getAttribute('aria-label') || e.tagName).trim().slice(0, 30)} ${b.width.toFixed(1)}×${b.height.toFixed(1)}`);
      const d = document.createElement('div');
      Object.assign(d.style, { position: 'absolute', left: b.left + scrollX + 'px', top: b.top + scrollY + 'px', width: b.width + 'px', height: b.height + 'px', outline: `2px solid ${bad ? '#e00' : '#0a0'}`, pointerEvents: 'none', zIndex: 99999 });
      if (bad) { const t = document.createElement('span'); t.textContent = `${Math.round(b.width)}×${Math.round(b.height)}`; Object.assign(t.style, { position: 'absolute', right: 0, top: '-14px', font: '11px/12px monospace', background: '#e00', color: '#fff', padding: '1px 3px' }); d.appendChild(t); }
      document.body.appendChild(d);
    }
    return { total: els.length, small };
  }, rootSel);
}

async function markActive(page) {
  return page.evaluate(() => {
    const e = document.activeElement;
    const b = e.getBoundingClientRect();
    const d = document.createElement('div');
    Object.assign(d.style, { position: 'fixed', left: b.left - 4 + 'px', top: b.top - 4 + 'px', width: b.width + 8 + 'px', height: b.height + 8 + 'px', outline: '3px dashed #f0f', pointerEvents: 'none', zIndex: 99999 });
    document.body.appendChild(d);
    const path = []; let n = e; while (n && n !== document.body) { path.unshift(n.tagName.toLowerCase() + (n.className && typeof n.className === 'string' ? '.' + n.className.split(' ').filter(c => /drawer|nav|main|footer/.test(c)).join('.') : '')); n = n.parentElement; }
    return { text: (e.textContent || e.getAttribute('aria-label') || '').trim().slice(0, 40), insideDrawer: !!e.closest('.drawer-sheet'), path: path.slice(-4).join(' > ') };
  });
}

const rules = {
  // A. touch targets: PR #22 footer on mobile
  async 'touch-targets'(browser, c, tag) {
    const page = await open(browser, car(c), 'mobile');
    const m = await markTargets(page, '[data-section="footer"]');
    await shot(page, `touch-targets-${tag}.jpg`, await clipOf(page, '[data-section="footer"]', 0, 2000));
    await page.close();
    return m;
  },
  // B. live keyboard focus: PR #30 h1.html search pill
  async 'focus-visible-live'(browser, c, tag) {
    const page = await open(browser, nav(c, 'h1.html'), 'desktop');
    let found = false;
    for (let i = 0; i < 40 && !found; i++) { await page.keyboard.press('Tab'); found = await page.evaluate(() => document.activeElement?.matches('input[type="search"]')); }
    const m = await page.evaluate(() => { const i = document.activeElement; const l = i.closest('[data-component="search-bar"]'); const cs = getComputedStyle(l); const ci = getComputedStyle(i); return { focusVisible: i.matches(':focus-visible'), inputOutline: `${ci.outlineWidth} ${ci.outlineStyle}`, labelOutline: `${cs.outlineWidth} ${cs.outlineStyle} ${cs.outlineColor}` }; });
    const clip = await clipOf(page, '[data-component="search-bar"]', 40);
    await shot(page, `focus-visible-live-${tag}.jpg`, clip);
    await page.close();
    return { found, ...m };
  },
  // C. tablet width: PR #30 index.html at 768
  async 'tablet-layout'(browser, c, tag) {
    const page = await open(browser, nav(c), 'tablet');
    const m = await page.evaluate(() => ({ overflowX: document.documentElement.scrollWidth - innerWidth }));
    await page.screenshot({ path: `${out}/tablet-layout-${tag}.jpg`, type: 'jpeg', quality: 85, clip: { x: 0, y: 0, width: 768, height: 260 } });
    await page.close();
    return m;
  },
  // G. one component, one look: PR #22 sort select on mobile
  async 'component-consistency'(browser, c, tag) {
    const page = await open(browser, car(c), 'mobile');
    const m = await page.evaluate(() => {
      const s = document.querySelector('[data-section="catalog-grid"] select');
      const l = s.closest('label'); const svg = [...l.querySelectorAll('svg')].pop();
      const sb = s.getBoundingClientRect(), vb = svg.getBoundingClientRect();
      const d = document.createElement('div');
      Object.assign(d.style, { position: 'absolute', left: sb.left + scrollX + 'px', top: sb.top + scrollY + 'px', width: sb.width + 'px', height: sb.height + 'px', outline: '2px dashed #f0f', pointerEvents: 'none', zIndex: 99999 });
      document.body.appendChild(d);
      l.dataset.shot = '1';
      return { selectRight: Math.round(sb.right), chevronRight: Math.round(vb.right), chevronInside: vb.right <= sb.right };
    });
    const clip = await clipOf(page, '[data-shot="1"]', 16);
    clip.x = 0; clip.width = 390;
    await shot(page, `component-consistency-${tag}.jpg`, clip);
    await page.close();
    return m;
  },
  // E. disabled/loading: PR #22 states.html buttons sheet
  async 'disabled-states'(browser, c, tag) {
    const page = await open(browser, car(c, 'states.html'), 'desktop');
    const m = await page.evaluate(() => {
      const h = [...document.querySelectorAll('h2')].find(x => x.textContent.includes('Кнопки'));
      const sheet = h.closest('section, [data-section]');
      const btns = [...sheet.querySelectorAll('button[disabled][data-component="button"]')].filter(x => !x.getAttribute('aria-busy'));
      btns[0].parentElement.parentElement.parentElement.parentElement.dataset.shot = '1';
      return btns.slice(0, 3).map(x => { const cs = getComputedStyle(x); const tray = getComputedStyle(x.parentElement.parentElement.parentElement).backgroundColor; return `${x.dataset.variant} disabled: bg ${cs.backgroundColor}, border ${cs.borderTopWidth} ${cs.borderTopColor}, tray ${tray}`; });
    });
    await shot(page, `disabled-states-${tag}.jpg`, await clipOf(page, '[data-shot="1"]', 16, 540));
    await page.close();
    return m;
  },
  // D. conflicting utilities: PR #22 CarCard forced hover underline
  async 'no-conflicting-utilities'(browser, c, tag) {
    const page = await open(browser, car(c, 'states.html'), 'desktop');
    const m = await page.evaluate(() => {
      const cap = [...document.querySelectorAll('figcaption')].find(f => f.textContent.trim() === 'hover');
      const fig = cap.closest('figure'); fig.dataset.shot = '1';
      const t = fig.querySelector('a.underline, a[class*="decoration-"]');
      const cs = getComputedStyle(t);
      return { title: t.textContent.trim(), decorationLine: cs.textDecorationLine, decorationColor: cs.textDecorationColor, classes: t.className };
    });
    await shot(page, `no-conflicting-utilities-${tag}.jpg`, await clipOf(page, '[data-shot="1"]', 12));
    await page.close();
    return m;
  },
  // J. overlays: PR #25 Cities mega panel, outside click
  async 'overlay-in-landmark'(browser, c, tag) {
    const page = await open(browser, car(c), 'desktop');
    await page.getByRole('button', { name: 'Міста' }).click();
    await page.waitForTimeout(500);
    const m1 = await page.evaluate(() => { const b = [...document.querySelectorAll('button')].find(x => x.textContent.trim() === 'Міста'); const p = document.querySelector('[data-component="menu"]'); return { ariaControls: b.getAttribute('aria-controls'), panelInsideNav: !!p?.closest('nav, header') }; });
    const pr = await page.evaluate(() => { const p = document.querySelector('[data-component="menu"]'); const b = p.getBoundingClientRect(); return { y: Math.min(790, b.bottom + 40) }; });
    await page.mouse.click(640, pr.y);
    await page.waitForTimeout(500);
    const m2 = await page.evaluate(() => { const p = document.querySelector('[data-component="menu"]'); return { panelOpenAfterOutsideClick: !!p && p.getBoundingClientRect().height > 0 && getComputedStyle(p).visibility !== 'hidden' && getComputedStyle(p).opacity !== '0' }; });
    await page.screenshot({ path: `${out}/overlay-in-landmark-${tag}.jpg`, type: 'jpeg', quality: 85, clip: { x: 0, y: 0, width: 1280, height: 560 } });
    await page.close();
    return { ...m1, ...m2 };
  },
  // F. crop keeps the subject: PR #14 how-it-works photo on mobile
  async 'crop-keeps-subject'(browser, c, tag) {
    const page = await open(browser, car(c), 'mobile');
    const m = await page.evaluate(() => { const i = document.querySelector('[data-section="how-it-works"] img'); i.dataset.shot = '1'; return { alt: i.alt, objectPosition: getComputedStyle(i).objectPosition }; });
    await shot(page, `crop-keeps-subject-${tag}.jpg`, await clipOf(page, '[data-shot="1"]', 0));
    await page.close();
    return m;
  },
  // H. error placement: PR #25 hero search, return date missing
  async 'error-in-flow'(browser, c, tag) {
    const page = await open(browser, car(c), 'desktop');
    await page.locator('[data-section="hero"] button', { hasText: 'Дати' }).first().click();
    await page.waitForTimeout(300);
    await page.locator('[role="dialog"] button:not([disabled])', { hasText: /^24$/ }).first().click();
    await page.keyboard.press('Escape');
    await page.waitForTimeout(200);
    await page.locator('[data-section="hero"] button[type="submit"]').first().click();
    await page.waitForTimeout(300);
    const m = await page.evaluate(() => {
      const a = document.querySelector('[data-section="hero"] [role="alert"]'); if (!a) return { alert: null };
      const ab = a.getBoundingClientRect();
      const leaf = [...document.querySelectorAll('[data-section="hero"] *')].find(e => e.children.length === 0 && e.textContent.trim() === 'Перевірені власники');
      const strip = leaf.parentElement.parentElement; const sb = strip.getBoundingClientRect();
      return { alert: a.textContent.trim(), alertTop: Math.round(ab.top), alertBottom: Math.round(ab.bottom), proofStripTop: Math.round(sb.top), gapPx: Math.round(sb.top - ab.bottom) };
    });
    await page.screenshot({ path: `${out}/error-in-flow-${tag}.jpg`, type: 'jpeg', quality: 85, clip: { x: 0, y: 420, width: 1280, height: 380 } });
    await page.close();
    return m;
  },
  // I. keyboard reachability: PR #30 s3.html, 16 Tabs from load
  async 'keyboard-reachable'(browser, c, tag) {
    const page = await open(browser, nav(c, 's3.html'), 'desktop');
    await page.evaluate(() => document.activeElement?.blur());
    const seen = new Set();
    let inside = 0;
    for (let i = 0; i < 16; i++) { await page.keyboard.press('Tab'); const r = await page.evaluate(() => ({ t: (document.activeElement.textContent || document.activeElement.getAttribute('aria-label') || '').trim().slice(0, 30), d: !!document.activeElement.closest('.drawer-sheet') })); seen.add(r.t); if (r.d) inside++; }
    const m = await markActive(page);
    await page.screenshot({ path: `${out}/keyboard-reachable-${tag}.jpg`, type: 'jpeg', quality: 85 });
    await page.close();
    return { tabsInsideDrawer: `${inside}/16`, reached: [...seen].slice(0, 16), last: m };
  },
};

const pairs = {
  'touch-targets': ['cc5310e', '3b70a03'],
  'focus-visible-live': ['4a6dfd9', 'd078eaa'],
  'tablet-layout': ['4a6dfd9', 'd078eaa'],
  'component-consistency': ['cc5310e', '3b70a03'],
  'disabled-states': ['cc5310e', '3b70a03'],
  'no-conflicting-utilities': ['cc5310e', '3b70a03'],
  'overlay-in-landmark': ['298ec5b', '2e1bab7'],
  'crop-keeps-subject': ['596a004', '9a7a219'],
  'error-in-flow': ['298ec5b', '2e1bab7'],
  'keyboard-reachable': ['4a6dfd9', 'd078eaa'],
};

fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ executablePath: exe });
const results = {};
for (const [name, [before, after]] of Object.entries(pairs)) {
  if (only && only !== name) continue;
  results[name] = {};
  for (const [tag, c] of [['before', before], ['after', after]]) {
    try { results[name][tag] = { commit: c, ...(await rules[name](browser, c, tag)) }; }
    catch (e) { results[name][tag] = { commit: c, error: e.message.split('\n')[0] }; }
  }
  console.log(name, JSON.stringify(results[name]));
}
fs.writeFileSync(`${out}/measurements${only ? '-' + only : ''}.json`, JSON.stringify(results, null, 2));
await browser.close();
