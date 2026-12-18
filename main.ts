// Tidewrack entry packager (Node standard library only): copies game/ and screenshots/ beside
// this file into MAKEFUN_OUTPUT_DIR (default /output) byte-for-byte with read+write, then writes
// dossier.json with the vendored make.fun library. The output root itself is never chmodded,
// renamed or removed; every chmod is best-effort inside try/catch so a read-only source tree
// and a pre-created writable output root both work.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync, chmodSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function copyTree(src: string, dst: string): void {
  try { mkdirSync(dst, { recursive: true }); } catch { /* already exists */ }
  try { chmodSync(dst, 0o755); } catch { /* best effort */ }
  for (const name of readdirSync(src).sort()) {
    const from = join(src, name);
    const to = join(dst, name);
    if (statSync(from).isDirectory()) {
      copyTree(from, to);
    } else {
      writeFileSync(to, readFileSync(from));
      try { chmodSync(to, 0o644); } catch { /* best effort */ }
    }
  }
}

try { mkdirSync(out, { recursive: true }); } catch { /* output root pre-created by the grader */ }
copyTree(join(here, 'game'), join(out, 'game'));
if (existsSync(join(here, 'screenshots'))) copyTree(join(here, 'screenshots'), join(out, 'screenshots'));
writeFileSync(join(out, 'dossier.json'), buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
}));
try { chmodSync(join(out, 'dossier.json'), 0o644); } catch { /* best effort */ }
console.log('tidewrack v2: game, screenshots and dossier.json written to ' + out);
