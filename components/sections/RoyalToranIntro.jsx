"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Sparkles } from "lucide-react";
import { weddingData } from "@/data/weddingData";
import {
  GujaratiToranSVG,
  RangoliSVG,
  BrassDiyaSVG,
  GoldOrnamentalDivider,
} from "@/components/svg/CulturalArt";
import styles from "./RoyalToranIntro.module.css";

export default function RoyalToranIntro({ onComplete }) {
  const overlayRef = useRef(null);
  const toranRef = useRef(null);
  const leftDoorRef = useRef(null);
  const rightDoorRef = useRef(null);
  const rangoliWrapRef = useRef(null);
  const cardRef = useRef(null);
  const leftDiyaRef = useRef(null);
  const rightDiyaRef = useRef(null);
  const marigoldRef = useRef(null);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const root = overlayRef.current;
    if (!root) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      gsap.set(cardRef.current, { opacity: 1, y: 0, scale: 1 });
      gsap.set([leftDoorRef.current, rightDoorRef.current], { xPercent: (i) => (i === 0 ? -95 : 95) });
      return;
    }

    const ctx = gsap.context(() => {
      const rangoliPaths = rangoliWrapRef.current?.querySelectorAll("[data-draw='true']") || [];
      rangoliPaths.forEach((el) => {
        if (typeof el.getTotalLength === "function") {
          const len = el.getTotalLength();
          gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
        }
      });

      gsap.set(toranRef.current, { y: -110, opacity: 0 });
      gsap.set([leftDiyaRef.current, rightDiyaRef.current], { opacity: 0, scale: 0.72 });
      gsap.set(marigoldRef.current, { opacity: 0, scale: 0.88 });
      gsap.set(cardRef.current, { opacity: 0, y: 36, scale: 0.94 });

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // 1-2: Rangoli self-draws on warm ivory
      tl.to(rangoliPaths, {
        strokeDashoffset: 0,
        duration: 1.2,
        stagger: 0.04,
        ease: "power2.inOut",
      })
        // 3: Diyas illuminate
        .to(
          [leftDiyaRef.current, rightDiyaRef.current],
          { opacity: 1, scale: 1, duration: 0.65, stagger: 0.12 },
          "-=0.5"
        )
        // 4: Marigold garlands glow into frame
        .to(marigoldRef.current, { opacity: 1, scale: 1, duration: 0.6 }, "-=0.35")
        // 5: Gujarati Toran descends from top
        .to(toranRef.current, { y: 0, opacity: 1, duration: 0.85, ease: "power3.out" }, "-=0.4")
        // 6: Royal wooden doors part slowly
        .to(leftDoorRef.current, { xPercent: -96, duration: 1.35, ease: "power2.inOut" }, "-=0.15")
        .to(rightDoorRef.current, { xPercent: 96, duration: 1.35, ease: "power2.inOut" }, "<")
        // 7: Royal Gujarati Invitation Card appears
        .to(
          cardRef.current,
          { opacity: 1, y: 0, scale: 1, duration: 0.9, ease: "power3.out" },
          "-=0.65"
        );
    }, root);

    return () => ctx.revert();
  }, []);

  const handleEnter = () => {
    if (exiting) return;
    setExiting(true);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      onComplete();
      return;
    }

    gsap.to(overlayRef.current, {
      opacity: 0,
      scale: 1.03,
      duration: 0.72,
      ease: "power2.inOut",
      onComplete,
    });
  };

  return (
    <section
      ref={overlayRef}
      className={styles.introOverlay}
      aria-label="શુભલગ્ન શાહી પ્રવેશદ્વાર"
    >
      {/* Golden Warm Ambient Glow */}
      <div className={styles.warmGlow} aria-hidden="true" />

      {/* Top Skip Button */}
      <button
        type="button"
        onClick={handleEnter}
        className={styles.skipButton}
        aria-label="પ્રવેશ એનિમેશન છોડીને મુખ્ય આમંત્રણ પર જાઓ"
      >
        {weddingData.intro.skipLabel}
      </button>

      {/* Descending Gujarati Toran */}
      <div ref={toranRef} className={styles.toranWrap}>
        <GujaratiToranSVG className={styles.toranSvg} />
      </div>

      {/* Side Marigold Garland Accents */}
      <div ref={marigoldRef} className={styles.marigoldFrame} aria-hidden="true">
        <div className={styles.garlandLeft} />
        <div className={styles.garlandRight} />
      </div>

      {/* Royal Wooden Carved Entrance Doors */}
      <div className={styles.doorsStage} aria-hidden="true">
        <div ref={leftDoorRef} className={`${styles.doorPanel} ${styles.doorLeft}`}>
          <div className={styles.doorCarving}>
            <div className={styles.doorBrassRing} />
          </div>
        </div>
        <div ref={rightDoorRef} className={`${styles.doorPanel} ${styles.doorRight}`}>
          <div className={styles.doorCarving}>
            <div className={styles.doorBrassRing} />
          </div>
        </div>
      </div>

      {/* Center Invitation Card */}
      <div className={styles.centerStage}>
        <div ref={cardRef} className={styles.invitationCard}>
          <span className={styles.cardCornerTL} aria-hidden="true" />
          <span className={styles.cardCornerTR} aria-hidden="true" />
          <span className={styles.cardCornerBL} aria-hidden="true" />
          <span className={styles.cardCornerBR} aria-hidden="true" />

          <p className={styles.cardSubtitle}>{weddingData.intro.subtitle}</p>
          <h1 className={styles.brandTitle}>{weddingData.intro.brandTitle}</h1>
          <GoldOrnamentalDivider />
          <p className={styles.coupleTitle}>{weddingData.intro.coupleTitle}</p>
          <p className={styles.welcomeLine}>{weddingData.intro.welcomeLine}</p>

          <button
            type="button"
            onClick={handleEnter}
            data-magnetic="true"
            className={`btn-royal ${styles.ctaButton}`}
          >
            <Sparkles size={18} aria-hidden="true" />
            <span>{weddingData.intro.ctaLabel}</span>
          </button>
        </div>
      </div>

      {/* Bottom Rangoli & Flanking Diyas */}
      <div className={styles.bottomRitualBar}>
        <div ref={leftDiyaRef} className={styles.diyaBox}>
          <BrassDiyaSVG className={styles.diyaSvg} />
        </div>

        <div ref={rangoliWrapRef} className={styles.rangoliBox}>
          <RangoliSVG className={styles.rangoliSvg} />
        </div>

        <div ref={rightDiyaRef} className={styles.diyaBox}>
          <BrassDiyaSVG className={styles.diyaSvg} />
        </div>
      </div>
    </section>
  );
}
