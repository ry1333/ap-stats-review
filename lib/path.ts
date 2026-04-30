import type {
  AppProgress,
  Flashcard,
  Frq,
  Mcq,
  Unit,
} from "./types";

export type StepId = "watch" | "study" | "drill" | "frq" | "boss";
export type StepStatus = "todo" | "doing" | "done";

export interface PathStep {
  id: StepId;
  label: string;
  blurb: string;
  href: string;
  status: StepStatus;
  /** light count text shown in the row, e.g. "3 of 9 seen" */
  count: string;
  /** how mature this step is (0..1) — used for the per-unit progress bar */
  pct: number;
}

export type Mastery = "none" | "bronze" | "silver" | "gold";

export interface UnitPath {
  steps: PathStep[];
  mastery: Mastery;
  pct: number; // 0..1 across all steps
  next: PathStep | null;
}

const COMPLETION_THRESHOLD = 0.8;

export function computePath(
  progress: AppProgress,
  unit: Unit,
  mcqs: Mcq[],
  frqs: Frq[],
  cards: Flashcard[],
): UnitPath {
  const u = progress.units[unit.id];

  // ── WATCH
  const watched = !!u?.watchedAt;
  const watchPct = watched ? 1 : 0;

  // ── STUDY (flashcards)
  const seen = cards.filter((c) => u?.flashcards?.[c.id]).length;
  const mastered = cards.filter(
    (c) => (u?.flashcards?.[c.id]?.stage ?? -1) >= 2,
  ).length;
  const studyPct = cards.length > 0 ? seen / cards.length : 0;
  const studyDone = cards.length > 0 && studyPct >= COMPLETION_THRESHOLD;
  const studyStarted = seen > 0;

  // ── DRILL (MCQ)
  const answered = mcqs.filter((m) => u?.mcqAnswers?.[m.id]).length;
  const correct = mcqs.filter(
    (m) => u?.mcqAnswers?.[m.id] === m.correct,
  ).length;
  const drillPct = mcqs.length > 0 ? answered / mcqs.length : 0;
  const drillDone = mcqs.length > 0 && drillPct >= COMPLETION_THRESHOLD;
  const drillStarted = answered > 0;

  // ── FRQ
  const graded = frqs.filter((f) => u?.frqGrades?.[f.id]).length;
  const frqPct = frqs.length > 0 ? graded / frqs.length : 0;
  const frqDone = frqs.length > 0 && graded === frqs.length;
  const frqStarted = graded > 0;

  // ── BOSS
  const bossDone = u?.bossPassed === true;
  const bossStarted = (u?.bossBest ?? 0) > 0 && !bossDone;
  const bossPct = bossDone ? 1 : (u?.bossBest ?? 0) / 5;

  const status = (
    done: boolean,
    started: boolean,
  ): StepStatus => (done ? "done" : started ? "doing" : "todo");

  const steps: PathStep[] = [
    {
      id: "watch",
      label: "WATCH",
      blurb: "Warm up with a short video.",
      href: `/unit/${unit.id}#watch`,
      status: watched ? "done" : "todo",
      count: watched ? "marked watched" : "Khan + AP Daily",
      pct: watchPct,
    },
    {
      id: "study",
      label: "STUDY",
      blurb: "Flashcards: terms, formulas, traps.",
      href: `/study/${unit.id}`,
      status: status(studyDone, studyStarted),
      count:
        cards.length === 0
          ? "no cards yet"
          : `${mastered} mastered · ${seen}/${cards.length} seen`,
      pct: studyPct,
    },
    {
      id: "drill",
      label: "DRILL",
      blurb: "Confidence-weighted MCQ practice.",
      href: `/mcq?unit=${unit.id}`,
      status: status(drillDone, drillStarted),
      count:
        mcqs.length === 0
          ? "no questions yet"
          : `${correct}/${answered} right · ${mcqs.length - answered} unseen`,
      pct: drillPct,
    },
    {
      id: "frq",
      label: "FRQ",
      blurb: "Cold attempt → reveal rubric → self-grade.",
      href: `/frq/${unit.id}`,
      status: status(frqDone, frqStarted),
      count:
        frqs.length === 0
          ? "no prompts yet"
          : `${graded}/${frqs.length} graded`,
      pct: frqPct,
    },
    {
      id: "boss",
      label: "BOSS",
      blurb: unit.bossName + ". No retries.",
      href: `/boss/${unit.id}`,
      status: status(bossDone, bossStarted),
      count: bossDone
        ? "★ defeated"
        : (u?.bossBest ?? 0) > 0
          ? `best ${u?.bossBest}/5`
          : "5 questions, no retries",
      pct: bossPct,
    },
  ];

  const doneCount = steps.filter((s) => s.status === "done").length;
  const pct = doneCount / steps.length;

  let mastery: Mastery = "none";
  const studyMastered = cards.length > 0 && mastered / cards.length >= 0.8;
  if (bossDone && studyMastered && drillDone && frqDone) mastery = "gold";
  else if (bossDone) mastery = "silver";
  else if (doneCount >= 2) mastery = "bronze";

  const next =
    steps.find((s) => s.status === "doing") ??
    steps.find((s) => s.status === "todo") ??
    null;

  return { steps, mastery, pct, next };
}

export interface ContinueSuggestion {
  unit: Unit;
  step: PathStep;
  reason: "next-step" | "fresh-start" | "exam-ready";
}

export function suggestContinue(
  progress: AppProgress,
  units: Unit[],
  mcqsByUnit: (id: number) => Mcq[],
  frqsByUnit: (id: number) => Frq[],
  cardsByUnit: (id: number) => Flashcard[],
): ContinueSuggestion {
  // Hot-pick: most recent activity wins. Fallback to first not-mastered.
  const paths = units.map((u) => ({
    unit: u,
    path: computePath(
      progress,
      u,
      mcqsByUnit(u.id),
      frqsByUnit(u.id),
      cardsByUnit(u.id),
    ),
  }));

  // 1) Any unit with a "doing" step → that's the user's current focus
  for (const { unit, path } of paths) {
    const doing = path.steps.find((s) => s.status === "doing");
    if (doing) return { unit, step: doing, reason: "next-step" };
  }

  // 2) First unit not fully done
  for (const { unit, path } of paths) {
    if (path.next) return { unit, step: path.next, reason: "next-step" };
  }

  // 3) All gold → suggest exam (use unit 1 boss as href? no — caller should branch on reason)
  return {
    unit: units[0],
    step: paths[0].path.steps[0],
    reason: "exam-ready",
  };
}
