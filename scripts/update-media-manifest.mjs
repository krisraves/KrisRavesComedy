import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const repoRoot = process.cwd();
const toEntries = (folder, label) =>
  readdirSync(join(repoRoot, 'public/images', folder))
    .filter((name) => /\.(png|jpe?g|webp|svg)$/i.test(name))
    .map((name) => ({ src: `/images/${folder}/${name}`, alt: `Kris Raves ${label}` }));

const headshots = toEntries('headshots', 'headshot');
const onstage = toEntries('onstage', 'on-stage photo');

const mediaPath = join(repoRoot, 'src/content/media.json');
const existing = JSON.parse(readFileSync(mediaPath, 'utf-8'));
const next = { ...existing, headshots, onstage };
writeFileSync(mediaPath, JSON.stringify(next, null, 2));
console.log('Updated media manifest:', mediaPath);
