"use client";

import Link from "next/link";
import { useState } from "react";
import unitsData from "@/data/units.json";
import { MCQS } from "@/data/questions";
import {
  dailyStreak,
  localDateStr,
  pickDailyMcq,
  useProgress,
} from "@/lib/storage";
import type { Unit } from "@/lib/types";

const units = unitsData as Unit[];

export default function DailyRunner() {
  const { progress, hydrated, recordDaily, recordMcqAnswer } = useProgress();
  const [selected, setSelected] = useState<string | null>(null);
  const [confidence, setConfidence] = useState(50);
  const [revealed, setRevealed] = useState(false);
  const [shake, setShake] = useState(false);

  if (!hydrated) {
    return (
      <section className="max-w-[820px] mx-auto pt-16">
        <div className="eyebrow">LOADING…</div>
      </section>
    );
  }

  const today = localDateStr();
  const q = pickDailyMcq(MCQS, today);
  const unit = units.find((u) => u.id === q.unit)!;
  const accent = unit.color;
  const { streak, todayEntry } = dailyStreak(progress);
  const alreadyDone = !!todayEntry;
  const isCorrect = revealed
    ? selected === q.correct
    : alreadyDone
      ? todayEntry?.correct
      : false;

  function reveal() {
    if (!selected || alreadyDone) return;
    const correct = selected === q.correct;
    recordDaily({
      date: today,
      mcqId: q.id,
      letter: selected,
      correct,
      confidence,
    });
    recordMcqAnswer(q.unit, q.id, selected, confidence, correct);
    setRevealed(true);
    if (!correct) {
      setShake(true);
      setTimeout(() => setShake(false), 400);
    }
  }

  // If already done today, jump straight to reveal mode
  const showResult = revealed || alreadyDone;
  const lockedLetter = revealed ? selected : todayEntry?.letter ?? null;

  return (
    <section className="max-w-[820px] mx-auto pt-12">
      <Link
        href="/"
        className="font-mono text-[11px] uppercase tracking-[0.14em] hover:underline inline-block mb-5"
      >
        ← HOME
      </Link>

      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <div className="eyebrow mb-1">★ DAILY CHALLENGE</div>
          <h1 className="display-lg" style={{ lineHeight: 0.95 }}>
            {new Date(today + "T12:00:00").toLocaleDateString(undefined, {
              weekday: "long",
              month: "long",
              day: "numeric",
            })}
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <span
            className="font-display text-[14px] inline-flex items-center gap-2 px-3 py-1.5"
            style={{
              background: streak > 0 ? "var(--color-tomato)" : "#fffaf0",
              color: streak > 0 ? "#fffaf0" : "var(--color-ink)",
              border: "2px solid var(--color-ink)",
              boxShadow: "3px 3px 0 0 var(--color-ink)",
            }}
          >
            🔥 STREAK · {streak}
          </span>
        </div>
      </div>

      <div
        className={`paper-card p-6 md:p-8 ${shake ? "shake" : ""}`}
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
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[color:var(--color-ink-soft)]">
            {unit.title}
          </span>
        </div>

        <div className="text-[16.5px] leading-[1.6]">{q.prompt}</div>

        <div className="mt-6 space-y-2.5">
          {q.choices.map((c) => {
            const chosen = lockedLetter === c.letter;
            const isAnswer = showResult && c.letter === q.correct;
            const isWrong = showResult && chosen && !isCorrect;
            return (
              <button
                key={c.letter}
                onClick={() => !showResult && setSelected(c.letter)}
                disabled={showResult}
                className="w-full text-left flex items-stretch transition-transform hover:translate-y-[-1px] active:translate-y-[1px] disabled:hover:translate-y-0"
                style={{
                  border: "2.5px solid var(--color-ink)",
                  background: "#fffaf0",
                  boxShadow: chosen || isAnswer || isWrong
                    ? `4px 4px 0 0 ${isAnswer ? "var(--color-lime)" : isWrong ? "var(--color-tomato)" : accent}`
                    : "3px 3px 0 0 var(--color-ink)",
                }}
              >
                <span
                  className="shrink-0 w-12 flex items-center justify-center font-display text-[18px] border-r-2 border-[color:var(--color-ink)]"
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
                <span className="px-4 py-3 text-[14.5px] leading-[1.55] flex-1">
                  {c.text}
                </span>
              </button>
            );
          })}
        </div>

        {!showResult && selected && (
          <div className="mt-6 pt-5 border-t-2 border-dashed border-[color:var(--color-ink)]/40">
            <div className="flex justify-between mb-2">
              <span className="eyebrow">CONFIDENCE</span>
              <span
                className="font-mono text-[16px]"
                style={{ fontWeight: 700 }}
              >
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

        {showResult && (
          <div className="mt-6 pt-5 border-t-2 border-dashed border-[color:var(--color-ink)]/40">
            <div className="flex items-center justify-between mb-2">
              <span
                className="font-display text-[18px]"
                style={{
                  color: isCorrect
                    ? "var(--color-teal)"
                    : "var(--color-tomato)",
                }}
              >
                {isCorrect
                  ? "★ NAILED IT — streak alive"
                  : `✗ ANSWER WAS ${q.correct}`}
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
          {!showResult ? (
            <button
              onClick={reveal}
              disabled={!selected}
              className="btn-arcade btn-pink"
            >
              ▶ LOCK IN
            </button>
          ) : (
            <Link href={`/unit/${unit.id}`} className="btn-arcade btn-cobalt">
              MORE FROM UNIT {unit.numeral} →
            </Link>
          )}
        </div>
      </div>

      <p className="mt-5 text-center font-mono text-[10px] uppercase tracking-[0.14em] text-[color:var(--color-ink-soft)]">
        one question a day · same question for everyone · come back tomorrow
      </p>
    </section>
  );
}
