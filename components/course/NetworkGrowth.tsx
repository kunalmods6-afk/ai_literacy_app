"use client";

// On finish screens: the module's neuron with the piece you just earned filling in, and what that
// means for the network. Links to the whole map.

import Link from "next/link";
import { unitOfModule } from "@/components/art/ModuleArt";
import { moduleNeuron } from "@/core/course/network";
import type { CourseShape } from "@/core/course/overview";
import { useCourseProgress } from "@/services/progress/localCourseStore";
import { useProgress } from "@/services/progress/localProgressStore";
import { useQuizResults } from "@/services/progress/localQuizStore";
import Neuron from "./Neuron";

/** `id` is a lesson like "7.3", or "7.q" for a module check ("1.q" for the AI Basics quiz). */
export default function NetworkGrowth({ shape, id }: { shape: CourseShape; id: string }) {
  const { progress: basics } = useProgress();
  const { progress } = useCourseProgress();
  const [module, part] = id.split(".");
  const number = Number(module);
  const { results } = useQuizResults();
  const n = moduleNeuron(shape, number, basics, progress, results["ai-basics"]);
  const unit = unitOfModule(number);
  const left = n.total - n.done;

  const [title, note] =
    part === "q" && n.passed && n.state === "lit"
      ? ["Gold check earned", `Module ${number} is finished and checked.`]
      : n.state === "lit"
        ? [`Module ${number} is lit`, unit < 6 ? `Its signal now reaches every module in Unit ${unit + 1}.` : "It's in the last layer of your network."]
        : [`${n.done} of ${n.total} lessons`, left === 1 ? `One more lesson lights up Module ${number}.` : `${left} more lessons light up Module ${number}.`];

  return (
    <Link href="/modules" data-unit={unit} className="card-link flex items-center gap-5 rounded-3xl bg-surface p-5 sm:p-6">
      <Neuron neuron={n} fresh={part === "q" ? undefined : Number(part) - 1} className="h-24 w-24" />
      <span className="min-w-0">
        <span className="block text-xl leading-tight font-semibold tracking-[-0.015em]">{title}</span>
        <span className="mt-1 block leading-snug text-muted">{note}</span>
        <span className="mt-2 block font-medium text-primary">See your network ›</span>
      </span>
    </Link>
  );
}
