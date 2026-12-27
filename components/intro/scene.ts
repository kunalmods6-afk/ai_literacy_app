// Drawing helpers for the opening animation: timing curves, the deep-space background
// (nebula, Milky Way, stars with lens spikes, vignette), glow sprites, film grain and the planet.
// Browser-only; used by AlzaraIntro.tsx.

// ---------- timing ----------
function bezier(x1: number, y1: number, x2: number, y2: number) {
  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 8; i++) {
      const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
      const f = ((ax * t + bx) * t + cx) * t - x;
      const d = (3 * ax * t + 2 * bx) * t + cx;
      if (Math.abs(f) < 1e-5 || d === 0) break;
      t -= f / d;
    }
    const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
    return ((ay * t + by) * t + cy) * t;
  };
}
export const easeOut = bezier(0.23, 1, 0.32, 1);
export const easeInOut = bezier(0.77, 0, 0.175, 1);
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export const ramp = (t: number, [a, b]: readonly [number, number]) => clamp01((t - a) / (b - a));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const smooth = (x: number) => {
  const k = clamp01(x);
  return k * k * (3 - 2 * k);
};
export function rand(seed: number) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function canvas(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(w));
  c.height = Math.max(1, Math.round(h));
  return c;
}

// ---------- sprites ----------
/** Soft round glow. stops: [offset, "r,g,b", alpha] */
export function glowSprite(stops: [number, string, number][], size = 64) {
  const c = canvas(size, size);
  const g = c.getContext("2d")!;
  const h = size / 2;
  const grd = g.createRadialGradient(h, h, 0, h, h, h);
  for (const [o, rgb, a] of stops) grd.addColorStop(o, `rgba(${rgb},${a})`);
  g.fillStyle = grd;
  g.fillRect(0, 0, size, size);
  return c;
}

/** An out-of-focus disc like a real lens makes: flat inside, slightly brighter rim. */
export function bokehSprite(size = 96) {
  const c = canvas(size, size);
  const g = c.getContext("2d")!;
  const h = size / 2;
  const grd = g.createRadialGradient(h, h, 0, h, h, h);
  grd.addColorStop(0, "rgba(170,225,255,0.35)");
  grd.addColorStop(0.78, "rgba(170,225,255,0.45)");
  grd.addColorStop(0.9, "rgba(200,240,255,0.7)");
  grd.addColorStop(1, "rgba(200,240,255,0)");
  g.fillStyle = grd;
  g.beginPath();
  g.arc(h, h, h, 0, Math.PI * 2);
  g.fill();
  return c;
}

export function noiseTile(size = 160) {
  const c = canvas(size, size);
  const g = c.getContext("2d")!;
  const img = g.createImageData(size, size);
  for (let i = 0; i < size * size; i++) {
    const v = Math.floor(rand(i * 0.731) * 255);
    img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = v;
    img.data[i * 4 + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  return c;
}

// ---------- deep space ----------
const STAR_COLORS = ["155,176,255", "202,215,255", "248,247,255", "255,244,234", "255,210,161"];

export type TwinkleStar = { x: number; y: number; r: number; c: string; ph: number };

/** Paints the whole background once (it never changes) and returns stars that twinkle on top. */
export function paintSky(W: number, H: number, dpr: number): { img: HTMLCanvasElement; twinkle: TwinkleStar[] } {
  const c = canvas(W * dpr, H * dpr);
  const g = c.getContext("2d")!;
  g.scale(dpr, dpr);
  const base = g.createRadialGradient(W * 0.5, H * 0.45, 0, W * 0.5, H * 0.45, Math.hypot(W, H) * 0.65);
  base.addColorStop(0, "#0a1128");
  base.addColorStop(0.5, "#050918");
  base.addColorStop(1, "#010205");
  g.fillStyle = base;
  g.fillRect(0, 0, W, H);

  // nebula clouds
  g.globalCompositeOperation = "lighter";
  const clouds: [number, number, number, string, number][] = [
    [0.18, 0.22, 0.55, "50,62,140", 0.09],
    [0.82, 0.3, 0.5, "30,90,170", 0.09],
    [0.68, 0.78, 0.6, "90,60,120", 0.06],
    [0.3, 0.75, 0.45, "30,110,150", 0.07],
    [0.55, 0.45, 0.35, "60,90,180", 0.05],
    [0.05, 0.6, 0.4, "70,55,120", 0.05],
  ];
  const M = Math.max(W, H);
  for (const [x, y, r, rgb, a] of clouds) {
    for (let k = 0; k < 5; k++) {
      const ox = (rand(x * 99 + k) - 0.5) * r * M * 0.5;
      const oy = (rand(y * 77 + k) - 0.5) * r * M * 0.35;
      const rr = r * M * (0.35 + rand(k + x) * 0.4);
      const grd = g.createRadialGradient(x * W + ox, y * H + oy, 0, x * W + ox, y * H + oy, rr);
      grd.addColorStop(0, `rgba(${rgb},${a})`);
      grd.addColorStop(0.5, `rgba(${rgb},${a * 0.4})`);
      grd.addColorStop(1, `rgba(${rgb},0)`);
      g.fillStyle = grd;
      g.fillRect(0, 0, W, H);
    }
  }

  // Milky Way: a diagonal band of very faint, dense stars
  const band = Math.round((W * H) / 260);
  for (let i = 0; i < band; i++) {
    const along = rand(i * 1.31) * 1.4 - 0.2;
    const gauss = (rand(i * 2.17) + rand(i * 3.71) + rand(i * 5.13) - 1.5) * 0.16;
    const x = (along + gauss * 0.5) * W;
    const y = (1 - along) * H * 0.95 + gauss * H;
    g.fillStyle = `rgba(${STAR_COLORS[Math.floor(rand(i * 7.1) * 5)]},${0.12 + rand(i * 4.3) * 0.35})`;
    g.fillRect(x, y, 0.8, 0.8);
  }

  // field stars: many faint, few bright
  const n = Math.round((W * H) / 3200);
  const twinkle: TwinkleStar[] = [];
  for (let i = 0; i < n; i++) {
    const x = rand(i * 3.3) * W;
    const y = rand(i * 8.9) * H;
    const m = Math.pow(rand(i * 1.7), 6);
    const r = 0.35 + m * 1.6;
    const col = STAR_COLORS[Math.floor(rand(i * 5.5) * 5)];
    g.fillStyle = `rgba(${col},${0.35 + m * 0.65})`;
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
    if (m > 0.25) twinkle.push({ x, y, r, c: col, ph: rand(i) * 6.28 });
  }
  // a few bright stars with halos and diffraction spikes
  for (let i = 0; i < 6; i++) {
    const x = rand(i * 41.3 + 2) * W;
    const y = rand(i * 17.9 + 5) * H;
    const col = STAR_COLORS[Math.floor(rand(i * 13.1) * 5)];
    const s = 18 + rand(i * 3.7) * 30;
    const halo = g.createRadialGradient(x, y, 0, x, y, s * 0.5);
    halo.addColorStop(0, `rgba(${col},0.9)`);
    halo.addColorStop(0.08, `rgba(${col},0.5)`);
    halo.addColorStop(1, `rgba(${col},0)`);
    g.fillStyle = halo;
    g.fillRect(x - s, y - s, s * 2, s * 2);
    for (const [dx, dy] of [[1, 0], [0, 1]]) {
      const spike = g.createLinearGradient(x - dx * s, y - dy * s, x + dx * s, y + dy * s);
      spike.addColorStop(0, `rgba(${col},0)`);
      spike.addColorStop(0.5, `rgba(${col},0.55)`);
      spike.addColorStop(1, `rgba(${col},0)`);
      g.strokeStyle = spike;
      g.lineWidth = 0.8;
      g.beginPath();
      g.moveTo(x - dx * s, y - dy * s);
      g.lineTo(x + dx * s, y + dy * s);
      g.stroke();
    }
  }

  // lens vignette
  g.globalCompositeOperation = "source-over";
  const vig = g.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.35, W / 2, H / 2, Math.hypot(W, H) * 0.62);
  vig.addColorStop(0, "rgba(0,0,0,0)");
  vig.addColorStop(1, "rgba(0,0,0,0.6)");
  g.fillStyle = vig;
  g.fillRect(0, 0, W, H);
  return { img: c, twinkle };
}

// ---------- planet ----------
/**
 * A banded ice-giant lit from the upper left, with an atmosphere rim and the ring's shadow
 * across it. roll tilts the bands to match the ring; open is how far the ring is tipped
 * toward us (cosine of the view angle).
 */
export function drawPlanet(ctx: CanvasRenderingContext2D, x: number, y: number, R: number, roll: number, open: number, heat: number) {
  if (R < 0.6) return;
  ctx.save();
  // atmosphere glow
  ctx.globalCompositeOperation = "lighter";
  const atm = ctx.createRadialGradient(x, y, R * 0.92, x, y, R * 1.4);
  atm.addColorStop(0, `rgba(110,190,255,${0.32 + heat * 0.4})`);
  atm.addColorStop(1, "rgba(110,190,255,0)");
  ctx.fillStyle = atm;
  ctx.beginPath();
  ctx.arc(x, y, R * 1.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = "source-over";

  ctx.beginPath();
  ctx.arc(x, y, R, 0, Math.PI * 2);
  ctx.clip();
  ctx.translate(x, y);
  ctx.rotate(roll);
  const bands = ctx.createLinearGradient(0, -R, 0, R);
  const stops: [number, string][] = [
    [0, "#b7cff2"], [0.1, "#8db2f2"], [0.17, "#5a86dd"], [0.24, "#8fb2ee"], [0.31, "#456fcc"],
    [0.4, "#3561be"], [0.46, "#7fa6ee"], [0.5, "#b9d0f4"], [0.54, "#3a66c2"], [0.6, "#6890e3"],
    [0.68, "#2d52a8"], [0.76, "#7aa0ea"], [0.84, "#24458f"], [0.92, "#3c63b8"], [1, "#16306a"],
  ];
  for (const [o, c] of stops) bands.addColorStop(o, c);
  ctx.fillStyle = bands;
  ctx.fillRect(-R, -R, R * 2, R * 2);
  // soft storm swirls
  ctx.globalAlpha = 0.18;
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.ellipse(R * 0.28, R * 0.3, R * 0.14, R * 0.05, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
  // shadow the ring throws on the globe
  ctx.strokeStyle = "rgba(3,7,24,0.42)";
  ctx.lineWidth = R * 0.14;
  ctx.beginPath();
  ctx.ellipse(0, R * 0.2, R * 1.75, R * 1.75 * open, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.rotate(-roll);
  // sunlight from the upper left, night side lower right
  const sh = ctx.createRadialGradient(-R * 0.42, -R * 0.45, R * 0.04, -R * 0.2, -R * 0.22, R * 1.45);
  sh.addColorStop(0, "rgba(255,255,255,0.42)");
  sh.addColorStop(0.22, "rgba(255,255,255,0)");
  sh.addColorStop(0.58, "rgba(2,5,18,0.22)");
  sh.addColorStop(0.82, "rgba(2,5,18,0.82)");
  sh.addColorStop(1, "rgba(2,5,18,0.97)");
  ctx.fillStyle = sh;
  ctx.fillRect(-R, -R, R * 2, R * 2);
  if (heat > 0) {
    ctx.globalCompositeOperation = "lighter";
    ctx.fillStyle = `rgba(200,235,255,${heat * 0.8})`;
    ctx.fillRect(-R, -R, R * 2, R * 2);
  }
  ctx.restore();

  // thin bright rim on the lit edge (light scattering in the atmosphere)
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.strokeStyle = "rgba(170,220,255,0.55)";
  ctx.lineWidth = Math.max(1, R * 0.025);
  ctx.beginPath();
  ctx.arc(x, y, R * 0.985, Math.PI * 0.78, Math.PI * 1.62);
  ctx.stroke();
  ctx.restore();
}
