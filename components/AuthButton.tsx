"use client";

import Link from "next/link";
import { useState } from "react";
import { useSession } from "@/lib/useSession";

export default function AuthButton() {
  const { user, hydrated, configured } = useSession();
  const [open, setOpen] = useState(false);

  if (!configured) return null;
  if (!hydrated) return null;

  if (!user) {
    return (
      <Link href="/login" className="btn-arcade btn-paper btn-sm">
        SIGN IN
      </Link>
    );
  }

  const initial = (user.email ?? "?").slice(0, 1).toUpperCase();

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center justify-center w-9 h-9 font-display text-[14px]"
        title={user.email ?? "Signed in"}
        aria-label="Account"
        style={{
          background: "var(--color-lime)",
          color: "var(--color-ink)",
          border: "2px solid var(--color-ink)",
          boxShadow: "3px 3px 0 0 var(--color-ink)",
        }}
      >
        {initial}
      </button>
      {open && (
        <>
          <button
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40"
          />
          <div
            className="absolute right-0 top-[calc(100%+8px)] z-50 paper-card p-4 min-w-[240px]"
            style={{ background: "#fffaf0" }}
          >
            <div className="eyebrow mb-1">SIGNED IN AS</div>
            <div
              className="font-mono text-[12px] truncate mb-3"
              style={{ color: "var(--color-ink)" }}
              title={user.email ?? ""}
            >
              {user.email ?? user.id}
            </div>
            <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] mb-4">
              <span
                className="inline-block w-2 h-2 rounded-full"
                style={{ background: "var(--color-lime)" }}
              />
              <span style={{ color: "var(--color-ink-soft)" }}>
                progress synced
              </span>
            </div>
            <form action="/auth/signout" method="post">
              <button type="submit" className="btn-arcade btn-paper btn-sm w-full">
                SIGN OUT
              </button>
            </form>
          </div>
        </>
      )}
    </div>
  );
}
