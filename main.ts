import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const REPO_ROOT = resolve(import.meta.dirname ?? process.cwd());
const OUTPUT_DIR = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');

const DOSSIER_CAPS: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function syncDirectory(name: string): { files: number; bytes: number } {
  const src = join(REPO_ROOT, name);
  const dst = join(OUTPUT_DIR, name);

  if (existsSync(dst)) {
    rmSync(dst, { recursive: true, force: true });
  }
  if (!existsSync(src)) {
    mkdirSync(dst, { recursive: true });
    return { files: 0, bytes: 0 };
  }

  cpSync(src, dst, { recursive: true, dereference: false });

  let files = 0;
  let bytes = 0;
  const walk = (dir: string): void => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
      } else if (entry.isFile()) {
        files++;
        bytes += statSync(full).size;
      }
    }
  };
  walk(dst);
  return { files, bytes };
}

function main(): void {
  const indexPath = join(REPO_ROOT, 'game', 'index.html');
  if (!existsSync(indexPath)) {
    console.error(`Missing required entry file: ${indexPath}`);
    process.exit(1);
  }

  mkdirSync(OUTPUT_DIR, { recursive: true });
  const gameStats = syncDirectory('game');
  const shotStats = syncDirectory('screenshots');

  try {
    const dossierBytes = buildDossier(OUTPUT_DIR, DOSSIER_CAPS);
    const dossierPath = join(OUTPUT_DIR, 'dossier.json');
    writeFileSync(dossierPath, dossierBytes);
    console.log(
      `Packaged ${gameStats.files} game file(s) (${gameStats.bytes} B), ` +
      `${shotStats.files} screenshot(s) (${shotStats.bytes} B), ` +
      `dossier.json (${dossierBytes.byteLength} B) -> ${OUTPUT_DIR}`
    );
  } catch (err) {
    if (err instanceof DossierError) {
      console.error(`DossierError: ${err.message}`);
      process.exit(1);
    }
    throw err;
  }
}

main();
