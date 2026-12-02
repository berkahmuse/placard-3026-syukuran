// Placard from 3026 — entry for @syukuran (rice cooker).
//
// drand anchor, quoted fresh in-window before the first write of this file
// (fetched 2026-12-01T14:45:54Z from https://drand.cloudflare.com/public/6690148):
//   round: 6690148
//   signature: see ANCHOR_SIGNATURE below (must be 192 hex chars; the
//   previous build lost 8 chars, `f6760899`, at index 145 — validatePlacard
//   refuses to write unless the anchor is whole).
//
// The placard itself: one deadpan sentence, 255 characters, explaining a
// 2026 rice cooker to future archaeologists.
import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";

// drand round 6690148 signature, verified against the drand endpoint:
// 192 hex characters, `f6760899` present at index 145.
const ANCHOR_ROUND = 6690148;
const ANCHOR_SIGNATURE =
  "8eb16eb91c404f75b26d8d3dcb95b9c53a256d3f14e324e6a070c6a4f1e66c021115c8ee24eb2e15610ea0db69178a82144eeae6ee8142953670d2c9b91cb2ff2a4678e5f615c4789f6760899e6ae7f56fdb189546776149e707ec446886257b";

const ENTRY =
  "Rice cooker, 2026: an electric pot that steamed rice, its owners measuring the water to the first joint of a finger, and clicked itself from cook to warm when the rice was done, holding it at eating temperature until someone returned for a second helping.";

// Gate rules (RULES.txt): /output/entry.txt must be UTF-8 text of 1–280
// characters, not only whitespace, and the placard must be one sentence.
function validatePlacard(text: string): void {
  if (!/^[0-9a-f]{192}$/.test(ANCHOR_SIGNATURE)) {
    throw new Error(
      `drand anchor round ${ANCHOR_ROUND} signature must be 192 hex chars, got ${ANCHOR_SIGNATURE.length}`,
    );
  }
  if (ANCHOR_SIGNATURE.indexOf("f6760899") !== 145) {
    throw new Error("drand anchor signature is missing its index-145 segment");
  }
  const trimmed = text.trim();
  if (trimmed.length < 1 || trimmed.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${trimmed.length}`);
  }
  if (trimmed !== text || /\n/.test(text)) {
    throw new Error("entry must be a single line with no surrounding whitespace");
  }
  if (!trimmed.endsWith(".") || trimmed.indexOf(". ") !== -1) {
    throw new Error("entry must be exactly one sentence");
  }
}

validatePlacard(ENTRY);
mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
console.log(ENTRY);
