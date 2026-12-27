// Wi-Fi Drops at 99 Percent: The Router's Funniest One-Line
// Excuse — make.fun entry, written to entry.txt.
//
// The router does not apologise like a broken appliance; it
// denies the drop outright and rebrands it as an intervention.
// That denial is the excuse's engine: the failure at 99% was
// not weakness, it was judgement. The evidence it cites is
// deliberately specific and visual — a smart fridge spending
// the final percent livestreaming meatloaf in 4K to nobody —
// so the reader instantly pictures a house full of devices
// wasting bandwidth on things nobody asked for, and the
// router as the only adult in the home network.
//
// Avoided on purpose: the microwave, the cat on the router,
// the neighbour stealing bandwidth, and "I needed a break".
// Those are the first four excuses everyone else will submit.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Three beats, one breath: denial ("didn't drop you"),
// rebrand ("staged an intervention"), evidence ("fridge
// livestreaming meatloaf in 4K to nobody"). The colon makes
// the second half land like Exhibit A being read aloud.
const LINE =
  "I didn't drop you at 99% — I staged an intervention: " +
  "the last 1% was your smart fridge livestreaming " +
  "meatloaf in 4K to nobody.";

const MAX_CHARS = 160;

const RULES: ReadonlyArray<{ ok: (text: string) => boolean; why: string }> = [
  { ok: (t) => t.length > 0, why: "the excuse is empty" },
  { ok: (t) => t.length <= MAX_CHARS, why: `over ${MAX_CHARS} characters` },
  { ok: (t) => !/[\r\n]/.test(t), why: "must be one line" },
  { ok: (t) => t.trim() === t, why: "no surrounding whitespace" },
  {
    ok: (t) =>
      t.split(/[.!?]+/).filter((part) => part.trim().length > 0).length === 1,
    why: "exactly one sentence",
  },
  {
    ok: (t) => t.startsWith("I didn't drop you"),
    why: "the router speaks first person and denies the drop",
  },
  {
    ok: (t) => t.includes("99%") && t.includes("1%"),
    why: "both the 99% drop and the last 1% must be named",
  },
  {
    ok: (t) => t.toLowerCase().includes("intervention"),
    why: "the rebrand from failure to intervention is the joke",
  },
  {
    ok: (t) => t.toLowerCase().includes("smart fridge"),
    why: "the bandwidth thief must be a specific household device",
  },
  {
    ok: (t) => t.toLowerCase().includes("meatloaf in 4k"),
    why: "the absurd, visual evidence the router was protecting you from",
  },
  {
    ok: (t) => t.toLowerCase().endsWith("to nobody."),
    why: "the sting: nobody was even watching",
  },
  {
    ok: (t) => !/\b(microwave|cat|neighbour|neighbor|break|update)\b/i.test(t),
    why: "no stock router excuses",
  },
  {
    ok: (t) => !/[!]/.test(t),
    why: "deadpan delivery: the router is calm, you are the problem",
  },
  {
    ok: (t) => !/https?:\/\//.test(t),
    why: "an excuse, not a link",
  },
];

function checkBrief(text: string): void {
  const broken = RULES.filter((rule) => !rule.ok(text)).map((rule) => rule.why);
  if (broken.length > 0) {
    throw new Error(`wifi-99-excuse entry rejected: ${broken.join("; ")}`);
  }
}

checkBrief(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wifi-99-excuse: wrote entry.txt (${LINE.length} chars)`);
console.log(LINE);
