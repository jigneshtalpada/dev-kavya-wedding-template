"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LottieLight as Lottie } from "lottie-react";
import { weddingData } from "@/data/weddingData";
import { splitGujaratiWords } from "@/utils/gujaratiText";
import { lotusMandalaLottie } from "@/components/lottie/lottieData";
import {
  RoyalGaneshIllustration,
  SacredMandalaSVG,
  BrassDiyaSVG,
  GoldOrnamentalDivider,
} from "@/components/svg/CulturalArt";
import styles from "./GaneshVandana.module.css";

gsap.registerPlugin(ScrollTrigger);

export default function GaneshVandana() {
  const sectionRef = useRef(null);
  const mandalaRef = useRef(null);
  const artRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      // Slow infinite sacred mandala rotation
      gsap.to(mandalaRef.current, {
        rotation: 360,
        duration: 68,
        repeat: -1,
        ease: "none",
      });

      // Progressive SVG draw for Royal Ganesh Illustration
      const drawPaths = artRef.current?.querySelectorAll("[data-draw='true']") || [];
      drawPaths.forEach((p) => {
        if (typeof p.getTotalLength === "function") {
          const len = p.getTotalLength();
          gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
        }
      });

      gsap.to(drawPaths, {
        strokeDashoffset: 0,
        duration: 1.5,
        stagger: 0.045,
        ease: "power2.out",
        scrollTrigger: {
          trigger: section,
          start: "top 72%",
          once: true,
        },
      });

      const words = textRef.current?.querySelectorAll(".split-word") || [];
      gsap.from(words, {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.05,
        ease: "power3.out",
        scrollTrigger: {
          trigger: textRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="vandana"
      className={`section-shell ${styles.vandanaSection}`}
      aria-label="શ્રી ગણેશ વંદના"
    >
      {/* Subtle floating golden dust particles */}
      <div className={styles.particlesLayer} aria-hidden="true">
        {Array.from({ length: 10 }, (_, idx) => (
          <span
            key={idx}
            className={styles.goldDust}
            style={{
              left: `${10 + idx * 8.5}%`,
              animationDelay: `${idx * 0.55}s`,
            }}
          />
        ))}
      </div>

      <div className="container-narrow">
        <div className={styles.sacredFrame}>
          <div className={styles.topLottieWrap} aria-hidden="true">
            <Lottie src={lotusMandalaLottie} autoplay loop className={styles.lotusLottie} />
          </div>

          <div className={styles.illustrationStage}>
            <div ref={mandalaRef} className={styles.mandalaBackdrop}>
              <SacredMandalaSVG className={styles.mandalaSvg} />
            </div>

            <div className={styles.diyaLeft}>
              <BrassDiyaSVG className={styles.diyaSvg} />
            </div>

            <div ref={artRef} className={styles.ganeshArtWrap}>
              <RoyalGaneshIllustration className={styles.ganeshSvg} />
            </div>

            <div className={styles.diyaRight}>
              <BrassDiyaSVG className={styles.diyaSvg} />
            </div>
          </div>

          <div ref={textRef} className={styles.textBlock}>
            <h2 className={styles.invocation}>{weddingData.vandana.invocation}</h2>
            <GoldOrnamentalDivider />
            <p className={styles.shloka}>
              <span className={styles.shlokaLine}>
                {splitGujaratiWords(weddingData.vandana.shlokaLine1).map((word, idx) => (
                  <span key={`l1-${idx}`} className="split-word-wrap">
                    <span className="split-word">{word}</span>
                  </span>
                ))}
              </span>
              <br />
              <span className={styles.shlokaLine}>
                {splitGujaratiWords(weddingData.vandana.shlokaLine2).map((word, idx) => (
                  <span key={`l2-${idx}`} className="split-word-wrap">
                    <span className="split-word">{word}</span>
                  </span>
                ))}
              </span>
            </p>
            <p className={styles.meaning}>{weddingData.vandana.meaning}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
