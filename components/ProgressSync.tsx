"use client";

import { useEffect, useRef } from "react";
import {
  getSupabaseBrowserClient,
  supabaseConfigured,
} from "@/lib/supabase/client";
import {
  getLocalUpdatedAt,
  replaceLocalProgress,
  snapshotProgress,
} from "@/lib/storage";
import { useSession } from "@/lib/useSession";
import type { AppProgress } from "@/lib/types";

const PUSH_DEBOUNCE_MS = 1500;
const SAVED_LAST_PULL = "ap-stats-review:lastPullAt";

export default function ProgressSync() {
  const { user, hydrated, configured } = useSession();
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pulledForUserRef = useRef<string | null>(null);

  // 1) On sign-in, reconcile server <-> local once.
  useEffect(() => {
    if (!configured || !hydrated || !user) return;
    if (pulledForUserRef.current === user.id) return;
    pulledForUserRef.current = user.id;

    (async () => {
      try {
        const supabase = getSupabaseBrowserClient();
        const { data, error } = await supabase
          .from("user_progress")
          .select("data, updated_at")
          .eq("user_id", user.id)
          .maybeSingle();
        if (error) {
          console.warn("[sync] pull failed", error.message);
          return;
        }
        const local = snapshotProgress();
        const localTs = getLocalUpdatedAt();
        const localEmpty =
          Object.keys(local.units).length === 0 &&
          local.exams.length === 0 &&
          (local.daily?.length ?? 0) === 0 &&
          local.mistakes.length === 0;

        if (!data) {
          // First sign-in for this user → seed server with whatever's local.
          if (!localEmpty) await pushNow(user.id, local);
          window.localStorage.setItem(SAVED_LAST_PULL, new Date().toISOString());
          return;
        }

        const serverData = data.data as AppProgress;
        const serverTs = data.updated_at as string;

        // Decide: server wins when newer; otherwise push local.
        const localIso = localTs ?? "1970-01-01T00:00:00Z";
        if (new Date(serverTs).getTime() > new Date(localIso).getTime()) {
          replaceLocalProgress(serverData, serverTs);
        } else if (!localEmpty) {
          await pushNow(user.id, local);
        }
        window.localStorage.setItem(SAVED_LAST_PULL, new Date().toISOString());
      } catch (e) {
        console.warn("[sync] reconcile error", e);
      }
    })();
  }, [configured, hydrated, user]);

  // 2) On every local progress change while signed in, debounce push.
  useEffect(() => {
    if (!configured || !user) return;
    function onChange() {
      if (!user) return;
      if (debounceRef.current) clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(() => {
        pushNow(user.id, snapshotProgress()).catch((e) =>
          console.warn("[sync] push failed", e),
        );
      }, PUSH_DEBOUNCE_MS);
    }
    window.addEventListener("ap-stats-progress-change", onChange);
    return () => {
      window.removeEventListener("ap-stats-progress-change", onChange);
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [configured, user]);

  // 3) On sign-out, allow another reconcile when they sign back in.
  useEffect(() => {
    if (!user) pulledForUserRef.current = null;
  }, [user]);

  return null;
}

async function pushNow(userId: string, progress: AppProgress) {
  const supabase = getSupabaseBrowserClient();
  const { error } = await supabase
    .from("user_progress")
    .upsert(
      { user_id: userId, data: progress },
      { onConflict: "user_id" },
    );
  if (error) {
    console.warn("[sync] upsert failed", error.message);
    return;
  }
}
