"use client";

import Link from "next/link";
import { useMemo } from "react";
import unitsData from "@/data/units.json";
import { flashcardsForUnit } from "@/data/flashcards";
import { frqsForUnit, mcqsForUnit } from "@/data/questions";
import { suggestContinue } from "@/lib/path";
import { useProgress } from "@/lib/storage";
import type { Unit } from "@/lib/types";

const units = unitsData as Unit[];

const STEP_VERB: Record<string, string> = {
  watch: "WATCH",
  study: "STUDY",
  drill: "DRILL",
  frq: "WRITE FRQ",
  boss: "FIGHT BOSS",
};

export default function ContinueHero() {
  const { progress, hydrated } = useProgress();
  const suggestion = useMemo(
    () =>
      suggestContinue(
        progress,
        units,
        mcqsForUnit,
        frqsForUnit,
        flashcardsForUnit,
      ),
    [progress],
  );

  if (!hydrated) {
    return (
      <div
        className="paper-card p-6 max-w-[640px]"
        style={{ background: "#fffaf0", opacity: 0.5 }}
      >
        <div className="eyebrow">LOADING…</div>
      </div>
    );
  }

  // Detect first-time visitor: no answers, no exams, no daily, no flashcards
  const hasAnyProgress =
    Object.keys(progress.units).length > 0 ||
    progress.exams.length > 0 ||
    (progress.daily?.length ?? 0) > 0;

  if (!hasAnyProgress) {
    // Fresh start
    const u = units[0];
    return (
      <Link
        href={`/unit/${u.id}`}
        className="paper-card relative overflow-hidden block hover:translate-y-[-2px] transition-transform max-w-[640px]"
        style={{
          background: u.color,
          color: "#fffaf0",
        }}
      >
        <div
          aria-hidden
          className="absolute -right-10 -top-10 w-40 h-40 opacity-20"
          style={{
            background:
              "repeating-linear-gradient(45deg, #fffaf0 0 10px, transparent 10px 20px)",
          }}
        />
        <div className="relative p-6 md:p-7">
          <div
            className="eyebrow mb-2"
            style={{ color: "#fffaf0", opacity: 0.85 }}
          >
            ◉ FIRST TIME HERE
          </div>
          <div className="flex items-end justify-between gap-4 flex-wrap">
            <div>
              <div className="font-display text-[36px] md:text-[44px] leading-none tracking-tight">
                START THE PATH
              </div>
              <div className="font-serif italic text-[18px] mt-2 opacity-90">
                Unit I — {u.title}
              </div>
            </div>
            <span
              className="font-display text-[14px] inline-flex items-center justify-center px-3 py-2"
              style={{
                background: "#fffaf0",
                color: u.color,
                border: "2px solid var(--color-ink)",
                boxShadow: "3px 3px 0 0 var(--color-ink)",
              }}
            >
              ▶ BEGIN
            </span>
          </div>
        </div>
      </Link>
    );
  }

  if (suggestion.reason === "exam-ready") {
    return (
      <Link
        href="/exam"
        className="paper-card relative overflow-hidden block hover:translate-y-[-2px] transition-transform max-w-[640px]"
        style={{ background: "var(--color-lime)" }}
      >
        <div className="p-6 md:p-7">
          <div className="eyebrow mb-2">★ ALL UNITS MASTERED</div>
          <div className="flex items-end justify-between gap-4 flex-wrap">
            <div>
              <div className="font-display text-[36px] md:text-[44px] leading-none tracking-tight">
                TIME TO TAKE
                <br />
                THE FULL EXAM.
              </div>
            </div>
            <span
              className="font-display text-[14px] inline-flex items-center justify-center px-3 py-2"
              style={{
                background: "var(--color-tomato)",
                color: "#fffaf0",
                border: "2px solid var(--color-ink)",
                boxShadow: "3px 3px 0 0 var(--color-ink)",
              }}
            >
              ▶ INSERT COIN
            </span>
          </div>
        </div>
      </Link>
    );
  }

  const u = suggestion.unit;
  const verb = STEP_VERB[suggestion.step.id] ?? suggestion.step.label;

  return (
    <Link
      href={suggestion.step.href}
      className="paper-card relative overflow-hidden block hover:translate-y-[-2px] transition-transform max-w-[640px]"
      style={{ background: u.color, color: "#fffaf0" }}
    >
      <div
        aria-hidden
        className="absolute -right-10 -top-10 w-40 h-40 opacity-20"
        style={{
          background:
            "repeating-linear-gradient(45deg, #fffaf0 0 10px, transparent 10px 20px)",
        }}
      />
      <div className="relative p-6 md:p-7">
        <div
          className="eyebrow mb-2"
          style={{ color: "#fffaf0", opacity: 0.85 }}
        >
          ↪ PICK UP WHERE YOU LEFT OFF
        </div>
        <div className="flex items-end justify-between gap-4 flex-wrap">
          <div>
            <div className="font-display text-[36px] md:text-[44px] leading-none tracking-tight">
              {verb} · UNIT {u.numeral}
            </div>
            <div className="font-serif italic text-[18px] mt-2 opacity-92">
              {u.title}
            </div>
            <div
              className="font-mono text-[11px] uppercase tracking-[0.14em] mt-2"
              style={{ opacity: 0.85 }}
            >
              {suggestion.step.count}
            </div>
          </div>
          <span
            className="font-display text-[14px] inline-flex items-center justify-center px-3 py-2"
            style={{
              background: "#fffaf0",
              color: u.color,
              border: "2px solid var(--color-ink)",
              boxShadow: "3px 3px 0 0 var(--color-ink)",
            }}
          >
            ▶ CONTINUE
          </span>
        </div>
      </div>
    </Link>
  );
}
