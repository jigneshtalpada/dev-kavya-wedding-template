"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RotateCcw } from "lucide-react";
import { weddingData } from "@/data/weddingData";
import PetalCanvas from "@/components/effects/PetalCanvas";
import { GoldOrnamentalDivider } from "@/components/svg/CulturalArt";
import styles from "./ClosingSection.module.css";

gsap.registerPlugin(ScrollTrigger);

export default function ClosingSection({ onReplayIntro }) {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bgRef.current,
        { scale: 1.02 },
        {
          scale: 1.12,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom bottom",
            scrub: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  const { closing, brand } = weddingData;

  return (
    <footer
      ref={sectionRef}
      id="closing"
      className={styles.closingSection}
      aria-label="આશીર્વાદ અને સમાપન"
    >
      <div ref={bgRef} className={styles.bgPhotoWrap}>
        <Image
          src={closing.image}
          alt={closing.imageAlt}
          fill
          sizes="100vw"
          className={styles.closingImg}
        />
      </div>

      <div className={styles.closingScrim} aria-hidden="true" />
      <PetalCanvas count={14} />

      <div className={`container-narrow ${styles.closingContent}`}>
        <div className={styles.closingFrame}>
          <h2 className={styles.closingHeading}>{closing.heading}</h2>
          <GoldOrnamentalDivider dark />
          <p className={styles.coupleSignature}>{closing.couple}</p>
          <p className={styles.closingSubline}>{closing.subline}</p>
          <p className={styles.datePlace}>{closing.datePlace}</p>

          <div className={styles.footerActions}>
            <button
              type="button"
              onClick={onReplayIntro}
              className="btn-gold"
              data-magnetic="true"
            >
              <RotateCcw size={16} aria-hidden="true" />
              <span>{closing.replayIntroLabel}</span>
            </button>
          </div>
        </div>

        <p className={styles.studioCredit}>{brand.studioNote}</p>
      </div>
    </footer>
  );
}
