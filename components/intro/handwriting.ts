// The handwritten word "alzara" as one continuous pen stroke.
// Hand-placed points (in a 400 x 180 box, baseline y = 150) are smoothed into curves, then
// sampled into evenly spaced points so the pen can move along the word at a steady speed.

type P = [number, number];

// One stroke: a - l - z - a - r - a, joined like cursive.
const STROKE: P[] = [
  // lead-in
  [8, 140], [24, 118], [40, 101], [58, 94], [77, 101],
  // a
  [62, 93], [46, 97], [35, 112], [32, 130], [38, 146], [50, 152], [62, 146], [72, 130], [77, 110],
  [80, 96], [79, 120], [81, 142], [87, 151], [97, 149],
  // l (tall loop)
  [109, 134], [121, 108], [131, 74], [135, 45], [131, 28], [123, 27], [118, 42], [118, 82], [120, 120], [124, 144], [133, 152], [143, 148],
  // z
  [148, 124], [152, 100], [168, 95], [184, 98], [168, 122], [153, 150], [170, 147], [187, 151], [199, 145],
  // a
  [223, 122], [234, 103], [247, 95], [257, 101], [241, 93], [225, 97], [214, 112], [211, 130], [217, 146], [229, 152], [241, 146], [251, 130], [256, 110],
  [259, 96], [258, 120], [260, 142], [266, 151], [276, 148],
  // r
  [284, 122], [288, 102], [293, 95], [299, 103], [307, 98], [313, 104], [313, 128], [315, 147], [324, 151],
  // a
  [345, 126], [355, 105], [367, 95], [377, 101], [361, 93], [345, 97], [334, 112], [331, 130], [337, 146], [349, 152], [361, 146], [371, 130], [376, 110],
  [379, 96], [378, 120], [380, 142], [386, 151], [398, 148], [412, 138],
];

export const WORD_BOX = { width: 420, height: 180 };

/** Evenly spaced points along the smoothed stroke, about 1 unit apart. */
export function sampleStroke(): P[] {
  const pts = STROKE;
  const dense: P[] = [];
  // Catmull-Rom spline (tension 0.5) through every point.
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    const c1: P = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: P = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    for (let s = 0; s < 24; s++) {
      const t = s / 24;
      const u = 1 - t;
      dense.push([
        u * u * u * p1[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * p2[0],
        u * u * u * p1[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * p2[1],
      ]);
    }
  }
  dense.push(pts[pts.length - 1]);

  // Re-sample at even spacing.
  const out: P[] = [dense[0]];
  let carry = 0;
  for (let i = 1; i < dense.length; i++) {
    const [ax, ay] = dense[i - 1];
    const [bx, by] = dense[i];
    const seg = Math.hypot(bx - ax, by - ay);
    let d = 1 - carry;
    while (d <= seg) {
      out.push([ax + ((bx - ax) * d) / seg, ay + ((by - ay) * d) / seg]);
      d += 1;
    }
    carry = seg - (d - 1);
  }
  return out;
}
