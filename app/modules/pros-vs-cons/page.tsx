import type { Metadata } from "next";
import ProsConsModule from "@/components/pros-vs-cons/ProsConsModule";

export const metadata: Metadata = {
  title: "Module 3: Pros vs Cons · AI Explorers",
};

export default function ProsConsPage() {
  return <ProsConsModule />;
}
