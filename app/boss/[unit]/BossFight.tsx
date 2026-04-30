"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useProgress } from "@/lib/storage";
import type { Mcq, Unit } from "@/lib/types";

const MAX_QS = 5;
const PASS_THRESHOLD = 0.8;

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function BossFight({
  unit,
  mcqs,
}: {
  unit: Unit;
  mcqs: Mcq[];
}) {
  const { progress, recordBoss } = useProgress();
  const [phase, setPhase] = useState<"intro" | "fight" | "done">("intro");
  const [pool, setPool] = useState<Mcq[]>([]);
  const [idx, setIdx] = useState(0);
  const [picks, setPicks] = useState<string[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [shake, setShake] = useState(false);

  const accent = unit.color;
  const best = progress.units[unit.id]?.bossBest ?? null;
  const passed = progress.units[unit.id]?.bossPassed ?? false;
  const tooFew = mcqs.length < 3;

  function start() {
    const n = Math.min(MAX_QS, mcqs.length);
    setPool(shuffle(mcqs).slice(0, n));
    setIdx(0);
    setPicks([]);
    setSelected(null);
    setPhase("fight");
  }

  function commit() {
    if (!selected) return;
    const correct = selected === pool[idx].correct;
    const nextPicks = [...picks, selected];
    setPicks(nextPicks);
    setSelected(null);
    if (!correct) {
      setShake(true);
      setTimeout(() => setShake(false), 350);
    }
    if (idx + 1 >= pool.length) {
      const c = nextPicks.reduce(
        (s, ans, i) => s + (ans === pool[i].correct ? 1 : 0),
        0,
      );
      recordBoss(unit.id, c);
      setPhase("done");
    } else {
      setIdx(idx + 1);
    }
  }

  if (tooFew) {
    return (
      <section className="max-w-[760px] mx-auto pt-16">
        <div className="paper-card p-8" style={{ background: "#fffaf0" }}>
          <div className="eyebrow mb-2">BOSS LOCKED</div>
          <h1 className="display-md">Need at least 3 MCQs.</h1>
          <p className="mt-3 text-[14px] text-[color:var(--color-ink-soft)]">
            Add more questions to <code className="font-mono">data/questions.ts</code>.
          </p>
          <Link href={`/unit/${unit.id}`} className="btn-arcade btn-paper mt-6">
            ← BACK
          </Link>
        </div>
      </section>
    );
  }

  if (phase === "intro") {
    return (
      <section className="max-w-[900px] mx-auto pt-12">
        <Link
          href={`/unit/${unit.id}`}
          className="font-mono text-[11px] uppercase tracking-[0.14em] hover:underline inline-block mb-6"
        >
          ← UNIT {unit.numeral}
        </Link>

        <div
          className="paper-card p-8 md:p-12 relative overflow-hidden"
          style={{ background: accent, color: "#fffaf0" }}
        >
          <div
            aria-hidden
            className="absolute -right-10 -top-10 w-56 h-56 opacity-30"
            style={{
              background:
                "repeating-linear-gradient(45deg, #fffaf0 0 10px, transparent 10px 20px)",
            }}
          />
          <div className="relative">
            <div
              className="eyebrow mb-3"
              style={{ color: "#fffaf0", opacity: 0.85 }}
            >
              ⚠ BOSS FIGHT · UNIT {unit.numeral}
            </div>
            <h1 className="display-mega" style={{ lineHeight: 0.88 }}>
              {unit.bossName.toUpperCase()}
            </h1>
            <p className="mt-5 max-w-[520px] font-serif italic text-[18px] opacity-90">
              {Math.min(MAX_QS, mcqs.length)} questions. No retries. No
              explanations until the end. Land{" "}
              {Math.ceil(Math.min(MAX_QS, mcqs.length) * PASS_THRESHOLD)} or
              better to claim the pin.
            </p>

            <div className="mt-7 flex items-center gap-3 flex-wrap">
              {passed && (
                <span
                  className="font-display text-[12px] px-3 py-1.5 inline-flex items-center gap-1"
                  style={{
                    background: "var(--color-lime)",
                    color: "var(--color-ink)",
                    border: "2px solid var(--color-ink)",
                    boxShadow: "3px 3px 0 0 var(--color-ink)",
                  }}
                >
                  ✓ ALREADY DEFEATED
                </span>
              )}
              {best !== null && (
                <span
                  className="font-mono text-[12px] uppercase tracking-[0.14em]"
                  style={{ color: "#fffaf0", opacity: 0.85 }}
                >
                  high score · {best}/{Math.min(MAX_QS, mcqs.length)}
                </span>
              )}
            </div>

            <div className="mt-8 flex gap-3">
              <button onClick={start} className="btn-arcade btn-tomato">
                ▶ {passed ? "FIGHT AGAIN" : "BEGIN BATTLE"}
              </button>
              <Link href={`/unit/${unit.id}`} className="btn-arcade btn-paper">
                RETREAT
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (phase === "done") {
    const correct = picks.reduce(
      (s, ans, i) => s + (ans === pool[i].correct ? 1 : 0),
      0,
    );
    const passedNow = correct / pool.length >= PASS_THRESHOLD;
    return (
      <section className="max-w-[900px] mx-auto pt-12">
        <div
          className="paper-card p-8 md:p-12 relative overflow-hidden"
          style={{
            background: passedNow ? "var(--color-lime)" : "var(--color-ink)",
            color: passedNow ? "var(--color-ink)" : "#fffaf0",
          }}
        >
          <div className="relative">
            <div className="eyebrow mb-3" style={{ color: passedNow ? "var(--color-ink)" : "#fffaf0", opacity: 0.85 }}>
              FINAL RESULT
            </div>
            <h1 className="display-mega" style={{ lineHeight: 0.88 }}>
              {passedNow ? "VICTORY" : "DEFEATED"}
            </h1>
            <div className="mt-4 font-display text-[34px]">
              {correct} / {pool.length}
            </div>
            {passedNow && (
              <div
                className="stamp mt-5 inline-block pop-in"
                style={{ color: "var(--color-tomato)", borderColor: "var(--color-tomato)" }}
              >
                ★ {unit.bossName.split(",")[0].toUpperCase()} SLAIN
              </div>
            )}
          </div>
        </div>

        <div className="mt-5 paper-card p-5 space-y-3" style={{ background: "#fffaf0" }}>
          <div className="eyebrow mb-1">REPLAY</div>
          {pool.map((q, i) => {
            const right = picks[i] === q.correct;
            return (
              <div key={q.id} className="flex items-start gap-3 py-2 border-b border-dashed border-[color:var(--color-ink)]/15 last:border-0">
                <span
                  className="shrink-0 w-7 h-7 flex items-center justify-center font-display text-[14px] mt-0.5"
                  style={{
                    background: right ? "var(--color-lime)" : "var(--color-tomato)",
                    color: right ? "var(--color-ink)" : "#fffaf0",
                    border: "2px solid var(--color-ink)",
                  }}
                >
                  {right ? "✓" : "✗"}
                </span>
                <div className="flex-1">
                  <div className="text-[13.5px] leading-[1.55] line-clamp-2">
                    {q.prompt}
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[color:var(--color-ink-mute)]">
                    you · {picks[i]} → answer · {q.correct}
                  </div>
                  {!right && (
                    <div className="mt-1.5 text-[12.5px] text-[color:var(--color-ink-soft)] leading-[1.55]">
                      {q.explanation}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-5 flex gap-3">
          <button onClick={start} className="btn-arcade btn-pink">
            ▶ TRY AGAIN
          </button>
          <Link href={`/unit/${unit.id}`} className="btn-arcade btn-paper">
            ← UNIT {unit.numeral}
          </Link>
        </div>
      </section>
    );
  }

  // FIGHT
  const q = pool[idx];
  return (
    <section className="max-w-[900px] mx-auto pt-10">
      <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
        <div className="font-display text-[14px] inline-flex items-center gap-2 tracking-wide">
          <span
            className="status-dot"
            style={{
              display: "inline-block",
              width: 10,
              height: 10,
              borderRadius: 9999,
              background: "var(--color-tomato)",
            }}
          />
          BOSS · {unit.bossName.toUpperCase()}
        </div>
        <span className="lcd text-[14px]" style={{ padding: "0.4rem 0.7rem" }}>
          {String(idx + 1).padStart(2, "0")}/{String(pool.length).padStart(2, "0")}
        </span>
      </div>

      {/* Health bar */}
      <div className="mb-6">
        <div className="flex justify-between mb-1.5">
          <span className="eyebrow">PROGRESS</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[color:var(--color-ink-soft)]">
            {pool.length - idx} left
          </span>
        </div>
        <div className="flex gap-1.5">
          {pool.map((_, i) => (
            <span
              key={i}
              className="h-3 flex-1"
              style={{
                background:
                  i < idx
                    ? accent
                    : i === idx
                      ? "var(--color-tomato)"
                      : "rgba(27,24,21,0.08)",
                border: "2px solid var(--color-ink)",
              }}
            />
          ))}
        </div>
      </div>

      <div
        className={`paper-card p-6 md:p-8 ${shake ? "shake" : ""}`}
        style={{ background: "#fffaf0" }}
      >
        <div
          className="text-[16.5px] leading-[1.6]"
          style={{ letterSpacing: "-0.005em" }}
        >
          {q.prompt}
        </div>

        <div className="mt-6 space-y-2.5">
          {q.choices.map((c) => {
            const chosen = selected === c.letter;
            return (
              <button
                key={c.letter}
                onClick={() => setSelected(c.letter)}
                className="w-full text-left flex items-stretch transition-transform hover:translate-y-[-1px] active:translate-y-[1px]"
                style={{
                  border: "2.5px solid var(--color-ink)",
                  background: "#fffaf0",
                  boxShadow: chosen
                    ? `4px 4px 0 0 ${accent}`
                    : "3px 3px 0 0 var(--color-ink)",
                }}
              >
                <span
                  className="shrink-0 w-12 flex items-center justify-center font-display text-[18px] border-r-2 border-[color:var(--color-ink)]"
                  style={{
                    background: chosen ? accent : "var(--color-mustard)",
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

      <div className="mt-5 flex items-center justify-between gap-3">
        <Link href={`/unit/${unit.id}`} className="btn-arcade btn-paper btn-sm">
          FORFEIT
        </Link>
        <button
          onClick={commit}
          disabled={!selected}
          className="btn-arcade btn-tomato"
        >
          {idx + 1 < pool.length ? "▶ LOCK IN" : "▶ FINAL ANSWER"}
        </button>
      </div>
    </section>
  );
}
