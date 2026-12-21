// The Funniest One-Line Excuse Your Cat Gave for Knocking It Over
//
// Entry program for the make.fun bounty
// u-ishowspeed-the-funniest-one-line-excuse-your-cat-352aa412.
//
// The brief asks for exactly one funny line, in the cat's own voice,
// excusing the thing it just knocked over. The line this program emits
// turns on a small courtroom reversal: the cat does not deny the act,
// blame gravity, or plead accident. Instead it points out that the
// whole crime happened under direct eye contact, which quietly moves
// the blame onto the human who watched it happen and did nothing.
// That is the most cat-like defence there is: not sorry, and somehow
// it is your fault.
//
// The program is deliberately boring around that one line. It builds
// the sentence from its two beats, checks every rule the brief sets
// (one line, English, at most 280 characters, no links, no lists),
// writes the result to /output/entry.txt as UTF-8, and prints the
// same line to stdout so a human running it locally sees the entry
// without opening the file. Node standard library only; no packages,
// no network, no randomness, so every run produces identical bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// ---------------------------------------------------------------------
// The entry, as two beats.
//
// Beat one establishes the eye contact: the cat looked at its human
// before, not after, which is what makes the act deliberate and the
// excuse shameless. Beat two delivers the twist: the human had a
// window to intervene and let it close, so the fallen object is, by
// cat logic, a shared decision. Keeping the beats separate lets the
// checks below reason about each half before they are joined.
// ---------------------------------------------------------------------

const FIRST_BEAT: string = "I looked you right in the eye first.";
const SECOND_BEAT: string = "You had every chance to stop me.";

// The brief caps the entry at 280 characters. The gate that scores
// the entry also rejects anything that is empty or only whitespace,
// so both bounds are checked here rather than trusted.
const MAX_CHARACTERS: number = 280;
const MIN_CHARACTERS: number = 1;

// Where the scored file goes. The harness reads /output/entry.txt;
// MAKEFUN_OUTPUT_DIR exists only so the program can be exercised
// locally in a scratch directory without touching /output.
const DEFAULT_OUTPUT_DIR: string = "/output";
const OUTPUT_FILE_NAME: string = "entry.txt";

// Join the two beats into the single submitted line. One space, no
// trailing punctuation beyond what the beats already carry, and no
// newline inside the line itself: the brief says one line only, and
// the file should contain exactly that line and nothing else.
function composeEntry(first: string, second: string): string {
  const left: string = first.trim();
  const right: string = second.trim();
  if (left.length === 0) {
    throw new Error("first beat is empty; the excuse needs its setup");
  }
  if (right.length === 0) {
    throw new Error("second beat is empty; the excuse needs its twist");
  }
  return left + " " + right;
}

// Count characters the way a reader would: by Unicode code point, so
// an astral character counts once even though it occupies two UTF-16
// code units. The current line is plain ASCII, but the check should
// stay honest if the wording ever changes.
function characterCount(text: string): number {
  let count: number = 0;
  for (const _ch of text) {
    count += 1;
  }
  return count;
}

// Every rule from the brief, checked in one place. A failure here is
// a bug in this file, not a runtime condition, so it throws with a
// message naming the broken rule instead of writing a bad entry.
function validateEntry(entry: string): void {
  const length: number = characterCount(entry);
  if (length < MIN_CHARACTERS) {
    throw new Error("entry is empty; the gate needs at least one character");
  }
  if (length > MAX_CHARACTERS) {
    throw new Error(
      "entry is " + length + " characters; the brief allows at most " +
        MAX_CHARACTERS,
    );
  }
  if (entry.trim().length === 0) {
    throw new Error("entry is only whitespace; that scores as invalid");
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry contains a line break; one line only");
  }
  if (entry !== entry.trim()) {
    throw new Error("entry has leading or trailing space; trim it first");
  }
  if (entry.includes("  ")) {
    throw new Error("entry contains a double space; keep it clean");
  }
  // No links: the brief forbids them, and a bare domain would also
  // read as advertising rather than as a cat talking.
  const lowered: string = entry.toLowerCase();
  const linkMarkers: string[] = ["http://", "https://", "www.", ".com", ".fun"];
  for (const marker of linkMarkers) {
    if (lowered.includes(marker)) {
      throw new Error("entry contains a link marker: " + marker);
    }
  }
  // No lists: a leading dash, bullet, or number would turn the line
  // into an item instead of a spoken excuse.
  if (/^[-*•\d]/.test(entry)) {
    throw new Error("entry starts like a list item; speak, do not list");
  }
  // The excuse has to be in the cat's own voice, so it must speak in
  // the first person and address the human it is blaming. Both beats
  // are checked for their pronouns rather than assumed.
  if (!/\bI\b/.test(entry)) {
    throw new Error("entry never says 'I'; the cat must own the act");
  }
  if (!/\byou\b/i.test(entry)) {
    throw new Error("entry never says 'you'; the blame needs a target");
  }
  // Two sentences is the shape of the joke: setup, then twist. One
  // sentence would lose the pause; three would sprawl past one line's
  // worth of timing.
  const sentenceEnds: number = (entry.match(/[.!?]/g) ?? []).length;
  if (sentenceEnds !== 2) {
    throw new Error(
      "entry has " + sentenceEnds + " sentence endings; expected exactly 2",
    );
  }
  if (!entry.endsWith(".")) {
    throw new Error("entry should end flat, with a full stop, not a plea");
  }
  // Timing guard: the joke needs room for both beats but must land
  // in one breath. Fewer than six words cannot carry setup plus
  // twist; more than forty stops sounding like a cat and starts
  // sounding like a statement to the police.
  const words: string[] = entry.split(" ").filter((w) => w.length > 0);
  if (words.length < 6 || words.length > 40) {
    throw new Error(
      "entry has " + words.length + " words; expected between 6 and 40",
    );
  }
}

// Resolve the output directory, honouring the local-testing override
// only when it is set to something non-empty.
function outputDirectory(): string {
  const override: string | undefined = process.env.MAKEFUN_OUTPUT_DIR;
  if (override !== undefined && override.trim().length > 0) {
    return override;
  }
  return DEFAULT_OUTPUT_DIR;
}

// Write the entry exactly as validated: UTF-8, no trailing newline,
// so the file holds the one line and nothing after it. The directory
// is created recursively because a fresh sandbox may not have it yet.
function writeEntry(entry: string, directory: string): string {
  mkdirSync(directory, { recursive: true });
  const target: string = join(directory, OUTPUT_FILE_NAME);
  writeFileSync(target, entry, { encoding: "utf8" });
  return target;
}

function main(): void {
  const entry: string = composeEntry(FIRST_BEAT, SECOND_BEAT);
  validateEntry(entry);
  writeEntry(entry, outputDirectory());
  // Echo the line for whoever ran the program by hand. Stdout is not
  // scored; the file is. They are kept identical on purpose.
  process.stdout.write(entry + "\n");
}

main();
