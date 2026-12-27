"use client";

// The round speaker button. Put it anywhere inside an element marked `data-read-area` and it reads
// out every piece of text marked `data-read` in there. It stays hidden (but keeps its place, so
// nothing moves) on a computer with no English voice of its own.

import { useEffect, useId } from "react";
import { startReading, stopReading, useCanListen, useIsPlaying } from "./speech";

export default function Listen({ to, className = "" }: { /** Finishes "Listen to the …" for screen readers. */ to: string; className?: string }) {
  const id = useId();
  const canListen = useCanListen();
  const playing = useIsPlaying(id);
  useEffect(() => () => stopReading(id), [id]);

  const label = playing ? "Stop reading" : `Listen to the ${to}`;
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      data-playing={playing || undefined}
      onClick={(e) => {
        if (playing) return stopReading(id);
        const area = e.currentTarget.closest("[data-read-area]");
        if (area) startReading(id, area);
      }}
      className={`listen shrink-0 ${canListen ? "" : "invisible"} ${className}`}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        {playing ? (
          <rect x="7" y="7" width="10" height="10" rx="1.5" fill="currentColor" />
        ) : (
          <>
            <path d="M4 9.5 V14.5 H7.5 L12.5 18.5 V5.5 L7.5 9.5 Z" fill="currentColor" />
            <path d="M16 9 A4.2 4.2 0 0 1 16 15 M18.6 6.4 A8 8 0 0 1 18.6 17.6" />
          </>
        )}
      </svg>
    </button>
  );
}
