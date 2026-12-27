"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";

// The home page's opening shot: a real camera move rendered in Blender (blender/scripts/pen_film.py).
// The still is the film's first frame, so it loads fast and the video can take over from it
// without a visible cut. The film plays once and stays on its last frame. People who ask their
// device for less motion, or to save data, just see the still.
export default function HeroFilm({ still, film, alt }: { still: StaticImageData; film: string; alt: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduce || saveData) return;

    // Start loading only after the page itself has finished, so the film never slows the first view.
    let cancelled = false;
    const start = () => {
      if (cancelled) return;
      v.src = film;
      v.play().catch(() => {}); // autoplay can be refused; the still stays, which is fine
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener("load", start);
    };
  }, [film]);

  return (
    <>
      <Image src={still} alt={alt} fill preload placeholder="blur" sizes="100vw" className="object-cover object-[72%_center] sm:object-center" />
      <video
        ref={video}
        muted
        playsInline
        preload="none"
        aria-hidden
        tabIndex={-1}
        onPlaying={() => setPlaying(true)}
        className={`absolute inset-0 h-full w-full object-cover object-[72%_center] sm:object-center ${playing ? "opacity-100" : "opacity-0"}`}
      />
    </>
  );
}
