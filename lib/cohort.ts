/**
 * Deterministic but realistic-looking "cohort" answer distributions for MCQs.
 * Same question always shows the same percentages.
 * The correct answer is usually popular but not always the most popular —
 * one trap wrong answer often competes with it.
 */

import type { Mcq } from "./types";

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function rand(seed: number) {
  let s = seed || 1;
  return () => {
    s = (s * 1664525 + 1013904223) | 0;
    return ((s >>> 0) % 10000) / 10000;
  };
}

export function cohortDistribution(mcq: Mcq): Record<string, number> {
  const r = rand(hash(mcq.id));
  const letters = mcq.choices.map((c) => c.letter);
  const trapPicker = Math.floor(r() * letters.length);
  const trap =
    letters[trapPicker] === mcq.correct
      ? letters[(trapPicker + 1) % letters.length]
      : letters[trapPicker];

  // raw weights
  const w: Record<string, number> = {};
  for (const L of letters) {
    if (L === mcq.correct) {
      w[L] = 35 + r() * 25; // 35–60
    } else if (L === trap) {
      w[L] = 15 + r() * 20; // 15–35
    } else {
      w[L] = 3 + r() * 9; // 3–12
    }
  }
  // normalize to 100
  const total = Object.values(w).reduce((s, x) => s + x, 0);
  const out: Record<string, number> = {};
  for (const L of letters) out[L] = Math.round((w[L] / total) * 100);
  // fix rounding drift to exactly 100
  const drift = 100 - Object.values(out).reduce((s, x) => s + x, 0);
  out[mcq.correct] += drift;
  return out;
}
