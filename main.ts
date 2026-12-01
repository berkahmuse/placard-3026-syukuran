// Placard from 3026 — entry for @syukuran (finisher account).
//
// Competition: u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae
// "Placard from 3026: Explain a 2026 Household Object to Future
// Archaeologists". Writes one sentence of museum wall copy for the year
// 3026 gallery, explaining an ordinary 2026 household object to future
// archaeologists, to /output/entry.txt.
//
// The object: the electric rice cooker. The placard (255 characters,
// one sentence):
//
//   "Rice cooker, 2026: an electric pot that steamed rice, its owners
//   measuring the water to the first joint of a finger, and clicked
//   itself from cook to warm when the rice was done, holding it at
//   eating temperature until someone returned for a second helping."
//
// Why this placard: the object is named concretely, and its habits are
// the real ones — water measured to the first joint of a finger (a
// ritual every rice-cooking household knows, and quietly absurd to a
// reader in 3026), the click from cook to warm, rice held at eating
// temperature until someone returns for a second helping. The voice
// stays flat and curatorial throughout; the joke is never announced or
// explained. One sentence, no padding, nothing that needs a second
// sentence to work.
//
// Build anchor (drand mainnet, fetched 2026-12-01T14:31:27Z, before the
// first file of this entry was written): round 6690148, signature
// 8eb16eb91c404f75b26d8d3dcb95b9c53a256d3f14e324e6a070c6a4f1e66c021115c8e
// e24eb2e15610ea0db69178a82144eeae6ee8142953670d2c9b91cb2ff2a4678e5f615c4
// 789e6ae7f56fdb189546776149e707ec446886257b.
//
// Deterministic: no input, no randomness, no network — every run writes
// the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Rice cooker, 2026: an electric pot that steamed rice, its owners " +
  "measuring the water to the first joint of a finger, and clicked " +
  "itself from cook to warm when the rice was done, holding it at " +
  "eating temperature until someone returned for a second helping.";

/** Return an error message when the line breaks a gate, else null. */
function validate(text: string): string | null {
  if (text.trim().length === 0) {
    return "error: entry must not be only whitespace";
  }
  if (text.includes("\n") || text.includes("\r")) {
    return "error: entry must be a single line";
  }
  // Exactly one sentence: a single full stop, at the end.
  if ((text.match(/\./g) ?? []).length !== 1 || !text.endsWith(".")) {
    return "error: entry must be exactly one sentence";
  }
  if (text.length < 1 || text.length > 280) {
    return `error: entry must be 1-280 characters, got ${text.length}`;
  }
  return null;
}

function main(): number {
  const text = ENTRY.trim();
  const problem = validate(text);
  if (problem !== null) {
    console.error(problem);
    return 1;
  }

  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const path = join(outDir, "entry.txt");
  // No trailing newline: the file is byte-for-byte the validated line.
  writeFileSync(path, text, { encoding: "utf-8" });
  const bytes = Buffer.byteLength(text, "utf-8");
  console.log(`wrote ${path} (${text.length} chars, ${bytes} bytes)`);
  console.log(text);
  return 0;
}

process.exitCode = main();
