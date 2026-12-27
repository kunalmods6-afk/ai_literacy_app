import type { Metadata } from "next";
import ParentArea from "@/components/accounts/ParentArea";
import { courseOutline } from "@/core/course/outline";

export const metadata: Metadata = {
  title: "For parents · Alzara",
};

export default function ParentsPage() {
  return (
    <div data-page data-unit={1}>
      <ParentArea outline={courseOutline()} />
    </div>
  );
}
