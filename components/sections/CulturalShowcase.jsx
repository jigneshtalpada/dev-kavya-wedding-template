"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LottieLight as Lottie } from "lottie-react";
import { RotateCcw, Sparkles } from "lucide-react";
import { weddingData } from "@/data/weddingData";
import { diyaAuraLottie } from "@/components/lottie/lottieData";
import PetalCanvas from "@/components/effects/PetalCanvas";
import {
  RangoliSVG,
  BrassDiyaSVG,
  GujaratiToranSVG,
  MangalKalashSVG,
  RoyalDoliSVG,
} from "@/components/svg/CulturalArt";
import styles from "./CulturalShowcase.module.css";

gsap.registerPlugin(ScrollTrigger);

export default function CulturalShowcase() {
  const sectionRef = useRef(null);
  const rangoliRef = useRef(null);
  const toranRef = useRef(null);
  const kalashRef = useRef(null);
  const doliRef = useRef(null);
  const leftCurtainRef = useRef(null);
  const rightCurtainRef = useRef(null);
  const mandapRef = useRef(null);
  const [curtainsOpen, setCurtainsOpen] = useState(false);

  const playRangoliDraw = () => {
    const paths = rangoliRef.current?.querySelectorAll("[data-draw='true']") || [];
    if (!paths.length) return;
    paths.forEach((p) => {
      if (typeof p.getTotalLength === "function") {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      }
    });
    gsap.to(paths, {
      strokeDashoffset: 0,
      duration: 1.4,
      stagger: 0.045,
      ease: "power2.inOut",
    });
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setCurtainsOpen(true);
      return;
    }

    const ctx = gsap.context(() => {
      // A. Rangoli self-draw on scroll
      const rangoliPaths = rangoliRef.current?.querySelectorAll("[data-draw='true']") || [];
      rangoliPaths.forEach((p) => {
        if (typeof p.getTotalLength === "function") {
          const len = p.getTotalLength();
          gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
        }
      });

      gsap.to(rangoliPaths, {
        strokeDashoffset: 0,
        duration: 1.5,
        stagger: 0.045,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: rangoliRef.current,
          start: "top 80%",
          once: true,
        },
      });

      // C. Toran gentle natural breeze
      gsap.to(toranRef.current, {
        y: 4,
        rotation: 0.6,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // D. Kalash sacred entrance
      gsap.from(kalashRef.current, {
        y: 26,
        scale: 0.9,
        opacity: 0,
        duration: 0.95,
        ease: "power3.out",
        scrollTrigger: {
          trigger: kalashRef.current,
          start: "top 82%",
          once: true,
        },
      });

      // E. Royal Doli gentle side-to-side sway
      gsap.to(doliRef.current, {
        x: 12,
        rotation: 2.2,
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // G. Scroll-triggered Mandap Curtain Reveal
      ScrollTrigger.create({
        trigger: mandapRef.current,
        start: "top 72%",
        once: true,
        onEnter: () => setCurtainsOpen(true),
      });
    }, section);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!leftCurtainRef.current || !rightCurtainRef.current) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduced ? 0.01 : 1.15;

    gsap.to(leftCurtainRef.current, {
      xPercent: curtainsOpen ? -88 : 0,
      duration,
      ease: "power3.inOut",
    });
    gsap.to(rightCurtainRef.current, {
      xPercent: curtainsOpen ? 88 : 0,
      duration,
      ease: "power3.inOut",
    });
  }, [curtainsOpen]);

  const { cultureShowcase } = weddingData;

  return (
    <section
      ref={sectionRef}
      id="culture"
      className={`section-shell ${styles.cultureSection}`}
      aria-label="ગુજરાતી પરંપરા અને સાંસ્કૃતિક દ્રશ્યો"
    >
      {/* F. Subtle Falling Marigold & Rose Petals */}
      <PetalCanvas count={12} />

      <div className="container" style={{ position: "relative", zIndex: 3 }}>
        <header className="section-header">
          <span className="section-eyebrow">{cultureShowcase.eyebrow}</span>
          <h2 className="section-title">{cultureShowcase.heading}</h2>
          <p className="section-subtitle">{cultureShowcase.subtitle}</p>
        </header>

        {/* C. Hanging Gujarati Toran Banner */}
        <div className={styles.toranBanner}>
          <div ref={toranRef} className={styles.toranMotionWrap}>
            <GujaratiToranSVG className={styles.toranSvg} />
          </div>
          <p className={styles.toranCaption}>
            <strong>{cultureShowcase.items[2].title}:</strong> {cultureShowcase.items[2].desc}
          </p>
        </div>

        {/* Cultural Motifs Grid (A: Rangoli, B: Diya, D: Kalash, E: Doli) */}
        <div className={styles.motifsGrid}>
          {/* A. Rangoli */}
          <article className={styles.motifCard}>
            <div ref={rangoliRef} className={styles.artStage}>
              <RangoliSVG className={styles.artSvg} />
            </div>
            <h3>{cultureShowcase.items[0].title}</h3>
            <p>{cultureShowcase.items[0].desc}</p>
            <button
              type="button"
              onClick={playRangoliDraw}
              className="btn-outline-gold"
              style={{ marginTop: "0.75rem", padding: "0.45rem 1rem", fontSize: "0.84rem" }}
            >
              <RotateCcw size={14} aria-hidden="true" />
              <span>રંગોળી ફરી દોરો</span>
            </button>
          </article>

          {/* B. Diya */}
          <article className={styles.motifCard}>
            <div className={styles.artStage}>
              <Lottie src={diyaAuraLottie} autoplay loop className={styles.diyaAuraLottie} />
              <BrassDiyaSVG className={styles.artSvgSmall} />
            </div>
            <h3>{cultureShowcase.items[1].title}</h3>
            <p>{cultureShowcase.items[1].desc}</p>
          </article>

          {/* D. Kalash */}
          <article className={styles.motifCard}>
            <div ref={kalashRef} className={styles.artStage}>
              <MangalKalashSVG className={styles.artSvgSmall} />
            </div>
            <h3>{cultureShowcase.items[3].title}</h3>
            <p>{cultureShowcase.items[3].desc}</p>
          </article>

          {/* E. Doli */}
          <article className={styles.motifCard}>
            <div ref={doliRef} className={styles.artStage}>
              <RoyalDoliSVG className={styles.artSvgWide} />
            </div>
            <h3>{cultureShowcase.items[4].title}</h3>
            <p>{cultureShowcase.items[4].desc}</p>
          </article>
        </div>

        {/* G. Interactive Mandap Floral Curtain Reveal */}
        <div ref={mandapRef} className={styles.mandapStage}>
          <div className={styles.mandapViewport}>
            <Image
              src={cultureShowcase.mandapImage}
              alt={cultureShowcase.mandapCaption}
              fill
              sizes="(max-width: 900px) 94vw, 1120px"
              className={styles.mandapImg}
            />
            <div className={styles.mandapScrim} aria-hidden="true" />
            <div className={styles.mandapCaptionBox}>
              <p>{cultureShowcase.mandapCaption}</p>
            </div>

            {/* Floral & Maroon Bandhani Curtains */}
            <div ref={leftCurtainRef} className={`${styles.curtain} ${styles.curtainLeft}`} aria-hidden="true">
              <div className={styles.curtainGarland} />
            </div>
            <div ref={rightCurtainRef} className={`${styles.curtain} ${styles.curtainRight}`} aria-hidden="true">
              <div className={styles.curtainGarland} />
            </div>
          </div>

          <div className={styles.mandapControlRow}>
            <button
              type="button"
              onClick={() => setCurtainsOpen((prev) => !prev)}
              className="btn-royal"
              data-magnetic="true"
            >
              <Sparkles size={16} aria-hidden="true" />
              <span>
                {curtainsOpen ? cultureShowcase.mandapToggleClose : cultureShowcase.mandapToggleOpen}
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
