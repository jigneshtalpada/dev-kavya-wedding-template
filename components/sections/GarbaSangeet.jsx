"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Music2, Play, Pause, Volume2, VolumeX } from "lucide-react";
import { weddingData } from "@/data/weddingData";
import { SacredMandalaSVG } from "@/components/svg/CulturalArt";
import styles from "./GarbaSangeet.module.css";

gsap.registerPlugin(ScrollTrigger);

export default function GarbaSangeet() {
  const sectionRef = useRef(null);
  const mandalaLeftRef = useRef(null);
  const mandalaRightRef = useRef(null);
  const dandiyaLeftRef = useRef(null);
  const dandiyaRightRef = useRef(null);

  const audioElRef = useRef(null);
  const audioCtxRef = useRef(null);
  const intervalRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.to(mandalaLeftRef.current, {
        rotation: 360,
        duration: 45,
        repeat: -1,
        ease: "none",
      });
      gsap.to(mandalaRightRef.current, {
        rotation: -360,
        duration: 52,
        repeat: -1,
        ease: "none",
      });
      gsap.to(dandiyaLeftRef.current, {
        rotation: 18,
        y: -4,
        duration: 0.75,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(dandiyaRightRef.current, {
        rotation: -18,
        y: -4,
        duration: 0.75,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const stopSynthLoop = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      stopSynthLoop();
      if (audioElRef.current) {
        audioElRef.current.pause();
      }
    };
  }, []);

  const startSynthLoop = () => {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    const ctx = new AudioContextClass();
    audioCtxRef.current = ctx;

    // Traditional Garba 6/8 (Dadra/Khemta) pentatonic raga notes (Bhupali / Desh feel)
    const notes = [293.66, 329.63, 392.0, 440.0, 523.25, 440.0, 392.0, 329.63];
    let step = 0;

    const playBeat = () => {
      if (!audioCtxRef.current || audioCtxRef.current.state === "closed") return;
      const now = ctx.currentTime;
      const mutedGain = isMuted ? 0 : 0.08;

      // Soft melodic chime / santoor pluck
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(notes[step % notes.length], now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(Math.max(0.001, mutedGain), now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.42);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.45);

      // Gentle Dandiya wooden clack on strong beats (1, 3, 5)
      if (step % 2 === 0 && !isMuted) {
        const dOsc = ctx.createOscillator();
        const dGain = ctx.createGain();
        dOsc.type = "sine";
        dOsc.frequency.setValueAtTime(step % 6 === 0 ? 150 : 210, now);
        dOsc.frequency.exponentialRampToValueAtTime(75, now + 0.08);
        dGain.gain.setValueAtTime(0.09, now);
        dGain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
        dOsc.connect(dGain);
        dGain.connect(ctx.destination);
        dOsc.start(now);
        dOsc.stop(now + 0.1);
      }

      step += 1;
    };

    playBeat();
    intervalRef.current = setInterval(playBeat, 360);
  };

  const toggleAudio = async () => {
    const customUrl = weddingData.garba.audio.audioUrl;

    if (customUrl && audioElRef.current) {
      if (isPlaying) {
        audioElRef.current.pause();
        setIsPlaying(false);
      } else {
        try {
          await audioElRef.current.play();
          setIsPlaying(true);
        } catch {
          setIsPlaying(false);
        }
      }
      return;
    }

    if (isPlaying) {
      stopSynthLoop();
      setIsPlaying(false);
    } else {
      startSynthLoop();
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    const nextMute = !isMuted;
    setIsMuted(nextMute);
    if (audioElRef.current) {
      audioElRef.current.muted = nextMute;
    }
    if (!weddingData.garba.audio.audioUrl && isPlaying) {
      stopSynthLoop();
      setTimeout(() => {
        if (!nextMute) startSynthLoop();
      }, 40);
    }
  };

  const { garba } = weddingData;

  return (
    <section
      ref={sectionRef}
      id="garba"
      className={`section-shell ${styles.garbaSection}`}
      aria-label="ગરબા અને સંગીત ઉત્સવ"
    >
      {/* Rotating Mandala Ambience */}
      <div ref={mandalaLeftRef} className={`${styles.mandalaOrb} ${styles.orbLeft}`} aria-hidden="true">
        <SacredMandalaSVG strokeColor="#E8B94E" />
      </div>
      <div ref={mandalaRightRef} className={`${styles.mandalaOrb} ${styles.orbRight}`} aria-hidden="true">
        <SacredMandalaSVG strokeColor="#EBC4A7" />
      </div>

      {/* Festive Fairy Lights Top Garland */}
      <div className={styles.fairyLights} aria-hidden="true" />

      <div className="container" style={{ position: "relative", zIndex: 3 }}>
        <header className="section-header">
          <span className={`section-eyebrow ${styles.garbaEyebrow}`}>{garba.eyebrow}</span>
          <h2 className={`section-title ${styles.garbaTitle}`}>{garba.heading}</h2>
          <p className={`section-subtitle ${styles.garbaSubtitle}`}>{garba.subtitle}</p>
        </header>

        <div className={styles.garbaShowcase}>
          <div className={styles.photoColumn}>
            <div className={styles.photoCard}>
              <Image
                src={garba.image}
                alt={garba.imageAlt}
                fill
                sizes="(max-width: 900px) 94vw, 620px"
                className={styles.garbaImg}
              />
              <div className={styles.photoOverlay} aria-hidden="true" />

              {/* Animated Dandiya Sticks Emblem */}
              <div className={styles.dandiyaBadge} aria-hidden="true">
                <svg width="72" height="56" viewBox="0 0 72 56" fill="none">
                  <g ref={dandiyaLeftRef} style={{ transformOrigin: "26px 46px" }}>
                    <rect x="22" y="8" width="6" height="40" rx="3" transform="rotate(24 25 28)" fill="#E8B94E" stroke="#FFF8EC" strokeWidth="1.2" />
                  </g>
                  <g ref={dandiyaRightRef} style={{ transformOrigin: "46px 46px" }}>
                    <rect x="44" y="8" width="6" height="40" rx="3" transform="rotate(-24 47 28)" fill="#C83D32" stroke="#FFF8EC" strokeWidth="1.2" />
                  </g>
                </svg>
              </div>
            </div>
          </div>

          <div className={styles.contentColumn}>
            <blockquote className={styles.garbaQuote}>{garba.quote}</blockquote>

            <ul className={styles.highlightList}>
              {garba.highlights.map((item, idx) => (
                <li key={idx}>
                  <span className={styles.bulletDot} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* User-Controlled Optional Music Player (Never Autoplays) */}
            <div className={styles.playerBox}>
              {garba.audio.audioUrl ? (
                <audio ref={audioElRef} src={garba.audio.audioUrl} loop preload="none" />
              ) : null}

              <div className={styles.playerTop}>
                <div className={styles.playerIconWrap}>
                  <Music2 size={20} aria-hidden="true" />
                </div>
                <div className={styles.playerText}>
                  <p className={styles.trackTitle}>{garba.audio.trackTitle}</p>
                  <p className={styles.trackSub}>{garba.audio.trackSubtitle}</p>
                </div>
                <div className={`${styles.equalizer} ${isPlaying ? styles.equalizerActive : ""}`} aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
              </div>

              <div className={styles.playerControls}>
                <button
                  type="button"
                  onClick={toggleAudio}
                  className="btn-gold"
                  data-magnetic="true"
                >
                  {isPlaying ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
                  <span>{isPlaying ? garba.audio.pauseLabel : garba.audio.playLabel}</span>
                </button>

                <button
                  type="button"
                  onClick={toggleMute}
                  className={styles.muteBtn}
                  aria-label={isMuted ? "અવાજ ચાલુ કરો" : "અવાજ બંધ કરો"}
                >
                  {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
