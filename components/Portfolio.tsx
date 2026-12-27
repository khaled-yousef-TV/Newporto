"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import ParticleHero from "@/components/ParticleHero";
import { projectsData } from "@/lib/projects";
import styles from "./home.module.css";

const projectById = (id: string) => projectsData.find((project) => project.id === id)!;
const deepCut = projectById("deep-cut");
const hummel = projectById("hummel-vitrine");

const metrics = ["Accuracy", "Relevancy", "Coherence", "Hallucination", "Faithfulness", "Compliance", "Toxicity"];
const answers = Array.from({ length: 100 }, (_, i) => (i < 53 ? "correct" : i < 74 ? "partial" : "failed"));

function Phone({ src, alt }: { src: string; alt: string }) {
  return (
    <div className={styles.phone}>
      <Image src={src} alt={alt} width={720} height={1564} />
    </div>
  );
}

function ToolLinks({ id }: { id: string }) {
  const project = projectById(id);
  return (
    <div className={styles.toolLinks}>
      <Link href={`/projects/${id}`} aria-label={`View project: ${project.title}`}>View project</Link>
      <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`Source code: ${project.title}`}>Source</a>
    </div>
  );
}

function DeepCut() {
  const [arabic, setArabic] = useState(false);
  return (
    <section id="deep-cut" className={`${styles.band} ${styles.deepCut}`}>
      <div className={styles.split}>
        <div className={styles.copy}>
          <Image className={styles.icon} src="/apps/deepcut-icon.webp" alt="" width={88} height={88} />
          <h3>Deep Cut</h3>
          <p className={styles.lead}>{deepCut.tagline}</p>
          <ul>
            <li><strong>179 categories</strong>, from all-time top scorers to Mystery XI</li>
            <li><strong>One phone or online rooms</strong>, joined with an invite link</li>
            <li><strong>An LLM as backup judge</strong> for nicknames and wild spellings</li>
          </ul>
          <div className={styles.actions}>
            <a className={styles.pill} href={deepCut.appStore} target="_blank" rel="noopener noreferrer">View on the App Store</a>
            <Link href="/projects/deep-cut">How I built it</Link>
          </div>
        </div>
        <div className={styles.media}>
          <div className={styles.phones}>
            {arabic ? (
              <Phone src="/apps/deepcut-arabic.webp" alt="Ranked list round in Arabic, laid out right to left" />
            ) : (
              <Phone src="/apps/deepcut-board.webp" alt="Ranked list round: Premier League all-time top scorers" />
            )}
            <Phone src="/apps/deepcut-xi.webp" alt="Mystery XI round: name the club from its line-up" />
          </div>
          <div className={styles.switch} role="group" aria-label="Screenshot language">
            <button type="button" aria-pressed={!arabic} onClick={() => setArabic(false)}>English</button>
            <button type="button" aria-pressed={arabic} onClick={() => setArabic(true)} lang="ar">العربية</button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Portfolio() {
  return (
    <main className={styles.home}>
      <a className="skip-link" href="#work">Skip to work</a>
      <ParticleHero />

      <section id="work" className={`${styles.band} ${styles.build}`}>
        <div className={styles.inner}>
          <h2>Build.</h2>
          <p className={styles.intro}>Two apps, live on the App Store. I designed, built, tested and shipped both.</p>
        </div>
      </section>

      <DeepCut />

      <section id="hummel-vitrine" className={`${styles.band} ${styles.hummel}`}>
        <div className={styles.split}>
          <div className={styles.copy}>
            <Image className={styles.icon} src="/apps/hummel-icon.webp" alt="" width={88} height={88} />
            <h3>Hummel Vitrine</h3>
            <p className={styles.lead}>{hummel.tagline} Collectors see what they own, what it’s worth and what’s still missing.</p>
            <ul>
              <li><strong>1,493 figurines</strong> with HUM numbers, sizes and collections</li>
              <li><strong>No account, no ads.</strong> The collection stays on the phone</li>
              <li><strong>German and English</strong>, down to every figurine’s name</li>
            </ul>
            <div className={styles.actions}>
              <a className={styles.pill} href={hummel.appStore} target="_blank" rel="noopener noreferrer">View on the App Store</a>
              <Link href="/projects/hummel-vitrine">How I built it</Link>
            </div>
            <p className={styles.note}>Independent collector’s tool. Not affiliated with M.I. Hummel or Goebel.</p>
          </div>
          <div className={`${styles.media} ${styles.shelf}`}>
            <Phone src="/apps/hummel-catalog.webp" alt="Catalogue view with owned and wishlist figurines" />
            <Phone src="/apps/hummel-statistics.webp" alt="Statistics view with collection value and most expensive pieces" />
          </div>
        </div>
      </section>

      <section id="test" className={`${styles.band} ${styles.test}`}>
        <div className={styles.inner}>
          <h2>Test.</h2>
          <p className={styles.intro}>Open-source tools for the part of AI most teams skip: finding out whether it works.</p>
          <div className={styles.wire} aria-hidden="true"><span /></div>
          <div className={styles.tools}>
            <article>
              <h3>Generate</h3>
              <p>AI Test Generator turns a user story into test cases, edge cases included.</p>
              <pre className={styles.card}>
                <b>Scenario:</b> third strike{"\n"}
                <b>Given</b> a team has two strikes{"\n"}
                <b>When</b> it runs out of time{"\n"}
                <b>Then</b> it sits out the round{"\n"}
                <b>And</b> the other team plays on
              </pre>
              <ToolLinks id="ai-test-generator" />
            </article>
            <article>
              <h3>Evaluate</h3>
              <p>Selenium × DeepEval drives the real UI and scores every LLM reply seven ways.</p>
              <ul className={`${styles.card} ${styles.metrics}`}>
                {metrics.map((metric) => (
                  <li key={metric}><Check size={16} strokeWidth={2.6} aria-hidden="true" />{metric}</li>
                ))}
              </ul>
              <ToolLinks id="selenium-deepeval" />
            </article>
            <article>
              <h3>Remember</h3>
              <p>Thesis Partner checks each new section against everything already written.</p>
              <ul className={`${styles.card} ${styles.rows}`}>
                <li>APA feedback with Claude</li>
                <li>AI-content scan with GPTZero</li>
                <li>Theme fit across all drafts</li>
                <li>Chat with a thesis memory</li>
              </ul>
              <ToolLinks id="thesis-partner" />
            </article>
          </div>
        </div>
      </section>

      <section id="audit" className={`${styles.band} ${styles.audit}`}>
        <div className={styles.inner}>
          <h2>Trust.</h2>
          <div className={styles.auditGrid}>
            <div>
              <h3>It speaks 14 languages. It can’t read its own price list.</h3>
              <p>I put 100 real customer questions to a live public-service assistant in the Gulf and checked each answer against the organisation’s own website.</p>
              <dl>
                <div><dd>22 / 24</dd><dt>deposit questions right</dt></div>
                <div><dd>0 / 16</dd><dt>tariff questions answered</dt></div>
              </dl>
              <a className={styles.pill} href="/research/ai-assistant-audit">Read the case study</a>
            </div>
            <div>
              <div className={styles.dots} role="img" aria-label="100 answers: 53 correct or safe, 21 partial, 26 failed">
                {answers.map((kind, i) => <span key={i} data-kind={kind} />)}
              </div>
              <div className={styles.legend} aria-hidden="true">
                <span><i data-kind="correct" />53 correct or safe</span>
                <span><i data-kind="partial" />21 partial</span>
                <span><i data-kind="failed" />26 failed</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="ananas" className={`${styles.band} ${styles.ananas}`}>
        <div className={styles.split}>
          <div className={styles.copy}>
            <div className={styles.ananasName}>
              <Image src="/apps/ananas-logo.svg" alt="" width={84} height={112} />
              <h2>Ananas <span>AI</span></h2>
            </div>
            <p className={styles.lead}>The company I co-founded. Three engineers from Jordan, based in Austria, building AI that businesses can use and check.</p>
            <p className={styles.aside}>Ananas means pineapple in both German and Arabic. We work in both, and in English.</p>
            <div className={styles.actions}>
              <a className={styles.pill} href="https://ananasai.at" target="_blank" rel="noopener noreferrer">Work with Ananas AI</a>
              <a href="mailto:hello@ananasai.at">hello@ananasai.at</a>
            </div>
          </div>
          <a className={`${styles.media} ${styles.worktrack}`} href="https://ananasai.at/case-studies/time-tracker-rebuild.html" target="_blank" rel="noopener noreferrer">
            <Image src="/apps/worktrack.webp" alt="Worktrack dashboard with tracked hours and top apps, demo data" width={1600} height={1000} />
            <strong>Worktrack, a time tracker rebuilt in two days</strong>
            <span>48 of the market leader’s 68 features</span>
          </a>
        </div>
      </section>

      <section id="contact" className={`${styles.band} ${styles.contact}`}>
        <div className={styles.inner}>
          <h2>Build trust<br />with me.</h2>
          <div className={styles.contactRow}>
            <p>QA Lead at TeamViewer. AI master’s student at JKU Linz. Co-founder of Ananas AI. Based in Austria.</p>
            <div className={styles.actions}>
              <a className={styles.pill} href="https://calendly.com/kyousefju/ai-qa-readiness" target="_blank" rel="noopener noreferrer">Book a free AI QA review</a>
              <Link href="/services">Services</Link>
              <a href="mailto:kyousefju@gmail.com">Email</a>
              <a href="https://github.com/khaled-yousef-TV" target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href="https://www.linkedin.com/in/khaled-yousef-b7281510b/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </div>
          </div>
          <footer>
            <span>© {new Date().getFullYear()} Khaled Yousef</span>
            <a href="#">Run it back</a>
          </footer>
        </div>
      </section>
    </main>
  );
}
