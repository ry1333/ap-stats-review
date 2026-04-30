"use client";

import { dueMistakes, useProgress } from "@/lib/storage";

export default function MistakeBadge() {
  const { progress, hydrated } = useProgress();
  if (!hydrated) return null;
  const due = dueMistakes(progress).length;
  if (due === 0) return null;
  return (
    <span
      className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 font-mono text-[10px] font-bold blink"
      style={{
        background: "var(--color-tomato)",
        color: "#fffaf0",
        border: "2px solid var(--color-ink)",
        borderRadius: 9999,
      }}
    >
      {due}
    </span>
  );
}
