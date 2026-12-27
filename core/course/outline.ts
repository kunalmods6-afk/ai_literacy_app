// Builds the small course outline (ids, titles, icons, links) from the full catalog.
// Call it in server code and pass the result to browser components as props: it's a few KB,
// while the full catalog is every lesson's content.

import { MODULES } from "../modules/registry";
import { COURSE, MODULE_1_CARD, UNITS } from "./catalog";
import type { CourseOutline, CourseShape } from "./overview";

export function courseOutline(): CourseOutline {
  const basics = MODULES.map((m, i) => ({
    id: `1.${i + 1}`,
    module: 1,
    lesson: i + 1,
    title: m.title,
    icon: m.icon,
    href: `/modules/${m.id}`,
    basicsId: m.id,
  }));
  const rest = COURSE.flatMap((m) =>
    m.lessons.map((l) => ({ id: l.id, module: m.number, lesson: l.number, title: l.title, icon: l.icon, href: `/course/${m.number}/${l.number}` })),
  );
  return {
    lessons: [...basics, ...rest],
    modules: [
      { number: 1, title: MODULE_1_CARD.title, icon: MODULE_1_CARD.icon, lessonIds: basics.map((b) => b.id) },
      ...COURSE.map((m) => ({ number: m.number, title: m.title, icon: m.icon, lessonIds: m.lessons.map((l) => l.id) })),
    ],
    units: UNITS.map((u) => ({ number: u.number, title: u.title, modules: [...u.modules] })),
  };
}

/** The outline without its lesson titles and links, for pages that only need to work out badges. */
export function courseShape(): CourseShape {
  const { modules, units } = courseOutline();
  return { modules: modules.map(({ number, lessonIds }) => ({ number, lessonIds })), units };
}
