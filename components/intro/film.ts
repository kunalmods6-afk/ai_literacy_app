// The "film camera" pass for the opening animation. The scene is drawn on an ordinary 2D canvas;
// this sends each frame through a small graphics-card program (WebGL, built into the browser)
// that adds what a real cinema camera and film stock add: bloom and halation around bright
// light, anamorphic horizontal lens streaks, colour fringing at the edges, a Kodak-style colour
// grade with soft highlight roll-off, a vignette, film grain and widescreen black bars.
// Returns null if the browser can't do WebGL2; the plain 2D canvas is shown instead.

const VERT = `#version 300 es
in vec2 a_pos;
out vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`;

const FRAG = `#version 300 es
precision highp float;
uniform sampler2D u_src;
uniform vec2 u_res;
uniform float u_time;
uniform float u_amt;   // 0 = no film look (plain page) .. 1 = full
uniform float u_bars;  // letterbox bar height, fraction of the screen
in vec2 v_uv;
out vec4 o;

vec3 filmic(vec3 x) { // ACES-style tone curve: soft toe, gentle highlight roll-off
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

void main() {
  vec2 uv = v_uv;
  if (uv.y < u_bars || uv.y > 1.0 - u_bars) { o = vec4(0.0, 0.0, 0.0, 1.0); return; }
  vec2 d = uv - 0.5;

  // lens: red and blue focus at slightly different spots toward the edges
  float ca = 0.006 * u_amt * dot(d, d);
  vec4 base = texture(u_src, uv);
  float r = texture(u_src, uv + d * ca * 2.0).r;
  float b = texture(u_src, uv - d * ca * 2.0).b;
  float a = base.a;
  vec3 col = vec3(r, base.g, b);
  vec3 un = a > 0.001 ? col / a : vec3(0.0);

  // bloom from blurred copies, halation (warm red glow film gets around highlights)
  vec3 bl = textureLod(u_src, uv, 2.5).rgb * 0.30 + textureLod(u_src, uv, 4.0).rgb * 0.35
          + textureLod(u_src, uv, 5.5).rgb * 0.35 + textureLod(u_src, uv, 7.0).rgb * 0.30;
  vec3 hi = max(bl - 0.5, 0.0);
  vec3 halation = hi * vec3(1.0, 0.38, 0.18) * 0.6;

  // anamorphic streak: bright points smear sideways in blue
  vec3 st = vec3(0.0);
  for (int i = -8; i <= 8; i++) {
    float w = 1.0 - abs(float(i)) / 9.0;
    st += max(textureLod(u_src, uv + vec2(float(i) * 0.038, 0.0), 4.5).rgb - 0.5, 0.0) * w * w;
  }
  st *= vec3(0.3, 0.55, 1.0) * 0.32;

  // grade the picture itself: filmic curve, a little less saturation, teal shadows, warm highlights
  vec3 g = filmic(un * 1.1);
  g = max(g - 0.025, 0.0) / 0.975;   // crushed blacks with a soft toe
  g = pow(g, vec3(1.12));
  float l = dot(g, vec3(0.2126, 0.7152, 0.0722));
  g = mix(g, mix(vec3(l), g, 0.85), u_amt);
  g += (vec3(-0.012, 0.022, 0.04) * (1.0 - l) + vec3(0.05, 0.018, -0.03) * l) * u_amt;
  g = mix(un, g, u_amt);
  vec2 dv = d * vec2(1.0, 0.85);
  g *= 1.0 - u_amt * 0.55 * smoothstep(0.12, 0.62, length(dv));
  g += (hash(floor(uv * u_res) + fract(u_time * 0.013) * 913.0) - 0.5) * 0.05 * u_amt;

  vec3 glow = (hi * 0.35 + halation + st) * u_amt;
  vec3 rgb = g * a + glow;
  float outA = clamp(max(a, max(rgb.r, max(rgb.g, rgb.b))), 0.0, 1.0);
  o = vec4(min(rgb, vec3(outA)), outA);
}`;

export type Film = {
  render: (src: HTMLCanvasElement, time: number, amount: number, bars: number) => void;
};

export function createFilm(canvas: HTMLCanvasElement): Film | null {
  const gl = canvas.getContext("webgl2", { premultipliedAlpha: true, alpha: true, antialias: false });
  if (!gl) return null;
  const shader = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      console.warn("intro film shader:", gl.getShaderInfoLog(s));
      return null;
    }
    return s;
  };
  const vs = shader(gl.VERTEX_SHADER, VERT);
  const fs = shader(gl.FRAGMENT_SHADER, FRAG);
  if (!vs || !fs) return null;
  const prog = gl.createProgram()!;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "a_pos");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);

  const u = (n: string) => gl.getUniformLocation(prog, n);
  const uRes = u("u_res"), uTime = u("u_time"), uAmt = u("u_amt"), uBars = u("u_bars");
  gl.uniform1i(u("u_src"), 0);

  return {
    render(src, time, amount, bars) {
      if (canvas.width !== src.width || canvas.height !== src.height) {
        canvas.width = src.width;
        canvas.height = src.height;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, time);
      gl.uniform1f(uAmt, amount);
      gl.uniform1f(uBars, bars);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    },
  };
}
