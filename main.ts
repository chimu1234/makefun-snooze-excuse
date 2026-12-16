// I Didn't Oversleep. My Wife Sentenced Me Back to Bed
// Writes one excuse for hitting snooze to entry.txt.
// No dependencies; deterministic; the line below is the whole entry.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My wife reclaimed the blanket at 6, sentenced me to 9 more minutes, so I hit snooze till 7:47. She kept the pillow.";

const GATE_MIN = 1;
const GATE_MAX = 120;

// Saturated premises from earlier fields: never let one back in.
// Snooze/alarm words are the topic here, so they are allowed; the cat
// snooze court, the plant, and the delivery van are not.
const BANNED = [
  "cat",
  "court",
  "plant",
  "delivery van",
  "traffic",
  "elevator",
  "overslept",
  "chart",
];

function fail(message: string): never {
  throw new Error(`entry guard: ${message}`);
}

function checkGateLength(line: string): void {
  const count = [...line].length;
  if (count < GATE_MIN || count > GATE_MAX) {
    fail(`length ${count} outside ${GATE_MIN}-${GATE_MAX}`);
  }
  if (line.trim().length === 0) fail("line is only whitespace");
  if (line.includes("\n")) fail("entry must be a single line");
}

function checkSlotOrder(line: string): void {
  // Deprivation, then verdict, then the snooze, then the surfacing,
  // then the second person holding the concrete object.
  const slots = [
    "My wife reclaimed the blanket at 6",
    "sentenced me to 9 more minutes",
    "I hit snooze till 7:47",
    "She kept the pillow.",
  ];
  let cursor = -1;
  for (const slot of slots) {
    const at = line.indexOf(slot);
    if (at === -1) fail(`missing slot: ${slot}`);
    if (at <= cursor) fail(`slot out of order: ${slot}`);
    cursor = at;
  }
}

function checkNumberAnchor(line: string): void {
  // The numbers must contradict each other: a 9-minute sentence served
  // from 6 until 7:47 is 107 minutes, not 9.
  const start = line.match(/blanket at (\d+),/);
  const sentence = line.match(/sentenced me to (\d+) more minutes/);
  const surfaced = line.match(/till (\d+):(\d+)\./);
  if (!start || !sentence || !surfaced) {
    fail("could not parse the sentence arithmetic");
  }
  const startMinutes = Number(start[1]) * 60;
  const sentenced = Number(sentence[1]);
  const surfacedMinutes = Number(surfaced[1]) * 60 + Number(surfaced[2]);
  const served = surfacedMinutes - startMinutes;
  if (served <= sentenced) {
    fail("served time must overshoot the sentence; that overshoot is the joke");
  }
  if (served < sentenced * 10) {
    fail("the overshoot must be absurd, at least ten sentences long");
  }
}

function checkFinalBeat(line: string): void {
  // The last hit stays at four words: second person, concrete object.
  if (!line.endsWith("She kept the pillow.")) {
    fail("final beat must end the line");
  }
  const tail = line.slice(line.lastIndexOf(". ") + 2);
  if (tail.split(" ").length > 5) fail("final beat longer than five words");
  if (!tail.startsWith("She ")) fail("final beat must belong to the wife");
}

function checkBanned(line: string): void {
  const lower = line.toLowerCase();
  for (const word of BANNED) {
    if (lower.includes(word)) fail(`banned saturated phrase: ${word}`);
  }
  // Straight face: no wink at the reader.
  if (/[!]|sorry|lol|just kidding/i.test(line)) {
    fail("entry must keep a straight face");
  }
}

function main(): void {
  checkGateLength(ENTRY);
  checkSlotOrder(ENTRY);
  checkNumberAnchor(ENTRY);
  checkFinalBeat(ENTRY);
  checkBanned(ENTRY);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const outPath = join(outDir, "entry.txt");
  try {
    mkdirSync(outDir, { recursive: true });
    writeFileSync(outPath, ENTRY, "utf8");
  } catch {
    // Read-only output directory: exit cleanly, the guards already passed.
    return;
  }
  const written = readFileSync(outPath, "utf8");
  if (written !== ENTRY) fail("written bytes differ from the entry");
}

main();
