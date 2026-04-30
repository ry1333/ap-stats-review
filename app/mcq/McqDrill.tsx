"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import unitsData from "@/data/units.json";
import { MCQS, mcqsForUnit } from "@/data/questions";
import { useProgress } from "@/lib/storage";
import { cohortDistribution } from "@/lib/cohort";
import type { Mcq, Unit } from "@/lib/types";

const units = unitsData as Unit[];

export default function McqDrill() {
  const router = useRouter();
  const sp = useSearchParams();
  const unitParam = sp.get("unit");
  const startParam = parseInt(sp.get("start") ?? "0", 10);

  const unitId = unitParam ? parseInt(unitParam, 10) : null;
  const pool = useMemo<Mcq[]>(
    () => (unitId ? mcqsForUnit(unitId) : MCQS),
    [unitId],
  );

  const [idx, setIdx] = useState(0);
  useEffect(() => {
    if (!Number.isNaN(startParam)) {
      setIdx(Math.max(0, Math.min(startParam, pool.length - 1)));
    }
  }, [startParam, pool.length]);

  const [selected, setSelected] = useState<string | null>(null);
  const [confidence, setConfidence] = useState<number>(50);
  const [revealed, setRevealed] = useState(false);
  const [shake, setShake] = useState(false);
  const [sessionScore, setSessionScore] = useState({ pts: 0, attempted: 0 });
  const { recordMcqAnswer } = useProgress();

  if (!unitId) return <UnitPicker />;
  if (pool.length === 0) {
    return (
      <section className="max-w-[820px] mx-auto pt-16">
        <div className="paper-card p-8" style={{ background: "#fffaf0" }}>
          <div className="eyebrow mb-2">EMPTY POOL</div>
          <p className="text-[15px]">No questions seeded for this unit.</p>
          <Link href="/" className="btn-arcade btn-paper mt-5">
            ← BACK
          </Link>
        </div>
      </section>
    );
  }

  const q = pool[idx];
  const unit = units.find((u) => u.id === q.unit)!;
  const accent = unit.color;
  const isCorrect = selected === q.correct;
  const cohort = revealed ? cohortDistribution(q) : null;
  const questionPts = isCorrect
    ? Math.round(confidence / 10)
    : -Math.round(confidence / 10);

  function choose(letter: string) {
    if (revealed) return;
    setSelected(letter);
  }
  function reveal() {
    if (!selected) return;
    const correct = selected === q.correct;
    recordMcqAnswer(q.unit, q.id, selected, confidence, correct);
    setSessionScore((s) => ({
      pts: s.pts + (correct ? confidence : -confidence) / 10,
      attempted: s.attempted + 1,
    }));
    setRevealed(true);
    if (!correct) {
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  }
  function next() {
    if (idx + 1 < pool.length) {
      setIdx(idx + 1);
      setSelected(null);
      setRevealed(false);
      setConfidence(50);
    } else {
      router.push(`/unit/${q.unit}`);
    }
  }

  return (
    <section className="max-w-[820px] mx-auto pt-10 md:pt-12">
      {/* Status bar */}
      <div className="flex items-center justify-between mb-5 gap-3 flex-wrap">
        <Link
          href={`/unit/${q.unit}`}
          className="font-mono text-[11px] uppercase tracking-[0.14em] hover:underline inline-flex items-center gap-2"
        >
          ← UNIT {unit.numeral}
        </Link>
        <div className="flex items-center gap-3">
          <span className="lcd text-[14px]" style={{ padding: "0.4rem 0.7rem" }}>
            <span className="opacity-60 mr-2 text-[10px]">Q</span>
            {String(idx + 1).padStart(2, "0")}/{String(pool.length).padStart(2, "0")}
          </span>
          <span
            className="lcd text-[14px]"
            style={{
              padding: "0.4rem 0.7rem",
              color: sessionScore.pts >= 0 ? "#7cffaf" : "#ff7373",
              textShadow: `0 0 10px ${sessionScore.pts >= 0 ? "#7cffaf66" : "#ff737366"}`,
            }}
          >
            <span className="opacity-60 mr-2 text-[10px]">SCORE</span>
            {sessionScore.pts >= 0 ? "+" : "−"}
            {String(Math.abs(Math.round(sessionScore.pts))).padStart(3, "0")}
          </span>
        </div>
      </div>

      <div
        className={`paper-card p-6 md:p-8 relative ${shake ? "shake" : ""}`}
        style={{ background: "#fffaf0" }}
      >
        <div className="tape tape-tl" />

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
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[color:var(--color-ink-soft)]">
            {unit.title}
          </span>
        </div>

        <div
          className="text-[16.5px] leading-[1.6]"
          style={{ letterSpacing: "-0.005em" }}
        >
          {q.prompt}
        </div>

        {/* Choices */}
        <div className="mt-6 space-y-2.5">
          {q.choices.map((c) => {
            const chosen = selected === c.letter;
            const isAnswer = revealed && c.letter === q.correct;
            const isWrong = revealed && chosen && !isCorrect;
            const cohortPct = cohort?.[c.letter];
            const bgFill = isAnswer
              ? "rgba(184, 217, 48, 0.55)"
              : isWrong
                ? "rgba(238, 68, 68, 0.32)"
                : chosen
                  ? "rgba(255, 182, 39, 0.45)"
                  : "transparent";
            return (
              <button
                key={c.letter}
                onClick={() => choose(c.letter)}
                disabled={revealed}
                className="w-full text-left flex items-stretch gap-0 transition-transform relative overflow-hidden hover:translate-y-[-1px] active:translate-y-[1px] disabled:cursor-default disabled:hover:translate-y-0"
                style={{
                  border: "2.5px solid var(--color-ink)",
                  background: "#fffaf0",
                  boxShadow: chosen || isAnswer || isWrong
                    ? `4px 4px 0 0 ${isAnswer ? "var(--color-lime)" : isWrong ? "var(--color-tomato)" : accent}`
                    : "3px 3px 0 0 var(--color-ink)",
                }}
              >
                {/* cohort fill */}
                {revealed && cohortPct !== undefined && (
                  <span
                    aria-hidden
                    className="absolute inset-y-0 left-0"
                    style={{ width: `${cohortPct}%`, background: bgFill }}
                  />
                )}
                {/* letter slot */}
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
                    color: isAnswer || isWrong || chosen ? "#fffaf0" : "var(--color-ink)",
                  }}
                >
                  {c.letter}
                </span>
                <span className="relative px-4 py-3 text-[14.5px] leading-[1.55] flex-1">
                  {c.text}
                </span>
                {revealed && cohortPct !== undefined && (
                  <span className="relative pr-3 self-center font-mono text-[11px] text-[color:var(--color-ink-soft)] shrink-0">
                    {cohortPct}%
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Power bar */}
        {!revealed && selected && (
          <div className="mt-6 pt-5 border-t-2 border-dashed border-[color:var(--color-ink)]/40 drift-up">
            <div className="flex items-center justify-between mb-2">
              <span className="eyebrow">POWER</span>
              <span
                className="font-mono text-[18px]"
                style={{
                  color:
                    confidence >= 80
                      ? "var(--color-tomato)"
                      : confidence >= 50
                        ? "var(--color-cobalt)"
                        : "var(--color-ink-soft)",
                  fontWeight: 700,
                }}
              >
                {confidence}%
              </span>
            </div>
            <PowerBar value={confidence} onChange={setConfidence} />
            <div className="mt-2 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.14em] text-[color:var(--color-ink-mute)]">
              <span>guess</span>
              <span>50/50</span>
              <span>locked in</span>
            </div>
            <div className="mt-3 text-[12.5px] font-mono text-[color:var(--color-ink-soft)]">
              right = +{Math.round(confidence / 10)} pts · wrong = −
              {Math.round(confidence / 10)} pts
            </div>
          </div>
        )}

        {/* Reveal */}
        {revealed && (
          <div className="mt-6 pt-5 border-t-2 border-dashed border-[color:var(--color-ink)]/40 drift-up relative">
            <div className="flex items-center justify-between mb-3">
              <span
                className="font-display text-[18px]"
                style={{
                  color: isCorrect
                    ? "var(--color-teal)"
                    : "var(--color-tomato)",
                }}
              >
                {isCorrect ? "★ CORRECT" : `✗ ANSWER WAS ${q.correct}`}
              </span>
              <span
                className="lcd text-[15px]"
                style={{
                  padding: "0.35rem 0.6rem",
                  color: isCorrect ? "#7cffaf" : "#ff7373",
                }}
              >
                {isCorrect ? "+" : "−"}
                {String(Math.abs(questionPts)).padStart(2, "0")}
              </span>
            </div>
            <p className="text-[14px] leading-[1.65] text-[color:var(--color-ink-soft)]">
              {q.explanation}
            </p>
            <CalibrationNote correct={isCorrect} confidence={confidence} />
            {!isCorrect && (
              <span
                className="stamp absolute -top-2 right-2 pop-in"
                style={{ color: "var(--color-tomato)" }}
              >
                ↺ REVIEW QUEUE +1
              </span>
            )}
            {isCorrect && confidence >= 80 && (
              <span
                className="stamp absolute -top-2 right-2 pop-in"
                style={{ color: "var(--color-teal)" }}
              >
                ★ CALIBRATED
              </span>
            )}
          </div>
        )}

        <div className="mt-7 flex items-center justify-between gap-3">
          <Link href={`/unit/${q.unit}`} className="btn-arcade btn-paper btn-sm">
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
              {idx + 1 < pool.length ? "NEXT →" : "FINISH"}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

function PowerBar({
  value,
  onChange,
}: {
  value: number;
  onChange: (n: number) => void;
}) {
  const segs = 20;
  const filled = Math.round((value / 100) * segs);
  return (
    <div className="relative">
      <div
        className="flex gap-1 p-2 border-2 border-[color:var(--color-ink)]"
        style={{ background: "#fffaf0" }}
      >
        {Array.from({ length: segs }).map((_, i) => {
          const pct = (i / (segs - 1)) * 100;
          const color =
            pct < 33
              ? "var(--color-lime)"
              : pct < 66
                ? "var(--color-mustard)"
                : "var(--color-tomato)";
          return (
            <span
              key={i}
              className="flex-1 h-5 transition-colors"
              style={{
                background:
                  i < filled ? color : "rgba(27,24,21,0.07)",
                border: "1px solid var(--color-ink)",
              }}
            />
          );
        })}
      </div>
      <input
        type="range"
        min={0}
        max={100}
        step={5}
        value={value}
        onChange={(e) => onChange(parseInt(e.target.value, 10))}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        aria-label="Confidence"
      />
    </div>
  );
}

function CalibrationNote({
  correct,
  confidence,
}: {
  correct: boolean;
  confidence: number;
}) {
  let label = "";
  let tone = "var(--color-ink-soft)";
  if (correct && confidence >= 80) {
    label = "Right & confident — well-calibrated.";
    tone = "var(--color-teal)";
  } else if (correct && confidence < 40) {
    label = "Right but unsure — trust yourself more.";
    tone = "var(--color-mustard)";
  } else if (correct) {
    label = "Right.";
    tone = "var(--color-cobalt)";
  } else if (!correct && confidence >= 70) {
    label = "Wrong & confident — slow down here.";
    tone = "var(--color-tomato)";
  } else if (!correct && confidence < 30) {
    label = "Wrong but unsure — well-calibrated, you knew.";
    tone = "var(--color-ink-soft)";
  } else {
    label = "Wrong — review the explanation.";
    tone = "var(--color-ink-soft)";
  }
  return (
    <div
      className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em]"
      style={{ color: tone }}
    >
      {label}
    </div>
  );
}

function UnitPicker() {
  return (
    <section className="max-w-[1100px] mx-auto pt-12">
      <div className="eyebrow mb-2">DRILL MODE</div>
      <h1 className="display-xl">Pick a level.</h1>
      <p className="mt-3 text-[15px] max-w-[560px] text-[color:var(--color-ink-soft)] leading-[1.55]">
        Set your power level on every question. Right + locked-in scores big.
      </p>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {units.map((u, i) => {
          const count = mcqsForUnit(u.id).length;
          const rot = (i % 2 === 0 ? -0.8 : 0.6).toFixed(1);
          return (
            <Link
              key={u.id}
              href={`/mcq?unit=${u.id}`}
              className="paper-card p-4 hover:rotate-0 hover:translate-y-[-3px] transition-transform"
              style={{
                transform: `rotate(${rot}deg)`,
                background: "#fffaf0",
              }}
            >
              <div className="flex items-center justify-between mb-3">
                <span
                  className="font-display text-[12px] inline-flex items-center justify-center px-2 py-0.5 border-2 border-[color:var(--color-ink)]"
                  style={{ background: u.color, color: "#fffaf0" }}
                >
                  UNIT {u.numeral}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[color:var(--color-ink-soft)]">
                  {count} Qs
                </span>
              </div>
              <div
                className="font-serif text-[20px] leading-[1.1]"
                style={{ color: u.color }}
              >
                {u.title}
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
