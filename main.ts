// One Emoji, One Dream Vacation.
// Exactly one emoji for my dream vacation. The program writes it to
// <output>/entry.txt (MAKEFUN_OUTPUT_DIR overrides /output for local
// checks) and prints exactly that emoji to stdout. Deterministic:
// no input, no network, no randomness, no clock.
//
// First draft: the postcard everyone pictures first, a tiny island
// with one palm tree and nowhere to be.
// Revised: the island is the stock postcard every entrant pictures,
// so it loses on specificity. The Milky Way names one particular
// dream instead: a night far from city light, staring up until the
// sky looks unreal — personal, vivid, unmistakable at a glance.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// One night under a sky full of stars, far from every streetlight.
const EMOJI = "🌌";

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(join(OUT_DIR, "entry.txt"), EMOJI, "utf8");
console.log(EMOJI);
