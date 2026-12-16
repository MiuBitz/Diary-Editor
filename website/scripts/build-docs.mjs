// Builds the static site and copies it into ../docs, which GitHub Pages serves
// (Settings -> Pages -> Deploy from branch: main, /docs).
// The site is served at https://miubitz.github.io/Diary-Editor/, so every URL
// gets the /Diary-Editor prefix. Run with: npm run build:docs
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = 'Diary-Editor';
const site = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(site, 'out');
const docs = path.resolve(site, '..', 'docs');

const result = spawnSync('npx', ['--no-install', 'next', 'build'], {
  cwd: site,
  stdio: 'inherit',
  shell: process.platform === 'win32',
  env: { ...process.env, PAGES_REPO: REPO },
});
if (result.status !== 0) process.exit(result.status || 1);

fs.rmSync(docs, { recursive: true, force: true });
fs.cpSync(out, docs, { recursive: true });
// Stop GitHub's Jekyll step from hiding the _next folder.
fs.writeFileSync(path.join(docs, '.nojekyll'), '');
console.log(`Site exported to ${docs}`);
