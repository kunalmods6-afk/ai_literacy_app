import type { Metadata } from "next";
import WhatIsAiModule from "@/components/what-is-ai/WhatIsAiModule";

export const metadata: Metadata = {
  title: "Lesson 1: What is AI? · AI Explorers",
};

export default function WhatIsAiPage() {
  return <WhatIsAiModule />;
}
