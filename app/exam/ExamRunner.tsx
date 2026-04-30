"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { FRQS, MCQS } from "@/data/questions";
import { useProgress } from "@/lib/storage";
import type { FrqGrade } from "@/lib/types";

type Phase = "intro" | "mcq" | "frq" | "review" | "done";

const TOTAL_SEC = 90 * 60;
const WARN_SEC = 10 * 60;

function fmt(s: number) {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}

export default function ExamRunner() {
  const mcqs = useMemo(() => MCQS, []);
  const frqs = useMemo(() => FRQS, []);
  const { recordExam } = useProgress();

  const [phase, setPhase] = useState<Phase>("intro");
  const [mcqIdx, setMcqIdx] = useState(0);
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, string>>({});
  const [frqDrafts, setFrqDrafts] = useState<Record<string, string>>({});
  const [frqGrades, setFrqGrades] = useState<Record<string, FrqGrade>>({});
  const [remaining, setRemaining] = useState(TOTAL_SEC);
  const [savedId, setSavedId] = useState<string | null>(null);
  const startedAt = useRef<number | null>(null);

  useEffect(() => {
    if (phase !== "mcq" && phase !== "frq") return;
    const id = setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          clearInterval(id);
          setPhase("review");
          return 0;
        }
        return r - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [phase]);

  function start() {
    startedAt.current = Date.now();
    setPhase("mcq");
  }
  function gotoFrq() {
    setPhase("frq");
  }
  function submit() {
    setPhase("review");
  }
  function saveAndFinish() {
    let correct = 0;
    for (const m of mcqs) if (mcqAnswers[m.id] === m.correct) correct++;
    const duration =
      startedAt.current != null
        ? Math.round((Date.now() - startedAt.current) / 1000)
        : TOTAL_SEC - remaining;
    const result = {
      takenAt: new Date().toISOString(),
      durationSec: duration,
      mcqCorrect: correct,
      mcqTotal: mcqs.length,
      frqGrades,
    };
    recordExam(result);
    setSavedId(result.takenAt);
    setPhase("done");
  }

  if (phase === "intro") {
    return (
      <Intro
        mcqCount={mcqs.length}
        frqCount={frqs.length}
        totalMin={Math.round(TOTAL_SEC / 60)}
        onStart={start}
      />
    );
  }
  if (phase === "done") return <DoneScreen savedId={savedId} />;

  return (
    <section className="max-w-[860px] mx-auto pt-6">
      <div
        className="sticky top-2 z-20 paper-card mb-5 px-4 py-3 flex items-center justify-between"
        style={{ background: "#fffaf0" }}
      >
        <div className="font-display text-[14px] tracking-wide">
          {phase === "mcq"
            ? "▶ MCQ SECTION"
            : phase === "frq"
              ? "✎ FRQ SECTION"
              : "★ REVIEW"}
        </div>
        <span
          className="lcd text-[18px]"
          style={{
            padding: "0.4rem 0.7rem",
            color: remaining < WARN_SEC ? "#ff5555" : "#ffe066",
            textShadow:
              remaining < WARN_SEC
                ? "0 0 12px rgba(255,85,85,0.7)"
                : "0 0 10px rgba(255,224,102,0.55)",
          }}
        >
          {fmt(remaining)}
        </span>
      </div>

      {phase === "mcq" && (
        <McqSection
          mcqs={mcqs}
          idx={mcqIdx}
          setIdx={setMcqIdx}
          answers={mcqAnswers}
          setAnswers={setMcqAnswers}
          onContinueToFrq={gotoFrq}
        />
      )}
      {phase === "frq" && (
        <FrqSection
          frqs={frqs}
          drafts={frqDrafts}
          setDrafts={setFrqDrafts}
          onSubmit={submit}
        />
      )}
      {phase === "review" && (
        <ReviewSection
          mcqs={mcqs}
          frqs={frqs}
          mcqAnswers={mcqAnswers}
          frqDrafts={frqDrafts}
          frqGrades={frqGrades}
          setFrqGrades={setFrqGrades}
          onFinish={saveAndFinish}
        />
      )}
    </section>
  );
}

function Intro({
  mcqCount,
  frqCount,
  totalMin,
  onStart,
}: {
  mcqCount: number;
  frqCount: number;
  totalMin: number;
  onStart: () => void;
}) {
  return (
    <section className="max-w-[820px] mx-auto pt-12">
      <div
        className="paper-card p-8 md:p-12 relative overflow-hidden"
        style={{ background: "var(--color-tomato)", color: "#fffaf0" }}
      >
        <div
          aria-hidden
          className="absolute -right-12 -top-12 w-56 h-56 opacity-20"
          style={{
            background:
              "repeating-linear-gradient(45deg, #fffaf0 0 14px, transparent 14px 28px)",
          }}
        />
        <div className="relative">
          <div className="eyebrow mb-3" style={{ color: "#fffaf0", opacity: 0.85 }}>
            ⚠ FINAL STAGE · TIMED
          </div>
          <h1 className="display-mega" style={{ lineHeight: 0.88 }}>
            FULL EXAM
          </h1>
          <div
            className="mt-4 font-serif italic text-[22px]"
            style={{ opacity: 0.92 }}
          >
            {mcqCount} MCQ + {frqCount} FRQ · {totalMin} minutes
          </div>
          <p className="mt-5 max-w-[520px] text-[15px] leading-[1.55]" style={{ opacity: 0.92 }}>
            One running clock. The timer turns warm under ten minutes. Submit
            any time — your run lands on the report page.
          </p>
        </div>
      </div>

      <div
        className="mt-5 paper-card p-6"
        style={{ background: "var(--color-mustard)" }}
      >
        <div className="font-display text-[14px] mb-3 tracking-wide">
          BEFORE YOU INSERT COIN
        </div>
        <ul className="space-y-2 text-[14px] leading-[1.6] font-mono">
          <li>✏ Have scratch paper, calculator (or use ⌘K), formula sheet.</li>
          <li>✏ Write FRQs in full sentences with reasoning shown.</li>
          <li>✏ Self-grade FRQs honestly using the rubrics on review.</li>
        </ul>
      </div>

      <div className="mt-6 flex gap-3">
        <button onClick={onStart} className="btn-arcade btn-tomato">
          ▶ INSERT COIN
        </button>
        <Link href="/" className="btn-arcade btn-paper">
          CANCEL
        </Link>
      </div>
    </section>
  );
}

function McqSection({
  mcqs,
  idx,
  setIdx,
  answers,
  setAnswers,
  onContinueToFrq,
}: {
  mcqs: typeof MCQS;
  idx: number;
  setIdx: (n: number) => void;
  answers: Record<string, string>;
  setAnswers: React.Dispatch<React.SetStateAction<Record<string, string>>>;
  onContinueToFrq: () => void;
}) {
  const q = mcqs[idx];
  const last = idx === mcqs.length - 1;
  return (
    <div>
      <div className="paper-card p-6 md:p-8" style={{ background: "#fffaf0" }}>
        <div className="flex items-center gap-2 mb-3">
          <span
            className="font-display text-[12px] inline-flex items-center justify-center px-2 py-0.5 border-2 border-[color:var(--color-ink)]"
            style={{ background: "var(--color-cobalt)", color: "#fffaf0" }}
          >
            Q {String(idx + 1).padStart(2, "0")} / {mcqs.length}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[color:var(--color-ink-soft)]">
            UNIT {q.unit}
          </span>
        </div>
        <div className="text-[16px] leading-[1.6]">{q.prompt}</div>
        <div className="mt-5 space-y-2.5">
          {q.choices.map((c) => {
            const chosen = answers[q.id] === c.letter;
            return (
              <button
                key={c.letter}
                onClick={() =>
                  setAnswers((a) => ({ ...a, [q.id]: c.letter }))
                }
                className="w-full text-left flex items-stretch transition-transform hover:translate-y-[-1px] active:translate-y-[1px]"
                style={{
                  border: "2.5px solid var(--color-ink)",
                  background: "#fffaf0",
                  boxShadow: chosen
                    ? "4px 4px 0 0 var(--color-cobalt)"
                    : "3px 3px 0 0 var(--color-ink)",
                }}
              >
                <span
                  className="shrink-0 w-12 flex items-center justify-center font-display text-[18px] border-r-2 border-[color:var(--color-ink)]"
                  style={{
                    background: chosen ? "var(--color-cobalt)" : "var(--color-mustard)",
                    color: chosen ? "#fffaf0" : "var(--color-ink)",
                  }}
                >
                  {c.letter}
                </span>
                <span className="px-4 py-3 text-[14.5px] leading-[1.55] flex-1">
                  {c.text}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <button
          onClick={() => setIdx(Math.max(0, idx - 1))}
          disabled={idx === 0}
          className="btn-arcade btn-paper btn-sm"
        >
          ← PREV
        </button>
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[color:var(--color-ink-soft)]">
          {Object.keys(answers).length} / {mcqs.length} answered
        </span>
        {last ? (
          <button onClick={onContinueToFrq} className="btn-arcade btn-pink">
            FRQ SECTION →
          </button>
        ) : (
          <button onClick={() => setIdx(idx + 1)} className="btn-arcade btn-cobalt">
            NEXT →
          </button>
        )}
      </div>
    </div>
  );
}

function FrqSection({
  frqs,
  drafts,
  setDrafts,
  onSubmit,
}: {
  frqs: typeof FRQS;
  drafts: Record<string, string>;
  setDrafts: React.Dispatch<React.SetStateAction<Record<string, string>>>;
  onSubmit: () => void;
}) {
  return (
    <div className="space-y-5">
      {frqs.map((f, i) => (
        <div
          key={f.id}
          className="paper-card p-6 md:p-8"
          style={{ background: "#fffaf0" }}
        >
          <div className="flex items-center gap-2 mb-3">
            <span
              className="font-display text-[12px] inline-flex items-center justify-center px-2 py-0.5 border-2 border-[color:var(--color-ink)]"
              style={{ background: "var(--color-pink)", color: "#fffaf0" }}
            >
              FRQ {String(i + 1).padStart(2, "0")} / {frqs.length}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[color:var(--color-ink-soft)]">
              UNIT {f.unit}
            </span>
          </div>
          <pre
            className="whitespace-pre-wrap text-[15px] leading-[1.7] font-serif"
            style={{ fontFamily: "var(--font-serif), Georgia, serif" }}
          >
            {f.prompt}
          </pre>
          <textarea
            className="notebook mt-4 w-full font-serif text-[15px]"
            style={{ fontFamily: "var(--font-serif), Georgia, serif" }}
            placeholder="Write your full response."
            value={drafts[f.id] ?? ""}
            onChange={(e) =>
              setDrafts((d) => ({ ...d, [f.id]: e.target.value }))
            }
          />
        </div>
      ))}
      <div className="flex justify-end">
        <button onClick={onSubmit} className="btn-arcade btn-tomato">
          ▶ SUBMIT EXAM
        </button>
      </div>
    </div>
  );
}

function ReviewSection({
  mcqs,
  frqs,
  mcqAnswers,
  frqDrafts,
  frqGrades,
  setFrqGrades,
  onFinish,
}: {
  mcqs: typeof MCQS;
  frqs: typeof FRQS;
  mcqAnswers: Record<string, string>;
  frqDrafts: Record<string, string>;
  frqGrades: Record<string, FrqGrade>;
  setFrqGrades: React.Dispatch<
    React.SetStateAction<Record<string, FrqGrade>>
  >;
  onFinish: () => void;
}) {
  const correct = mcqs.filter((m) => mcqAnswers[m.id] === m.correct).length;
  const allGraded = frqs.every((f) => frqGrades[f.id]);

  return (
    <div className="space-y-6">
      <div
        className="paper-card p-8 relative overflow-hidden"
        style={{ background: "var(--color-cobalt)", color: "#fffaf0" }}
      >
        <div className="eyebrow mb-2" style={{ color: "#ffe066", opacity: 0.9 }}>
          MCQ RESULT
        </div>
        <div className="display-mega" style={{ lineHeight: 0.88 }}>
          {correct}
          <span style={{ color: "#ffe06699" }}> / {mcqs.length}</span>
        </div>
        <div className="mt-3 font-mono text-[14px]" style={{ opacity: 0.92 }}>
          {Math.round((correct / mcqs.length) * 100)}% correct
        </div>
      </div>

      <div>
        <div className="font-display text-[18px] tracking-wide mb-1">
          ✎ SELF-GRADE YOUR FRQs
        </div>
        <p className="text-[13px] text-[color:var(--color-ink-soft)] mb-4">
          Compare your draft to each rubric. All FRQs need a grade before you
          can save.
        </p>
        <div className="space-y-4">
          {frqs.map((f, i) => (
            <div
              key={f.id}
              className="paper-card p-6"
              style={{ background: "#fffaf0" }}
            >
              <div className="font-display text-[12px] tracking-wide mb-2">
                FRQ {i + 1} · UNIT {f.unit}
              </div>
              <pre
                className="whitespace-pre-wrap text-[14px] leading-[1.6] font-serif text-[color:var(--color-ink-soft)] mb-3"
                style={{ fontFamily: "var(--font-serif), Georgia, serif" }}
              >
                {f.prompt}
              </pre>
              <details className="mb-4">
                <summary className="eyebrow cursor-pointer hover:text-[color:var(--color-ink)] transition-colors">
                  ▸ SHOW YOUR DRAFT
                </summary>
                <pre
                  className="mt-2 whitespace-pre-wrap text-[13px] leading-[1.6] p-3"
                  style={{
                    fontFamily: "var(--font-serif), Georgia, serif",
                    background: "var(--color-paper-shadow)",
                    border: "2px dashed var(--color-ink)",
                  }}
                >
                  {frqDrafts[f.id] || "(no response written)"}
                </pre>
              </details>
              <div className="eyebrow mb-2">RUBRIC</div>
              <ul className="space-y-2 mb-5">
                {f.rubric.map((r, j) => (
                  <li key={j} className="flex gap-2.5 text-[13px] leading-[1.55]">
                    <span className="font-mono text-[10px] mt-1 text-[color:var(--color-ink-mute)]">
                      {String(j + 1).padStart(2, "0")}
                    </span>
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2">
                {(["got", "partial", "missed"] as const).map((g) => {
                  const active = frqGrades[f.id] === g;
                  const color =
                    g === "got"
                      ? "var(--color-teal)"
                      : g === "partial"
                        ? "var(--color-cobalt)"
                        : "var(--color-tomato)";
                  return (
                    <button
                      key={g}
                      onClick={() =>
                        setFrqGrades((s) => ({ ...s, [f.id]: g }))
                      }
                      className="btn-arcade btn-sm"
                      style={{
                        background: active ? color : "#fffaf0",
                        color: active ? "#fffaf0" : "var(--color-ink)",
                      }}
                    >
                      {g === "got" ? "✓ GOT IT" : g === "partial" ? "◐ PARTIAL" : "✗ MISSED"}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end">
        <button
          onClick={onFinish}
          disabled={!allGraded}
          className="btn-arcade btn-pink"
        >
          ▶ SAVE & VIEW REPORT
        </button>
      </div>
    </div>
  );
}

function DoneScreen({ savedId }: { savedId: string | null }) {
  return (
    <section className="max-w-[820px] mx-auto pt-16">
      <div
        className="paper-card p-10 text-center relative overflow-hidden"
        style={{ background: "var(--color-lime)" }}
      >
        <div className="eyebrow mb-3">EXAM SAVED</div>
        <div className="display-mega" style={{ lineHeight: 0.88 }}>
          BANKED.
        </div>
        <p className="mt-4 max-w-[420px] mx-auto text-[14px] leading-[1.6]">
          Full result lives on the report page — MCQ score, per-unit accuracy,
          FRQ self-grades.
        </p>
        {savedId && (
          <div className="font-mono text-[11px] uppercase tracking-[0.16em] mt-3 text-[color:var(--color-ink-soft)]">
            saved {new Date(savedId).toLocaleString()}
          </div>
        )}
        <div className="mt-6 flex gap-3 justify-center">
          <Link href="/results" className="btn-arcade btn-tomato">
            ▶ OPEN REPORT
          </Link>
          <Link href="/" className="btn-arcade btn-paper">
            ← UNITS
          </Link>
        </div>
      </div>
    </section>
  );
}
