"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { weddingData } from "@/data/weddingData";
import { toGujaratiDigits } from "@/utils/gujaratiText";
import { SacredMandalaSVG, BrassDiyaSVG, GoldOrnamentalDivider } from "@/components/svg/CulturalArt";
import styles from "./WeddingCountdown.module.css";

function computeRemaining(targetIso) {
  const target = new Date(targetIso).getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    return { completed: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    completed: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function WeddingCountdown() {
  const [timeState, setTimeState] = useState(null);
  const mandalaRef = useRef(null);

  useEffect(() => {
    setTimeState(computeRemaining(weddingData.weddingDate.isoTarget));
    const timer = setInterval(() => {
      setTimeState(computeRemaining(weddingData.weddingDate.isoTarget));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!mandalaRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tween = gsap.to(mandalaRef.current, {
      rotation: 360,
      duration: 90,
      repeat: -1,
      ease: "none",
    });
    return () => tween.kill();
  }, []);

  const { countdown } = weddingData;
  const units = timeState
    ? [
        { key: "days", value: timeState.days, label: countdown.labels.days },
        { key: "hours", value: timeState.hours, label: countdown.labels.hours },
        { key: "minutes", value: timeState.minutes, label: countdown.labels.minutes },
        { key: "seconds", value: timeState.seconds, label: countdown.labels.seconds },
      ]
    : [
        { key: "days", value: "--", label: countdown.labels.days },
        { key: "hours", value: "--", label: countdown.labels.hours },
        { key: "minutes", value: "--", label: countdown.labels.minutes },
        { key: "seconds", value: "--", label: countdown.labels.seconds },
      ];

  return (
    <section
      id="countdown"
      className={`section-shell ${styles.countdownSection}`}
      aria-label="શુભલગ્ન કાઉન્ટડાઉન"
    >
      <div ref={mandalaRef} className={styles.bgMandala} aria-hidden="true">
        <SacredMandalaSVG className={styles.bgMandalaSvg} />
      </div>

      <div className="container-narrow">
        <div className={styles.ornamentalFrame}>
          <div className={styles.diyaRow} aria-hidden="true">
            <BrassDiyaSVG className={styles.miniDiya} />
            <span className="section-eyebrow">{countdown.eyebrow}</span>
            <BrassDiyaSVG className={styles.miniDiya} />
          </div>

          <h2 className="section-title">{countdown.heading}</h2>

          <GoldOrnamentalDivider />

          {timeState?.completed ? (
            <div className={styles.completedBanner} role="status" aria-live="polite">
              {countdown.completedMessage}
            </div>
          ) : (
            <div className={styles.digitsGrid} role="timer" aria-live="off">
              {units.map((u) => {
                const formatted =
                  typeof u.value === "number"
                    ? toGujaratiDigits(String(u.value).padStart(2, "0"))
                    : u.value;
                return (
                  <div key={u.key} className={styles.digitTile}>
                    <span key={`${u.key}-${formatted}`} className={styles.digitValue}>
                      {formatted}
                    </span>
                    <span className={styles.digitLabel}>{u.label}</span>
                  </div>
                );
              })}
            </div>
          )}

          <p className={styles.subNote}>{countdown.subNote}</p>
        </div>
      </div>
    </section>
  );
}
