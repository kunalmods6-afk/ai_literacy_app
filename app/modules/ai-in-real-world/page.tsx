import type { Metadata } from "next";
import RealWorldModule from "@/components/ai-in-real-world/RealWorldModule";

export const metadata: Metadata = {
  title: "Lesson 2: AI in the Real World · AI Explorers",
};

export default function RealWorldPage() {
  return <RealWorldModule />;
}
