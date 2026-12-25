#!/usr/bin/env node
// Verifies assets/INVENTORY.yaml against the files this package distributes:
//  - every file under fonts/ and assets/ (except text this repo authors) is listed;
//  - each listed file exists and matches its sha256;
//  - each group names a licence, a source and a version, and its licence file exists.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';

const root = fileURLToPath(new URL('../', import.meta.url));
const inventory = parse(readFileSync(join(root, 'assets/INVENTORY.yaml'), 'utf8'));
// Text this repository authors itself: covered by LICENSING.md, not inventoried.
const AUTHORED = new Set(['assets/INVENTORY.yaml', 'fonts/fonts.css']);

const walk = (dir) =>
  readdirSync(join(root, dir)).flatMap((name) => {
    const rel = join(dir, name);
    return statSync(join(root, rel)).isDirectory() ? walk(rel) : [rel];
  });

const problems = [];
const listed = new Map();
for (const group of inventory.groups) {
  for (const key of ['licence', 'licence_file', 'source', 'version', 'purpose']) {
    if (!group[key]) problems.push(`${group.id}: missing ${key}`);
  }
  if (group.licence_file && !existsSync(join(root, group.licence_file))) {
    problems.push(`${group.id}: licence file ${group.licence_file} does not exist`);
  }
  for (const file of group.files ?? []) {
    listed.set(file.path, group.id);
    const abs = join(root, file.path);
    if (!existsSync(abs)) {
      problems.push(`${group.id}: ${file.path} is listed but missing`);
      continue;
    }
    const sha = createHash('sha256').update(readFileSync(abs)).digest('hex');
    if (sha !== file.sha256) problems.push(`${group.id}: ${file.path} sha256 differs from the inventory`);
  }
}

const licenceFiles = new Set(inventory.groups.map((g) => g.licence_file));
for (const file of [...walk('fonts'), ...walk('assets')].map((f) => relative('.', f))) {
  if (AUTHORED.has(file) || licenceFiles.has(file) || listed.has(file)) continue;
  problems.push(`${file} is distributed but not in assets/INVENTORY.yaml`);
}

if (problems.length) {
  for (const p of problems) console.error(`FAIL ${p}`);
  process.exit(1);
}
console.log(`${listed.size} files in ${inventory.groups.length} groups match the inventory`);
