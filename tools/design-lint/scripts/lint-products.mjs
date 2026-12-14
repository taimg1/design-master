// Lints every product prototype in the repo. Convention: products/<name>/tokens.json plus a prototype in
// products/<name>/prototype/ — a static site, or an app with package.json whose `npm run build` writes dist/.
// Optional products/<name>/pages.json: ["index.html", "about/index.html"]. Exit 1 when any page has errors.
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { lint } from '../src/lint.mjs';
import { toMarkdown } from '../src/report.mjs';

const root = path.resolve(process.argv[2] || '.');
const outRoot = path.resolve(process.argv[3] || path.join(root, 'tools/design-lint/out'));
const catalog = ['catalog/sections.json'].map(p => path.join(root, p)).find(p => fs.existsSync(p));
const productsDir = path.join(root, 'products');
let errors = 0;
const summary = [];

for (const name of fs.existsSync(productsDir) ? fs.readdirSync(productsDir) : []) {
  const dir = path.join(productsDir, name);
  const tokens = path.join(dir, 'tokens.json');
  const proto = path.join(dir, 'prototype');
  if (!fs.existsSync(tokens) || !fs.existsSync(proto)) { summary.push(`- \`${name}\`: skipped (no tokens.json or prototype/)`); continue; }
  let site = proto;
  if (fs.existsSync(path.join(proto, 'package.json'))) {
    execSync('npm ci && npm run build', { cwd: proto, stdio: 'inherit' });
    site = path.join(proto, 'dist');
  }
  const pagesFile = path.join(dir, 'pages.json');
  const pages = fs.existsSync(pagesFile) ? JSON.parse(fs.readFileSync(pagesFile, 'utf8')) : ['index.html'];
  for (const page of pages) {
    const out = path.join(outRoot, name, page.replace(/\/?index\.html$/, '') || 'index');
    const report = await lint({ target: path.join(site, page), tokensFile: tokens, catalogFile: catalog, outDir: out });
    fs.mkdirSync(out, { recursive: true });
    fs.writeFileSync(path.join(out, 'report.json'), JSON.stringify(report, null, 2));
    const md = toMarkdown(report);
    fs.writeFileSync(path.join(out, 'report.md'), md);
    summary.push(`\n# ${name} / ${page}\n\n${md}`);
    errors += report.summary.errors;
  }
}
const text = summary.length ? summary.join('\n') : '- no products with a prototype yet';
console.log(text);
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `# design-lint: products\n${text}\n`);
process.exit(errors ? 1 : 0);
