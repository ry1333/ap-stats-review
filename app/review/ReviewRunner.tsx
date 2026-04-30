"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import unitsData from "@/data/units.json";
import { MCQS } from "@/data/questions";
import { cohortDistribution } from "@/lib/cohort";
import { dueMistakes, useProgress } from "@/lib/storage";
import type { Mcq, Unit } from "@/lib/types";

const units = unitsData as Unit[];

export default function ReviewRunner() {
  const { progress, hydrated, recordMcqAnswer } = useProgress();
  const due = useMemo(() => {
    if (!hydrated) return [];
    const queue = dueMistakes(progress);
    const out: Mcq[] = [];
    for (const m of queue) {
      const q = MCQS.find((x) => x.id === m.mcqId);
      if (q) out.push(q);
    }
    return out;
  }, [progress, hydrated]);

  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [confidence, setConfidence] = useState(50);
  const [revealed, setRevealed] = useState(false);
  const [shake, setShake] = useState(false);
  const [done, setDone] = useState(false);

  if (!hydrated) {
    return (
      <section className="max-w-[820px] mx-auto pt-16">
        <div className="eyebrow">LOADING…</div>
      </section>
    );
  }

  if (due.length === 0 && !done) {
    return (
      <section className="max-w-[820px] mx-auto pt-16">
        <div
          className="paper-card p-10 text-center"
          style={{ background: "var(--color-lime)" }}
        >
          <div className="font-display text-[14px] mb-4">REVIEW QUEUE</div>
          <div className="display-xl">INBOX ZERO</div>
          <p className="mt-4 max-w-[440px] mx-auto text-[14.5px] leading-[1.6]">
            No questions due right now. Wrong answers reappear at +1, +3, +7,
            and +14 days until you nail them twice in a row.
          </p>
          <div className="mt-6 flex gap-3 justify-center">
            <Link href="/mcq" className="btn-arcade btn-pink">
              ▶ MORE DRILLS
            </Link>
            <Link href="/" className="btn-arcade btn-paper">
              ← UNITS
            </Link>
          </div>
        </div>
      </section>
    );
  }

  if (idx >= due.length || done) {
    return (
      <section className="max-w-[820px] mx-auto pt-16">
        <div
          className="paper-card p-10 text-center"
          style={{ background: "var(--color-mustard)" }}
        >
          <div className="font-display text-[14px] mb-4">CLEARED</div>
          <div className="display-xl">QUEUE EMPTY</div>
          <p className="mt-4 max-w-[440px] mx-auto text-[14.5px] leading-[1.6]">
            Anything missed will resurface tomorrow.
          </p>
          <div className="mt-6 flex gap-3 justify-center">
            <Link href="/" className="btn-arcade btn-pink">
              ▶ KEEP GOING
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const q = due[idx];
  const unit = units.find((u) => u.id === q.unit)!;
  const accent = unit.color;
  const isCorrect = selected === q.correct;
  const cohort = revealed ? cohortDistribution(q) : null;

  function reveal() {
    if (!selected) return;
    const correct = selected === q.correct;
    recordMcqAnswer(q.unit, q.id, selected, confidence, correct);
    setRevealed(true);
    if (!correct) {
      setShake(true);
      setTimeout(() => setShake(false), 350);
    }
  }
  function next() {
    if (idx + 1 < due.length) {
      setIdx(idx + 1);
      setSelected(null);
      setConfidence(50);
      setRevealed(false);
    } else {
      setDone(true);
    }
  }

  return (
    <section className="max-w-[820px] mx-auto pt-10">
      <div className="flex items-center justify-between mb-5">
        <Link
          href="/"
          className="font-mono text-[11px] uppercase tracking-[0.14em] hover:underline"
        >
          ← HOME
        </Link>
        <div className="flex items-center gap-2">
          <span
            className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em]"
            style={{ color: "var(--color-tomato)" }}
          >
            ↺ SPACED REPETITION
          </span>
          <span className="lcd text-[14px]" style={{ padding: "0.4rem 0.7rem" }}>
            {String(idx + 1).padStart(2, "0")}/{String(due.length).padStart(2, "0")}
          </span>
        </div>
      </div>

      <div
        className={`paper-card p-6 md:p-8 relative ${shake ? "shake" : ""}`}
        style={{ background: "#fffaf0" }}
      >
        <div className="flex items-center gap-2 mb-4">
          <span
            className="font-display text-[11px] inline-flex items-center justify-center px-2 py-0.5 border-2"
            style={{
              background: accent,
              color: "#fffaf0",
              borderColor: "var(--color-ink)",
            }}
          >
            UNIT {unit.numeral}
          </span>
          <span
            className="font-mono text-[10px] uppercase tracking-[0.14em]"
            style={{ color: "var(--color-tomato)" }}
          >
            COMING BACK FOR THIS ONE
          </span>
        </div>

        <div className="text-[16px] leading-[1.6]">{q.prompt}</div>

        <div className="mt-5 space-y-2.5">
          {q.choices.map((c) => {
            const chosen = selected === c.letter;
            const isAnswer = revealed && c.letter === q.correct;
            const isWrong = revealed && chosen && !isCorrect;
            const cohortPct = cohort?.[c.letter];
            return (
              <button
                key={c.letter}
                onClick={() => !revealed && setSelected(c.letter)}
                disabled={revealed}
                className="w-full text-left flex items-stretch transition-transform relative overflow-hidden hover:translate-y-[-1px] active:translate-y-[1px] disabled:hover:translate-y-0"
                style={{
                  border: "2.5px solid var(--color-ink)",
                  background: "#fffaf0",
                  boxShadow: chosen || isAnswer || isWrong
                    ? `4px 4px 0 0 ${isAnswer ? "var(--color-lime)" : isWrong ? "var(--color-tomato)" : accent}`
                    : "3px 3px 0 0 var(--color-ink)",
                }}
              >
                {revealed && cohortPct !== undefined && (
                  <span
                    aria-hidden
                    className="absolute inset-y-0 left-0"
                    style={{
                      width: `${cohortPct}%`,
                      background: isAnswer
                        ? "rgba(184,217,48,0.55)"
                        : isWrong
                          ? "rgba(238,68,68,0.32)"
                          : "transparent",
                    }}
                  />
                )}
                <span
                  className="relative shrink-0 w-12 flex items-center justify-center font-display text-[18px] border-r-2 border-[color:var(--color-ink)]"
                  style={{
                    background: isAnswer
                      ? "var(--color-lime)"
                      : isWrong
                        ? "var(--color-tomato)"
                        : chosen
                          ? accent
                          : "var(--color-mustard)",
                    color:
                      isAnswer || isWrong || chosen
                        ? "#fffaf0"
                        : "var(--color-ink)",
                  }}
                >
                  {c.letter}
                </span>
                <span className="relative px-4 py-3 text-[14.5px] leading-[1.55] flex-1">
                  {c.text}
                </span>
              </button>
            );
          })}
        </div>

        {!revealed && selected && (
          <div className="mt-6 pt-5 border-t-2 border-dashed border-[color:var(--color-ink)]/40">
            <div className="flex justify-between mb-2">
              <span className="eyebrow">CONFIDENCE</span>
              <span className="font-mono text-[16px]" style={{ fontWeight: 700 }}>
                {confidence}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              step={5}
              value={confidence}
              onChange={(e) => setConfidence(parseInt(e.target.value, 10))}
              className="w-full"
              style={{ accentColor: accent }}
            />
          </div>
        )}

        {revealed && (
          <div className="mt-6 pt-5 border-t-2 border-dashed border-[color:var(--color-ink)]/40">
            <div className="flex items-center justify-between mb-2">
              <span
                className="font-display text-[16px]"
                style={{
                  color: isCorrect
                    ? "var(--color-teal)"
                    : "var(--color-tomato)",
                }}
              >
                {isCorrect
                  ? "★ NICE — leveling up the ladder"
                  : "✗ back to stage 0 — comes back tomorrow"}
              </span>
            </div>
            <p className="text-[14px] leading-[1.65] text-[color:var(--color-ink-soft)]">
              {q.explanation}
            </p>
          </div>
        )}

        <div className="mt-6 flex items-center justify-between gap-3">
          <Link href="/" className="btn-arcade btn-paper btn-sm">
            EXIT
          </Link>
          {!revealed ? (
            <button
              onClick={reveal}
              disabled={!selected}
              className="btn-arcade btn-tomato"
            >
              ▶ LOCK IN
            </button>
          ) : (
            <button onClick={next} className="btn-arcade btn-pink">
              {idx + 1 < due.length ? "NEXT →" : "FINISH"}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
