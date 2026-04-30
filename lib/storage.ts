"use client";

import { useCallback, useEffect, useState } from "react";
import type {
  AppProgress,
  ExamResult,
  FrqGrade,
  MistakeEntry,
  UnitProgress,
} from "./types";

const KEY = "ap-stats-review:progress:v2";
const TS_KEY = "ap-stats-review:progress:v2:ts";

/** Get ISO timestamp of the last local write (or null if never written). */
export function getLocalUpdatedAt(): string | null {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(TS_KEY);
}

/** Replace local progress wholesale (used by sync layer). Does NOT bump timestamp. */
export function replaceLocalProgress(p: AppProgress, serverUpdatedAt?: string) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(p));
  if (serverUpdatedAt) window.localStorage.setItem(TS_KEY, serverUpdatedAt);
  window.dispatchEvent(new CustomEvent("ap-stats-progress-change"));
}

/** Snapshot the current progress (sync-friendly). */
export function snapshotProgress(): AppProgress {
  return readRaw();
}

function emptyUnit(): UnitProgress {
  return {
    mcqAnswers: {},
    mcqConfidence: {},
    mcqAttempts: {},
    frqGrades: {},
    flashcards: {},
  };
}

function emptyProgress(): AppProgress {
  return { units: {}, exams: [], mistakes: [], daily: [] };
}

/** Days → ms */
const D = 24 * 60 * 60 * 1000;
/** Stage → days until next due */
const STAGE_DELAYS = [1, 3, 7, 14];

function readRaw(): AppProgress {
  if (typeof window === "undefined") return emptyProgress();
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) {
      // try migrating from v1
      const old = window.localStorage.getItem("ap-stats-review:progress:v1");
      if (old) {
        try {
          const parsed = JSON.parse(old);
          const migrated = emptyProgress();
          if (parsed.units) {
            for (const [k, v] of Object.entries(parsed.units)) {
              const vv = v as Partial<UnitProgress>;
              migrated.units[Number(k)] = {
                mcqAnswers: vv.mcqAnswers ?? {},
                mcqConfidence: {},
                mcqAttempts: {},
                frqGrades: vv.frqGrades ?? {},
              };
            }
          }
          if (parsed.exams) migrated.exams = parsed.exams;
          return migrated;
        } catch {
          /* ignore */
        }
      }
      return emptyProgress();
    }
    const parsed = JSON.parse(raw);
    return {
      units: parsed.units ?? {},
      exams: parsed.exams ?? [],
      mistakes: parsed.mistakes ?? [],
      examDate: parsed.examDate,
      daily: parsed.daily ?? [],
    };
  } catch {
    return emptyProgress();
  }
}

function writeRaw(p: AppProgress) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(p));
  window.localStorage.setItem(TS_KEY, new Date().toISOString());
  window.dispatchEvent(new CustomEvent("ap-stats-progress-change"));
}

export function useProgress() {
  const [progress, setProgress] = useState<AppProgress>(emptyProgress);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setProgress(readRaw());
    setHydrated(true);
    const onChange = () => setProgress(readRaw());
    window.addEventListener("ap-stats-progress-change", onChange);
    window.addEventListener("storage", onChange);
    return () => {
      window.removeEventListener("ap-stats-progress-change", onChange);
      window.removeEventListener("storage", onChange);
    };
  }, []);

  const recordMcqAnswer = useCallback(
    (unit: number, mcqId: string, letter: string, confidence: number, correct: boolean) => {
      const next = readRaw();
      const u = next.units[unit] ?? emptyUnit();
      u.mcqAnswers = { ...u.mcqAnswers, [mcqId]: letter };
      u.mcqConfidence = { ...u.mcqConfidence, [mcqId]: confidence };
      u.mcqAttempts = {
        ...u.mcqAttempts,
        [mcqId]: (u.mcqAttempts[mcqId] ?? 0) + 1,
      };
      next.units[unit] = u;

      // mistake queue logic
      const existingIdx = next.mistakes.findIndex((m) => m.mcqId === mcqId);
      const now = Date.now();
      if (correct) {
        if (existingIdx !== -1) {
          const existing = next.mistakes[existingIdx];
          // only graduate if it was due (i.e., this counts as a successful re-review)
          if (new Date(existing.dueAt).getTime() <= now) {
            const nextStage = (existing.stage + 1) as 0 | 1 | 2 | 3;
            if (nextStage >= STAGE_DELAYS.length) {
              next.mistakes.splice(existingIdx, 1);
            } else {
              next.mistakes[existingIdx] = {
                ...existing,
                stage: nextStage,
                dueAt: new Date(now + STAGE_DELAYS[nextStage] * D).toISOString(),
              };
            }
          }
        }
      } else {
        if (existingIdx !== -1) {
          // wrong again — reset to stage 0
          next.mistakes[existingIdx] = {
            ...next.mistakes[existingIdx],
            stage: 0,
            dueAt: new Date(now + STAGE_DELAYS[0] * D).toISOString(),
          };
        } else {
          next.mistakes.push({
            mcqId,
            unit,
            stage: 0,
            addedAt: new Date(now).toISOString(),
            dueAt: new Date(now + STAGE_DELAYS[0] * D).toISOString(),
          });
        }
      }

      writeRaw(next);
    },
    [],
  );

  const recordFrqGrade = useCallback(
    (unit: number, frqId: string, grade: FrqGrade) => {
      const next = readRaw();
      const u = next.units[unit] ?? emptyUnit();
      u.frqGrades = { ...u.frqGrades, [frqId]: grade };
      next.units[unit] = u;
      writeRaw(next);
    },
    [],
  );

  const recordExam = useCallback((result: ExamResult) => {
    const next = readRaw();
    next.exams = [result, ...next.exams].slice(0, 50);
    writeRaw(next);
  }, []);

  const recordBoss = useCallback((unit: number, score: number) => {
    const next = readRaw();
    const u = next.units[unit] ?? emptyUnit();
    const prevBest = u.bossBest ?? 0;
    u.bossBest = Math.max(prevBest, score);
    if (score >= 4) u.bossPassed = true;
    next.units[unit] = u;
    writeRaw(next);
  }, []);

  const setExamDate = useCallback((iso: string | undefined) => {
    const next = readRaw();
    next.examDate = iso;
    writeRaw(next);
  }, []);

  const recordFlashcard = useCallback(
    (unit: number, cardId: string, knewIt: boolean) => {
      const next = readRaw();
      const u = next.units[unit] ?? emptyUnit();
      const fc = u.flashcards ?? {};
      const cur = fc[cardId];
      const now = Date.now();
      const stages: number[] = [1, 3, 7, 21]; // days
      let nextStage: 0 | 1 | 2 | 3;
      if (knewIt) {
        nextStage = (Math.min((cur?.stage ?? -1) + 1, 3) as 0 | 1 | 2 | 3);
      } else {
        nextStage = 0;
      }
      fc[cardId] = {
        stage: nextStage,
        dueAt: new Date(now + stages[nextStage] * D).toISOString(),
      };
      u.flashcards = fc;
      next.units[unit] = u;
      writeRaw(next);
    },
    [],
  );

  const recordWatched = useCallback((unit: number, watched: boolean) => {
    const next = readRaw();
    const u = next.units[unit] ?? emptyUnit();
    if (watched) u.watchedAt = new Date().toISOString();
    else delete u.watchedAt;
    next.units[unit] = u;
    writeRaw(next);
  }, []);

  const recordDaily = useCallback(
    (entry: {
      date: string;
      mcqId: string;
      letter: string;
      correct: boolean;
      confidence: number;
    }) => {
      const next = readRaw();
      const list = next.daily ?? [];
      const filtered = list.filter((e) => e.date !== entry.date);
      next.daily = [entry, ...filtered].slice(0, 365);
      writeRaw(next);
    },
    [],
  );

  const resetAll = useCallback(() => {
    writeRaw(emptyProgress());
  }, []);

  return {
    progress,
    hydrated,
    recordMcqAnswer,
    recordFrqGrade,
    recordExam,
    recordBoss,
    recordFlashcard,
    recordWatched,
    recordDaily,
    setExamDate,
    resetAll,
  };
}

export function unitMcqStats(
  progress: AppProgress,
  unit: number,
  mcqs: { id: string; correct: string }[],
) {
  const u = progress.units[unit];
  if (!u) return { answered: 0, correct: 0, total: mcqs.length };
  let answered = 0;
  let correct = 0;
  for (const m of mcqs) {
    const ans = u.mcqAnswers[m.id];
    if (ans) {
      answered++;
      if (ans === m.correct) correct++;
    }
  }
  return { answered, correct, total: mcqs.length };
}

export function unitFrqStats(
  progress: AppProgress,
  unit: number,
  frqs: { id: string }[],
) {
  const u = progress.units[unit];
  if (!u)
    return { graded: 0, got: 0, partial: 0, missed: 0, total: frqs.length };
  let got = 0;
  let partial = 0;
  let missed = 0;
  let graded = 0;
  for (const f of frqs) {
    const g = u.frqGrades[f.id];
    if (!g) continue;
    graded++;
    if (g === "got") got++;
    else if (g === "partial") partial++;
    else missed++;
  }
  return { graded, got, partial, missed, total: frqs.length };
}

export function dueMistakes(progress: AppProgress): MistakeEntry[] {
  const now = Date.now();
  return progress.mistakes.filter((m) => new Date(m.dueAt).getTime() <= now);
}

/** Return the local-date string YYYY-MM-DD for a given Date (default: now). */
export function localDateStr(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/** Daily streak: contiguous days ending today (or yesterday if today not done). */
export function dailyStreak(progress: AppProgress): {
  streak: number;
  todayEntry?: { mcqId: string; correct: boolean; letter: string };
} {
  const list = progress.daily ?? [];
  if (list.length === 0) return { streak: 0 };
  const today = localDateStr();
  const todayEntry = list.find((e) => e.date === today);
  let cursorDate = todayEntry ? today : yesterdayStr(today);
  let streak = 0;
  // build set for O(1) lookups
  const dates = new Set(list.map((e) => e.date));
  while (dates.has(cursorDate)) {
    streak++;
    cursorDate = yesterdayStr(cursorDate);
  }
  return {
    streak,
    todayEntry: todayEntry
      ? {
          mcqId: todayEntry.mcqId,
          correct: todayEntry.correct,
          letter: todayEntry.letter,
        }
      : undefined,
  };
}

function yesterdayStr(iso: string): string {
  const d = new Date(iso + "T12:00:00");
  d.setDate(d.getDate() - 1);
  return localDateStr(d);
}

/** Deterministic daily MCQ pick based on date string. */
export function pickDailyMcq<T extends { id: string }>(
  pool: T[],
  date: string,
): T {
  let h = 0;
  for (let i = 0; i < date.length; i++) h = (h * 31 + date.charCodeAt(i)) | 0;
  const idx = Math.abs(h) % pool.length;
  return pool[idx];
}

/** Flashcards from a given list that are due now. */
export function dueFlashcards<T extends { id: string; unit: number }>(
  progress: AppProgress,
  cards: T[],
): T[] {
  const now = Date.now();
  return cards.filter((c) => {
    const u = progress.units[c.unit];
    const state = u?.flashcards?.[c.id];
    if (!state) return true; // never seen → due
    return new Date(state.dueAt).getTime() <= now;
  });
}

/** Compute Brier-style calibration: lower = better.
 *  For each correct MCQ: brier += (conf/100 - 1)^2
 *  For each wrong MCQ:   brier += (conf/100 - 0)^2
 *  Score = average across all answered. */
export function calibrationStats(
  progress: AppProgress,
  allMcqs: { id: string; unit: number; correct: string }[],
) {
  let n = 0;
  let brier = 0;
  let confSumCorrect = 0;
  let confCountCorrect = 0;
  let confSumWrong = 0;
  let confCountWrong = 0;
  // accuracy by confidence bucket
  const buckets: { range: string; correct: number; total: number }[] = [
    { range: "0–20", correct: 0, total: 0 },
    { range: "20–40", correct: 0, total: 0 },
    { range: "40–60", correct: 0, total: 0 },
    { range: "60–80", correct: 0, total: 0 },
    { range: "80–100", correct: 0, total: 0 },
  ];
  for (const m of allMcqs) {
    const u = progress.units[m.unit];
    if (!u) continue;
    const ans = u.mcqAnswers[m.id];
    if (!ans) continue;
    const conf = u.mcqConfidence[m.id];
    if (conf === undefined) continue;
    const right = ans === m.correct;
    n++;
    const p = conf / 100;
    brier += (p - (right ? 1 : 0)) ** 2;
    if (right) {
      confSumCorrect += conf;
      confCountCorrect++;
    } else {
      confSumWrong += conf;
      confCountWrong++;
    }
    const idx = Math.min(4, Math.floor(conf / 20));
    buckets[idx].total++;
    if (right) buckets[idx].correct++;
  }
  return {
    n,
    brier: n > 0 ? brier / n : null,
    avgConfCorrect: confCountCorrect > 0 ? confSumCorrect / confCountCorrect : null,
    avgConfWrong: confCountWrong > 0 ? confSumWrong / confCountWrong : null,
    buckets,
  };
}
