import type { Metadata } from "next";
import BadgesView from "@/components/course/BadgesView";
import { courseOutline } from "@/core/course/outline";

export const metadata: Metadata = { title: "Badges · Alzara" };

export default function BadgesPage() {
  return <BadgesView outline={courseOutline()} />;
}
