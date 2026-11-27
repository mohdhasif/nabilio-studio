"use client";

import { useSyncExternalStore } from "react";

/**
 * Subscribe to a CSS media query. The server snapshot is always `false`, so the first client
 * render matches the server HTML and the real value applies straight after hydration.
 */
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

export const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
