// Finds the parts of the page the intro's particles build: the header, boxes, headings, buttons,
// pictures. Boxes with a background are "shells": their particles trace the outline first and
// their contents appear inside them afterwards. Browser-only helper for AlzaraIntro.

export type Target = {
  el: HTMLElement;
  rect: DOMRect;
  shell: boolean;
  revealAt: number;
};

const LEAF_TAGS = new Set(["P", "H1", "H2", "H3", "H4", "H5", "H6", "A", "BUTTON", "IMG", "SVG", "INPUT", "LABEL", "SPAN", "SELECT", "TEXTAREA"]);

function hasBox(el: Element) {
  const s = getComputedStyle(el);
  const bg = s.backgroundColor;
  const hasBg = bg !== "transparent" && !/rgba\(.*,\s*0\)$/.test(bg);
  return hasBg || parseFloat(s.borderTopWidth) > 0 || parseFloat(s.borderBottomWidth) > 0;
}
const hasOwnText = (el: Element) =>
  Array.from(el.childNodes).some((c) => c.nodeType === Node.TEXT_NODE && (c.textContent ?? "").trim() !== "");
const hasContent = (el: Element) =>
  (el.textContent ?? "").trim() !== "" || el.querySelector("img, svg, canvas, input, select, textarea, video") !== null || hasBox(el);

export function collectTargets(): { targets: Target[]; rest: HTMLElement[] } {
  const vh = window.innerHeight;
  const targets: Target[] = [];
  const rest: HTMLElement[] = [];
  const walk = (el: HTMLElement, depth: number) => {
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return;
    if (r.bottom < 0 || r.top > vh) {
      rest.push(el);
      return;
    }
    const kids = Array.from(el.children).filter((k): k is HTMLElement => k instanceof HTMLElement);
    const expand =
      depth < 6 && kids.length >= 1 && !LEAF_TAGS.has(el.tagName) && !hasOwnText(el) && (r.height > 110 || kids.length >= 2) && targets.length < 48;
    if (!expand) {
      if (hasContent(el)) targets.push({ el, rect: r, shell: false, revealAt: 0 });
      return;
    }
    if (hasBox(el)) targets.push({ el, rect: r, shell: true, revealAt: 0 });
    kids.forEach((k) => walk(k, depth + 1));
  };
  for (const sel of ["body > header", "body > main", "body > footer"]) {
    const el = document.querySelector<HTMLElement>(sel);
    if (el) walk(el, 0);
  }
  return { targets, rest };
}

/** k = 0 hidden (blurred, slightly low and small) .. 1 normal; 1 removes the inline styles. */
export function setStyles(el: HTMLElement, k: number) {
  if (k >= 1) {
    el.style.removeProperty("opacity");
    el.style.removeProperty("transform");
    el.style.removeProperty("filter");
    return;
  }
  el.style.opacity = String(k);
  el.style.transform = `translateY(${(1 - k) * 10}px) scale(${0.97 + 0.03 * k})`;
  el.style.filter = `blur(${(1 - k) * 6}px)`;
}

export function cssColor(name: string, fallback: [number, number, number]): [number, number, number] {
  const v = getComputedStyle(document.documentElement).getPropertyValue(name);
  const m = v.match(/#([0-9a-f]{6})/i);
  if (!m) return fallback;
  return [parseInt(m[1].slice(0, 2), 16), parseInt(m[1].slice(2, 4), 16), parseInt(m[1].slice(4, 6), 16)];
}
