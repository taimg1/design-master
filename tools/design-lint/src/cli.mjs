#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { lint } from './lint.mjs';
import { toMarkdown } from './report.mjs';

const HELP = `design-lint <target> --tokens <tokens.json> [options]

Measures a rendered page block by block ([data-section]) without a model.
target: http(s) URL, an .html file, or a directory with index.html (served locally).

Options:
  --tokens <file>      tokens.json of the product (required)
  --catalog <file>     section catalog; unknown section types become errors
  --out <dir>          write report.json, report.md and screenshots per section
  --viewports <list>   comma list of desktop,mobile (default: both)
  --json               print the JSON report instead of markdown
Exit code: 0 no errors, 1 errors found, 2 usage or runtime failure.
Env PW_EXE: path to a Chromium binary to use instead of Playwright's own.`;

const args = process.argv.slice(2);
const opt = name => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : undefined; };
if (!args.length || args.includes('--help') || args.includes('-h')) { console.log(HELP); process.exit(args.length ? 0 : 2); }
const target = args.find((a, i) => !a.startsWith('--') && !['--tokens', '--catalog', '--out', '--viewports'].includes(args[i - 1]));
const tokensFile = opt('--tokens');
if (!target || !tokensFile) { console.error(HELP); process.exit(2); }

try {
  const outDir = opt('--out');
  const report = await lint({
    target, tokensFile, catalogFile: opt('--catalog'), outDir,
    viewports: (opt('--viewports') || 'desktop,mobile').split(',').map(s => s.trim()).filter(Boolean),
  });
  const md = toMarkdown(report);
  if (outDir) {
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'report.json'), JSON.stringify(report, null, 2));
    fs.writeFileSync(path.join(outDir, 'report.md'), md);
  }
  process.stdout.write(args.includes('--json') ? JSON.stringify(report, null, 2) + '\n' : md);
  process.exit(report.summary.errors ? 1 : 0);
} catch (e) {
  console.error(`design-lint failed: ${e.stack || e}`);
  process.exit(2);
}
