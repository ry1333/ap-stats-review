"use client";

import Link from "next/link";
import { useMemo } from "react";
import unitsData from "@/data/units.json";
import { FRQS, MCQS } from "@/data/questions";
import {
  calibrationStats,
  dueMistakes,
  unitFrqStats,
  unitMcqStats,
  useProgress,
} from "@/lib/storage";
import type { Unit } from "@/lib/types";

const units = unitsData as Unit[];

export default function Report() {
  const { progress, hydrated, resetAll } = useProgress();

  const perUnit = useMemo(() => {
    return units.map((u) => {
      const mcqs = MCQS.filter((m) => m.unit === u.id);
      const frqs = FRQS.filter((f) => f.unit === u.id);
      const m = unitMcqStats(progress, u.id, mcqs);
      const f = unitFrqStats(progress, u.id, frqs);
      const accuracy = m.answered > 0 ? m.correct / m.answered : null;
      const frqScore =
        f.graded > 0 ? (f.got + 0.5 * f.partial) / f.graded : null;
      const boss = progress.units[u.id]?.bossPassed ?? false;
      const bossBest = progress.units[u.id]?.bossBest ?? null;
      return { unit: u, m, f, accuracy, frqScore, boss, bossBest };
    });
  }, [progress]);

  const totalAnswered = perUnit.reduce((s, x) => s + x.m.answered, 0);
  const totalCorrect = perUnit.reduce((s, x) => s + x.m.correct, 0);
  const overallAcc = totalAnswered > 0 ? totalCorrect / totalAnswered : null;
  const calib = useMemo(() => calibrationStats(progress, MCQS), [progress]);
  const dueCount = useMemo(() => dueMistakes(progress).length, [progress]);
  const bossesPassed = perUnit.filter((p) => p.boss).length;
  const ranked = perUnit
    .filter((x) => x.accuracy !== null)
    .sort((a, b) => (a.accuracy ?? 0) - (b.accuracy ?? 0));
  const weakest = ranked[0];
  const strongest = ranked[ranked.length - 1];

  if (!hydrated) {
    return (
      <section className="max-w-[1100px] mx-auto pt-16">
        <div className="eyebrow">LOADING…</div>
      </section>
    );
  }

  const empty = totalAnswered === 0 && progress.exams.length === 0;

  if (empty) {
    return (
      <section className="max-w-[820px] mx-auto pt-16">
        <div
          className="paper-card p-10 text-center"
          style={{ background: "var(--color-mustard)" }}
        >
          <div className="eyebrow mb-3">REPORT · EMPTY CARTRIDGE</div>
          <div className="display-xl">No data yet.</div>
          <p className="mt-4 text-[14.5px] leading-[1.6] max-w-[440px] mx-auto">
            Drill some MCQs or take an exam — accuracy by unit and exam history
            will land here.
          </p>
          <div className="mt-6 flex gap-3 justify-center">
            <Link href="/unit/1" className="btn-arcade btn-pink">
              ▶ START
            </Link>
            <Link href="/exam" className="btn-arcade btn-paper">
              FULL EXAM
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const calibGrade =
    calib.brier !== null ? calibrationGrade(calib.brier) : "—";
  const calibColor =
    calib.brier === null
      ? "var(--color-ink)"
      : calib.brier < 0.1
        ? "var(--color-teal)"
        : calib.brier < 0.2
          ? "var(--color-cobalt)"
          : "var(--color-tomato)";

  return (
    <section className="max-w-[1100px] mx-auto pt-10">
      <div className="eyebrow mb-2">★ STATS UNWRAPPED · 2026</div>
      <h1 className="display-mega" style={{ lineHeight: 0.88 }}>
        YOUR
        <br />
        <span style={{ color: "var(--color-pink)" }}>SCORE</span>
        <span className="font-serif italic" style={{ fontSize: "0.42em", color: "var(--color-cobalt)" }}>
          card
        </span>
      </h1>

      {/* TOP TILES */}
      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <BigTile
          label="MCQ ACCURACY"
          value={
            overallAcc !== null
              ? `${Math.round(overallAcc * 100)}%`
              : "—"
          }
          sub={`${totalCorrect} of ${totalAnswered}`}
          bg="var(--color-pink)"
          fg="#fffaf0"
        />
        <BigTile
          label="CALIBRATION"
          value={calibGrade}
          sub={
            calib.brier !== null
              ? `Brier ${calib.brier.toFixed(3)}`
              : "use slider"
          }
          bg="#fffaf0"
          fg={calibColor}
        />
        <BigTile
          label="BOSSES SLAIN"
          value={`${bossesPassed} / ${units.length}`}
          sub={
            bossesPassed === units.length ? "PERFECT RUN" : "keep fighting"
          }
          bg="var(--color-lime)"
          fg="var(--color-ink)"
        />
        <BigTile
          label="REVIEW QUEUE"
          value={String(dueCount)}
          sub={dueCount === 0 ? "all clear" : "due now"}
          bg={dueCount === 0 ? "var(--color-teal)" : "var(--color-tomato)"}
          fg="#fffaf0"
        />
      </div>

      {/* CALIBRATION BUCKETS */}
      {calib.n >= 5 && (
        <div className="mt-5 paper-card p-6" style={{ background: "#fffaf0" }}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="eyebrow mb-1">CONFIDENCE vs ACCURACY</div>
              <div className="font-serif italic text-[15px] text-[color:var(--color-ink-soft)]">
                bars at the right height = well-calibrated
              </div>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[color:var(--color-ink-soft)]">
              n = {calib.n}
            </span>
          </div>
          <div className="flex items-end gap-3 h-36">
            {calib.buckets.map((b) => {
              const acc = b.total > 0 ? b.correct / b.total : 0;
              const heightPct = b.total > 0 ? acc * 100 : 4;
              return (
                <div key={b.range} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full flex-1 flex items-end relative">
                    <div
                      className="w-full"
                      style={{
                        height: `${heightPct}%`,
                        background:
                          b.total > 0
                            ? "var(--color-cobalt)"
                            : "rgba(27,24,21,0.06)",
                        border: "2px solid var(--color-ink)",
                        boxShadow:
                          b.total > 0
                            ? "3px 3px 0 0 var(--color-ink)"
                            : "none",
                        minHeight: 6,
                      }}
                    />
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-[color:var(--color-ink-mute)]">
                    {b.range}
                  </div>
                  <div className="font-mono text-[11px]" style={{ fontWeight: 700 }}>
                    {b.total > 0 ? `${Math.round(acc * 100)}%` : "—"}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SUPERLATIVES */}
      {(strongest && weakest && strongest.unit.id !== weakest.unit.id) && (
        <div className="mt-5 grid sm:grid-cols-2 gap-4">
          <SuperCard
            tag="★ STRONGEST UNIT"
            unit={strongest.unit}
            value={`${Math.round((strongest.accuracy ?? 0) * 100)}%`}
            color="var(--color-teal)"
          />
          <SuperCard
            tag="↺ NEEDS WORK"
            unit={weakest.unit}
            value={`${Math.round((weakest.accuracy ?? 0) * 100)}%`}
            color="var(--color-tomato)"
          />
        </div>
      )}

      {/* PER-UNIT TABLE */}
      <div className="mt-8">
        <div className="eyebrow mb-3">PER-UNIT BREAKDOWN</div>
        <div className="paper-card overflow-hidden" style={{ background: "#fffaf0" }}>
          {perUnit.map(
            ({ unit, m, f, accuracy, frqScore, boss, bossBest }, i) => (
              <div
                key={unit.id}
                className="p-4 grid grid-cols-12 gap-3 items-center"
                style={{
                  borderBottom:
                    i === perUnit.length - 1
                      ? "none"
                      : "2px dashed rgba(27,24,21,0.15)",
                }}
              >
                <div className="col-span-12 sm:col-span-4">
                  <div className="flex items-center gap-2">
                    <span
                      className="font-display text-[11px] inline-flex items-center justify-center px-1.5 py-0.5 border-2 border-[color:var(--color-ink)]"
                      style={{
                        background: unit.color,
                        color: "#fffaf0",
                      }}
                    >
                      {unit.numeral}
                    </span>
                    {boss && (
                      <span
                        className="font-display text-[10px] px-1.5 py-0.5"
                        style={{
                          background: "var(--color-lime)",
                          color: "var(--color-ink)",
                          border: "1.5px solid var(--color-ink)",
                        }}
                      >
                        ✓ BOSS
                      </span>
                    )}
                  </div>
                  <div className="mt-1 font-serif text-[15px]">{unit.title}</div>
                </div>
                <div className="col-span-6 sm:col-span-3">
                  <div className="eyebrow mb-1.5">MCQ</div>
                  <Bar value={accuracy} color={unit.color} />
                  <div className="font-mono text-[11px] mt-1.5 text-[color:var(--color-ink-soft)]">
                    {m.correct}/{m.answered} ·{" "}
                    {accuracy !== null
                      ? `${Math.round(accuracy * 100)}%`
                      : "—"}
                  </div>
                </div>
                <div className="col-span-6 sm:col-span-3">
                  <div className="eyebrow mb-1.5">FRQ</div>
                  <Bar value={frqScore} color={unit.color} />
                  <div className="font-mono text-[11px] mt-1.5 text-[color:var(--color-ink-soft)]">
                    {f.got}✓ {f.partial}◐ {f.missed}✗
                  </div>
                </div>
                <div className="col-span-12 sm:col-span-2 flex sm:justify-end gap-2 items-center">
                  {bossBest !== null && (
                    <span
                      className="font-mono text-[12px] uppercase tracking-[0.12em] text-[color:var(--color-ink-soft)]"
                      style={{ fontWeight: 700 }}
                    >
                      {bossBest}/5
                    </span>
                  )}
                  <Link
                    href={`/unit/${unit.id}`}
                    className="btn-arcade btn-paper btn-sm"
                  >
                    OPEN
                  </Link>
                </div>
              </div>
            ),
          )}
        </div>
      </div>

      {/* EXAM HISTORY */}
      {progress.exams.length > 0 && (
        <div className="mt-8">
          <div className="eyebrow mb-3">
            EXAM HISTORY · {progress.exams.length}
          </div>
          <div className="paper-card overflow-hidden" style={{ background: "#fffaf0" }}>
            {progress.exams.map((e, i) => {
              const got = Object.values(e.frqGrades).filter(
                (g) => g === "got",
              ).length;
              const partial = Object.values(e.frqGrades).filter(
                (g) => g === "partial",
              ).length;
              const missed = Object.values(e.frqGrades).filter(
                (g) => g === "missed",
              ).length;
              return (
                <div
                  key={e.takenAt}
                  className="p-4 grid grid-cols-12 gap-3 items-center text-[13px]"
                  style={{
                    borderBottom:
                      i === progress.exams.length - 1
                        ? "none"
                        : "2px dashed rgba(27,24,21,0.15)",
                  }}
                >
                  <div className="col-span-12 sm:col-span-4 font-mono text-[12px]">
                    {new Date(e.takenAt).toLocaleString()}
                  </div>
                  <div
                    className="col-span-4 sm:col-span-3 font-display text-[15px]"
                    style={{ color: "var(--color-cobalt)" }}
                  >
                    MCQ {e.mcqCorrect}/{e.mcqTotal}
                  </div>
                  <div className="col-span-4 sm:col-span-3 font-mono">
                    FRQ {got}✓ {partial}◐ {missed}✗
                  </div>
                  <div className="col-span-4 sm:col-span-2 text-right font-mono text-[color:var(--color-ink-soft)]">
                    {Math.floor(e.durationSec / 60)}m
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* RESET */}
      <div className="mt-10 pt-6 border-t-2 border-[color:var(--color-ink)] flex justify-between items-center">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[color:var(--color-ink-soft)]">
          all data lives in your browser
        </span>
        <button
          onClick={() => {
            if (confirm("Clear all saved progress? Cannot be undone."))
              resetAll();
          }}
          className="btn-arcade btn-paper btn-sm"
        >
          RESET ALL
        </button>
      </div>
    </section>
  );
}

function BigTile({
  label,
  value,
  sub,
  bg,
  fg,
}: {
  label: string;
  value: string;
  sub: string;
  bg: string;
  fg: string;
}) {
  return (
    <div
      className="paper-card p-5"
      style={{ background: bg, color: fg }}
    >
      <div
        className="font-mono text-[10px] uppercase tracking-[0.16em] mb-2"
        style={{ opacity: 0.85, fontWeight: 700 }}
      >
        {label}
      </div>
      <div className="font-display text-[44px] leading-none">{value}</div>
      <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.12em]" style={{ opacity: 0.85 }}>
        {sub}
      </div>
    </div>
  );
}

function SuperCard({
  tag,
  unit,
  value,
  color,
}: {
  tag: string;
  unit: Unit;
  value: string;
  color: string;
}) {
  return (
    <div
      className="paper-card p-5"
      style={{ background: "#fffaf0" }}
    >
      <div className="font-mono text-[10px] uppercase tracking-[0.16em]" style={{ color, fontWeight: 700 }}>
        {tag}
      </div>
      <div className="mt-2 font-serif text-[28px] leading-[1.05]" style={{ color }}>
        Unit {unit.numeral} — {unit.title}
      </div>
      <div className="mt-3 font-display text-[36px]" style={{ color }}>
        {value}
      </div>
    </div>
  );
}

function Bar({ value, color }: { value: number | null; color: string }) {
  const pct = value === null ? 0 : Math.round(value * 100);
  return (
    <div
      className="h-3 w-full overflow-hidden"
      style={{ border: "2px solid var(--color-ink)", background: "rgba(27,24,21,0.05)" }}
    >
      <div
        className="h-full transition-all duration-300"
        style={{ width: `${pct}%`, background: color }}
      />
    </div>
  );
}

function calibrationGrade(brier: number): string {
  if (brier < 0.1) return "A";
  if (brier < 0.15) return "B";
  if (brier < 0.2) return "C";
  if (brier < 0.25) return "D";
  return "F";
}
