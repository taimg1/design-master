// Validates every tokens.json under products/ and styles/ against tokens/schema.json. Exit 1 on any invalid file.
import fs from 'node:fs';
import path from 'node:path';
import Ajv2020 from 'ajv/dist/2020.js';

const root = path.resolve(process.argv[2] || '.');
const schema = JSON.parse(fs.readFileSync(path.join(root, 'tokens/schema.json'), 'utf8'));
const validate = new Ajv2020({ allErrors: true, strict: false }).compile(schema);
const files = [];
const walk = dir => {
  if (!fs.existsSync(dir)) return;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory() && e.name !== 'node_modules') walk(p);
    else if (e.name === 'tokens.json') files.push(p);
  }
};
walk(path.join(root, 'products'));
walk(path.join(root, 'styles'));
let bad = 0;
for (const f of files) {
  const ok = validate(JSON.parse(fs.readFileSync(f, 'utf8')));
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${path.relative(root, f)}`);
  if (!ok) { bad++; for (const e of validate.errors) console.log(`     ${e.instancePath || '/'} ${e.message}`); }
}
if (!files.length) console.log('no tokens.json files yet');
process.exit(bad ? 1 : 0);
