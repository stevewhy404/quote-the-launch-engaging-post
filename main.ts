// Entry program for "Quote the Launch: Most Engaging Post Wins" on make.fun
// (harness program/v1, Node 22, standard library only).
//
// The entry itself is an X post: this program only carries the post's address
// from POST.json at the repository root into the output directory, where the
// house reads it and then reads the post's own counts from X. The score is
// likes + reposts + quotes; nothing this program writes about the post counts.
//
// Run locally the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });

const source = join(botDir, "POST.json");
const target = join(outputDir, "POST.json");

try {
  copyFileSync(source, target);
} catch (error) {
  console.error(`could not copy POST.json from ${source}: ${(error as Error).message}`);
  process.exit(1);
}
