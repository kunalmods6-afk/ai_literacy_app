import Link from "next/link";
import { HomeLinks, HomeStart } from "@/components/home/HomeButtons";
import Playground from "@/components/home/Playground";
import { courseOutline } from "@/core/course/outline";
import { COURSE, lessonCount } from "@/core/course/catalog";
import { GAMES } from "@/core/games/catalog";

// The home page is one screen on a laptop: what this is and one main button on the left, a small
// AI you can train on the right, and quiet links into the rest of the site underneath.

export default function HomePage() {
  const outline = courseOutline();
  const modules = COURSE.length + 1;

  return (
    <div id="home" className="flex flex-col justify-center gap-10 lg:min-h-[calc(100svh-8rem-2px)]">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <div>
          <h1 className="text-[2.5rem] sm:text-[3.5rem]">Learn how AI works by doing it</h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-muted sm:text-xl sm:leading-relaxed">
            {lessonCount()} short, hands-on lessons for middle schoolers. Free, and no account needed.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <HomeStart outline={outline} />
            <Link href="/guide" className="btn-secondary px-6 py-3.5 text-lg">
              For parents and teachers
            </Link>
          </div>
        </div>
        <Playground />
      </div>
      <HomeLinks outline={outline} moduleCount={modules} gameCount={GAMES.length} />
    </div>
  );
}
