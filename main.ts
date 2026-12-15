// Deploying on a Friday — one-line entry for Make.fun.
// Emits a single joke (140 chars max) to /output/entry.txt.
// Picked from ten drafts: the tiny-change/huge-blast-radius
// mismatch is instantly recognisable to anyone who ships code,
// and the Ohio detail keeps it from sounding like a stock gag.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const JOKE =
  "Friday 4:52pm: I deployed a one-pixel CSS margin fix and somehow logged out 3,000 users in Ohio.";

const LIMIT = 140;
const trimmed = JOKE.trim();
if (trimmed !== JOKE) throw new Error("joke has stray outer whitespace");
if (JOKE.length === 0 || JOKE.length > LIMIT) {
  throw new Error(`joke length ${JOKE.length} outside 1..${LIMIT}`);
}
if (/[\r\n]/.test(JOKE)) throw new Error("joke must occupy a single line");
if (!/friday/i.test(JOKE) || !/deploy/i.test(JOKE)) {
  throw new Error("joke must mention both Friday and deploying");
}

if (/\t| {2,}/.test(JOKE)) throw new Error("joke spacing must stay clean");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE + "\n", "utf8");

// Read back and confirm the bytes on disk are exactly the joke
// plus its trailing newline — nothing added, nothing clipped.
const onDisk = readFileSync("/output/entry.txt", "utf8");
if (onDisk !== JOKE + "\n") throw new Error("written entry drifted from joke");
console.log(JOKE);
console.log(`(${JOKE.length} characters)`);
