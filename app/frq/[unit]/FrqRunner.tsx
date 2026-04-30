"use client";

import { useState } from "react";
import { useProgress } from "@/lib/storage";
import type { Frq, FrqGrade } from "@/lib/types";

export default function FrqRunner({
  frqs,
  unitId,
  accent,
}: {
  frqs: Frq[];
  unitId: number;
  accent: string;
}) {
  return (
    <div className="space-y-8">
      {frqs.map((f, i) => (
        <FrqCard
          key={f.id}
          frq={f}
          unitId={unitId}
          accent={accent}
          index={i}
        />
      ))}
    </div>
  );
}

function FrqCard({
  frq,
  unitId,
  accent,
  index,
}: {
  frq: Frq;
  unitId: number;
  accent: string;
  index: number;
}) {
  const { progress, recordFrqGrade, hydrated } = useProgress();
  const [showRubric, setShowRubric] = useState(false);
  const [draft, setDraft] = useState("");
  const [pledged, setPledged] = useState(false);
  const currentGrade = hydrated
    ? progress.units[unitId]?.frqGrades[frq.id]
    : undefined;

  return (
    <div>
      {/* Prompt card */}
      <div
        className="paper-card p-6 md:p-8 relative"
        style={{ background: "#fffaf0" }}
      >
        <div className="tape tape-tl" />
        <div className="flex items-center justify-between mb-3">
          <span
            className="font-display text-[12px] inline-flex items-center justify-center px-2.5 py-0.5"
            style={{
              background: accent,
              color: "#fffaf0",
              border: "2px solid var(--color-ink)",
            }}
          >
            FRQ {String(index + 1).padStart(2, "0")}
          </span>
          <span className="eyebrow">PROMPT</span>
        </div>
        <pre
          className="whitespace-pre-wrap text-[15.5px] leading-[1.7] font-serif"
          style={{
            fontFamily: "var(--font-serif), Georgia, serif",
            letterSpacing: "0",
          }}
        >
          {frq.prompt}
        </pre>
      </div>

      {/* Notebook response */}
      <div className="mt-3 relative">
        <span className="eyebrow ml-2">YOUR RESPONSE</span>
        <textarea
          className="notebook mt-2 w-full font-serif text-[15.5px]"
          placeholder="Write here. Show your work."
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          style={{
            fontFamily: "var(--font-serif), Georgia, serif",
            background: "#fffaf0",
            color: "var(--color-ink)",
          }}
        />
      </div>

      {/* Reveal & grade */}
      <div className="mt-4 flex items-center justify-between gap-3 flex-wrap">
        <button
          onClick={() => setShowRubric((v) => !v)}
          className="btn-arcade btn-paper"
        >
          {showRubric ? "HIDE GRADER'S KEY" : "REVEAL GRADER'S KEY"}
        </button>
        {currentGrade && (
          <span
            className="stamp"
            style={{
              color:
                currentGrade === "got"
                  ? "var(--color-teal)"
                  : currentGrade === "partial"
                    ? "var(--color-mustard)"
                    : "var(--color-tomato)",
              borderColor: "currentColor",
            }}
          >
            {currentGrade === "got"
              ? "★ GRADED · GOT IT"
              : currentGrade === "partial"
                ? "★ GRADED · PARTIAL"
                : "★ GRADED · MISSED"}
          </span>
        )}
      </div>

      {showRubric && (
        <div
          className="mt-5 paper-card p-6 drift-up"
          style={{ background: "var(--color-mustard)" }}
        >
          <div className="flex items-center justify-between mb-4">
            <span className="font-display text-[18px] tracking-wide">
              ✎ GRADER'S KEY
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em]">
              official rubric
            </span>
          </div>
          <ol className="space-y-3 mb-5">
            {frq.rubric.map((r, i) => (
              <li key={i} className="flex gap-3">
                <span
                  className="shrink-0 w-7 h-7 flex items-center justify-center font-display text-[14px]"
                  style={{
                    background: "#fffaf0",
                    border: "2px solid var(--color-ink)",
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[14px] leading-[1.65] flex-1">{r}</span>
              </li>
            ))}
          </ol>

          <div
            className="pt-5 mt-2"
            style={{ borderTop: "2px dashed var(--color-ink)" }}
          >
            <label className="flex items-start gap-3 cursor-pointer mb-4">
              <span
                className="inline-flex items-center justify-center w-6 h-6 mt-0.5"
                style={{
                  background: "#fffaf0",
                  border: "2px solid var(--color-ink)",
                  boxShadow: "2px 2px 0 0 var(--color-ink)",
                }}
              >
                <input
                  type="checkbox"
                  checked={pledged}
                  onChange={(e) => setPledged(e.target.checked)}
                  className="appearance-none w-full h-full"
                />
                {pledged && (
                  <span
                    className="font-display text-[14px] -mt-0.5"
                    style={{ color: "var(--color-tomato)" }}
                  >
                    ✓
                  </span>
                )}
              </span>
              <span className="text-[13.5px] leading-[1.55]">
                <span className="font-display tracking-wide">HONOR PLEDGE</span>
                <span className="block mt-0.5 text-[color:var(--color-ink-soft)]">
                  I'm grading my actual response — not what I wish I'd written.
                </span>
              </span>
            </label>
            <div className="eyebrow mb-2">SELF-GRADE</div>
            <div className="flex flex-wrap gap-3">
              <GradeBtn
                grade="got"
                current={currentGrade}
                disabled={!pledged}
                onClick={() => recordFrqGrade(unitId, frq.id, "got")}
              >
                ✓ GOT IT
              </GradeBtn>
              <GradeBtn
                grade="partial"
                current={currentGrade}
                disabled={!pledged}
                onClick={() => recordFrqGrade(unitId, frq.id, "partial")}
              >
                ◐ PARTIAL
              </GradeBtn>
              <GradeBtn
                grade="missed"
                current={currentGrade}
                disabled={!pledged}
                onClick={() => recordFrqGrade(unitId, frq.id, "missed")}
              >
                ✗ MISSED
              </GradeBtn>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function GradeBtn({
  grade,
  current,
  onClick,
  disabled,
  children,
}: {
  grade: FrqGrade;
  current: FrqGrade | undefined;
  onClick: () => void;
  disabled?: boolean;
  children: React.ReactNode;
}) {
  const active = current === grade;
  const color =
    grade === "got"
      ? "var(--color-teal)"
      : grade === "partial"
        ? "var(--color-cobalt)"
        : "var(--color-tomato)";
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="btn-arcade btn-sm"
      style={{
        background: active ? color : "#fffaf0",
        color: active ? "#fffaf0" : "var(--color-ink)",
      }}
    >
      {children}
    </button>
  );
}
