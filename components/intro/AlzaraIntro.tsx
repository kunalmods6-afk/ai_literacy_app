"use client";

// The opening animation, shown once per visit (per browser tab session).
// 1. Deep space. A fountain pen glides in and writes "alzara" in glowing ink, sparks falling
//    from the nib. The pen slows on curves and the line swells and thins like real calligraphy.
// 2. The word crumbles from left to right along a burning edge into glowing dust.
// 3. The dust swirls into a tilted ring around a newborn planet, like Saturn: inner particles
//    orbit faster, the near side of the ring passes in front of the planet, and the planet's
//    shadow falls on the ring.
// 4. The planet collapses into a flash, the sky opens like a lens, and the ring flings its
//    particles out to every part of the page. Each part appears as its particles land.
// Everything is worked out from the elapsed time, so any single frame can be checked
// (dev only: add ?intro=1&introAt=4200 to the URL). Click, tap or press any key to skip.
// People who ask their device for less motion get a short fade of the written word instead.

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { sampleStroke, WORD_BOX } from "./handwriting";
import { bokehSprite, clamp01, drawPlanet, easeInOut, easeOut, glowSprite, lerp, noiseTile, paintSky, ramp, rand, smooth } from "./scene";
import { createFilm } from "./film";
import { loadPen, PEN_BOX, PEN_TIP } from "./pen";
import { collectTargets, cssColor, setStyles } from "./targets";

const SEEN_KEY = "alzara-intro";

// ---- timeline (ms) ----
const PEN_IN = [0, 600] as const;
const WRITE = [380, 2300] as const;
const PEN_OUT = [2300, 2700] as const;
const CHARGE = [2250, 2600] as const; // the ink glows hotter just before it crumbles
const BUILD_AT = 2200; // pick the page parts (page fully loaded by now, still hidden by the sky)
const DISINT = [2560, 3060] as const; // the crumbling edge sweeps left to right
const GATHER = 850; // dust swirling into orbit
const PLANET_GROW = [3150, 4000] as const;
const RING_SHEET = [3700, 4300] as const; // the ring fills in as the dust settles into orbit
const FLING = 5000; // ring starts releasing particles to the page
const IMPLODE = [5000, 5300] as const;
const FLASH = 5300;
const SKY_OUT = [5150, 6100] as const;
const RING_VIEW = [3200, 5000] as const; // the camera cranes up and arcs around the ring
const BARS_OUT = [5500, 6300] as const; // widescreen bars open up as the page appears
const FILM_OUT = [5700, 6500] as const; // the film look fades away, leaving the clean page
const TARGET_STAGGER = 30;
const RELEASE_WINDOW = 450;
const REVEAL = 420;

const RING = 0;
const CORE = 1;
const DUST = 2;

type Particle = {
  kind: number;
  sx: number; sy: number;
  detach: number; gather: number;
  dvx: number; dvy: number; ph: number;
  // orbit
  r: number; th0: number; om: number; h: number;
  // core
  cxo: number; cyo: number;
  // flight to the page
  target: number; release: number; dur: number;
  p0x: number; p0y: number; p1x: number; p1y: number; tx: number; ty: number; k0: number; d0: number;
  color: number; // page colour index
  size: number;
};

// glowing-dust colours (added light) before they land
const COSMIC = ["255,212,138", "246,252,255", "150,228,255", "110,168,255"];
const COSMIC_W = [1.6, 1.8, 1.3, 0.9];
const flingEase = (f: number) => 1 - Math.pow(1 - f, 3); // released at speed, slowing into place
const ALPHA = [1, 0.55, 0.22];

type Mode = "off" | "full" | "gentle";

export default function AlzaraIntro() {
  const [mode, setMode] = useState<Mode>("off");
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const skipRef = useRef<() => void>(() => {});

  // Decide before the browser paints whether the intro plays (the inline script in the layout
  // has already put up a dark cover if it will).
  useLayoutEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("alz-intro")) return;
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {}
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- decided after hydration, before the first paint
    setMode(reduce ? "gentle" : "full");
  }, []);

  useLayoutEffect(() => {
    if (mode === "off") return;
    document.documentElement.classList.remove("alz-intro");
    const root = rootRef.current!;
    const viewCanvas = canvasRef.current!;
    // the scene is drawn off screen, then shown through the film camera pass (if WebGL works)
    const film = mode === "full" ? createFilm(viewCanvas) : null;
    const canvas = film ? document.createElement("canvas") : viewCanvas;
    const ctx = canvas.getContext("2d")!;
    const dpr = Math.min(film ? 1.5 : 1.75, window.devicePixelRatio || 1);
    const W = window.innerWidth;
    const H = window.innerHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // ---------- the word ----------
    const wordW = Math.min(W * 0.84, 720);
    const s = wordW / WORD_BOX.width;
    const ox = (W - wordW) / 2;
    const oy = H * 0.46 - WORD_BOX.height * s * 0.55;
    const pts = sampleStroke().map(([x, y]) => [ox + x * s, oy + y * s] as [number, number]);
    const N = pts.length;
    const lineW = Math.max(1.6, 2.1 * s);

    // Calligraphy: a broad nib held at 40 degrees draws thick strokes one way, thin the other.
    const NIB = (40 * Math.PI) / 180;
    const Lx = new Float32Array(N), Ly = new Float32Array(N), Rx = new Float32Array(N), Ry = new Float32Array(N), Wd = new Float32Array(N);
    const sched = new Float32Array(N); // when the pen reaches each point (0..1); slower on curves
    let cost = 0;
    for (let i = 0; i < N; i++) {
      const a = pts[Math.max(0, i - 2)];
      const b = pts[Math.min(N - 1, i + 2)];
      const dir = Math.atan2(b[1] - a[1], b[0] - a[0]);
      const taper = Math.min(1, i / 30, (N - 1 - i) / 40);
      const w = lineW * (0.42 + 0.95 * Math.abs(Math.sin(dir - NIB))) * (0.35 + 0.65 * taper);
      Wd[i] = w;
      const nx = -Math.sin(dir) * w * 0.5;
      const ny = Math.cos(dir) * w * 0.5;
      Lx[i] = pts[i][0] + nx; Ly[i] = pts[i][1] + ny;
      Rx[i] = pts[i][0] - nx; Ry[i] = pts[i][1] - ny;
      const p = pts[Math.max(0, i - 4)], q = pts[i], r = pts[Math.min(N - 1, i + 4)];
      let turn = Math.abs(Math.atan2(r[1] - q[1], r[0] - q[0]) - Math.atan2(q[1] - p[1], q[0] - p[0]));
      if (turn > Math.PI) turn = 2 * Math.PI - turn;
      cost += 1 + 5 * turn;
      sched[i] = cost;
    }
    for (let i = 0; i < N; i++) sched[i] /= cost;
    const writeIdx = (t: number) => {
      if (t <= WRITE[0]) return 0;
      if (t >= WRITE[1]) return N - 1;
      const r = ramp(t, WRITE);
      const u = lerp(r, 0.5 - Math.cos(Math.PI * r) / 2, 0.5);
      let lo = 0, hi = N - 1;
      while (lo < hi) {
        const mid = (lo + hi + 1) >> 1;
        if (sched[mid] <= u) lo = mid;
        else hi = mid - 1;
      }
      return lo;
    };
    // when each point of the ink crumbles away
    const detachS = new Float32Array(N);
    for (let i = 0; i < N; i++) detachS[i] = DISINT[0] + ((pts[i][0] - ox) / wordW) * (DISINT[1] - DISINT[0]) + rand(i * 0.37) * 25;

    // ---------- the planet and its ring ----------
    const cx = W / 2;
    const cy = H * 0.47;
    const PR = Math.min(W * 0.17, H * 0.15, 125);
    const FOCAL = 1400;
    // how far the ring is tipped toward the camera, and its tilt, at time t (the camera cranes up)
    const ringOpen = (t: number) => lerp(0.14, 0.34, easeInOut(ramp(t, RING_VIEW)));
    const ringRoll = (t: number) => lerp(-0.36, -0.2, easeInOut(ramp(t, RING_VIEW)));
    const project = (u: number, v: number, h: number, o: Float32Array, t: number) => {
      const open = ringOpen(t);
      const roll = ringRoll(t);
      const depth = v * Math.sqrt(1 - open * open);
      const k = FOCAL / (FOCAL + depth);
      const X = u * k;
      const Y = (-v * open - h) * k;
      const cr = Math.cos(roll), sr = Math.sin(roll);
      o[0] = cx + X * cr - Y * sr;
      o[1] = cy + X * sr + Y * cr;
      o[2] = depth;
      o[3] = k;
    };
    const planetSize = (t: number) => easeOut(ramp(t, PLANET_GROW)) * (1 - easeInOut(ramp(t, IMPLODE)));
    const SH_U = 0.55, SH_V = 0.835; // direction of the planet's shadow across the ring plane
    const tmp = new Float32Array(6);
    const orbitXY = (p: Particle, t: number, o: Float32Array) => {
      const th = p.th0 + (p.om * t) / 1000;
      const u = p.r * Math.cos(th);
      const v = p.r * Math.sin(th);
      project(u, v, p.h, o, t);
      const along = u * SH_U + v * SH_V;
      o[5] = along > 0 && Math.abs(u * SH_V - v * SH_U) < PR * planetSize(t) ? 1 : 0;
    };

    // ---------- the camera ----------
    // One continuous take, the way a film crew would shoot it: a slow push-in while the pen
    // writes (drifting after the nib), a pull-back as the ring forms, a crash zoom into the
    // collapsing planet, then a pull-back that lands exactly on the website. A faint handheld
    // sway never quite stops until the page is there. cam = [zoom, focusX, focusY, roll, dx, dy]
    const wcy = oy + WORD_BOX.height * s * 0.55;
    const camAt = (t: number): number[] => {
      let z: number;
      if (t < 2600) z = lerp(1, 1.1, easeInOut(t / 2600));
      else if (t < 3300) z = lerp(1.1, 1.12, (t - 2600) / 700);
      else if (t < 4900) z = lerp(1.12, 0.96, easeInOut((t - 3300) / 1600));
      else if (t < 5300) z = lerp(0.96, 1.9, Math.pow((t - 4900) / 400, 3));
      else z = lerp(1.9, 1, easeOut(ramp(t, [5300, 6000])));
      let tx = 0, ty = 0;
      for (let j = 0; j < 4; j++) {
        const p = pts[writeIdx(t - j * 150)];
        tx += p[0] / 4;
        ty += p[1] / 4;
      }
      const toPlanet = easeInOut(ramp(t, [2300, 3400]));
      const home = easeOut(ramp(t, [5300, 6000]));
      const fx = lerp(lerp(lerp(W / 2, tx, 0.3), cx, toPlanet), W / 2, home);
      const fy = lerp(lerp(lerp(wcy, ty, 0.3), cy, toPlanet), H / 2, home);
      const hand = 1 - smooth(ramp(t, [5400, 6000]));
      return [
        z, fx, fy,
        hand * 0.004 * Math.sin(t / 950),
        hand * (1.4 * Math.sin(t / 730) + 0.8 * Math.sin(t / 290 + 1)),
        hand * (1.1 * Math.sin(t / 610 + 2) + 0.6 * Math.sin(t / 340)),
      ];
    };
    const IDENTITY = [1, W / 2, H / 2, 0, 0, 0];
    const applyCam = (c: number[]) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.translate(W / 2 + c[4], H / 2 + c[5]);
      ctx.rotate(c[3]);
      ctx.scale(c[0], c[0]);
      ctx.translate(-c[1], -c[2]);
    };

    // The ring's body: bands of ice lit by the sun, with fine ringlets and dark gaps (like
    // Saturn's), projected with the same 3D camera as the particles. Drawn in two halves so
    // the planet hides the far half and the near half crosses in front of it.
    const SHEET: [number, number, number, string][] = [
      [1.38, 1.55, 0.18, "160,190,230"],
      [1.6, 1.93, 0.58, "226,234,248"],
      [2.03, 2.2, 0.42, "205,222,246"],
      [2.24, 2.3, 0.36, "205,222,246"],
      [2.38, 2.42, 0.22, "220,235,255"],
    ];
    const RINGLETS = Array.from({ length: 40 }, (_, i) => {
      const band = SHEET[Math.floor(rand(i * 3.7) * 4)];
      return { r: band[0] + (band[1] - band[0]) * rand(i * 5.3), a: 0.05 + rand(i * 7.1) * 0.18, dark: rand(i * 9.9) < 0.45, w: 0.5 + rand(i * 2.1) * 1.1 };
    });
    const ringPt = new Float32Array(6);
    const halfRing = (path: Path2D, r: number, far: boolean, reverse: boolean, first: boolean, t: number) => {
      const SEG = 72;
      for (let j = 0; j <= SEG; j++) {
        const jj = reverse ? SEG - j : j;
        const th = (far ? 0 : Math.PI) + (jj / SEG) * Math.PI;
        project(r * Math.cos(th), r * Math.sin(th), 0, ringPt, t);
        if (j === 0 && first) path.moveTo(ringPt[0], ringPt[1]);
        else path.lineTo(ringPt[0], ringPt[1]);
      }
    };
    const drawRingSheet = (t: number, far: boolean, alpha: number) => {
      ctx.save();
      const all = new Path2D();
      for (const [a, b, al, col] of SHEET) {
        const band = new Path2D();
        halfRing(band, a * PR, far, false, true, t);
        halfRing(band, b * PR, far, true, false, t);
        band.closePath();
        all.addPath(band);
        ctx.fillStyle = `rgba(${col},${al * alpha})`;
        ctx.fill(band);
      }
      ctx.lineWidth = 1;
      for (const rl of RINGLETS) {
        const p = new Path2D();
        halfRing(p, rl.r * PR, far, false, true, t);
        ctx.strokeStyle = rl.dark ? `rgba(5,10,30,${rl.a * alpha})` : `rgba(240,248,255,${rl.a * alpha})`;
        ctx.lineWidth = rl.w;
        ctx.stroke(p);
      }
      if (far) {
        // the planet's shadow falls across the far side of the ring
        const ps = planetSize(t);
        if (ps > 0.05) {
          ctx.clip(all);
          const sh = new Path2D();
          const q = new Float32Array(6);
          const w = PR * ps * 0.98;
          const corners: [number, number][] = [[0, w], [3 * PR, w], [3 * PR, -w], [0, -w]];
          corners.forEach(([al, pe], j) => {
            project(al * SH_U + pe * SH_V, al * SH_V - pe * SH_U, 0, q, t);
            if (j === 0) sh.moveTo(q[0], q[1]);
            else sh.lineTo(q[0], q[1]);
          });
          sh.closePath();
          ctx.fillStyle = `rgba(2,4,14,${0.78 * alpha})`;
          ctx.fill(sh);
        }
      }
      ctx.restore();
    };

    // ---------- background, sprites ----------
    const sky = paintSky(W, H, dpr);
    const grain = ctx.createPattern(noiseTile(), "repeat")!;
    const hotSprite = glowSprite([[0, "255,255,255", 1], [0.18, "255,236,190", 0.75], [0.45, "255,190,110", 0.22], [1, "255,170,80", 0]]);
    const blueSprite = glowSprite([[0, "235,250,255", 1], [0.2, "150,220,255", 0.5], [1, "90,170,255", 0]]);
    const bokeh = bokehSprite();
    const farthest = Math.max(Math.hypot(cx, cy), Math.hypot(W - cx, cy), Math.hypot(cx, H - cy), Math.hypot(W - cx, H - cy));
    const skyAt = (x: number, y: number, R: number) => (R <= 0 ? 1 : smooth((Math.hypot(x - cx, y - cy) / R - 0.55) / 0.45));

    // sun position, off screen at the top left: the one light source for the whole scene
    const sunAt = (c: number[]) => [-0.06 * W - (c[1] - W / 2) * 0.2, -0.1 * H - (c[2] - H / 2) * 0.2];
    const drawSky = (t: number, R: number, c: number[]) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, W, H);
      // the far background moves much less than the planet: parallax
      const pz = 1 + (c[0] - 1) * 0.12;
      ctx.translate(W / 2 + c[4] * 0.3, H / 2 + c[5] * 0.3);
      ctx.scale(pz, pz);
      ctx.translate(-(W / 2 + (c[1] - W / 2) * 0.12), -(H / 2 + (c[2] - H / 2) * 0.12));
      ctx.drawImage(sky.img, -W * 0.06, -H * 0.06, W * 1.12, H * 1.12);
      ctx.globalCompositeOperation = "lighter";
      for (const st of sky.twinkle) {
        ctx.globalAlpha = 0.25 + 0.25 * Math.sin(st.ph + t / 260);
        ctx.fillStyle = `rgb(${st.c})`;
        ctx.beginPath();
        ctx.arc(W / 2 + (st.x - W / 2) * 1.12, H / 2 + (st.y - H / 2) * 1.12, st.r * 1.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const [sx, sy] = sunAt(c);
      const sun = ctx.createRadialGradient(sx, sy, 0, sx, sy, Math.max(W, H) * 0.85);
      sun.addColorStop(0, "rgba(255,196,130,0.32)");
      sun.addColorStop(0.12, "rgba(255,160,90,0.07)");
      sun.addColorStop(1, "rgba(255,140,80,0)");
      ctx.fillStyle = sun;
      ctx.globalAlpha = 1;
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = "source-over";
      if (!film) {
        // film grain (the film pass adds its own)
        ctx.globalAlpha = 0.045;
        ctx.save();
        ctx.translate(-((t * 7.3) % 160), -((t * 3.1) % 160));
        ctx.fillStyle = grain;
        ctx.fillRect(0, 0, W + 160, H + 160);
        ctx.restore();
      }
      ctx.globalAlpha = 1;
      if (R > 0) {
        // the sky opens from the middle like a lens iris
        ctx.globalCompositeOperation = "destination-out";
        const hole = ctx.createRadialGradient(cx, cy, 0, cx, cy, R);
        hole.addColorStop(0, "rgba(0,0,0,1)");
        hole.addColorStop(0.55, "rgba(0,0,0,1)");
        hole.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = hole;
        ctx.fillRect(0, 0, W, H);
        ctx.globalCompositeOperation = "source-over";
      }
    };

    // lens flare ghosts: reflections inside the lens, lined up between the sun and the centre
    const GHOSTS: [number, number, string, number][] = [
      [0.45, 26, "255,190,120", 0.07], [0.8, 12, "140,220,255", 0.09], [1.15, 54, "120,190,255", 0.05],
      [1.45, 18, "255,170,110", 0.07], [1.85, 90, "110,160,255", 0.035],
    ];
    const drawGhosts = (c: number[], a: number) => {
      if (a <= 0.01) return;
      const [sx, sy] = sunAt(c);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "lighter";
      for (const [k, r, col, al] of GHOSTS) {
        const gx = sx + (W / 2 - sx) * k;
        const gy = sy + (H / 2 - sy) * k;
        const rr = r * Math.min(1.4, W / 1000 + 0.4);
        const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, rr);
        g.addColorStop(0, `rgba(${col},${al * a * 0.4})`);
        g.addColorStop(0.85, `rgba(${col},${al * a})`);
        g.addColorStop(1, `rgba(${col},0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const ang = (i / 6) * Math.PI * 2 + 0.3;
          if (i === 0) ctx.moveTo(gx + Math.cos(ang) * rr, gy + Math.sin(ang) * rr);
          else ctx.lineTo(gx + Math.cos(ang) * rr, gy + Math.sin(ang) * rr);
        }
        ctx.closePath();
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
    };

    // ---------- ink ----------
    const drawInk = (t: number, upto: number, crumble: boolean, charge: number, writing: boolean) => {
      if (upto < 1) return;
      const quads = new Path2D();
      const line = new Path2D();
      const ember = new Path2D();
      let open = false;
      for (let i = 0; i < upto; i++) {
        const alive = !crumble || detachS[i] > t;
        if (!alive) {
          open = false;
          continue;
        }
        if (open) line.lineTo(pts[i][0], pts[i][1]);
        else line.moveTo(pts[i][0], pts[i][1]);
        open = true;
        quads.moveTo(Lx[i], Ly[i]);
        quads.lineTo(Lx[i + 1], Ly[i + 1]);
        quads.lineTo(Rx[i + 1], Ry[i + 1]);
        quads.lineTo(Rx[i], Ry[i]);
        quads.closePath();
        if (crumble && detachS[i] - t < 130) {
          ember.moveTo(pts[i][0], pts[i][1]);
          ember.lineTo(pts[i + 1][0], pts[i + 1][1]);
        }
      }
      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.globalCompositeOperation = "lighter";
      ctx.strokeStyle = `rgba(60,150,255,${0.1 + 0.14 * charge})`;
      ctx.lineWidth = lineW * (6.5 + 3 * charge);
      ctx.stroke(line);
      ctx.strokeStyle = `rgba(120,215,255,${0.3 + 0.3 * charge})`;
      ctx.lineWidth = lineW * 2.6;
      ctx.stroke(line);
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "#effcff";
      ctx.fill(quads);
      ctx.globalCompositeOperation = "lighter";
      if (writing) {
        // the freshest ink is white-hot and cools as the pen moves on
        for (let c = 0; c < 7; c++) {
          const a = Math.max(0, upto - (c + 1) * 20);
          const b = Math.max(0, upto - c * 20);
          if (b - a < 2) continue;
          const seg = new Path2D();
          seg.moveTo(pts[a][0], pts[a][1]);
          for (let i = a + 1; i <= b; i++) seg.lineTo(pts[i][0], pts[i][1]);
          ctx.strokeStyle = `rgba(255,250,235,${(1 - c / 7) * 0.75})`;
          ctx.lineWidth = lineW * 1.5;
          ctx.stroke(seg);
        }
      }
      if (crumble) {
        ctx.strokeStyle = "rgba(255,190,110,0.8)";
        ctx.lineWidth = lineW * 3.2;
        ctx.stroke(ember);
        ctx.strokeStyle = "rgba(255,250,235,1)";
        ctx.lineWidth = lineW * 1.3;
        ctx.stroke(ember);
      }
      ctx.restore();
    };

    // sparks that fall from the nib while it writes
    const SPARKS = 110;
    const sparks = Array.from({ length: SPARKS }, (_, j) => {
      const born = WRITE[0] + ((j + 0.5) / SPARKS) * (WRITE[1] - WRITE[0]) + rand(j * 2.3) * 15;
      return { born, life: 0.35 + rand(j * 4.1) * 0.4, vx: (rand(j * 5.7) - 0.5) * 150, vy: -(30 + rand(j * 6.1) * 150), at: pts[writeIdx(born)] };
    });
    const drawSparks = (t: number) => {
      const hot = new Path2D();
      const cool = new Path2D();
      for (const sp of sparks) {
        const a = (t - sp.born) / 1000;
        if (a <= 0 || a >= sp.life) continue;
        const b = Math.max(0, a - 0.025);
        const path = a / sp.life < 0.5 ? hot : cool;
        path.moveTo(sp.at[0] + sp.vx * b, sp.at[1] + sp.vy * b + 260 * b * b);
        path.lineTo(sp.at[0] + sp.vx * a, sp.at[1] + sp.vy * a + 260 * a * a);
      }
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";
      ctx.strokeStyle = "rgba(255,220,160,0.95)";
      ctx.lineWidth = 1.3;
      ctx.stroke(hot);
      ctx.strokeStyle = "rgba(255,170,90,0.45)";
      ctx.lineWidth = 1;
      ctx.stroke(cool);
      ctx.restore();
    };

    // ---------- pen ----------
    const penImg = loadPen();
    const penS = Math.min(1.15, Math.max(0.6, s / 1.6));
    const penPose = (t: number) => {
      const upto = writeIdx(t);
      const inK = easeOut(ramp(t, PEN_IN));
      const outK = easeOut(ramp(t, PEN_OUT));
      const tip = pts[upto];
      const ahead = pts[Math.min(N - 1, upto + 12)];
      const writing = t > WRITE[0] && t < WRITE[1];
      const sway = writing ? Math.max(-6, Math.min(6, (ahead[0] - tip[0]) * 0.22)) : 0;
      const settle = 24 * Math.exp(-t / 170) * Math.cos(t / 85); // overshoots, then settles
      const press = writing ? (1 - Wd[upto] / (lineW * 1.4)) * 1.5 : 0; // lifts a hair on thin strokes
      return {
        x: tip[0] + (1 - inK) * 200 + outK * 280,
        y: tip[1] - (1 - inK) * 260 - outK * 340 - press,
        rot: ((28 + settle + sway - outK * 25) * Math.PI) / 180,
        alpha: Math.min(1, inK * 1.4) * (1 - outK * outK),
        moving: outK > 0 && outK < 1,
      };
    };
    const drawPen = (t: number) => {
      if (t >= PEN_OUT[1] || !penImg.complete || !penImg.naturalWidth) return;
      const now = penPose(t);
      // fast moves leave a motion-blur smear (several faint copies along the path)
      const copies = now.moving ? 6 : 1;
      for (let i = copies - 1; i >= 0; i--) {
        const p = i === 0 ? now : penPose(t - i * 9);
        ctx.save();
        ctx.globalAlpha = p.alpha * (copies === 1 ? 1 : i === 0 ? 0.45 : 0.55 / (copies - 1));
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(penS, penS);
        ctx.drawImage(penImg, -PEN_TIP.x, -PEN_TIP.y, PEN_BOX.w, PEN_BOX.h);
        ctx.restore();
      }
    };

    // ---------- gentle version ----------
    if (mode === "gentle") {
      let raf = 0;
      const t0 = performance.now();
      const frame = () => {
        const t = performance.now() - t0;
        drawSky(0, 0, IDENTITY);
        ctx.globalAlpha = ramp(t, [0, 350]);
        drawInk(t, N - 1, false, 0, false);
        ctx.globalAlpha = 1;
        root.style.opacity = String(1 - ramp(t, [1300, 1700]));
        if (t < 1700) raf = requestAnimationFrame(frame);
        else setMode("off");
      };
      raf = requestAnimationFrame(frame);
      skipRef.current = () => {
        cancelAnimationFrame(raf);
        setMode("off");
      };
      return () => cancelAnimationFrame(raf);
    }

    // ---------- particles (built just before the word crumbles) ----------
    const build = () => {
      const { targets, rest } = collectTargets();
      targets.forEach((tg) => setStyles(tg.el, 0));
      rest.forEach((el) => (el.style.opacity = "0"));

      const pageColors = [cssColor("--primary", [23, 105, 214]), cssColor("--ink", [31, 41, 55]), cssColor("--accent", [255, 198, 26])];
      const total = Math.round(Math.min(2300, Math.max(900, (W * H) / 620)));
      const ringShare = 0.7;
      // page slots: outlines for boxes, filled areas for content
      const weights = targets.map((tg) => {
        const a = tg.rect.width * Math.min(tg.rect.height, H);
        return tg.shell ? Math.sqrt(a) * 2.2 : Math.pow(a, 0.62);
      });
      const wsum = weights.reduce((a, b) => a + b, 0) || 1;
      const slots: { target: number; x: number; y: number; color: number }[] = [];
      targets.forEach((tg, ti) => {
        const n = Math.max(10, Math.round((weights[ti] / wsum) * total * ringShare * 0.95));
        const r = tg.rect;
        for (let k = 0; k < n; k++) {
          const seed = ti * 1000 + k;
          let x: number, y: number;
          if (tg.shell) {
            const per = 2 * (r.width + r.height);
            let d = (k / n) * per + rand(seed) * 6;
            if (d < r.width) { x = r.left + d; y = r.top; }
            else if ((d -= r.width) < r.height) { x = r.right; y = r.top + d; }
            else if ((d -= r.height) < r.width) { x = r.right - d; y = r.bottom; }
            else { d -= r.width; x = r.left; y = r.bottom - d; }
          } else {
            x = r.left + r.width * (0.04 + 0.92 * rand(seed + 0.5));
            y = r.top + r.height * (0.12 + 0.76 * rand(seed + 0.25));
          }
          const color = tg.shell ? 0 : rand(seed + 0.9) < 0.18 ? 2 : rand(seed + 0.7) < 0.55 ? 0 : 1;
          slots.push({ target: ti, x, y, color });
        }
      });
      // shuffle, so each page part is fed from all around the ring
      for (let i = slots.length - 1; i > 0; i--) {
        const j = Math.floor(rand(i * 9.13) * (i + 1));
        [slots[i], slots[j]] = [slots[j], slots[i]];
      }
      const count = Math.max(total, Math.ceil(slots.length / ringShare) + 20);

      const BANDS: [number, number, number][] = [
        [1.38, 1.55, 0.14], // faint inner ring
        [1.6, 1.93, 0.46], // bright, dense main ring
        [2.03, 2.3, 0.32], // outer ring, after a dark gap
        [2.38, 2.42, 0.08], // thin outermost strand
      ];
      const OM0 = (2 * Math.PI) / 2.3; // one turn every 2.3 s in the main ring
      const particles: Particle[] = [];
      let slotI = 0;
      const o = new Float32Array(6);
      const o2 = new Float32Array(6);
      for (let i = 0; i < count; i++) {
        const si = Math.min(N - 2, Math.floor(((i + rand(i) * 0.9) / count) * (N - 1)));
        const across = (rand(i * 0.77) - 0.5) * Wd[si];
        const nx = (Lx[si] - Rx[si]) / (Wd[si] || 1);
        const ny = (Ly[si] - Ry[si]) / (Wd[si] || 1);
        const sx = pts[si][0] + nx * across;
        const sy = pts[si][1] + ny * across;
        const kr = rand(i * 1.7 + 0.3);
        const kind = kr < 0.18 ? CORE : kr < 0.3 ? DUST : RING;
        const detach = detachS[si] + rand(i * 2.9) * 60;
        const gather = detach + 150 + rand(i * 3.3) * 200;
        let r = 1.8 * PR;
        let pick = rand(i * 4.7);
        for (const [a, b, w] of BANDS) {
          if (pick < w) {
            r = (a + (b - a) * rand(i * 5.9)) * PR;
            break;
          }
          pick -= w;
        }
        const om = OM0 * Math.pow(r / (1.75 * PR), -1.5); // inner particles orbit faster
        const p: Particle = {
          kind, sx, sy, detach, gather,
          dvx: (rand(i * 6.1) - 0.5) * 70 + (sx - cx) * 0.06, dvy: -(25 + rand(i * 6.7) * 80), ph: rand(i * 7.3) * 6.28,
          r, th0: 0, om, h: (rand(i * 8.1) - 0.5) * PR * 0.04,
          cxo: 0, cyo: 0,
          target: -1, release: FLING + rand(i * 8.7) * 300, dur: 900,
          p0x: 0, p0y: 0, p1x: 0, p1y: 0, tx: 0, ty: 0, k0: 1, d0: 0,
          color: 0,
          size: (0.6 + Math.pow(rand(i * 9.1), 2) * 1.6) * (r > 1.6 * PR && r < 1.93 * PR ? 1.15 : 1),
        };
        if (kind === CORE) {
          const a = rand(i * 9.7) * Math.PI * 2;
          const d = Math.sqrt(rand(i * 10.3)) * PR * 0.75;
          p.cxo = Math.cos(a) * d;
          p.cyo = Math.sin(a) * d;
        }
        if (kind === RING) {
          // start the orbit where the dust already is, so it swirls into the nearest part of the ring
          const tau = (gather - detach) / 1000;
          const e = (1 - Math.exp(-3 * tau)) / 3;
          const gx = sx + p.dvx * e - cx;
          const gy = sy + p.dvy * e - 16 * tau - cy;
          const gr = ringRoll(gather);
          const X = gx * Math.cos(gr) + gy * Math.sin(gr);
          const Y = -gx * Math.sin(gr) + gy * Math.cos(gr);
          p.th0 = Math.atan2(-Y / ringOpen(gather), X) - (om * gather) / 1000;
          const slot = slotI < slots.length ? slots[slotI++] : null;
          if (slot) {
            p.target = slot.target;
            p.color = slot.color;
            p.tx = slot.x;
            p.ty = slot.y;
            // let go when the particle is moving toward its spot, like a slingshot
            const base = FLING + slot.target * TARGET_STAGGER;
            let best = base, bestScore = -2;
            for (let tt = base; tt <= base + RELEASE_WINDOW; tt += 15) {
              orbitXY(p, tt, o);
              orbitXY(p, tt + 8, o2);
              const vx = o2[0] - o[0], vy = o2[1] - o[1];
              const dx = slot.x - o[0], dy = slot.y - o[1];
              const score = (vx * dx + vy * dy) / ((Math.hypot(vx, vy) || 1) * (Math.hypot(dx, dy) || 1));
              if (score > bestScore + 0.02) {
                bestScore = score;
                best = tt;
              }
              if (score > 0.9) break;
            }
            p.release = best;
            p.dur = 950 + rand(i * 11.1) * 160;
          }
          orbitXY(p, p.release, o);
          orbitXY(p, p.release + 8, o2);
          const vx = o2[0] - o[0], vy = o2[1] - o[1];
          const vl = Math.hypot(vx, vy) || 1;
          p.p0x = o[0];
          p.p0y = o[1];
          p.k0 = o[3];
          p.d0 = o[2];
          if (!slot) {
            // spare ring dust flies off and fades
            p.tx = o[0] + (vx / vl) * 260;
            p.ty = o[1] + (vy / vl) * 260;
          }
          const dist = Math.hypot(p.tx - o[0], p.ty - o[1]);
          p.p1x = o[0] + (vx / vl) * dist * 0.5;
          p.p1y = o[1] + (vy / vl) * dist * 0.5;
        }
        particles.push(p);
      }
      // each page part appears as most of its particles arrive
      const sums = targets.map(() => [0, 0]);
      for (const p of particles) {
        if (p.kind === RING && p.target >= 0) {
          sums[p.target][0] += p.release + p.dur;
          sums[p.target][1] += 1;
        }
      }
      targets.forEach((tg, i) => {
        tg.revealAt = sums[i][1] ? sums[i][0] / sums[i][1] - 120 : FLASH + 600;
      });
      const END = Math.max(FLASH + 900, ...targets.map((tg) => tg.revealAt + REVEAL + 150));
      return { targets, rest, particles, pageColors, END };
    };
    let built: ReturnType<typeof build> | null = null;

    // where a particle is at time t: o = [x, y, depth, perspective scale, alpha, -]
    const posAt = (p: Particle, t: number, o: Float32Array) => {
      o[2] = 0; o[3] = 1; o[4] = 1; o[5] = 0;
      if (t < p.detach) {
        o[0] = p.sx; o[1] = p.sy;
        return;
      }
      const tau = (t - p.detach) / 1000;
      const e = (1 - Math.exp(-3 * tau)) / 3;
      const turb = Math.min(1, tau * 3);
      let x = p.sx + p.dvx * e + Math.sin(tau * 2.1 + p.ph) * 9 * turb;
      let y = p.sy + p.dvy * e + Math.cos(tau * 1.7 + p.ph) * 9 * turb - 16 * tau;
      if (p.kind === DUST) {
        o[0] = x; o[1] = y; o[4] = 1 - clamp01(tau / 1.2);
        return;
      }
      if (t < p.gather) {
        o[0] = x; o[1] = y;
        return;
      }
      const w = easeInOut(clamp01((t - p.gather) / GATHER));
      if (p.kind === CORE) {
        o[0] = lerp(x, cx + p.cxo, w); o[1] = lerp(y, cy + p.cyo, w);
        o[4] = 1 - smooth((w - 0.55) / 0.45);
        return;
      }
      if (t < p.release) {
        orbitXY(p, t, tmp);
        o[0] = lerp(x, tmp[0], w); o[1] = lerp(y, tmp[1], w);
        o[2] = tmp[2] * w; o[3] = lerp(1, tmp[3], w);
        o[4] = tmp[5] ? lerp(1, 0.28, w) : 1;
        return;
      }
      const f = clamp01((t - p.release) / p.dur);
      const k = flingEase(f);
      const u = 1 - k;
      x = u * u * p.p0x + 2 * u * k * p.p1x + k * k * p.tx;
      y = u * u * p.p0y + 2 * u * k * p.p1y + k * k * p.ty;
      o[0] = x; o[1] = y; o[2] = lerp(p.d0, 0, k); o[3] = lerp(p.k0, 1, k);
      o[4] = p.target < 0 ? 1 - f : 1 - easeOut(clamp01((t - p.release - p.dur) / 350));
    };

    // widescreen (2.39:1) bars on landscape screens, thin bars on phones
    const barMax = W / H > 1.25 ? Math.max(0, (1 - W / H / 2.39) / 2) : 0.05;

    // ---------- one frame ----------
    const cur = new Float32Array(6);
    const prev = new Float32Array(6);
    const render = (t: number) => {
      if (!built && t >= BUILD_AT) built = build();
      const iris = easeInOut(ramp(t, SKY_OUT));
      const R = iris * (farthest / 0.55 + 20);
      const cam = camAt(t);
      drawSky(t, R, cam);
      applyCam(cam);

      const upto = writeIdx(t);
      const writing = t > WRITE[0] && t < WRITE[1];
      if (t < DISINT[1] + 200) {
        drawInk(t, upto, t >= DISINT[0] - 130, Math.sin(Math.PI * ramp(t, CHARGE)), writing);
        drawSparks(t);
      }
      drawPen(t);
      if (t > WRITE[0] && t < WRITE[1] + 200) {
        // the hot nib, and its warm reflection on the gold
        const tip = pts[upto];
        const g = lineW * 16 * (writing ? 1 : 1 - (t - WRITE[1]) / 200);
        ctx.globalCompositeOperation = "lighter";
        ctx.drawImage(hotSprite, tip[0] - g / 2, tip[1] - g / 2, g, g);
        ctx.globalAlpha = 0.5;
        ctx.drawImage(hotSprite, tip[0] - g * 0.2, tip[1] - g * 0.55, g * 0.4, g * 0.4);
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = "source-over";
      }

      // particles, sorted into batches (one canvas stroke per batch keeps it fast)
      const ps = built?.particles ?? [];
      const far: Path2D[] = Array.from({ length: 12 }, () => new Path2D());
      const near: Path2D[] = Array.from({ length: 12 }, () => new Path2D());
      const page: Path2D[] = Array.from({ length: 9 }, () => new Path2D());
      const used = new Uint8Array(33);
      for (const p of ps) {
        if (t < p.detach) continue;
        posAt(p, t, cur);
        const a = cur[4];
        if (a < 0.03) continue;
        posAt(p, t - 22, prev); // where it was a moment ago: drawn as a motion-blur streak
        const al = a > 0.7 ? 0 : a > 0.35 ? 1 : 2;
        const onPage = p.target >= 0 && t > p.release && skyAt(cur[0], cur[1], R) < 0.5;
        const sdx = cur[0] - prev[0], sdy = cur[1] - prev[1];
        const sl = Math.hypot(sdx, sdy);
        const maxL = onPage ? 2 : 14;
        if (sl > maxL) {
          prev[0] = cur[0] - (sdx / sl) * maxL;
          prev[1] = cur[1] - (sdy / sl) * maxL;
        }
        let path: Path2D;
        if (onPage) {
          const b = p.color * 3 + al;
          path = page[b];
          used[24 + b] = 1;
        } else {
          const heat = 1 - clamp01((t - p.detach) / 500);
          const sz = p.size * cur[3];
          const c = heat > 0.5 ? 0 : sz > 1.7 ? 1 : sz > 1.05 ? 2 : 3;
          const b = c * 3 + al;
          const isFar = cur[2] > 0 && t < IMPLODE[1];
          path = (isFar ? far : near)[b];
          used[(isFar ? 0 : 12) + b] = 1;
        }
        path.moveTo(prev[0], prev[1]);
        path.lineTo(cur[0] + 0.01, cur[1]);
      }
      const strokeCosmic = (set: Path2D[], off: number) => {
        ctx.globalCompositeOperation = "lighter";
        ctx.lineCap = "round";
        for (let b = 0; b < 12; b++) {
          if (!used[off + b]) continue;
          const c = Math.floor(b / 3);
          const a = ALPHA[b % 3];
          ctx.strokeStyle = `rgba(${COSMIC[c]},${0.16 * a})`;
          ctx.lineWidth = COSMIC_W[c] * 4.5;
          ctx.stroke(set[b]);
          ctx.strokeStyle = `rgba(${COSMIC[c]},${a})`;
          ctx.lineWidth = COSMIC_W[c];
          ctx.stroke(set[b]);
        }
        ctx.globalCompositeOperation = "source-over";
      };
      const sheet = smooth(ramp(t, RING_SHEET)) * (1 - smooth(ramp(t, [FLING, IMPLODE[1] - 50])));
      if (sheet > 0) drawRingSheet(t, true, sheet);
      strokeCosmic(far, 0); // the far side of the ring, behind the planet

      // the planet: a hot point of light that swells into a world, then collapses
      const size = planetSize(t);
      if (t > PLANET_GROW[0] && t < FLASH) {
        const heat = Math.max(1 - ramp(t, [PLANET_GROW[0], PLANET_GROW[0] + 650]), ramp(t, IMPLODE));
        const g = PR * (1.2 + 3 * heat) * Math.max(0.25, size);
        ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = 0.5 + 0.5 * heat;
        ctx.drawImage(blueSprite, cx - g, cy - g, g * 2, g * 2);
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = "source-over";
        drawPlanet(ctx, cx, cy, PR * size, ringRoll(t), ringOpen(t), heat);
      }
      if (sheet > 0) drawRingSheet(t, false, sheet);
      strokeCosmic(near, 12); // the near side, in front of the planet

      // dust very close to the lens, out of focus, drifting past while the ring spins
      const bk = smooth(ramp(t, [3300, 3900])) * (1 - smooth(ramp(t, [4800, 5250])));
      if (bk > 0) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.globalCompositeOperation = "lighter";
        for (let i = 0; i < 6; i++) {
          const d = 70 + rand(i * 3.9) * 110;
          const x = (rand(i * 1.3) * 1.2 - 0.1) * W + Math.sin(t / 1400 + i) * 30 - (t / 1000) * 12;
          const y = (rand(i * 2.7) * 1.1 - 0.05) * H + Math.cos(t / 1700 + i) * 20;
          ctx.globalAlpha = bk * (0.03 + rand(i * 5.1) * 0.05);
          ctx.drawImage(bokeh, x - d * 0.31, y - d / 2, d * 0.62, d); // anamorphic lenses make oval bokeh
        }
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = "source-over";
        applyCam(cam);
      }

      // particles that have reached the page take its colours
      if (built) {
        ctx.lineCap = "round";
        for (let b = 0; b < 9; b++) {
          if (!used[24 + b]) continue;
          const [r, g, bl] = built.pageColors[Math.floor(b / 3)];
          ctx.strokeStyle = `rgba(${r},${g},${bl},${ALPHA[b % 3]})`;
          ctx.lineWidth = 2.4;
          ctx.stroke(page[b]);
        }
      }

      // the collapse: a flash, an anamorphic lens streak and a starburst
      if (t >= FLASH && t < FLASH + 800) {
        const k = (t - FLASH) / 800;
        const f = (1 - k) * (1 - k);
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        const bloom = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(W, H) * 0.7);
        bloom.addColorStop(0, `rgba(235,248,255,${0.95 * f})`);
        bloom.addColorStop(0.15, `rgba(170,220,255,${0.45 * f})`);
        bloom.addColorStop(1, "rgba(120,190,255,0)");
        ctx.fillStyle = bloom;
        ctx.fillRect(0, 0, W, H);
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(1, 0.018);
        const streak = ctx.createRadialGradient(0, 0, 0, 0, 0, W * 0.75);
        streak.addColorStop(0, `rgba(190,225,255,${0.9 * f})`);
        streak.addColorStop(1, "rgba(120,180,255,0)");
        ctx.fillStyle = streak;
        ctx.beginPath();
        ctx.arc(0, 0, W * 0.75, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        ctx.strokeStyle = `rgba(230,245,255,${0.6 * f})`;
        ctx.lineWidth = 1.2;
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2 + 0.3 + k * 0.4;
          const len = PR * (1.5 + 3 * easeOut(k)) * (i % 2 ? 0.6 : 1);
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(a) * PR * 0.2, cy + Math.sin(a) * PR * 0.2);
          ctx.lineTo(cx + Math.cos(a) * len, cy + Math.sin(a) * len);
          ctx.stroke();
        }
        ctx.restore();
      }

      drawGhosts(cam, 1 - iris);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // page parts appear as their particles arrive
      if (built) for (const tg of built.targets) setStyles(tg.el, easeOut(ramp(t, [tg.revealAt, tg.revealAt + REVEAL])));

      if (film) film.render(canvas, t, 1 - smooth(ramp(t, FILM_OUT)), barMax * (1 - easeInOut(ramp(t, BARS_OUT))));
    };

    const finish = () => {
      built?.targets.forEach((tg) => setStyles(tg.el, 1));
      built?.rest.forEach((el) => el.style.removeProperty("opacity"));
      setMode("off");
    };

    // dev only: freeze on one moment for checking frames
    const freeze = process.env.NODE_ENV !== "production" ? new URLSearchParams(location.search).get("introAt") : null;
    if (freeze !== null) {
      const id = window.setTimeout(() => render(Number(freeze)), 1500);
      return () => window.clearTimeout(id);
    }

    let raf = 0;
    let done = false;
    const t0 = performance.now();
    const frame = () => {
      const t = performance.now() - t0;
      const end = built ? built.END : Infinity;
      render(Math.min(t, end));
      if (t >= end) {
        done = true;
        finish();
        return;
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    // Skip: everything still hidden fades in quickly and the sky fades away.
    skipRef.current = () => {
      if (done) return;
      done = true;
      cancelAnimationFrame(raf);
      for (const el of built ? [...built.targets.map((tg) => tg.el), ...built.rest] : []) {
        const from = parseFloat(el.style.opacity || "1");
        el.style.removeProperty("filter");
        el.style.removeProperty("transform");
        el.style.removeProperty("opacity");
        if (from < 1) el.animate([{ opacity: from }, { opacity: 1 }], { duration: 220, easing: "cubic-bezier(0.23, 1, 0.32, 1)" });
      }
      root.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, easing: "cubic-bezier(0.23, 1, 0.32, 1)", fill: "forwards" }).onfinish = () => setMode("off");
    };
    return () => {
      cancelAnimationFrame(raf);
      if (!done) finish();
    };
  }, [mode]);

  useEffect(() => {
    if (mode === "off") return;
    const onKey = () => skipRef.current();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mode]);

  if (mode === "off") return null;
  return (
    <div ref={rootRef} className="fixed inset-0 z-[100] cursor-pointer" onPointerDown={() => skipRef.current()} aria-hidden>
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <span className="absolute right-5 bottom-4 text-xs font-bold tracking-wide text-white/40 select-none">
        Tap or press any key to skip
      </span>
    </div>
  );
}
