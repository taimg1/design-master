// Runs inside the page. Collects, for every visible element, the values that must come from tokens,
// grouped by the closest [data-section]. Returns plain data; all judging happens in Node.
// eslint-disable-next-line no-unused-vars
async function __designLintCollect(tokenColors) {
  await document.fonts.ready;

  const GENERIC = new Set(['serif', 'sans-serif', 'monospace', 'cursive', 'fantasy', 'system-ui', 'ui-sans-serif',
    'ui-serif', 'ui-monospace', 'ui-rounded', 'emoji', 'math', 'fangsong', '-apple-system', 'blinkmacsystemfont']);

  // Normalise any CSS color (rgb, oklch, color(), named) to #rrggbb plus alpha by painting it.
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 1;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const colorCache = new Map();
  function toHex(css) {
    if (!css) return null;
    if (colorCache.has(css)) return colorCache.get(css);
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = '#000';
    ctx.fillStyle = css;
    ctx.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
    const out = a === 0 ? null : { hex: '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join(''), alpha: +(a / 255).toFixed(2) };
    colorCache.set(css, out);
    return out;
  }

  // A family is "rendered" when text set in it measures differently from the bare fallbacks.
  const fontCache = new Map();
  function isRendered(family) {
    if (GENERIC.has(family.toLowerCase())) return true;
    if (fontCache.has(family)) return fontCache.get(family);
    const sample = 'mmmmmmmmmmlli WWW 0123456789 Їжак ґанок';
    const differs = ['monospace', 'serif', 'sans-serif'].some(fb => {
      ctx.font = `72px ${fb}`;
      const base = ctx.measureText(sample).width;
      ctx.font = `72px "${family}", ${fb}`;
      return Math.abs(ctx.measureText(sample).width - base) > 0.5;
    });
    fontCache.set(family, differs);
    return differs;
  }

  const px = v => v.split(' ').map(parseFloat).filter(n => !Number.isNaN(n));
  const visible = (el, s) => {
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none' && parseFloat(s.opacity) !== 0;
  };
  const hasOwnText = el => [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
  function shortPath(el) {
    const parts = [];
    for (let e = el; e && e !== document.body && parts.length < 4; e = e.parentElement) {
      let p = e.tagName.toLowerCase();
      if (e.dataset.section) p += `[data-section="${e.dataset.section}"]`;
      else if (e.dataset.component) p += `[data-component="${e.dataset.component}"]`;
      else if (e.classList.length) p += '.' + [...e.classList].slice(0, 2).join('.');
      parts.unshift(p);
    }
    return parts.join(' > ');
  }

  const sectionEls = [...document.querySelectorAll('[data-section]')];
  const sections = sectionEls.map((el, index) => ({ index, type: el.dataset.section, values: [], components: new Set() }));
  const sectionOf = new Map(sectionEls.map((el, i) => [el, sections[i]]));
  const unmarked = new Map();

  function add(sec, kind, value, el, extra) {
    sec.values.push({ kind, value, where: shortPath(el), ...extra });
  }

  for (const el of document.body.querySelectorAll('*')) {
    if (['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE', 'BR'].includes(el.tagName)) continue;
    const s = getComputedStyle(el);
    if (!visible(el, s)) continue;
    const secEl = el.closest('[data-section]');
    const text = hasOwnText(el);
    const bg = toHex(s.backgroundColor);

    if (!secEl) {
      if (text || bg || s.backgroundImage !== 'none') {
        let top = el;
        while (top.parentElement && top.parentElement !== document.body) top = top.parentElement;
        if (!unmarked.has(top)) unmarked.set(top, shortPath(top) + ': ' + (top.textContent || '').trim().slice(0, 60));
      }
      continue;
    }
    const sec = sectionOf.get(secEl);
    if (el.dataset.component) sec.components.add(el.dataset.component);

    if (text) {
      const c = toHex(s.color);
      if (c) add(sec, 'color', c.hex, el, { prop: 'color', alpha: c.alpha });
      add(sec, 'fontSize', parseFloat(s.fontSize), el);
      const fam = s.fontFamily.split(',')[0].replace(/["']/g, '').trim();
      add(sec, 'fontFamily', fam, el, { rendered: isRendered(fam) });
      add(sec, 'fontWeight', parseInt(s.fontWeight, 10), el);
    }
    if (bg) add(sec, 'color', bg.hex, el, { prop: 'background', alpha: bg.alpha });
    if (s.backgroundImage.includes('gradient')) add(sec, 'gradient', s.backgroundImage.slice(0, 120), el);
    for (const side of ['Top', 'Right', 'Bottom', 'Left']) {
      if (parseFloat(s[`border${side}Width`]) > 0 && s[`border${side}Style`] !== 'none') {
        const bc = toHex(s[`border${side}Color`]);
        if (bc) add(sec, 'color', bc.hex, el, { prop: 'border', alpha: bc.alpha });
      }
    }
    for (const prop of ['paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft', 'marginTop', 'marginRight',
      'marginBottom', 'marginLeft', 'rowGap', 'columnGap']) {
      if (s[prop] === 'normal' || s[prop] === 'auto') continue;
      for (const n of px(s[prop])) add(sec, 'space', Math.round(n * 100) / 100, el, { prop });
    }
    const r = el.getBoundingClientRect();
    for (const corner of ['TopLeft', 'TopRight', 'BottomRight', 'BottomLeft']) {
      const v = s[`border${corner}Radius`];
      if (!v.endsWith('px')) { if (parseFloat(v) > 0) add(sec, 'radius', 'full', el); continue; }
      const n = parseFloat(v);
      add(sec, 'radius', n >= Math.min(r.width, r.height) / 2 && n > 0 ? 'full' : n, el);
    }
    if (s.boxShadow !== 'none') add(sec, 'shadow', s.boxShadow, el);
  }

  return {
    title: document.title,
    lang: document.documentElement.lang,
    sections: sections.map(s => ({ ...s, components: [...s.components] })),
    unmarked: [...unmarked.values()],
    tokenColors: (tokenColors || []).map(c => ({ input: c, norm: toHex(c)?.hex || null })),
  };
}
