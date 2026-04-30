"use client";

import Link from "next/link";
import { useState } from "react";
import { getSupabaseBrowserClient, supabaseConfigured } from "@/lib/supabase/client";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "sending" | "sent" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState("");

  if (!supabaseConfigured) {
    return (
      <section className="max-w-[640px] mx-auto pt-16">
        <div
          className="paper-card p-8"
          style={{ background: "var(--color-mustard)" }}
        >
          <div className="eyebrow mb-2">BACKEND NOT CONFIGURED</div>
          <h1 className="display-md mb-3">No sign-in yet</h1>
          <p className="text-[14.5px] leading-[1.6]">
            Your progress is being saved to this browser. To enable
            cross-device sign-in, the site owner needs to configure Supabase
            (see <code className="font-mono">SETUP_BACKEND.md</code>).
          </p>
          <Link href="/" className="btn-arcade btn-paper mt-6">
            ← BACK
          </Link>
        </div>
      </section>
    );
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setStatus("sending");
    setErrorMsg("");
    try {
      const supabase = getSupabaseBrowserClient();
      const redirect = `${window.location.origin}/auth/callback`;
      const { error } = await supabase.auth.signInWithOtp({
        email: email.trim(),
        options: { emailRedirectTo: redirect },
      });
      if (error) throw error;
      setStatus("sent");
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setErrorMsg(msg);
      setStatus("error");
    }
  }

  return (
    <section className="max-w-[640px] mx-auto pt-12">
      <Link
        href="/"
        className="font-mono text-[11px] uppercase tracking-[0.14em] hover:underline inline-block mb-5"
      >
        ← BACK
      </Link>
      <div className="eyebrow mb-2">SIGN IN</div>
      <h1 className="display-xl">
        Save your{" "}
        <span style={{ color: "var(--color-pink)" }}>streak.</span>
      </h1>
      <p
        className="mt-3 text-[15px] leading-[1.55] max-w-[480px]"
        style={{ color: "var(--color-ink-soft)" }}
      >
        Enter your email — we'll send a magic link. No password to remember,
        no account form. Your local progress will sync up after you click the
        link.
      </p>

      {status === "sent" ? (
        <div
          className="paper-card mt-8 p-6"
          style={{ background: "var(--color-lime)" }}
        >
          <div className="eyebrow mb-2">★ CHECK YOUR EMAIL</div>
          <div className="font-display text-[22px] mb-2 tracking-wide">
            LINK SENT TO {email.toUpperCase()}
          </div>
          <p className="text-[14px] leading-[1.55]">
            Click the link from any browser to finish signing in. Then come
            back here — your progress will appear.
          </p>
          <button
            onClick={() => setStatus("idle")}
            className="btn-arcade btn-paper btn-sm mt-5"
          >
            USE A DIFFERENT EMAIL
          </button>
        </div>
      ) : (
        <form
          onSubmit={submit}
          className="paper-card mt-8 p-6"
          style={{ background: "#fffaf0" }}
        >
          <label className="block">
            <div className="eyebrow mb-2">EMAIL</div>
            <input
              type="email"
              required
              autoFocus
              autoComplete="email"
              spellCheck={false}
              className="input-paper"
              placeholder="you@school.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={status === "sending"}
            />
          </label>
          {status === "error" && (
            <div
              className="font-mono text-[12px] mt-3"
              style={{ color: "var(--color-tomato)" }}
            >
              ✗ {errorMsg || "Something went wrong. Try again."}
            </div>
          )}
          <div className="mt-5 flex items-center justify-between gap-3 flex-wrap">
            <p
              className="font-mono text-[10px] uppercase tracking-[0.14em]"
              style={{ color: "var(--color-ink-soft)" }}
            >
              ✉ magic link · no password
            </p>
            <button
              type="submit"
              disabled={status === "sending" || !email}
              className="btn-arcade btn-pink"
            >
              {status === "sending" ? "SENDING…" : "▶ SEND LINK"}
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
