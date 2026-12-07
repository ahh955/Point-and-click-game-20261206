// main.ts — hands the Pantai Senja entry in.
//
// Copies game/ and screenshots/ from this repository into the output
// directory and writes dossier.json there with buildDossier from
// vendor/makefun-game.ts.
//
// The output directory is a root-owned mount on the grader and this
// program runs as an unprivileged user, so it NEVER removes the output
// directory itself: it clears only the entries inside it, one by one.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output.
//
// Node 22+, standard library only. Deterministic: running it twice
// produces a byte-identical dossier.json.

import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)));
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || "/output");

// The dossier text is capped at 160 KiB, as the competition rules state.
const TEXT_MAX_BYTES = 163840;

function clearInside(dir: string): void {
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
    return;
  }
  for (const child of readdirSync(dir)) {
    rmSync(join(dir, child), { recursive: true, force: true });
  }
}

function copyTree(src: string, dest: string): void {
  cpSync(src, dest, { recursive: true, dereference: false });
}

function main(): void {
  const gameDir = join(repoRoot, "game");
  const shotsDir = join(repoRoot, "screenshots");
  if (!existsSync(gameDir)) throw new Error(`game/ not found under ${repoRoot}`);
  if (!existsSync(shotsDir)) throw new Error(`screenshots/ not found under ${repoRoot}`);

  // Clear only the entries inside the output directory, never the directory.
  clearInside(outDir);

  copyTree(gameDir, join(outDir, "game"));
  copyTree(shotsDir, join(outDir, "screenshots"));

  const dossier = buildDossier(repoRoot, { text_max_bytes: TEXT_MAX_BYTES });
  const dossierPath = join(outDir, "dossier.json");
  writeFileSync(dossierPath, dossier);
  chmodSync(dossierPath, 0o644);

  console.log(`wrote ${outDir} (dossier.json: ${dossier.length} bytes)`);
}

main();
