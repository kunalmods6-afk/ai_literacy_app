import type { Metadata } from "next";
import CertificateView from "@/components/course/CertificateView";
import { courseOutline } from "@/core/course/outline";

export const metadata: Metadata = { title: "Certificate · Alzara" };

export default function CertificatePage() {
  return <CertificateView outline={courseOutline()} />;
}
