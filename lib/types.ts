export type ResourceKind = "khan" | "apdaily" | "youtube" | "article";

export interface Resource {
  kind: ResourceKind;
  title: string;
  channel: string;
  url: string;
}

export interface Unit {
  id: number;
  numeral: string;
  title: string;
  tagline: string;
  topics: string[];
  weight: string;
  difficulty: number;
  color: string;
  bossName: string;
  resources: Resource[];
}

export type FrqGrade = "got" | "partial" | "missed";

export interface UnitProgress {
  /** chosen letter, keyed by mcq id */
  mcqAnswers: Record<string, string>;
  /** confidence 0–100 at time of answer */
  mcqConfidence: Record<string, number>;
  /** times each mcq has been answered */
  mcqAttempts: Record<string, number>;
  /** self-grade per frq id */
  frqGrades: Record<string, FrqGrade>;
  /** boss-round best score, 0–5 */
  bossBest?: number;
  /** boss-round passed (≥4/5) */
  bossPassed?: boolean;
  /** flashcard spaced-repetition state, keyed by card id */
  flashcards?: Record<string, { stage: 0 | 1 | 2 | 3; dueAt: string }>;
  /** ISO date — when user marked the watch step done */
  watchedAt?: string;
}

export type FlashcardKind = "term" | "formula" | "conditions" | "interpret" | "trap";

export interface Flashcard {
  id: string;
  unit: number;
  kind: FlashcardKind;
  front: string;
  back: string;
}

export interface DailyEntry {
  /** YYYY-MM-DD */
  date: string;
  mcqId: string;
  letter: string;
  correct: boolean;
  confidence: number;
}

export interface ExamResult {
  takenAt: string;
  durationSec: number;
  mcqCorrect: number;
  mcqTotal: number;
  frqGrades: Record<string, FrqGrade>;
}

/** Spaced-repetition entry for a wrong MCQ */
export interface MistakeEntry {
  mcqId: string;
  unit: number;
  /** 0 = newly added, increments on each successful re-review */
  stage: 0 | 1 | 2 | 3;
  /** ISO date — when this card next becomes due */
  dueAt: string;
  /** ISO date — when first added */
  addedAt: string;
}

export interface AppProgress {
  units: Record<number, UnitProgress>;
  exams: ExamResult[];
  mistakes: MistakeEntry[];
  /** ISO date string (YYYY-MM-DD) for the user's exam day */
  examDate?: string;
  /** Daily-question history, newest first */
  daily?: DailyEntry[];
}

export interface Mcq {
  id: string;
  unit: number;
  prompt: string;
  choices: { letter: string; text: string }[];
  correct: string;
  explanation: string;
}

export interface Frq {
  id: string;
  unit: number;
  prompt: string;
  rubric: string[];
}
