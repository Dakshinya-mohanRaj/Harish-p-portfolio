#!/usr/bin/env node
/**
 * Downloads one real photograph per project from Pexels and turns it into
 * the 600x600 JPEG the circular card slot expects.
 *
 *   1. Get a free key:  https://www.pexels.com/api/
 *   2. Save it:         echo 'PEXELS_API_KEY=your_key' > .env.local
 *   3. Run:             npm run fetch:images
 *
 * The key is read from the environment or from .env.local, which is already
 * covered by the *.local rule in .gitignore, so it never gets committed.
 *
 * Re-running is safe: files are only rewritten when the download succeeds.
 * Nothing here is required at build or runtime - the output is committed as
 * plain JPEGs in public/projects/.
 */

import { execFileSync } from 'node:child_process';
import { readFileSync, existsSync, mkdirSync, renameSync, unlinkSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = join(ROOT, 'public', 'projects');
const SIZE = 600;
const QUALITY = 82;

/** Domain-specific search terms, tried in order until one returns a usable photo. */
const TARGETS = [
  { slug: 'ace-renewtech', queries: ['solar panel array', 'solar farm', 'photovoltaic panels'] },
  { slug: 'nagman-instruments', queries: ['laboratory equipment', 'microscope laboratory', 'calibration instrument', 'science lab'] },
  { slug: 'gandhimathi-constructions', queries: ['residential building', 'apartment building exterior', 'house construction'] },
  { slug: 'ponjesly-hospitals', queries: ['hospital building', 'hospital exterior', 'medical clinic building'] },
  { slug: 'sai-marriage-catering', queries: ['catering buffet', 'wedding reception food', 'banquet food', 'plated fine dining'] },
];

function readKey() {
  if (process.env.PEXELS_API_KEY) return process.env.PEXELS_API_KEY.trim();
  const envPath = join(ROOT, '.env.local');
  if (existsSync(envPath)) {
    const m = readFileSync(envPath, 'utf8').match(/^\s*PEXELS_API_KEY\s*=\s*(.+?)\s*$/m);
    if (m) return m[1].replace(/^["']|["']$/g, '');
  }
  return null;
}

async function search(key, query, orientation) {
  const url = new URL('https://api.pexels.com/v1/search');
  url.searchParams.set('query', query);
  url.searchParams.set('per_page', '12');
  url.searchParams.set('orientation', orientation);
  const res = await fetch(url, { headers: { Authorization: key, Accept: 'application/json' } });
  if (res.status === 401) throw new Error('Pexels rejected the API key (401). Check PEXELS_API_KEY.');
  if (res.status === 429) throw new Error('Pexels rate limit hit (429). Wait a minute and re-run.');
  if (!res.ok) throw new Error(`Pexels search failed: ${res.status} ${res.statusText}`);
  const data = await res.json();
  return data.photos ?? [];
}

/** Prefer big, well-cropped landscape/square photos that survive a 140px circle. */
function pickBest(photos) {
  return photos
    .filter((p) => p.src && p.src.large2x)
    .filter((p) => p.width >= 1200 && p.height >= 800)
    .sort((a, b) => b.width * b.height - a.width * a.height)[0];
}

async function download(photo, slug) {
  const tmp = join(OUT_DIR, `.tmp-${slug}.jpg`);
  const res = await fetch(photo.src.large2x);
  if (!res.ok) throw new Error(`download failed: ${res.status}`);
  writeFileSync(tmp, Buffer.from(await res.arrayBuffer()));
  return tmp;
}

/** Centre-crop to a square, then re-encode as a reasonably small JPEG. */
function processPhoto(tmp, slug) {
  const finalPath = join(OUT_DIR, `${slug}.jpg`);
  execFileSync('sips', ['-c', String(SIZE), String(SIZE), tmp], { stdio: 'ignore' });
  execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', String(QUALITY), tmp, '--out', finalPath], {
    stdio: 'ignore',
  });
  unlinkSync(tmp);
  return finalPath;
}

async function main() {
  const key = readKey();
  if (!key) {
    console.error('\n  No Pexels API key found.\n');
    console.error('  1. Get a free key:  https://www.pexels.com/api/');
    console.error('  2. Save it:         echo \'PEXELS_API_KEY=your_key\' > .env.local');
    console.error('  3. Run:             npm run fetch:images\n');
    process.exit(1);
  }

  mkdirSync(OUT_DIR, { recursive: true });
  const credits = [];
  let failed = 0;

  for (const { slug, queries } of TARGETS) {
    const finalPath = join(OUT_DIR, `${slug}.jpg`);
    if (existsSync(finalPath)) {
      console.log(`  = ${slug}.jpg already exists, skipping`);
      continue;
    }

    let photo = null;
    let used = '';
    for (const orientation of ['square', 'landscape']) {
      for (const query of queries) {
        try {
          photo = pickBest(await search(key, query, orientation));
        } catch (err) {
          console.error(`  ! ${slug}: ${err.message}`);
          process.exit(1);
        }
        if (photo) { used = query; break; }
      }
      if (photo) break;
    }

    if (!photo) {
      console.error(`  ! ${slug}: no usable photo found for any query`);
      failed++;
      continue;
    }

    try {
      const tmp = await download(photo, slug);
      processPhoto(tmp, slug);
      credits.push({ slug, query: used, photographer: photo.photographer, source: photo.url });
      console.log(`  + ${slug}.jpg  <- "${used}"  by ${photo.photographer}`);
    } catch (err) {
      console.error(`  ! ${slug}: ${err.message}`);
      failed++;
    }
  }

  if (credits.length) {
    const existing = existsSync(join(OUT_DIR, 'CREDITS.json'))
      ? JSON.parse(readFileSync(join(OUT_DIR, 'CREDITS.json'), 'utf8'))
      : [];
    const merged = [...credits, ...existing.filter((c) => !credits.some((n) => n.slug === c.slug))];
    writeFileSync(join(OUT_DIR, 'CREDITS.json'), JSON.stringify(merged, null, 2) + '\n');
    console.log(`\n  Photographer credits written to public/projects/CREDITS.json`);
  }

  console.log(failed ? `\n  Finished with ${failed} failure(s).` : '\n  All done.');
  if (failed) process.exit(1);
}

main();
