import Link from "next/link";
import { HomeLinks, HomeStart } from "@/components/home/HomeButtons";
import Playground from "@/components/home/Playground";
import ReturningHome from "@/components/home/ReturningHome";
import { courseOutline } from "@/core/course/outline";
import { COURSE, lessonCount } from "@/core/course/catalog";
import { modulePlays } from "@/core/course/playNext";
import { GAMES } from "@/core/games/catalog";
import { LABS } from "@/core/lab/labs";

// The home page is one screen on a laptop. New visitors see what this is, one main button and a small
// AI to train. Students who have started see what's next and their network (ReturningHome). Both get
// the quiet links into the rest of the site underneath.

export default function HomePage() {
  const outline = courseOutline();
  const modules = COURSE.length + 1;

  return (
    <div id="home" className="flex flex-col justify-center gap-10 lg:min-h-[calc(100svh-8rem-2px)]">
      <ReturningHome outline={outline} plays={modulePlays(outline.lessons)}>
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
          <p className="mt-6 text-muted">
            Only have an hour?{" "}
            <Link href="/tour" className="font-medium text-primary underline-offset-4 hover:underline">
              Take the one-hour tour ›
            </Link>
          </p>
        </div>
          <Playground />
        </div>
      </ReturningHome>
      <HomeLinks outline={outline} moduleCount={modules} gameCount={GAMES.length} labCount={LABS.length} />
    </div>
  );
}
