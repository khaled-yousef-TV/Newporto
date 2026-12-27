"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import BrandMark from "@/components/BrandMark";
import { COUNT, buildShapes } from "@/lib/particles";
import styles from "./home.module.css";

type Rgb = [number, number, number];

interface Chapter {
  name: string;
  title: string[];
  line: string;
  cta: string;
  href: string;
  bg: string;
  fg: string;
  /** Particle colours for tone 0 and tone 1 */
  tones: [Rgb, Rgb];
  shape: string;
  /** Flat shapes sway instead of turning, so they stay readable */
  flat?: boolean;
  /** Size relative to the other shapes */
  scale?: number;
  phone?: { src: string; alt: string };
}

// Same order as the shapes in lib/particles.ts
const chapters: Chapter[] = [
  {
    name: "Khaled",
    title: ["Build.", "Test.", "Trust."],
    line: "I lead QA at TeamViewer, put my own apps on the App Store, and test AI systems before people rely on them.",
    cta: "See the work",
    href: "#work",
    bg: "#e9eff7",
    fg: "#14263a",
    tones: [[20, 96, 220], [20, 38, 58]],
    shape: "Particles forming a brain",
  },
  {
    name: "Deep Cut",
    title: ["Deep", "Cut"],
    line: "Football trivia for two teams. The more obscure your answer, the more it scores.",
    cta: "See the app",
    href: "#deep-cut",
    bg: "#ffd23f",
    fg: "#14223f",
    tones: [[20, 34, 63], [20, 34, 63]],
    shape: "Particles forming a football",
    phone: { src: "/apps/deepcut-board.webp", alt: "Deep Cut ranked list round" },
  },
  {
    name: "Hummel Vitrine",
    title: ["Hummel", "Vitrine"],
    line: "A display cabinet for your pocket: 1,493 figurines, no account, no ads.",
    cta: "See the app",
    href: "#hummel-vitrine",
    bg: "#3b2819",
    fg: "#fbeedd",
    tones: [[214, 160, 98], [255, 236, 208]],
    shape: "Particles forming a display cabinet with figurines",
    scale: 0.82,
    phone: { src: "/apps/hummel-catalog.webp", alt: "Hummel Vitrine catalogue" },
  },
  {
    name: "AI testing",
    title: ["Seven", "checks"],
    line: "Selenium × DeepEval drives the real UI and scores every LLM reply, from accuracy to toxicity.",
    cta: "See the tools",
    href: "#test",
    bg: "#cfe6dc",
    fg: "#0d3328",
    tones: [[13, 51, 40], [15, 122, 87]],
    shape: "Particles forming a check mark inside a ring",
    flat: true,
  },
  {
    name: "The audit",
    title: ["53 of", "100"],
    line: "A live Gulf assistant speaks 14 languages, but can’t read its own price list. That’s how many answers were correct or safe.",
    cta: "See the audit",
    href: "#audit",
    bg: "#1460dc",
    fg: "#ffffff",
    tones: [[255, 255, 255], [190, 214, 250]],
    shape: "100 circles: 53 filled, 21 half filled, 26 empty",
    flat: true,
  },
  {
    name: "Ananas AI",
    title: ["Ananas", "AI"],
    line: "The company I co-founded. Three engineers from Jordan, based in Austria, building AI you can check.",
    cta: "See the company",
    href: "#ananas",
    bg: "#063f36",
    fg: "#f7f9f6",
    tones: [[233, 180, 76], [40, 196, 162]],
    shape: "Particles forming a pineapple",
  },
];

const REPEL = 90; // px around the pointer that pushes particles away
const CAMERA = 3.4; // distance from the viewer to the centre of a shape

/** Widest a shape gets to either side of its centre while turning, in units of its radius */
function reach(shape: Float32Array) {
  let widest = 0;
  for (let j = 0; j < shape.length; j += 4) widest = Math.max(widest, Math.hypot(shape[j], shape[j + 2]));
  return (CAMERA * widest) / Math.sqrt(CAMERA * CAMERA - widest * widest);
}

export default function ParticleHero() {
  const [at, setAt] = useState(0);
  const [paused, setPaused] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const atRef = useRef(0);
  const pausedRef = useRef(false);
  const redrawRef = useRef<() => void>(() => {});
  const chapter = chapters[at];

  useEffect(() => {
    atRef.current = at;
    pausedRef.current = paused;
    redrawRef.current();
  }, [at, paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const g = canvas?.getContext("2d");
    if (!canvas || !g) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const shapes = buildShapes();
    const reaches = shapes.map(reach);
    const points = shapes[0].slice();
    const ease = Float32Array.from({ length: COUNT }, (_, i) => 0.035 + (((i * 7919) % 100) / 100) * 0.07);
    const colours = chapters[0].tones.map((tone) => [...tone]) as [Rgb, Rgb];
    let yaw = 1.15;
    let spin = 0;
    let centre = 0.69;
    let drag: number | null = null;
    let mouse = { x: -9999, y: -9999 };
    let frame = 0;
    let visible = true;

    const still = () => reduced.matches || pausedRef.current;

    const draw = (jump: boolean) => {
      const W = canvas.clientWidth;
      const H = canvas.clientHeight;
      const ratio = Math.min(2, devicePixelRatio || 1);
      if (canvas.width !== Math.round(W * ratio) || canvas.height !== Math.round(H * ratio)) {
        canvas.width = Math.round(W * ratio);
        canvas.height = Math.round(H * ratio);
      }
      g.setTransform(ratio, 0, 0, ratio, 0, 0);
      g.clearRect(0, 0, W, H);

      const { tones, flat, phone, scale = 1 } = chapters[atRef.current];
      const target = shapes[atRef.current];
      const wide = W > 1000;
      const mix = jump ? 1 : 0.07;
      colours.forEach((colour, tone) => {
        for (let k = 0; k < 3; k++) colour[k] += (tones[tone][k] - colour[k]) * mix;
      });
      // On wide screens the shape stays right of the copy: .heroCopy padding + p max-width + a gap
      const clear = Math.min(56, Math.max(20, W * 0.04)) + 460 + 28;
      const half = reaches[atRef.current];
      const R = wide
        ? Math.min(scale * Math.min(H * 0.38, W * 0.27), (W - 20 - clear) / 2 / half)
        : scale * Math.min(H * 0.19, W * 0.38);
      const goal = wide ? Math.max(phone ? 0.57 : 0.69, (clear + R * half) / W) : 0.5;
      centre += (goal - centre) * (jump || !wide ? 1 : 0.05);

      const turn = flat ? Math.sin(yaw * 0.8) * 0.38 : yaw;
      const tilt = flat ? 0.04 : 0.2;
      const [cy, sy, ct, st] = [Math.cos(turn), Math.sin(turn), Math.cos(tilt), Math.sin(tilt)];
      const X = W * centre;
      const Y = H * (wide ? 0.48 : 0.29);
      const size = Math.max(1.8, R / 118);
      const back: number[] = [];
      const front: [number[], number[]] = [[], []];

      for (let i = 0; i < COUNT; i++) {
        const j = i * 4;
        const e = jump ? 1 : ease[i];
        points[j] += (target[j] - points[j]) * e;
        points[j + 1] += (target[j + 1] - points[j + 1]) * e;
        points[j + 2] += (target[j + 2] - points[j + 2]) * e;

        const x = points[j] * cy + points[j + 2] * sy;
        const depth = points[j + 2] * cy - points[j] * sy;
        const y = points[j + 1] * ct - depth * st;
        const z = depth * ct + points[j + 1] * st;
        const f = CAMERA / (CAMERA - z);
        let px = X + x * R * f;
        let py = Y - y * R * f;
        const dx = px - mouse.x;
        const dy = py - mouse.y;
        const away = Math.hypot(dx, dy);
        if (away > 0 && away < REPEL) {
          const push = (((REPEL - away) / REPEL) * 26) / away;
          px += dx * push;
          py += dy * push;
        }
        (z < -0.12 ? back : front[target[j + 3] ? 1 : 0]).push(px, py, (size * f) / 2);
      }

      const paint = (dots: number[], colour: Rgb, alpha: number) => {
        g.fillStyle = `rgba(${colour.map(Math.round).join(",")},${alpha})`;
        g.beginPath();
        for (let i = 0; i < dots.length; i += 3) {
          g.moveTo(dots[i] + dots[i + 2], dots[i + 1]);
          g.arc(dots[i], dots[i + 1], dots[i + 2], 0, Math.PI * 2);
        }
        g.fill();
      };
      paint(back, colours[0], 0.28);
      paint(front[0], colours[0], 0.95);
      paint(front[1], colours[1], 0.95);
    };

    const tick = () => {
      frame = 0;
      if (!visible || still()) return;
      if (drag === null) {
        spin *= 0.95;
        yaw += 0.0035 + spin;
      }
      draw(false);
      frame = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (still()) draw(true);
      else if (!frame && visible) frame = requestAnimationFrame(tick);
    };
    redrawRef.current = wake;

    const onDown = (e: PointerEvent) => {
      drag = e.clientX;
    };
    const onMove = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      mouse = { x: e.clientX - box.left, y: e.clientY - box.top };
      if (drag === null) return;
      spin = (e.clientX - drag) * 0.006;
      yaw += spin;
      drag = e.clientX;
      if (still()) draw(true);
    };
    const onUp = (e: PointerEvent) => {
      drag = null;
      if (e.pointerType !== "mouse") mouse = { x: -9999, y: -9999 };
    };
    const onResize = () => draw(still());
    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
    });

    canvas.addEventListener("pointerdown", onDown);
    addEventListener("pointermove", onMove);
    addEventListener("pointerup", onUp);
    addEventListener("pointercancel", onUp);
    addEventListener("resize", onResize);
    reduced.addEventListener("change", wake);
    watcher.observe(canvas);
    draw(true);
    wake();

    return () => {
      cancelAnimationFrame(frame);
      canvas.removeEventListener("pointerdown", onDown);
      removeEventListener("pointermove", onMove);
      removeEventListener("pointerup", onUp);
      removeEventListener("pointercancel", onUp);
      removeEventListener("resize", onResize);
      reduced.removeEventListener("change", wake);
      watcher.disconnect();
    };
  }, []);

  return (
    <section className={styles.hero} style={{ "--bg": chapter.bg, "--fg": chapter.fg } as CSSProperties}>
      <canvas ref={canvasRef} className={styles.canvas} role="img" aria-label={chapter.shape} />

      <header className={styles.header}>
        <a href="#" className={styles.logo} aria-label="Khaled Yousef, home">
          <BrandMark />
          <span>Khaled Yousef</span>
        </a>
        <nav className={styles.links} aria-label="Main">
          <a href="#work">Apps</a>
          <a href="#test">AI testing</a>
          <a href="#audit">Audit</a>
          <a href="#ananas">Ananas AI</a>
        </nav>
        <a href="#contact" className={styles.talk}>
          Let’s talk
        </a>
      </header>

      {chapter.phone && (
        <div className={styles.heroPhone} key={chapter.phone.src}>
          <Image src={chapter.phone.src} alt={chapter.phone.alt} width={720} height={1564} />
        </div>
      )}

      <div className={styles.heroCopy} aria-live="polite">
        <h1 aria-label={chapter.title.join(" ")}>
          {chapter.title.map((word) => (
            <span key={word}>{word}</span>
          ))}
        </h1>
        <p>{chapter.line}</p>
        <a href={chapter.href} className={styles.heroCta}>
          {chapter.cta}
        </a>
      </div>

      <div className={styles.tabs}>
        <div className={styles.tabList} role="group" aria-label="Choose a project">
          {chapters.map((c, i) => (
            <button type="button" key={c.name} aria-pressed={i === at} onClick={() => setAt(i)}>
              {c.name}
            </button>
          ))}
        </div>
        <button
          type="button"
          className={styles.pause}
          onClick={() => setPaused(!paused)}
          aria-label={paused ? "Play animation" : "Pause animation"}
        >
          {paused ? <Play size={18} /> : <Pause size={18} />}
        </button>
      </div>
    </section>
  );
}
