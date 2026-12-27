"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";

// Wraps a section so it rises gently into place the first time it scrolls into view, once.
// Only a section that starts below the screen is hidden, and only by this script, which also
// reveals it; without JavaScript everything just shows. The look is `.reveal` in app/globals.css.
export default function Reveal({
  as: Tag = "div",
  className = "",
  children,
  ...rest
}: {
  as?: ElementType;
  className?: string;
  children: ReactNode;
} & Record<string, unknown>) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    // Sections already on screen when the page opens are left alone: they never flash or hide.
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.dataset.pending = "";
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          delete el.dataset.pending;
          io.disconnect();
        }
      },
      // Start a little before the section is fully on screen, so it is settled by the time you read it.
      { rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      delete el.dataset.pending;
    };
  }, []);

  return (
    <Tag ref={ref} className={`reveal ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
