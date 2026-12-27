/**
 * Point clouds for the hero. Each shape is COUNT points of (x, y, z, tone),
 * with x/y/z in roughly -1..1 and tone 0 or 1 choosing one of two colours.
 */
export const COUNT = 5200;

type Vec = [number, number, number];
type Point = [number, number, number, number?];

export function buildShapes(): Float32Array[] {
    const N = COUNT;
    let s = 7;
    const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const make = (f: (i: number, u: number) => Point) => { const p = new Float32Array(N * 4); for (let i = 0; i < N; i++) { const q = f(i, i / N); p.set([q[0], q[1], q[2], q[3] || 0], i * 4); } return p; };
    const T = Math.PI * 2;
    const wave = (x: number, y: number, z: number) => Math.sin(12.5 * (y * .8 + z * .35 + .3 * Math.sin(4.3 * z + 2.2 * x) + .2 * Math.sin(8.2 * z - 5 * y + 1.5 * x) + .13 * Math.cos(11 * y + 4 * x)));
    const near = (v: Vec) => { const [x, y, z] = v, f = wave(x, y, z), e = .004; return Math.abs(f) / Math.hypot(wave(x + e, y, z) - f, wave(x, y + e, z) - f, wave(x, y, z + e) - f) * e; };
    const brain = make((i, u) => {
      const pick = (): Vec => { const y = r() * 2 - 1, a = r() * T, k = Math.sqrt(1 - y * y); return [Math.cos(a) * k, y, Math.sin(a) * k]; };
      if (u > .95) { const t = r(), a = r() * T, q = .1 - .03 * t; return [Math.cos(a) * q, -.4 - t * .42, -.22 - t * .1 + Math.sin(a) * q, 1]; }
      if (u > .83) { const v = pick(), y = Math.round(v[1] * 6) / 6 + (r() - .5) * .03, k = Math.sqrt(Math.max(0, 1 - y * y)), a = r() * T; return [Math.cos(a) * k * .44, -.46 + y * .2, -.62 + Math.sin(a) * k * .3, 1]; }
      const line = u < .8; let v: Vec, f: number, n = 0;
      do { v = pick(); f = wave(v[0], v[1], v[2]); } while (line && near(v) > .011 && n++ < 160);
      const [x, , z] = v; let y = v[1]; const d = line ? .95 : 1 + .03 * Math.min(1, Math.abs(f));
      if (y < -.3) y = -.3 + (y + .3) * .42;
      return [x * .7 * d + Math.sign(x) * .035, y * .76 * d + .1 - .06 * z * z, z * .98 * d, line ? 0 : 1];
    });
    const P = (1 + Math.sqrt(5)) / 2, V: Vec[] = [], C: Vec[] = [];
    const add = (out: Vec[], a: number, b: number, c: number) => { for (const i of [1, -1]) for (const j of [1, -1]) for (const k of [1, -1]) { const v = [a * i, b * j, c * k]; for (const w of [v, [v[1], v[2], v[0]], [v[2], v[0], v[1]]] as Vec[]) if (!out.some((o) => Math.hypot(o[0] - w[0], o[1] - w[1], o[2] - w[2]) < .01)) out.push(w); } };
    add(V, 0, 1, 3 * P); add(V, 1, 2 + P, 2 * P); add(V, P, 2, 2 * P + 1); add(C, 0, 1, P);
    const E: [Vec, Vec][] = []; V.forEach((a, i) => V.forEach((b, j) => { if (j > i && Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < 2.01) E.push([a, b]); }));
    const unit = (v: number[], m: number): Vec => { const l = Math.hypot(...v) / m; return [v[0] / l, v[1] / l, v[2] / l]; };
    const pent = C.map((c) => { const n = unit(c, 1); const vs = V.slice().sort((a, b) => (b[0] * n[0] + b[1] * n[1] + b[2] * n[2]) - (a[0] * n[0] + a[1] * n[1] + a[2] * n[2])).slice(0, 5); const m = [0, 1, 2].map((k) => vs.reduce((t, v) => t + v[k], 0) / 5); const ed = E.filter((e) => vs.includes(e[0]) && vs.includes(e[1])); return { m, ed }; });
    const ball = make((i) => {
      if (i > N * .92) { const y = r() * 2 - 1, a = r() * T, k = Math.sqrt(1 - y * y); return [Math.cos(a) * k * .9, y * .9, Math.sin(a) * k * .9]; }
      if (i < N * .5) { const e = E[i % E.length], t = r(), j = .1; return unit([0, 1, 2].map((k) => e[0][k] + (e[1][k] - e[0][k]) * t + (r() - .5) * j), .9); }
      const q = pent[i % 12], e = q.ed[(i / 12 | 0) % q.ed.length], d = Math.sqrt(r()), t = r();
      return unit([0, 1, 2].map((k) => q.m[k] + (e[0][k] + (e[1][k] - e[0][k]) * t - q.m[k]) * d), .9);
    });
    const w = .56, h = .88, dp = .3, lv = [-.88, -.32, .24];
    const cabinet = make((i, u) => {
      if (u < .34) { const t = r() * 2 - 1, a = r() < .5 ? 1 : -1, b = r() < .5 ? 1 : -1, k = i % 3, g = () => (r() - .5) * .022; return k === 0 ? [a * w + g(), t * h, b * dp + g()] : k === 1 ? [t * w, a * h + g(), b * dp + g()] : [a * w + g(), b * h + g(), t * dp]; }
      if (u < .42) { const t = r() * 2 - 1; return [t * w * 1.08, h + .03 + .16 * Math.cos(t * Math.PI / 2) + (r() - .5) * .02, (r() < .5 ? 1 : -1) * dp]; }
      if (u < .56) return [(r() * 2 - 1) * w, lv[i % 3] + (r() - .5) * .01, (r() * 2 - 1) * dp];
      const f = i % 9, cx = (f % 3 - 1) * .34, y0 = lv[f / 3 | 0] + .01, a = r() * T;
      if (r() < .32) { const y = r() * 2 - 1, k = Math.sqrt(1 - y * y); return [cx + Math.cos(a) * k * .068, y0 + .335 + y * .068, Math.sin(a) * k * .068, 1]; }
      const t = r(), rad = .045 + .07 * (1 - t) * (1 - .3 * t); return [cx + Math.cos(a) * rad, y0 + t * .27, Math.sin(a) * rad, 1];
    });
    const check = make((i, u) => {
      if (u < .55) { const a = r() * T, b = r() * T, q = .055 * Math.sqrt(r()); return [Math.cos(a) * (.88 + Math.cos(b) * q), Math.sin(a) * (.88 + Math.cos(b) * q), Math.sin(b) * q * 2]; }
      const L = [[-.4, .02], [-.1, -.3], [.44, .34]], t = r(), k = t < .36, a = k ? L[0] : L[1], b = k ? L[1] : L[2], m = k ? t / .36 : (t - .36) / .64;
      return [a[0] + (b[0] - a[0]) * m + (r() - .5) * .12, a[1] + (b[1] - a[1]) * m + (r() - .5) * .12, (r() - .5) * .2, 1];
    });
    const audit = make((i) => {
      const n = i % 100, cx = (n % 10 - 4.5) * .188, cy = (4.5 - (n / 10 | 0)) * .188, a = r() * T;
      let q = .07; const full = n < 53, half = n < 74 && !full;
      if (full || (half && r() < .6)) q *= Math.sqrt(r());
      let x = Math.cos(a) * q; if (half && q < .069) x = -Math.abs(x);
      return [cx + x, cy + Math.sin(a) * q, 0, full || half ? 0 : 1];
    });
    const pine = make((i, u) => {
      if (u < .7) { const t = r(), ph = .12 + t * 2.86, y = -Math.cos(ph), k = Math.sin(ph), dir = i % 2 ? 1 : -1, a = (i % 26 >> 1) / 13 * T + dir * t * 3.4 + (r() - .5) * .035; return [Math.cos(a) * k * .54, y * .62 - .34, Math.sin(a) * k * .54]; }
      const l = i % 21, ring = l < 5 ? 0 : l < 12 ? 1 : 2, a = l * 2.399, t = Math.pow(r(), .75), len = [.66, .54, .36][ring], out = [.1, .28, .44][ring];
      const wd = .085 * Math.sin(Math.PI * Math.min(1, t * .8 + .2)), o = (r() * 2 - 1) * wd, rad = .05 + out * (.35 * t + .65 * t * t);
      return [Math.cos(a) * rad - Math.sin(a) * o, .22 + len * t - (ring === 2 ? .1 * t * t * t : 0), Math.sin(a) * rad + Math.cos(a) * o, 1];
    });
    return [brain, ball, cabinet, check, audit, pine];
}
