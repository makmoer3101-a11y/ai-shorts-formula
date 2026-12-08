// Best AI Shorts Formula, a make.fun bounty entry.
// Writes one compact formula for AI Shorts (hook, captions, retention,
// tool chain) applied beat by beat to the example Short to /output/entry.txt.
// Node 22, no network, deterministic: the same text every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Hook 0-2s: alarm 06:00, balance up $312, voice: My AI farmed while I slept. Captions: word-by-word, bold white, numbers lime. Beats 3-12 agent log 02:00, 03:30, 05:00. 13-20 re-hook: the one failure. 21-28 balance now. 29-30 ask what it sells next. CapCut cut, ElevenLabs voice.";

// The gate refuses anything over 280 characters, so fail loudly here
// instead of silently writing a text the judge would never see.
if ([...LINE].length > 280) {
  throw new Error(`entry text is ${[...LINE].length} characters, over the 280 cap`);
}

// Optional first argument overrides the output directory (used for local
// verification runs); the grader runs with no arguments, so it writes to /output.
const outDir = process.argv[2] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
