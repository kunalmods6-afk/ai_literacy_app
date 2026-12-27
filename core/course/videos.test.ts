import { existsSync, readFileSync, statSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { COURSE } from "./catalog";
import { lessonVideo, videoFile, videoIds } from "./videos";

const file = (id: string, kind: "mp4" | "vtt" | "jpg") => `public${videoFile(id, kind)}`;
const lessons = new Set(["1.1", "1.2", "1.3", "1.4", ...COURSE.flatMap((m) => m.lessons.map((l) => l.id))]);

describe("lesson videos", () => {
  it("has nothing for a lesson without a video", () => {
    expect(lessonVideo("99.1")).toBeNull();
    expect(lessonVideo("toString")).toBeNull();
  });

  it("only lists real lessons, with a title and a length of about 35 seconds", () => {
    for (const id of videoIds()) {
      const v = lessonVideo(id)!;
      expect(lessons.has(id), id).toBe(true);
      expect(v.title.length, id).toBeGreaterThan(3);
      expect(v.seconds, id).toBeGreaterThanOrEqual(28);
      expect(v.seconds, id).toBeLessThanOrEqual(42);
    }
  });

  it("has a small video, captions and a cover picture for everything it lists", () => {
    for (const id of videoIds()) {
      for (const kind of ["mp4", "vtt", "jpg"] as const) expect(existsSync(file(id, kind)), `${id}.${kind}`).toBe(true);
      expect(statSync(file(id, "mp4")).size, `${id} is too big`).toBeLessThan(6_000_000);
      expect(readFileSync(file(id, "vtt"), "utf8").startsWith("WEBVTT"), `${id} captions`).toBe(true);
    }
  });
});
