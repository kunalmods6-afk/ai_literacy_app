import type { Metadata } from "next";
import TourBoard from "@/components/tour/TourBoard";
import { TOUR_PICTURES } from "@/components/tour/pictures";

// AI in one hour: the best of the course in eight stops, for new students, visitors and judges.

export const metadata: Metadata = {
  title: "AI in one hour · Alzara",
  description: "Eight big questions about AI, each answered by trying something.",
};

export default function TourPage() {
  return <TourBoard pictures={TOUR_PICTURES.map((Picture, i) => <Picture key={i} />)} />;
}
