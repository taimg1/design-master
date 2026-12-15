#!/usr/bin/env node
// Measures a reference page for the library: marks blocks by CSS selector, heading text (or automatically), then
// records which colors, font sizes, families, weights, spacing and radii each block really uses, with frequencies and
// screenshots. Before measuring it clears what hides a real page from a headless browser: consent banners, scroll
// locks, lazy images that never loaded, and fixed overlays (chat bubbles, sticky bars) that cover block screenshots.
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';
import { VIEWPORTS } from './lint.mjs';

const COLLECT = fs.readFileSync(new URL('./collect.js', import.meta.url), 'utf8');
const HELP = `design-measure <url> [--section "<type>=<css selector | heading:text>"]... [--auto] [--probe] --out <dir> [--viewports desktop,mobile]

Marks blocks of a reference page and measures the values each block uses.
  --section type=selector       mark the first element matching selector as data-section=type (repeatable)
  --section type=heading:text   mark the block that holds the first heading (h1-h6) containing text
  --auto                        mark large top-level blocks as auto-1, auto-2, ... when no --section is given
  --probe                       print the page's large blocks with a selector and their first heading, then exit
  --out <dir>                   writes measurements.json, measurements.md and one screenshot per block (required)
  --wait <ms>                   extra settle time after load (default 1500)
Before measuring: accepts or removes consent banners, unlocks page scroll, scrolls once through the page so lazy
content loads, bypasses the page's CSP (so the collector can be injected), and hides fixed or sticky overlays that are
not part of the block being shot.
Env PW_EXE: path to a Chromium binary to use instead of Playwright's own.`;

const args = process.argv.slice(2);
if (!args.length || args.includes('--help')) { console.log(HELP); process.exit(args.length ? 0 : 2); }
const VALUED = ['--section', '--out', '--viewports', '--wait'];
const url = args.find((a, i) => !a.startsWith('--') && !VALUED.includes(args[i - 1]));
const probe = args.includes('--probe');
const outDir = args.includes('--out') ? args[args.indexOf('--out') + 1] : null;
const settle = args.includes('--wait') ? Number(args[args.indexOf('--wait') + 1]) : 1500;
const sections = args.flatMap((a, i) => (a === '--section' ? [args[i + 1]] : [])).map(s => {
  const eq = s.indexOf('=');
  return { type: s.slice(0, eq).trim(), selector: s.slice(eq + 1).trim() };
});
const viewports = ((args.includes('--viewports') && args[args.indexOf('--viewports') + 1]) || 'desktop,mobile').split(',');
if (!url || (!probe && !outDir)) { console.error(HELP); process.exit(2); }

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

// Runs in the page: accept consent where a button says so, otherwise remove known consent roots; unlock scrolling.
const ACCEPT = /^(accept( all)?( cookies)?|allow( all)?( cookies)?|agree|i agree|got it|ok(ay)?|alle akzeptieren|akzeptieren|alle cookies akzeptieren|zustimmen|tout accepter|accepter|j'accepte|alles accepteren|accepteren|aceptar( todo)?|accetta( tutto)?|прийняти( все)?|погоджуюсь|принять)$/i;
async function clearBlockers(page) {
  for (let round = 0; round < 2; round++) {
    const clicked = await page.evaluate(src => {
      const re = new RegExp(src, 'i');
      const roots = [document, ...[...document.querySelectorAll('*')].filter(e => e.shadowRoot).map(e => e.shadowRoot)];
      for (const root of roots) {
        for (const b of root.querySelectorAll('button, [role="button"], a[href="#"], input[type="button"]')) {
          const t = (b.innerText || b.value || '').trim().replace(/\s+/g, ' ');
          if (t.length < 40 && re.test(t) && b.getBoundingClientRect().width > 0) { b.click(); return t; }
        }
      }
      return null;
    }, ACCEPT.source).catch(() => null);
    if (!clicked) break;
    await page.waitForTimeout(600);
  }
  await page.evaluate(() => {
    const KNOWN = ['#onetrust-consent-sdk', '#CybotCookiebotDialog', '#CybotCookiebotDialogBodyUnderlay', '#usercentrics-root',
      '#usercentrics-cmp-ui', '#didomi-host', '.cky-consent-container', '.cky-overlay', '#axeptio_overlay', '#truste-consent-track',
      '#cookiescript_injected', '.osano-cm-window', '#hs-eu-cookie-confirmation', '[id^="sp_message_container"]', '#qc-cmp2-container',
      '#iubenda-cs-banner', '.cc-window', '.cookie-banner', '#cookie-banner', '#cookieConsent', '#consent-banner'];
    for (const sel of KNOWN) document.querySelectorAll(sel).forEach(e => e.remove());
    // Any remaining fixed layer that talks about cookies is a consent banner.
    for (const e of document.querySelectorAll('body *')) {
      const s = getComputedStyle(e);
      if ((s.position === 'fixed' || s.position === 'sticky') && /cookie|consent|privacy settings|datenschutz/i.test((e.innerText || '').slice(0, 600))
        && e.getBoundingClientRect().height < window.innerHeight * 0.95 && !e.querySelector('h1')) e.remove();
    }
    for (const el of [document.documentElement, document.body]) {
      el.style.setProperty('overflow', 'visible', 'important');
      el.style.setProperty('overflow-y', 'visible', 'important');
      el.classList.remove('no-scroll', 'noscroll', 'overflow-hidden', 'modal-open', 'is-locked', 'scroll-lock');
    }
  }).catch(() => {});
}

// Runs in the page: scroll to the bottom in viewport steps so lazy images and on-scroll reveals fire, then return.
async function scrollThrough(page) {
  await page.evaluate(async () => {
    document.querySelectorAll('img[loading="lazy"]').forEach(i => { i.loading = 'eager'; });
    const step = window.innerHeight * 0.8;
    for (let y = 0; y < document.documentElement.scrollHeight && y < 40000; y += step) {
      window.scrollTo(0, y);
      await new Promise(r => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
  }).catch(() => {});
  await page.waitForTimeout(800);
}

// Runs in the page: mark sections by selector or heading text; `--auto` marks large top-level blocks.
function markSections({ sections, auto }) {
  const done = [];
  // Some sites use data-section/data-component themselves; clear them so only our marks are measured.
  document.querySelectorAll('[data-section]').forEach(e => e.removeAttribute('data-section'));
  document.querySelectorAll('[data-component]').forEach(e => e.removeAttribute('data-component'));
  const blockOf = h => {
    const sem = h.closest('section, header, footer, nav, article, aside');
    if (sem && sem !== document.body) return sem;
    let el = h;
    while (el.parentElement && el.parentElement !== document.body && el.parentElement.tagName !== 'MAIN'
      && el.parentElement.getBoundingClientRect().height < window.innerHeight * 2.5) el = el.parentElement;
    return el;
  };
  for (const s of sections) {
    let el = null;
    if (s.selector.startsWith('heading:')) {
      const want = s.selector.slice(8).trim().toLowerCase();
      const h = [...document.querySelectorAll('h1, h2, h3, h4, h5, h6, [role="heading"]')]
        .find(x => x.textContent.replace(/\s+/g, ' ').trim().toLowerCase().includes(want) && x.getBoundingClientRect().width > 0);
      if (h) el = blockOf(h);
    } else {
      try { el = document.querySelector(s.selector); } catch { el = null; }
    }
    if (el && !el.dataset.section) { el.dataset.section = s.type; done.push(s.type); } else done.push(`${s.type} (${el ? 'already marked' : 'not found'})`);
  }
  if (!sections.length && auto) {
    const root = document.querySelector('main') || document.body;
    let i = 0;
    for (const el of root.children) {
      if (el.getBoundingClientRect().height > 120) { el.dataset.section = `auto-${++i}`; done.push(el.dataset.section); }
    }
  }
  return done;
}

// Runs in the page: list large blocks with a usable selector and their first heading, to choose --section values.
function probeBlocks() {
  const sel = el => {
    const parts = [];
    for (let e = el; e && e !== document.documentElement; e = e.parentElement) {
      if (e.id && /^[a-z][\w-]*$/i.test(e.id)) { parts.unshift(`#${e.id}`); break; }
      const same = [...(e.parentElement?.children || [])].filter(c => c.tagName === e.tagName);
      parts.unshift(e.tagName.toLowerCase() + (same.length > 1 ? `:nth-of-type(${same.indexOf(e) + 1})` : ''));
    }
    return parts.join(' > ');
  };
  const out = [];
  const W = window.innerWidth;
  const big = k => { const kr = k.getBoundingClientRect(); return kr.height >= 80 && kr.width >= W * 0.6; };
  const walk = (el, depth) => {
    for (const c of el.children) {
      if (!big(c)) continue;
      const kids = [...c.children].filter(big);
      const r = c.getBoundingClientRect();
      if ((kids.length <= 1 && r.height < window.innerHeight * 1.6) || kids.length === 0 || depth > 7) {
        const h = c.querySelector('h1, h2, h3, [role="heading"]');
        out.push({ top: Math.round(r.top + scrollY), h: Math.round(r.height), sel: sel(c), tag: c.tagName.toLowerCase(),
          heading: h ? h.textContent.replace(/\s+/g, ' ').trim().slice(0, 70) : (c.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 50) });
      } else walk(c, depth + 1);
    }
  };
  walk(document.body, 0);
  return out.sort((a, b) => a.top - b.top);
}

// Runs in the page: hide (opacity, since a child can override visibility) fixed/sticky layers that neither contain nor sit inside the block about to be shot.
function hideOverlays(index) {
  const target = document.querySelectorAll('[data-section]')[index];
  const hidden = [];
  for (const e of document.querySelectorAll('body *')) {
    const s = getComputedStyle(e);
    if (s.position !== 'fixed' && s.position !== 'sticky') continue;
    if (!target || e === target || e.contains(target) || target.contains(e)) continue;
    hidden.push([e, e.style.opacity]);
    e.style.setProperty('opacity', '0', 'important');
  }
  window.__measureHidden = hidden;
  return hidden.length;
}
function restoreOverlays() {
  for (const [e, v] of window.__measureHidden || []) { e.style.opacity = v; }
  window.__measureHidden = [];
}

const browser = await chromium.launch(process.env.PW_EXE ? { executablePath: process.env.PW_EXE } : {});
const result = { url, measuredAt: new Date().toISOString(), viewports: [] };
try {
  for (const name of viewports) {
    const context = await browser.newContext({
      viewport: VIEWPORTS[name], deviceScaleFactor: 1, bypassCSP: true, locale: 'en-GB',
      userAgent: name === 'mobile'
        ? 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1'
        : 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
      isMobile: name === 'mobile', hasTouch: name === 'mobile',
    });
    const page = await context.newPage();
    const resp = await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 }).catch(() => null);
    if (!resp) await page.waitForTimeout(3000);
    await page.waitForTimeout(settle);
    await clearBlockers(page);
    await scrollThrough(page);
    await clearBlockers(page);
    if (probe) {
      console.log(`## ${name} — HTTP ${resp ? resp.status() : '?'} — ${await page.title()}`);
      for (const b of await page.evaluate(probeBlocks)) console.log(`${String(b.top).padStart(6)} h${String(b.h).padEnd(5)} ${b.tag.padEnd(8)} ${b.sel}  | ${b.heading}`);
      console.log('headings (use as heading:<text>):');
      const heads = await page.evaluate(() => [...document.querySelectorAll('h1, h2, [role="heading"][aria-level="2"]')]
        .filter(h => h.getBoundingClientRect().width > 0)
        .map(h => `  ${h.tagName.toLowerCase()} ${h.textContent.replace(/\s+/g, ' ').trim().slice(0, 80)}`));
      console.log(heads.join('\n'));
      await context.close();
      continue;
    }
    const marked = await page.evaluate(markSections, { sections, auto: args.includes('--auto') });
    await page.addScriptTag({ content: COLLECT });
    const data = await page.evaluate(() => window.__designLintCollect([]));
    const dir = path.join(outDir, name);
    fs.mkdirSync(dir, { recursive: true });
    const loc = page.locator('[data-section]');
    const vp = { name, ...VIEWPORTS[name], status: resp ? resp.status() : null, marked, sections: [] };
    for (const s of data.sections) {
      const file = `${String(s.index + 1).padStart(2, '0')}-${s.type}.png`;
      try {
        await loc.nth(s.index).scrollIntoViewIfNeeded({ timeout: 5000 });
        await page.waitForTimeout(400);
        await page.evaluate(hideOverlays, s.index);
        await loc.nth(s.index).screenshot({ path: path.join(dir, file), timeout: 15000 });
      } catch { /* off-screen or zero-size */ } finally {
        await page.evaluate(restoreOverlays).catch(() => {});
      }
      const fonts = [...new Set(s.values.filter(v => v.kind === 'fontFamily').map(v => `${v.value}${v.rendered ? '' : ' (fallback drawn)'}`))];
      vp.sections.push({ type: s.type, screenshot: path.join(name, file), components: s.components, fonts, values: tally(s.values.filter(v => v.kind !== 'fontFamily')) });
    }
    vp.page = tally(data.sections.flatMap(s => s.values.filter(v => v.kind !== 'fontFamily')));
    result.viewports.push(vp);
    await context.close();
  }
} finally {
  await browser.close();
}
if (probe) process.exit(0);

const top = (list, n = 12) => (list || []).slice(0, n).map(x => `\`${x.value}\`×${x.count}`).join(' ');
const md = [`# Measurements: ${url}`, '', `Measured ${result.measuredAt}.`];
for (const vp of result.viewports) {
  md.push('', `## ${vp.name} (${vp.width}×${vp.height}, HTTP ${vp.status ?? '?'})`, '', `Marked: ${vp.marked.join(', ')}`, `Page palette: ${top(vp.page.color)}`, `Font sizes: ${top(vp.page.fontSize)}`, `Spacing: ${top(vp.page.space, 16)}`, `Radii: ${top(vp.page.radius)}`, `Weights: ${top(vp.page.fontWeight)}`);
  for (const s of vp.sections) {
    md.push('', `### ${s.type}`, `- screenshot \`${s.screenshot}\``, `- fonts: ${s.fonts.join(', ') || '—'}`, `- colors: ${top(s.values.color)}`, `- sizes: ${top(s.values.fontSize)}`, `- weights: ${top(s.values.fontWeight)}`, `- spacing: ${top(s.values.space, 16)}`, `- radii: ${top(s.values.radius)}`);
  }
}
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'measurements.json'), JSON.stringify(result, null, 2));
fs.writeFileSync(path.join(outDir, 'measurements.md'), md.join('\n') + '\n');
console.log(md.join('\n'));
