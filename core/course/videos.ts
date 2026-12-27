// The short videos that go with lessons. videos.json lists the finished ones: the video maker adds a
// line there each time it copies a new video into public/videos/lessons/.

import list from "./videos.json";

export interface LessonVideoInfo {
  /** The lesson it belongs to, like "7.1". Also the name of its files. */
  id: string;
  title: string;
  seconds: number;
}

const VIDEOS: Record<string, { title: string; seconds: number }> = list;

/** The video for a lesson, or null if it hasn't been made yet. */
export function lessonVideo(id: string): LessonVideoInfo | null {
  return Object.hasOwn(VIDEOS, id) ? { id, ...VIDEOS[id] } : null;
}

export const videoIds = () => Object.keys(VIDEOS);

/** Where a video's file is: the video itself, its captions, or the picture shown before it plays. */
export const videoFile = (id: string, kind: "mp4" | "vtt" | "jpg") => `/videos/lessons/${id}.${kind}`;
