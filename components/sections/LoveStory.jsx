"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { weddingData } from "@/data/weddingData";
import styles from "./LoveStory.module.css";

gsap.registerPlugin(ScrollTrigger);

export default function LoveStory() {
  const sectionRef = useRef(null);
  const pinWrapRef = useRef(null);
  const trackRef = useRef(null);
  const progressBarRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const pinWrap = pinWrapRef.current;
    const track = trackRef.current;
    if (!section || !pinWrap || !track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mm = gsap.matchMedia();

    // Desktop: Pinned horizontal editorial storytelling
    mm.add("(min-width: 1024px)", () => {
      const getScrollDist = () => Math.max(0, track.scrollWidth - pinWrap.clientWidth + 64);

      const horizTween = gsap.to(track, {
        x: () => -getScrollDist(),
        ease: "none",
        scrollTrigger: {
          trigger: pinWrap,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          end: () => `+=${Math.max(900, getScrollDist())}`,
          onUpdate: (self) => {
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${self.progress})`;
            }
          },
        },
      });

      const cards = track.querySelectorAll("[data-story-card]");
      cards.forEach((card) => {
        const mask = card.querySelector("[data-story-mask]");
        if (mask) {
          gsap.from(mask, {
            clipPath: "inset(14% 0% 14% 0% round 20px)",
            opacity: 0.45,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              containerAnimation: horizTween,
              start: "left 85%",
              once: true,
            },
          });
        }
      });
    });

    // Mobile & Tablet: Vertical editorial timeline with zero pinning
    mm.add("(max-width: 1023px)", () => {
      const cards = track.querySelectorAll("[data-story-card]");
      cards.forEach((card) => {
        gsap.from(card, {
          y: 36,
          opacity: 0,
          duration: 0.78,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 82%",
            once: true,
          },
        });
      });
    });

    return () => mm.revert();
  }, []);

  const { loveStory } = weddingData;

  return (
    <section
      ref={sectionRef}
      id="story"
      className={`section-shell bg-royal-burgundy ${styles.storySection}`}
      aria-label="અમારી પ્રેમ ગાથા"
    >
      <div className="container">
        <header className={`section-header ${styles.storyHeader}`}>
          <span className={`section-eyebrow ${styles.eyebrowDark}`}>{loveStory.eyebrow}</span>
          <h2 className={`section-title ${styles.titleLight}`}>{loveStory.heading}</h2>
          <p className={`section-subtitle ${styles.subtitleLight}`}>{loveStory.subtitle}</p>
        </header>
      </div>

      <div ref={pinWrapRef} className={styles.pinStage}>
        {/* Animated Timeline Progress Bar */}
        <div className={styles.timelineTrackWrap} aria-hidden="true">
          <div className={styles.timelineTrackBg} />
          <div ref={progressBarRef} className={styles.timelineTrackFill} />
        </div>

        <div ref={trackRef} className={styles.cardsRail}>
          {loveStory.chapters.map((chapter, index) => (
            <article
              key={chapter.id}
              data-story-card="true"
              className={styles.storyCard}
            >
              <div className={styles.cardTopMeta}>
                <span className={styles.chapterNumber}>{chapter.stepNumber}</span>
                <span className={styles.chapterSeason}>{chapter.season}</span>
              </div>

              <div data-story-mask="true" className={styles.imageFrame}>
                <Image
                  src={chapter.image}
                  alt={chapter.imageAlt}
                  fill
                  sizes="(max-width: 1023px) 90vw, 440px"
                  className={styles.storyImg}
                />
                <span className={styles.stepPill} aria-hidden="true">
                  {index + 1} / {loveStory.chapters.length}
                </span>
              </div>

              <div className={styles.cardBody}>
                <h3 className={styles.chapterTitle}>{chapter.title}</h3>
                <p className={styles.chapterDesc}>{chapter.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
