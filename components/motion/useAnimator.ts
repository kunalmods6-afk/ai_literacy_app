// Runs something frame by frame, like a robot walking or an AI practicing. Starting a new one or
// leaving the page stops the last one, so a student can always interrupt. For people who ask
// their computer for less motion, it jumps straight to the end.

"use client";

import { useCallback, useEffect, useRef } from "react";

/** `step` gets the milliseconds since the start and returns true when it's finished. */
export type Step = (ms: number) => boolean;

export function useAnimator() {
  const frame = useRef(0);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const stop = useCallback(() => cancelAnimationFrame(frame.current), []);
  const play = useCallback((step: Step) => {
    cancelAnimationFrame(frame.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      step(Infinity);
      return;
    }
    const began = performance.now();
    const tick = (now: number) => {
      // `step` may start another animation, so only ask for a frame if this one isn't finished.
      if (!step(Math.max(0, now - began))) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  }, []);
  return { play, stop };
}
