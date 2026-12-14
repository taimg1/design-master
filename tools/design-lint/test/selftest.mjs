// Proves the checks work: the clean fixture must pass, the slop fixture must trip every check.
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { lint } from '../src/lint.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const fx = p => path.join(here, '..', 'fixtures', p);
const common = { tokensFile: fx('tokens.json'), catalogFile: fx('catalog.json') };
let failed = 0;
const check = (ok, msg) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${msg}`); if (!ok) failed++; };

const clean = await lint({ target: fx('clean'), ...common });
check(clean.summary.errors === 0, `clean fixture has no errors (got ${clean.summary.errors})`);
if (clean.summary.errors) console.log(JSON.stringify(clean.viewports.map(v => ({ v: v.name, page: v.pageLevel, s: v.sections.filter(s => s.errors.length) })), null, 1));
check(clean.viewports.every(v => v.sections.length === 4), 'clean fixture: 4 sections found in each viewport');

const slop = await lint({ target: fx('slop'), ...common });
const desk = slop.viewports.find(v => v.name === 'desktop');
const all = desk.sections.flatMap(s => s.errors.map(e => ({ ...e, type: s.type })));
const has = (pred, msg) => check(all.some(pred), `slop: ${msg}`);
has(e => e.check === 'unknown-type' && e.value === 'mega-banner', 'unknown section type is reported');
has(e => e.check === 'gradient' && e.type === 'mega-banner', 'gradient is reported');
has(e => e.check === 'font-not-rendered' && e.value === 'Manrope', 'unloaded font is reported');
has(e => e.check === 'off-token' && e.kind === 'color' && e.value === '#7c3aed', 'off-token color is reported');
has(e => e.check === 'off-token' && e.kind === 'fontSize' && e.value === 52, 'off-token font size is reported');
has(e => e.check === 'off-token' && e.kind === 'space' && e.value === 72, 'off-token spacing is reported');
has(e => e.check === 'off-token' && e.kind === 'radius' && e.value === 16, 'off-token radius is reported');
has(e => e.check === 'contrast' && e.type === 'pricing', 'contrast failure is attributed to its section');
check(desk.pageLevel.some(p => p.check === 'unmarked'), 'slop: content outside sections is reported');
check(slop.summary.errors > 0, 'slop fixture fails overall');

console.log(failed ? `\n${failed} check(s) failed` : '\nall checks passed');
process.exit(failed ? 1 : 0);
