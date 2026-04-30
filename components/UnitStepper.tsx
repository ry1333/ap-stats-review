"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { flashcardsForUnit } from "@/data/flashcards";
import { frqsForUnit, mcqsForUnit } from "@/data/questions";
import { computePath, type PathStep } from "@/lib/path";
import { useProgress } from "@/lib/storage";
import type { Resource, Unit } from "@/lib/types";

const STEP_ICONS: Record<string, string> = {
  watch: "▶",
  study: "✦",
  drill: "▣",
  frq: "✎",
  boss: "☠",
};

const MASTERY_COLOR: Record<string, string> = {
  none: "var(--color-ink-mute)",
  bronze: "#b87333",
  silver: "#c0c0c0",
  gold: "#ffb627",
};

export default function UnitStepper({ unit }: { unit: Unit }) {
  const { progress, hydrated, recordWatched } = useProgress();
  const mcqs = useMemo(() => mcqsForUnit(unit.id), [unit.id]);
  const frqs = useMemo(() => frqsForUnit(unit.id), [unit.id]);
  const cards = useMemo(() => flashcardsForUnit(unit.id), [unit.id]);

  const path = useMemo(
    () => computePath(progress, unit, mcqs, frqs, cards),
    [progress, unit, mcqs, frqs, cards],
  );

  if (!hydrated) {
    return (
      <div className="paper-card p-6" style={{ background: "#fffaf0" }}>
        <div className="eyebrow">LOADING…</div>
      </div>
    );
  }

  const watched = !!progress.units[unit.id]?.watchedAt;
  const accent = unit.color;
  const doneCount = path.steps.filter((s) => s.status === "done").length;

  return (
    <div className="space-y-3">
      {/* Header */}
      <div
        className="paper-card p-5"
        style={{ background: "#fffaf0" }}
      >
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div>
            <div className="eyebrow mb-1">YOUR PATH</div>
            <div className="font-display text-[20px] tracking-wide">
              {doneCount} OF {path.steps.length} DONE
            </div>
          </div>
          <MasteryBadge mastery={path.mastery} />
        </div>
        {/* Step pips */}
        <div className="flex gap-1.5 mt-4">
          {path.steps.map((s) => (
            <span
              key={s.id}
              className="h-3 flex-1"
              style={{
                background:
                  s.status === "done"
                    ? "var(--color-lime)"
                    : s.status === "doing"
                      ? accent
                      : "rgba(27,24,21,0.08)",
                border: "2px solid var(--color-ink)",
              }}
              title={s.label}
            />
          ))}
        </div>
        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-[color:var(--color-ink-soft)]">
          ↪ go in order or skip around — your call
        </p>
      </div>

      {/* WATCH step (special: embeds resources) */}
      <WatchStep
        resources={unit.resources}
        watched={watched}
        onMark={(v) => recordWatched(unit.id, v)}
        accent={accent}
        step={path.steps[0]}
      />

      {/* STUDY / DRILL / FRQ / BOSS */}
      {path.steps.slice(1).map((step, i) => (
        <StepRow
          key={step.id}
          step={step}
          accent={accent}
          index={i + 2}
        />
      ))}
    </div>
  );
}

function MasteryBadge({
  mastery,
}: {
  mastery: "none" | "bronze" | "silver" | "gold";
}) {
  const label =
    mastery === "gold"
      ? "★ GOLD"
      : mastery === "silver"
        ? "★ SILVER"
        : mastery === "bronze"
          ? "★ BRONZE"
          : "○ NO MEDAL";
  const color = MASTERY_COLOR[mastery];
  return (
    <span
      className="font-display text-[12px] inline-flex items-center gap-1.5 px-3 py-1.5"
      style={{
        background: mastery === "none" ? "#fffaf0" : color,
        color: mastery === "none" ? "var(--color-ink-mute)" : "var(--color-ink)",
        border: "2px solid var(--color-ink)",
        boxShadow: "3px 3px 0 0 var(--color-ink)",
      }}
      title={
        mastery === "gold"
          ? "Boss + flashcards mastered + drill done"
          : mastery === "silver"
            ? "Boss defeated"
            : mastery === "bronze"
              ? "2+ steps complete"
              : "Finish 2 steps to earn bronze"
      }
    >
      {label}
    </span>
  );
}

function StepShell({
  index,
  step,
  accent,
  children,
  href,
}: {
  index: number;
  step: PathStep;
  accent: string;
  children?: React.ReactNode;
  href?: string;
}) {
  const isDone = step.status === "done";
  const isDoing = step.status === "doing";
  const innerHref = href ?? step.href;

  const slotBg = isDone
    ? "var(--color-lime)"
    : isDoing
      ? accent
      : "var(--color-mustard)";
  const slotFg =
    isDone || isDoing ? "var(--color-ink)" : "var(--color-ink)";
  const cardShadow = isDoing
    ? `5px 5px 0 0 ${accent}`
    : "3px 3px 0 0 var(--color-ink)";

  const inner = (
    <div className="flex items-stretch">
      {/* Index slot */}
      <div
        className="shrink-0 w-16 flex flex-col items-center justify-center font-display text-[20px] border-r-2 border-[color:var(--color-ink)] gap-0.5"
        style={{ background: slotBg, color: slotFg }}
      >
        <span className="text-[10px] font-mono opacity-70">
          {String(index).padStart(2, "0")}
        </span>
        <span className="text-[26px] leading-none">
          {STEP_ICONS[step.id]}
        </span>
      </div>
      {/* Body */}
      <div className="flex-1 p-4 flex items-center justify-between gap-4 min-w-0">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-display text-[18px] tracking-wide">
              {step.label}
            </span>
            <StatusPill status={step.status} accent={accent} />
          </div>
          <div className="text-[13.5px] mt-1 text-[color:var(--color-ink-soft)] leading-[1.4]">
            {step.blurb}
          </div>
          <div className="font-mono text-[11px] mt-1 text-[color:var(--color-ink-mute)] uppercase tracking-[0.06em]">
            {step.count}
          </div>
        </div>
        {children}
        <span
          className="font-display text-[28px] leading-none shrink-0 hidden sm:inline"
          style={{ color: isDoing ? accent : "var(--color-ink-mute)" }}
        >
          →
        </span>
      </div>
    </div>
  );

  return (
    <Link
      href={innerHref}
      className="paper-card block hover:translate-y-[-2px] transition-transform overflow-hidden"
      style={{
        background: "#fffaf0",
        boxShadow: cardShadow,
      }}
    >
      {inner}
    </Link>
  );
}

function StatusPill({
  status,
  accent,
}: {
  status: "todo" | "doing" | "done";
  accent: string;
}) {
  if (status === "done") {
    return (
      <span
        className="font-mono text-[10px] uppercase tracking-[0.14em] px-1.5 py-0.5"
        style={{
          background: "var(--color-lime)",
          color: "var(--color-ink)",
          border: "1.5px solid var(--color-ink)",
          fontWeight: 700,
        }}
      >
        ✓ DONE
      </span>
    );
  }
  if (status === "doing") {
    return (
      <span
        className="font-mono text-[10px] uppercase tracking-[0.14em] px-1.5 py-0.5"
        style={{
          background: accent,
          color: "#fffaf0",
          border: "1.5px solid var(--color-ink)",
          fontWeight: 700,
        }}
      >
        ● IN PROGRESS
      </span>
    );
  }
  return (
    <span
      className="font-mono text-[10px] uppercase tracking-[0.14em] px-1.5 py-0.5"
      style={{
        background: "transparent",
        color: "var(--color-ink-mute)",
        border: "1.5px dashed var(--color-ink-mute)",
      }}
    >
      ○ TO DO
    </span>
  );
}

function StepRow({
  step,
  accent,
  index,
}: {
  step: PathStep;
  accent: string;
  index: number;
}) {
  return <StepShell index={index} step={step} accent={accent} />;
}

function WatchStep({
  resources,
  watched,
  onMark,
  accent,
  step,
}: {
  resources: Resource[];
  watched: boolean;
  onMark: (v: boolean) => void;
  accent: string;
  step: PathStep;
}) {
  const [open, setOpen] = useState(!watched);
  const isDone = step.status === "done";
  const slotBg = isDone ? "var(--color-lime)" : "var(--color-mustard)";

  return (
    <div
      id="watch"
      className="paper-card overflow-hidden"
      style={{
        background: "#fffaf0",
        boxShadow: !watched
          ? `5px 5px 0 0 ${accent}`
          : "3px 3px 0 0 var(--color-ink)",
      }}
    >
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full text-left flex items-stretch hover:bg-[color:var(--color-mustard)]/20 transition-colors"
      >
        <div
          className="shrink-0 w-16 flex flex-col items-center justify-center font-display text-[20px] border-r-2 border-[color:var(--color-ink)] gap-0.5"
          style={{ background: slotBg, color: "var(--color-ink)" }}
        >
          <span className="text-[10px] font-mono opacity-70">01</span>
          <span className="text-[26px] leading-none">▶</span>
        </div>
        <div className="flex-1 p-4 flex items-center justify-between gap-4">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-display text-[18px] tracking-wide">
                WATCH
              </span>
              <StatusPill status={step.status} accent={accent} />
            </div>
            <div className="text-[13.5px] mt-1 text-[color:var(--color-ink-soft)] leading-[1.4]">
              {step.blurb}
            </div>
            <div className="font-mono text-[11px] mt-1 text-[color:var(--color-ink-mute)] uppercase tracking-[0.06em]">
              {resources.length} resource{resources.length === 1 ? "" : "s"} · click to {open ? "collapse" : "expand"}
            </div>
          </div>
          <span
            className="font-display text-[24px] leading-none shrink-0"
            style={{ color: "var(--color-ink-mute)" }}
          >
            {open ? "−" : "+"}
          </span>
        </div>
      </button>

      {open && (
        <div className="border-t-2 border-dashed border-[color:var(--color-ink)]/15 p-4 space-y-2">
          {resources.map((r, i) => (
            <a
              key={i}
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 p-3 hover:bg-[color:var(--color-mustard)]/40 transition-colors group"
              style={{ border: "1.5px dashed transparent" }}
            >
              <span
                className="shrink-0 inline-flex items-center justify-center w-10 h-10 font-display text-[14px]"
                style={{
                  background:
                    r.kind === "khan"
                      ? "var(--color-teal)"
                      : r.kind === "apdaily"
                        ? "var(--color-tomato)"
                        : "var(--color-cobalt)",
                  color: "#fffaf0",
                  border: "2px solid var(--color-ink)",
                }}
              >
                {r.kind === "khan"
                  ? "KA"
                  : r.kind === "apdaily"
                    ? "CB"
                    : "▶"}
              </span>
              <div className="flex-1 min-w-0">
                <div
                  className="font-display text-[12px] tracking-wide"
                  style={{ color: accent }}
                >
                  {r.channel.toUpperCase()}
                </div>
                <div className="text-[14px] leading-[1.35] mt-0.5">
                  {r.title}
                </div>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[color:var(--color-ink-mute)] shrink-0 group-hover:text-[color:var(--color-ink)] transition-colors">
                OPEN ↗
              </span>
            </a>
          ))}
          <div className="pt-2 mt-2 border-t border-dashed border-[color:var(--color-ink)]/15 flex items-center justify-between gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[color:var(--color-ink-soft)]">
              done watching?
            </span>
            <button
              onClick={() => onMark(!watched)}
              className="btn-arcade btn-sm"
              style={{
                background: watched ? "var(--color-lime)" : "#fffaf0",
              }}
            >
              {watched ? "✓ MARKED WATCHED" : "MARK WATCHED"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

