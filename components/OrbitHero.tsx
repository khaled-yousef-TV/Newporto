"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Check, Pause, Play } from "lucide-react";
import BrandMark from "@/components/BrandMark";
import styles from "./home.module.css";

interface Project {
  title: string;
  line: string;
  cta: string;
  href: string;
  /** Background and text colour of the name sticker while this project is in front */
  sticker: [string, string];
}

interface Panel {
  project: Project;
  bg?: string;
  fg?: string;
  shot?: { src: string; alt: string };
  art?: "audit" | "ananas" | "tests";
}

const deepCut: Project = {
  title: "Deep Cut",
  line: "Football trivia for two teams. Obscure answers score more.",
  cta: "See the app",
  href: "#deep-cut",
  sticker: ["#ffd23f", "#14223f"],
};
const hummel: Project = {
  title: "Hummel Vitrine",
  line: "A display cabinet for your pocket, with 1,493 figurines.",
  cta: "See the app",
  href: "#hummel-vitrine",
  sticker: ["#3b2819", "#e9b777"],
};

// In ring order, front panel first. The last panel sits next to the first, so keep the same app apart there too
const panels: Panel[] = [
  { project: deepCut, shot: { src: "/apps/deepcut-start.webp", alt: "Deep Cut start screen" } },
  { project: hummel, shot: { src: "/apps/hummel-catalog.webp", alt: "Hummel Vitrine catalogue" } },
  {
    project: {
      title: "The Gulf assistant audit",
      line: "100 real questions in 14 languages, checked against the source.",
      cta: "See the audit",
      href: "#audit",
      sticker: ["#1460dc", "#fff"],
    },
    bg: "#1460dc",
    art: "audit",
  },
  { project: deepCut, shot: { src: "/apps/deepcut-xi.webp", alt: "Deep Cut Mystery XI round" } },
  {
    project: {
      title: "Ananas AI",
      line: "The company I co-founded. Three engineers from Jordan, based in Austria.",
      cta: "See the company",
      href: "#ananas",
      sticker: ["#063f36", "#e9b44c"],
    },
    bg: "#063f36",
    art: "ananas",
  },
  { project: hummel, shot: { src: "/apps/hummel-statistics.webp", alt: "Hummel Vitrine statistics" } },
  { project: deepCut, shot: { src: "/apps/deepcut-arabic.webp", alt: "Deep Cut in Arabic" } },
  {
    project: {
      title: "Selenium × DeepEval",
      line: "Drives the real UI and scores every LLM reply seven ways.",
      cta: "See the tools",
      href: "#test",
      sticker: ["#b5e3cf", "#0d3328"],
    },
    bg: "#cfe6dc",
    fg: "#0e1a28",
    art: "tests",
  },
];

const metrics = ["Accuracy", "Relevancy", "Coherence", "Hallucination", "Faithfulness", "Compliance", "Toxicity"];
const answers = Array.from({ length: 100 }, (_, i) => (i < 53 ? "correct" : i < 74 ? "partial" : "failed"));

const STEP = (Math.PI * 2) / panels.length;
const GAP = 14; // px kept free between the front panel and the text above and below it
const PANEL = 460; // panel height in px, as in .panel
const LIFT = 20; // px the front panel sits above the centre of the ring

function pose(i: number, rot: number, radius: number, scale: number) {
  const angle = rot + i * STEP;
  const s = Math.sin(angle);
  const c = Math.cos(angle);
  return {
    transform:
      `translate3d(${(s * radius * 1.12).toFixed(1)}px, ${(26 - LIFT - c * 26).toFixed(1)}px, ${((c - 0.8) * radius * 0.72).toFixed(1)}px) ` +
      `rotateY(${(s * 34).toFixed(2)}deg) rotateZ(${(s * -3).toFixed(2)}deg) scale(${scale.toFixed(3)})`,
    opacity: Math.max(0.3, Math.min(1, 0.3 + (c - 0.62) * 3.4)).toFixed(3),
  };
}

function Art({ kind }: { kind: NonNullable<Panel["art"]> }) {
  if (kind === "audit") {
    return (
      <div className={styles.panelAudit}>
        <strong>53</strong>
        <p>of 100 answers correct or safe</p>
        <div className={styles.dots} aria-hidden="true">
          {answers.map((answer, i) => <span key={i} data-kind={answer} />)}
        </div>
      </div>
    );
  }
  if (kind === "ananas") {
    return (
      <div className={styles.panelAnanas}>
        <Image src="/apps/ananas-logo.svg" alt="" width={172} height={230} draggable={false} loading="eager" />
        <p>Ananas <span>AI</span></p>
      </div>
    );
  }
  return (
    <ul className={styles.panelTests}>
      {metrics.map((metric) => (
        <li key={metric}><Check size={24} strokeWidth={3} aria-hidden="true" />{metric}</li>
      ))}
    </ul>
  );
}

export default function OrbitHero() {
  const [front, setFront] = useState(0);
  const [paused, setPaused] = useState(false);
  // Announce the project only when the visitor changed it, not while the ring turns by itself
  const [announce, setAnnounce] = useState(false);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const pivotRef = useRef<HTMLDivElement>(null);
  const footRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const goRef = useRef<(step: number) => void>(() => {});
  const grabRef = useRef<(x: number) => void>(() => {});
  const project = panels[front].project;

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const name = nameRef.current;
    const stage = stageRef.current;
    const pivot = pivotRef.current;
    const foot = footRef.current;
    if (!name || !stage || !pivot || !foot) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const cards = Array.from(pivot.querySelectorAll<HTMLElement>("[data-panel]"));
    let rot = 0;
    let velocity = 0;
    let target: number | null = null;
    let drag: number | null = null;
    let grabbed = { x: 0, step: 0 }; // where the current drag began
    let hold = performance.now() + 1500; // the ring turns by itself after this time
    let last = performance.now();
    let frame = 0;
    let visible = true;
    let radius = 560;
    let scale = 1;

    const paint = () => {
      cards.forEach((card, i) => Object.assign(card.style, pose(i, rot, radius, scale)));
      const count = panels.length;
      setFront(((Math.round(-rot / STEP) % count) + count) % count);
    };

    const measure = () => {
      const width = stage.clientWidth;
      // In phone landscape the ring stands beside the text, otherwise between the name and the text
      const beside = stage.offsetLeft > 0;
      const top = beside ? name.offsetTop : name.offsetTop + name.offsetHeight + GAP;
      const bottom = beside ? stage.clientHeight - GAP : foot.offsetTop - GAP;
      radius = Math.max(230, Math.min(600, width * 0.39));
      // The front panel stands closer to the viewer, so it looks larger than its own size
      const near = 1500 / (1500 - 0.2 * radius * 0.72);
      scale = Math.min(width < 700 ? 0.8 : 1.06, (bottom - top) / (PANEL * near));
      pivot.style.top = `${LIFT + (top + bottom) / 2}px`;
      paint();
    };

    const tick = (now: number) => {
      const dt = Math.min(50, now - last);
      last = now;
      frame = 0;
      if (!visible) return;
      if (!reduced.matches && drag === null) {
        if (target !== null) {
          rot += (target - rot) * Math.min(1, dt * 0.007);
          if (Math.abs(target - rot) < 0.001 && now > hold) target = null;
        } else {
          velocity *= 0.94;
          rot += velocity;
          if (now > hold && !pausedRef.current) {
            rot -= dt * 0.00016;
            setAnnounce(false);
          }
        }
        paint();
      }
      frame = requestAnimationFrame(tick);
    };

    goRef.current = (step) => {
      target = (Math.round((target ?? rot) / STEP) - step) * STEP;
      velocity = 0;
      hold = performance.now() + 5000;
      setAnnounce(true);
      if (reduced.matches) {
        rot = target;
        target = null;
        paint();
      }
    };
    grabRef.current = (x) => {
      drag = x;
      grabbed = { x, step: Math.round(rot / STEP) };
      target = null;
      velocity = 0;
    };

    const onMove = (e: PointerEvent) => {
      if (drag === null) return;
      velocity = (e.clientX - drag) * 0.0035;
      rot += velocity;
      drag = e.clientX;
      paint();
    };
    const onUp = (e: PointerEvent) => {
      if (drag === null) return;
      if (e.pointerType === "touch") {
        // A swipe settles on a project: the next one, or further if the finger dragged further
        const moved = drag - grabbed.x;
        let step = Math.round(rot / STEP);
        if (step === grabbed.step && Math.abs(moved) > 30) step += Math.sign(moved);
        target = step * STEP;
        velocity = 0;
        if (reduced.matches) {
          rot = target;
          target = null;
          paint();
        }
      }
      drag = null;
      hold = performance.now() + 2500;
    };
    const sizes = new ResizeObserver(measure);
    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame) frame = requestAnimationFrame(tick);
    });

    addEventListener("pointermove", onMove);
    addEventListener("pointerup", onUp);
    addEventListener("pointercancel", onUp);
    sizes.observe(name);
    sizes.observe(stage);
    sizes.observe(foot);
    watcher.observe(stage);
    measure();

    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("pointermove", onMove);
      removeEventListener("pointerup", onUp);
      removeEventListener("pointercancel", onUp);
      sizes.disconnect();
      watcher.disconnect();
    };
  }, []);

  return (
    <section className={`${styles.hero} ${styles.orbit}`}>
      <header className={styles.header}>
        <a href="#" className={styles.logo} aria-label="Khaled Yousef, home">
          <BrandMark />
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

      <h1 ref={nameRef} className={styles.orbitName} aria-label="Khaled Yousef">
        <span aria-hidden="true">Khaled</span>
        {/* A new key restarts the bounce each time another project comes to the front */}
        <span
          key={front}
          className={styles.sticker}
          style={{ background: project.sticker[0], color: project.sticker[1], "--tilt": front % 2 ? "2.5deg" : "-2.5deg" } as CSSProperties}
          aria-hidden="true"
        >
          {Array.from("Yousef", (letter, i) => (
            <i key={i} style={{ animationDelay: `${i * 45}ms` }}>{letter}</i>
          ))}
        </span>
      </h1>

      <div
        ref={stageRef}
        className={styles.stage}
        onPointerDown={(e: ReactPointerEvent) => grabRef.current(e.clientX)}
      >
        <div ref={pivotRef} className={styles.pivot}>
          {panels.map(({ bg = "#14263a", fg = "#fff", shot, art }, i) => (
            <div
              key={i}
              data-panel
              className={styles.panel}
              aria-hidden={i !== front}
              style={{ background: bg, color: fg, ...pose(i, 0, 560, 1) }}
            >
              {shot && <Image className={styles.shot} src={shot.src} alt={shot.alt} width={720} height={1564} draggable={false} loading="eager" />}
              {art && <Art kind={art} />}
            </div>
          ))}
        </div>
      </div>

      <div ref={footRef} className={styles.orbitFoot}>
        <div className={styles.orbitNow} aria-live={announce ? "polite" : "off"}>
          <h2>{project.title}</h2>
          <p>{project.line}</p>
          <a href={project.href}>{project.cta}</a>
        </div>
        <div className={styles.orbitControls}>
          <button
            type="button"
            className={styles.orbitPause}
            onClick={() => setPaused(!paused)}
            aria-label={paused ? "Play animation" : "Pause animation"}
          >
            {paused ? <Play size={20} /> : <Pause size={20} />}
          </button>
          <button type="button" onClick={() => goRef.current(-1)} aria-label="Previous project">
            <ArrowLeft size={22} />
          </button>
          <button type="button" className={styles.orbitNext} onClick={() => goRef.current(1)} aria-label="Next project">
            <ArrowRight size={22} />
          </button>
        </div>
      </div>
    </section>
  );
}
