import { NOTICE_DRAFT_WARNING, PARENT_NOTICE } from "@/core/accounts/notice";

/** The parent privacy notice, laid out as short sections. Used on /privacy and the consent screen. */
export default function NoticeText() {
  return (
    <div className="space-y-5">
      <p className="rounded-2xl bg-warn-soft px-4 py-3 text-sm font-bold text-warn">{NOTICE_DRAFT_WARNING}</p>
      {PARENT_NOTICE.map((section) => (
        <section key={section.heading} className="space-y-2">
          <h3 className="text-lg font-black">{section.heading}</h3>
          <ul className="list-disc space-y-1.5 pl-5 font-semibold text-muted marker:text-primary">
            {section.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
