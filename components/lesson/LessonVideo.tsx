"use client";

// The "Watch" thumbnail at the top of a lesson. Pressing it opens the lesson's short video in a
// pop-up panel. The video file isn't downloaded until then, and closing the panel stops it.

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { videoFile, type LessonVideoInfo } from "@/core/course/videos";
import { stopReading } from "./speech";

export default function LessonVideo({ video }: { video: LessonVideoInfo }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open) dialog.current?.showModal();
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          stopReading();
          setOpen(true);
        }}
        aria-label={`Watch the video: ${video.title} (${video.seconds} seconds)`}
        className="group ml-auto flex shrink-0 items-center gap-3 rounded-2xl text-right"
      >
        <span className="hidden leading-tight sm:block">
          <span className="block font-semibold group-hover:underline group-hover:underline-offset-4">Watch the video</span>
          <span className="block text-sm text-muted">{video.seconds} seconds</span>
        </span>
        <span className="relative block aspect-video w-24 overflow-hidden rounded-xl border border-line sm:w-28">
          <Image src={videoFile(video.id, "jpg")} alt="" fill sizes="112px" className="object-cover" />
          <span className="absolute inset-0 grid place-items-center">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-[#1d1f27] shadow-md">
              <svg viewBox="0 0 24 24" className="ml-0.5 h-4 w-4" fill="currentColor" aria-hidden>
                <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5z" />
              </svg>
            </span>
          </span>
        </span>
      </button>

      {open && (
        <dialog
          ref={dialog}
          aria-labelledby="lesson-video-title"
          onClose={() => setOpen(false)}
          // Clicking the dark area outside the panel closes it.
          onClick={(e) => {
            if (e.target === dialog.current) dialog.current.close();
          }}
          className="m-auto w-[min(64rem,94vw,calc((100svh-9rem)*16/9))] overflow-hidden rounded-3xl bg-surface p-0 text-ink backdrop:bg-black/60"
        >
          <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <h2 id="lesson-video-title" className="text-lg sm:text-xl">
              {video.title}
            </h2>
            <button type="button" onClick={() => dialog.current?.close()} className="btn-secondary shrink-0 rounded-xl px-4 py-2 text-sm font-semibold">
              Close
            </button>
          </div>
          <video
            autoPlay
            controls
            playsInline
            width={1280}
            height={720}
            poster={videoFile(video.id, "jpg")}
            className="block aspect-video h-auto w-full bg-black"
          >
            <source src={videoFile(video.id, "mp4")} type="video/mp4" />
            <track src={videoFile(video.id, "vtt")} kind="captions" srcLang="en" label="English" default />
            Your browser can&apos;t play this video. The lesson below covers the same ideas.
          </video>
        </dialog>
      )}
    </>
  );
}
