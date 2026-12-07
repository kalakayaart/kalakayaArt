"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import story from "./story.json";
import styles from "./occurrence.module.css";

const W = 1895;
const H = 2576;
type Focus = [number, number, number, number];

export default function OccurrenceLanding() {
  const stageRef = useRef<HTMLDivElement>(null);
  const artRef = useRef<HTMLImageElement>(null);
  const chipRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const art = artRef.current;
    const chip = chipRef.current;
    const progress = progressRef.current;
    const steps = stepsRef.current;
    if (!stage || !art || !chip || !progress || !steps) return;
    let current: Focus = [0, 0, 1, 1];
    const focus = (f: Focus) => {
      current = f;
      const vw = stage.clientWidth;
      const vh = stage.clientHeight;
      const mobile = vw <= 760;
      const aw = mobile ? vw : vw - Math.min(420, vw * 0.4) - 60;
      const ah = mobile ? vh * 0.56 : vh;
      const [fx, fy, fw, fh] = f;
      const scale = Math.min((aw * 0.9) / (fw * W), (ah * 0.9) / (fh * H));
      const tx = aw / 2 - (fx + fw / 2) * W * scale;
      const ty = ah / 2 - (fy + fh / 2) * H * scale;
      art.style.transform = `translate(${tx}px, ${ty}px) scale(${scale})`;
    };
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const node = entry.target as HTMLElement;
        const next = node.dataset.focus?.split(",").map(Number);
        if (next?.length === 4) focus(next as Focus);
        const label = node.dataset.label ?? "";
        chip.textContent = label;
        chip.classList.toggle(styles.visible, Boolean(label));
      }
    }, { rootMargin: "-45% 0px -45% 0px" });
    steps.querySelectorAll<HTMLElement>("[data-focus]").forEach((step) => observer.observe(step));
    const resize = new ResizeObserver(() => focus(current));
    resize.observe(stage);
    focus(current);
    const updateProgress = () => {
      const distance = document.documentElement.scrollHeight - innerHeight;
      progress.style.width = `${distance > 0 ? Math.min(100, Math.max(0, scrollY / distance * 100)) : 0}%`;
    };
    addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
    return () => {
      observer.disconnect();
      resize.disconnect();
      removeEventListener("scroll", updateProgress);
    };
  }, []);

  return (
    <main className={styles.page}>
      <div ref={progressRef} className={styles.progress} aria-hidden="true" />
      <header className={styles.header}>
        <Link href="/" className={styles.brand} aria-label="Kalā Kāya home">
          <Image src="/header/Logo.png" width={46} height={46} alt="" priority />
          <span>Kalā Kāya</span>
        </Link>
        <nav aria-label="Primary navigation" className={styles.nav}>
          <Link href="/art">Art</Link>
          <Link href="/artist">Artists</Link>
          <Link href="/work">Stories</Link>
          <Link href="/residency">Residency</Link>
        </nav>
        <a className={styles.explore} href="#explore">Explore the work <span aria-hidden="true">↗</span></a>
      </header>
      <div className={styles.story} id="story">
        <div ref={stageRef} className={styles.stage}>
          <Image
            ref={artRef}
            className={styles.art}
            src="/occurrence/painting.jpg"
            width={W}
            height={H}
            unoptimized
            priority
            alt="Kailash K. Shrestha’s painting: a headless figure in a grey suit seated on a golden throne, with a floating crown and white plume."
          />
          <div ref={chipRef} className={styles.chip} aria-live="off" />
        </div>
        <div ref={stepsRef} className={styles.steps}>
          {story.map((step, index) => (
            <section
              key={index}
              id={index === 1 ? "explore" : undefined}
              className={`${styles.step} ${step.cover ? styles.cover : ""}`}
              data-focus={step.focus.join(",")}
              data-label={step.label}
              aria-label={step.label || (step.cover ? "Introduction" : `Story section ${index + 1}`)}
            >
              <div className={styles.card} dangerouslySetInnerHTML={{ __html: step.html }} />
            </section>
          ))}
        </div>
      </div>
      <section className={styles.end} aria-labelledby="about-work">
        <div className={styles.endInner}>
          <Image src="/occurrence/painting.jpg" width={W} height={H} alt="Full painting by Kailash K. Shrestha" loading="lazy" unoptimized />
          <div>
            <p className={styles.eyebrow}>ARTIST STORY · KALĀ KĀYA</p>
            <h2 id="about-work">About the work</h2>
            <dl>
              <dt>Title</dt><dd>Occurrence before the Federal Democratic Republic of Nepal</dd>
              <dt>Artist</dt><dd>Kailash K. Shrestha (b. 1986)</dd>
              <dt>Series</dt><dd>Phantasmal (begun 2012)</dd>
              <dt>Date</dt><dd>2022</dd>
            </dl>
            <div className={styles.references}>
              <h2>References</h2>
              <ol>
                <li>Foucault, Michel. <cite>The History of Sexuality, Volume 1: An Introduction</cite>. Translated by Robert Hurley. New York: Pantheon Books, 1978, p. 93.</li>
                <li>Rana, Pranaya SJB. “That iconic portrait of Prithvi Narayan Shah.” <cite>The Record</cite>, 11 January 2022. <a href="https://recordnepal.com/that-iconic-portrait-of-prithvi-narayan-shah" target="_blank" rel="noopener noreferrer">Read the article ↗</a></li>
              </ol>
            </div>
            <p className={styles.credit}>Story by Kalā Kāya. Painting © Kailash K. Shrestha.</p>
            <Link href="/art" className={styles.more}>Explore more art <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>
      <footer className={styles.footer}><span>Kalā Kāya · The form of art</span><Link href="/artist">Discover artists ↗</Link></footer>
    </main>
  );
}
