"use client";

import { useEffect, useState } from "react";
import {
  getSupabaseBrowserClient,
  supabaseConfigured,
} from "./supabase/client";

export interface SessionUser {
  id: string;
  email: string | null;
}

export function useSession() {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    if (!supabaseConfigured) {
      setHydrated(true);
      return;
    }
    const supabase = getSupabaseBrowserClient();
    supabase.auth.getUser().then(({ data }) => {
      if (data.user) {
        setUser({ id: data.user.id, email: data.user.email ?? null });
      }
      setHydrated(true);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_evt, session) => {
      if (session?.user) {
        setUser({ id: session.user.id, email: session.user.email ?? null });
      } else {
        setUser(null);
      }
    });
    return () => {
      sub.subscription.unsubscribe();
    };
  }, []);

  return { user, hydrated, configured: supabaseConfigured };
}
