#!/usr/bin/env node
/**
 * Generates the holographic foil loop that sits over the ID card.
 *
 *   1. Ask Hugging Face Inference Providers for a short text-to-video clip.
 *   2. Turn it into a seamless ping-pong loop, crop it to the card's 2:3
 *      portrait shape, and re-encode it as a small H.264 file.
 *   3. Pull one frame out as the poster image.
 *
 *   1. Get a free token:   https://huggingface.co/settings/tokens/new?preset=inference
 *                          (role: fine-grained, permission: Make calls to Inference Providers)
 *   2. Save it:            echo 'HF_TOKEN=hf_...' > .env.local
 *   3. Run:                npm run gen:card-holo
 *
 * The token is read from the environment or from .env.local, which is covered
 * by the *.local rule in .gitignore, so it never gets committed and is never
 * bundled into the site.
 *
 * Nothing here is required at build or runtime: the outputs are committed as
 * plain files in public/card/, and the card renders without them if they are
 * missing. Re-running is safe - generation only happens when the file is absent.
 */

import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, statSync, unlinkSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { InferenceClient } from '@huggingface/inference';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = join(ROOT, 'public', 'card');
const OUT_VIDEO = join(OUT_DIR, 'holo.mp4');
const OUT_POSTER = join(OUT_DIR, 'holo.jpg');
const RAW_VIDEO = join(OUT_DIR, '.holo.raw');

const PROMPT =
  'Extreme macro close-up of an iridescent holographic security foil laminated onto a plastic ID badge. ' +
  'Slow flowing liquid rainbow sheen, violet, magenta and cyan prismatic reflections gliding smoothly across a ' +
  'smooth glossy dark surface, subtle oil-slick diffraction, sharp specular highlights, shallow depth of field. ' +
  'Seamless continuous motion, no scene change, no camera movement, dark background.';

const NEGATIVE =
  'text, words, letters, numbers, watermark, logo, barcode, face, person, people, hands, badge photo, ' +
  'jarring cut, scene change, flicker, shake, camera pan, blur, grain, jpeg artifacts, low quality, clutter';

/** Cheapest/smallest first, then progressively heavier providers as fallbacks. */
const ATTEMPTS = [
  { provider: 'fal-ai', model: 'Wan-AI/Wan2.1-T2V-1.3B' },
  { provider: 'wavespeed', model: 'Wan-AI/Wan2.1-T2V-1.3B' },
  { provider: 'replicate', model: 'Wan-AI/Wan2.2-TI2V-5B' },
  { provider: 'fal-ai', model: 'Wan-AI/Wan2.2-TI2V-5B' },
  { provider: 'novita', model: 'Wan-AI/Wan2.2-TI2V-5B' },
];

const TARGET_W = 480;
const TARGET_H = 720;
const MAX_BYTES = 400 * 1024;

function readToken() {
  if (process.env.HF_TOKEN) return process.env.HF_TOKEN.trim();
  if (process.env.HF_ACCESS_TOKEN) return process.env.HF_ACCESS_TOKEN.trim();
  const envPath = join(ROOT, '.env.local');
  if (existsSync(envPath)) {
    const m = readFileSync(envPath, 'utf8').match(/^\s*HF_(?:ACCESS_)?TOKEN\s*=\s*(.+?)\s*$/m);
    if (m) return m[1].replace(/^["']|["']$/g, '');
  }
  return null;
}

function hasFfmpeg() {
  try {
    execFileSync('ffmpeg', ['-version'], { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}

/** Call HF until one provider returns bytes, rather than assuming any single route works. */
async function generate(token) {
  const client = new InferenceClient(token);
  let lastError = null;

  for (const { provider, model } of ATTEMPTS) {
    process.stdout.write(`  -> ${provider} / ${model} ... `);
    try {
      const blob = await client.textToVideo({
        provider,
        model,
        inputs: PROMPT,
        parameters: {
          num_frames: 49,
          num_inference_steps: 25,
          guidance_scale: 7,
          negative_prompt: NEGATIVE,
          seed: 20261008,
        },
      });
      if (!blob || typeof blob.arrayBuffer !== 'function') throw new Error('provider returned no video body');
      const buf = Buffer.from(await blob.arrayBuffer());
      if (buf.length < 1024) throw new Error(`provider returned ${buf.length} bytes`);
      console.log(`ok (${(buf.length / 1024).toFixed(0)} KB)`);
      return buf;
    } catch (err) {
      lastError = err;
      console.log(`failed - ${err?.message ?? err}`);
    }
  }

  throw new Error(
    `every provider failed.\n\n  Last error: ${lastError?.message ?? lastError}\n\n` +
      '  Common causes:\n' +
      '    - no free credits left (Settings -> Billing; free accounts get a small monthly allowance)\n' +
      '    - token missing the "Make calls to Inference Providers" permission\n' +
      '    - no network / provider outage\n',
  );
}

/**
 * Ping-pong the clip so frame N loops back to frame 0 with no visible jump,
 * crop to the card's 2:3 portrait ratio, and keep it small enough to ship.
 */
function processVideo(rawPath) {
  const chain = [
    "split=2[a][b]",
    '[b]reverse[r]',
    "[a][r]concat=n=2:v=1[c]",
    // centre-crop to 2:3 (works for portrait or landscape sources), then size it
    "crop=w='min(iw,ih*2/3)':h=ih:x='(iw-min(iw,ih*2/3))/2':y=0[s]",
    `scale=${TARGET_W}:${TARGET_H}:flags=lanczos`,
  ].join(',');

  execFileSync(
    'ffmpeg',
    [
      '-y',
      '-i', rawPath,
      '-filter_complex', chain,
      '-c:v', 'libx264',
      '-profile:v', 'main',
      '-level', '4.0',
      '-preset', 'slow',
      '-crf', '30',
      '-pix_fmt', 'yuv420p',
      '-an',
      '-movflags', '+faststart',
      OUT_VIDEO,
    ],
    { stdio: 'ignore' },
  );

  execFileSync(
    'ffmpeg',
    ['-y', '-i', OUT_VIDEO, '-frames:v', '1', '-q:v', '4', OUT_POSTER],
    { stdio: 'ignore' },
  );

  unlinkSync(rawPath);
}

async function main() {
  if (existsSync(OUT_VIDEO) && existsSync(OUT_POSTER)) {
    console.log(`  = ${'public/card/holo.mp4'} already exists, skipping`);
    return;
  }

  const token = readToken();
  if (!token) {
    console.error('\n  No Hugging Face token found.\n');
    console.error('  1. Get one:  https://huggingface.co/settings/tokens/new?preset=inference');
    console.error('  2. Save it:  echo \'HF_TOKEN=hf_...\' > .env.local');
    console.error('  3. Run:      npm run gen:card-holo\n');
    process.exit(1);
  }
  if (!hasFfmpeg()) {
    console.error('\n  ffmpeg not found - it is needed to loop and crop the generated clip.\n');
    console.error('  Install it (macOS):  brew install ffmpeg\n');
    process.exit(1);
  }

  mkdirSync(OUT_DIR, { recursive: true });

  const raw = await generate(token);
  writeFileSync(RAW_VIDEO, raw);
  console.log(`  + raw clip ${(raw.length / 1024).toFixed(0)} KB`);

  processVideo(RAW_VIDEO);

  const size = statSync(OUT_VIDEO).size;
  const flag = size > MAX_BYTES ? `  (over ${(MAX_BYTES / 1024).toFixed(0)} KB - raise -crf if you care)` : '';
  console.log(`  + public/card/holo.mp4  ${(size / 1024).toFixed(0)} KB${flag}`);
  console.log(`  + public/card/holo.jpg`);
  console.log('\n  Done. Re-running is free - delete the file to regenerate.\n');
}

main().catch((err) => {
  console.error(`\n  Generation failed: ${err?.message ?? err}\n`);
  process.exit(1);
});
