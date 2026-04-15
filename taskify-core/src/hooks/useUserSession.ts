'use client';

import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'taskify_v1_store';

interface SessionStore {
  userId: string | null;
}

function readStore(): SessionStore {
  if (typeof window === 'undefined') return { userId: null };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { userId: null };
    return JSON.parse(raw) as SessionStore;
  } catch {
    return { userId: null };
  }
}

function writeStore(data: SessionStore): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

/**
 * Hook to persist the "simulated" active user across refreshes.
 * Uses the `taskify_v1_store` localStorage key per spec §Clarifications.
 */
export function useUserSession() {
  const [userId, setUserIdState] = useState<string | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const store = readStore();
    setUserIdState(store.userId);
    setIsHydrated(true);
  }, []);

  const setUserId = useCallback((id: string | null) => {
    setUserIdState(id);
    writeStore({ userId: id });
  }, []);

  const logout = useCallback(() => {
    setUserId(null);
  }, [setUserId]);

  return { userId, setUserId, logout, isHydrated };
}
