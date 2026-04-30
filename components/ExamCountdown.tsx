"use client";

import { useState } from "react";
import { useProgress } from "@/lib/storage";

function daysUntil(iso: string): number {
  const target = new Date(iso + "T08:00:00").getTime();
  return Math.ceil((target - Date.now()) / (24 * 60 * 60 * 1000));
}

export default function ExamCountdown() {
  const { progress, hydrated, setExamDate } = useProgress();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");
  if (!hydrated) return null;

  const date = progress.examDate;

  if (!date && !editing) {
    return (
      <button
        onClick={() => {
          setDraft("2026-05-06");
          setEditing(true);
        }}
        className="btn-arcade btn-paper btn-sm"
      >
        + SET EXAM DATE
      </button>
    );
  }

  if (editing) {
    return (
      <div className="inline-flex items-center gap-2">
        <input
          type="date"
          className="input-paper"
          style={{ width: 170, padding: "0.4rem 0.55rem" }}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
        />
        <button
          className="btn-arcade btn-lime btn-sm"
          onClick={() => {
            if (draft) setExamDate(draft);
            setEditing(false);
          }}
        >
          SAVE
        </button>
        <button
          className="btn-arcade btn-paper btn-sm"
          onClick={() => setEditing(false)}
        >
          CANCEL
        </button>
      </div>
    );
  }

  const days = daysUntil(date!);
  const tone = days <= 7 ? "#ff5555" : days <= 30 ? "#ffb627" : "#ffe066";

  return (
    <button
      onClick={() => {
        setDraft(date!);
        setEditing(true);
      }}
      className="lcd inline-flex items-center gap-3 hover:translate-y-[-1px] transition-transform"
      title="Click to change"
      style={{ color: tone, textShadow: `0 0 10px ${tone}88` }}
    >
      <span className="text-[10px] tracking-[0.2em] opacity-70">
        DAYS UNTIL EXAM
      </span>
      <span className="text-[28px] leading-none">
        {String(Math.max(0, days)).padStart(3, "0")}
      </span>
    </button>
  );
}
