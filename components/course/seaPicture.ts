// Lesson 13.1's picture: a sun over the sea that comes out of static. The picture is a rule ("what
// color is this spot?"), blurred copies of it stand in for the rough early steps, and each frame mixes
// one of those with random colors, the way a diffusion model's early pictures look.

import { chance } from "@/core/figures/worked";

const W = 320;
const H = 240;
const HORIZON = 0.56 * H;
type RGB = [number, number, number];

const mix = (a: RGB, b: RGB, t: number): RGB => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const between = (t: number, from: number, to: number) => {
  const s = Math.min(1, Math.max(0, (t - from) / (to - from)));
  return s * s * (3 - 2 * s);
};

const [SUN_X, SUN_Y, SUN_R] = [W * 0.5, H * 0.37, H * 0.115];

function colorAt(x: number, y: number): RGB {
  const fromSun = Math.hypot(x - SUN_X, y - SUN_Y);
  if (y < HORIZON) {
    const down = y / HORIZON;
    let c = mix([70, 118, 178], [246, 178, 122], between(down, 0, 0.72));
    c = mix(c, [255, 218, 158], between(down, 0.6, 1));
    // Two thin clouds, then the light around the sun, then the sun.
    for (const [at, wide, shift] of [[0.24, 0.022, 3], [0.8, 0.014, 11]]) {
      const wave = at + Math.sin(x / 46 + shift) * 0.018 + Math.sin(x / 17 + shift) * 0.006;
      c = mix(c, [255, 233, 214], between(1 - Math.abs(down - wave) / wide, 0, 1) * 0.55 * between(Math.sin(x / 70 + shift), -0.3, 0.7));
    }
    c = mix(c, [255, 236, 186], 0.75 * Math.exp(-((fromSun / (SUN_R * 2.1)) ** 2)));
    return mix(c, [255, 249, 226], 1 - between(fromSun, SUN_R - 1.2, SUN_R + 1.2));
  }
  const deep = (y - HORIZON) / (H - HORIZON);
  const ripple = Math.sin(y * 1.25 + Math.sin(x / 23 + y / 9) * 1.6) * (0.5 + 0.5 * Math.sin(x / (9 + deep * 26) + y * 0.7));
  let c = mix([214, 158, 132], [26, 74, 116], between(deep, -0.05, 0.75));
  c = mix(c, ripple > 0 ? [240, 206, 176] : [16, 48, 84], Math.abs(ripple) * (0.2 - deep * 0.06));
  // The sun's path on the water gets wider and more broken up closer to us.
  const path = 1 - between(Math.abs(x - SUN_X), 0, 12 + deep * 46);
  return mix(c, [255, 240, 200], path * Math.max(0, 0.42 + ripple * 0.75) * (1 - deep * 0.35));
}

function blur(from: Float32Array, radius: number): Float32Array {
  const pass = (src: Float32Array, along: number, across: number, step: number, jump: number) => {
    const out = new Float32Array(src.length);
    for (let line = 0; line < across; line++)
      for (let ch = 0; ch < 3; ch++) {
        const at = (i: number) => src[line * jump + Math.min(along - 1, Math.max(0, i)) * step + ch];
        let sum = 0;
        for (let i = -radius; i <= radius; i++) sum += at(i);
        for (let i = 0; i < along; i++) {
          out[line * jump + i * step + ch] = sum / (radius * 2 + 1);
          sum += at(i + radius + 1) - at(i - radius);
        }
      }
    return out;
  };
  return pass(pass(from, W, H, 3, W * 3), H, W, W * 3, 3);
}

let made: { static: Float32Array; rough: Float32Array; soft: Float32Array; clear: Float32Array } | undefined;
function make() {
  const clear = new Float32Array(W * H * 3);
  const noise = new Float32Array(W * H * 3);
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const k = (y * W + x) * 3;
      clear.set(colorAt(x, y), k);
      // Grains two pixels wide, so the static is easy to see on a small screen.
      for (let ch = 0; ch < 3; ch++) noise[k + ch] = 20 + 215 * chance(x >> 1, y >> 1, 31 + ch);
    }
  return { static: noise, rough: blur(blur(clear, 26), 26), soft: blur(blur(clear, 6), 6), clear };
}

/** Paints the picture with this much of it showing: 0 is pure static, 1 is finished. */
export function paintSea(canvas: HTMLCanvasElement, amount: number) {
  const pen = canvas.getContext("2d");
  if (!pen) return;
  made ??= make();
  const { rough, soft, clear, static: noise } = made;
  const [a, b, t] = amount < 0.6 ? [rough, soft, amount / 0.6] : [soft, clear, (amount - 0.6) / 0.4];
  const signal = amount ** 0.8;
  const image = pen.createImageData(W, H);
  for (let i = 0, k = 0; i < W * H; i++, k += 3) {
    for (let ch = 0; ch < 3; ch++) image.data[i * 4 + ch] = (a[k + ch] + (b[k + ch] - a[k + ch]) * t) * signal + noise[k + ch] * (1 - signal);
    image.data[i * 4 + 3] = 255;
  }
  pen.putImageData(image, 0, 0);
}
