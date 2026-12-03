"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown, CalendarHeart, MapPin } from "lucide-react";
import { weddingData } from "@/data/weddingData";
import { splitGujaratiGraphemes, splitGujaratiWords } from "@/utils/gujaratiText";
import styles from "./MainHero.module.css";

gsap.registerPlugin(ScrollTrigger);

export default function MainHero({ introCompleted }) {
  const heroRef = useRef(null);
  const bgRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      // Subtle continuous parallax on hero background
      gsap.to(bgRef.current, {
        yPercent: 14,
        scale: 1.08,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, hero);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!introCompleted) return;
    const content = contentRef.current;
    if (!content) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const graphemes = content.querySelectorAll(".split-grapheme");
      const words = content.querySelectorAll(".split-word");
      const metaItems = content.querySelectorAll("[data-hero-stagger]");

      gsap.fromTo(
        bgRef.current,
        { scale: 1.12 },
        { scale: 1.01, duration: 2.2, ease: "power2.out" }
      );

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(metaItems[0], { y: 20, opacity: 0, duration: 0.7 })
        .from(
          graphemes,
          { y: 28, opacity: 0, duration: 0.72, stagger: 0.045 },
          "-=0.3"
        )
        .from(
          words,
          { y: 18, opacity: 0, duration: 0.6, stagger: 0.045 },
          "-=0.35"
        )
        .from(
          Array.from(metaItems).slice(1),
          { y: 16, opacity: 0, duration: 0.65, stagger: 0.1 },
          "-=0.3"
        );
    }, content);

    return () => ctx.revert();
  }, [introCompleted]);

  const scrollToFamily = () => {
    const nextEl = document.getElementById("family-invitation");
    if (!nextEl) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(nextEl);
    } else {
      nextEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      ref={heroRef}
      id="hero"
      className={styles.heroSection}
      aria-label="મુખ્ય લગ્ન પરિચય"
    >
      {/* Full-bleed Parallax Photography */}
      <div ref={bgRef} className={styles.bgMedia}>
        <Image
          src={weddingData.hero.image}
          alt={weddingData.hero.imageAlt}
          fill
          priority
          sizes="100vw"
          className={styles.heroImg}
        />
      </div>

      {/* Royal Atmospheric Vignette Overlay */}
      <div className={styles.cinematicScrim} aria-hidden="true" />

      {/* Ornamental Corner Flourishes */}
      <div className={styles.cornerTopLeft} aria-hidden="true" />
      <div className={styles.cornerTopRight} aria-hidden="true" />

      {/* Hero Typography Content */}
      <div ref={contentRef} className={`container ${styles.heroContent}`}>
        <div className={styles.glassPlaque}>
          <p className={styles.topQuote} data-hero-stagger="true">
            {weddingData.hero.topQuote}
          </p>

          <h2 className={styles.coupleDisplay} aria-label={weddingData.hero.coupleTitle}>
            {splitGujaratiGraphemes(weddingData.hero.coupleTitle).map((cluster, idx) => (
              <span
                key={`g-${idx}`}
                className="split-grapheme"
                style={cluster === " " ? { width: "0.35em" } : undefined}
              >
                {cluster === " " ? "\u00A0" : cluster}
              </span>
            ))}
          </h2>

          <p className={styles.subtitle}>
            {splitGujaratiWords(weddingData.hero.subtitle).map((word, idx) => (
              <span key={`w-${idx}`} className="split-word-wrap">
                <span className="split-word">{word}</span>
              </span>
            ))}
          </p>

          <div className={styles.metaPills} data-hero-stagger="true">
            <span className={styles.metaPill}>
              <CalendarHeart size={17} aria-hidden="true" />
              <span>{weddingData.hero.dateText}</span>
            </span>
            <span className={styles.metaPill}>
              <MapPin size={17} aria-hidden="true" />
              <span>{weddingData.hero.locationBadge}</span>
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={scrollToFamily}
          className={styles.scrollIndicator}
          data-hero-stagger="true"
          aria-label={weddingData.hero.scrollHint}
        >
          <span>{weddingData.hero.scrollHint}</span>
          <ChevronDown size={20} className={styles.scrollChevron} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
