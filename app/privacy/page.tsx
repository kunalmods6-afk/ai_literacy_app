import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import NoticeText from "@/components/accounts/NoticeText";

export const metadata: Metadata = {
  title: "Privacy · Alzara",
};

export default function PrivacyPage() {
  return (
    <article data-page data-unit={2} className="space-y-10">
      <PageBanner
        unit={2}
        art={17}
        title="Privacy at Alzara"
        lead="For parents and guardians. Every lesson works without an account. If you make one for your child, here is exactly what happens with their information."
      />
      <div className="mx-auto max-w-3xl rounded-3xl bg-surface p-6 sm:p-10">
        <NoticeText />
      </div>
    </article>
  );
}
