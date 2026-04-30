"use client";

import Link from "next/link";
import { MCQS } from "@/data/questions";
import { dailyStreak, localDateStr, pickDailyMcq, useProgress } from "@/lib/storage";

export default function DailyTile() {
  const { progress, hydrated } = useProgress();
  if (!hydrated) {
    return (
      <div
        className="paper-card p-5 rotate-tape"
        style={{ background: "var(--color-pink)", color: "#fffaf0", maxWidth: 280 }}
      >
        <div
          className="font-display text-[14px] tracking-wide"
          style={{ opacity: 0.65 }}
        >
          ◌ TODAY'S CHALLENGE
        </div>
      </div>
    );
  }

  const today = localDateStr();
  const q = pickDailyMcq(MCQS, today);
  const { streak, todayEntry } = dailyStreak(progress);
  const done = !!todayEntry;
  const correct = todayEntry?.correct ?? false;

  return (
    <Link
      href="/daily"
      className="paper-card p-5 rotate-tape block hover:rotate-0 hover:translate-y-[-2px] transition-transform"
      style={{
        background: done
          ? correct
            ? "var(--color-lime)"
            : "var(--color-mustard)"
          : "var(--color-pink)",
        color: done
          ? "var(--color-ink)"
          : "#fffaf0",
        maxWidth: 280,
      }}
    >
      <div className="flex items-center justify-between mb-2">
        <span
          className="font-display text-[12px] tracking-wide"
          style={{
            opacity: 0.85,
          }}
        >
          ◉ TODAY'S CHALLENGE
        </span>
        {streak > 0 && (
          <span
            className="font-display text-[11px] inline-flex items-center justify-center px-1.5 py-0.5"
            style={{
              background: "var(--color-ink)",
              color: "var(--color-mustard)",
              border: "2px solid var(--color-ink)",
            }}
          >
            🔥 {streak}
          </span>
        )}
      </div>
      <div className="font-serif italic text-[18px] leading-[1.2]">
        {done
          ? correct
            ? "Nailed it. Come back tomorrow."
            : "Done — see why you missed."
          : "1 question · 30 sec"}
      </div>
      <div
        className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] inline-flex items-center gap-1"
        style={{ opacity: 0.85 }}
      >
        {done ? "REVIEW →" : "PLAY TODAY →"}
      </div>
      <div
        className="mt-2 font-mono text-[10px] uppercase tracking-[0.1em] line-clamp-2"
        style={{ opacity: 0.7 }}
      >
        {q.prompt.slice(0, 90)}…
      </div>
    </Link>
  );
}
