"use client";

import { useEffect, useRef, useState } from "react";
import { LottieLight as Lottie } from "lottie-react";
import { Sparkles } from "lucide-react";
import { weddingData } from "@/data/weddingData";
import { sparkleGoldLottie } from "@/components/lottie/lottieData";
import { GoldOrnamentalDivider } from "@/components/svg/CulturalArt";
import styles from "./ScratchReveal.module.css";

export default function ScratchReveal() {
  const canvasRef = useRef(null);
  const isDrawingRef = useRef(false);
  const strokeCountRef = useRef(0);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth || 440;
    const height = canvas.clientHeight || 240;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    // Metallic Gold Foil Surface
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, "#B88E3D");
    grad.addColorStop(0.28, "#E8C77B");
    grad.addColorStop(0.55, "#C8A45D");
    grad.addColorStop(0.8, "#F2D58E");
    grad.addColorStop(1, "#9D7A37");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Subtle Mandala Foil Imprint
    ctx.strokeStyle = "rgba(100, 29, 45, 0.22)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(width / 2, height / 2, 62, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(width / 2, height / 2, 42, 0, Math.PI * 2);
    ctx.stroke();

    // Foil Prompt Label
    ctx.fillStyle = "#421321";
    ctx.font = "600 18px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("અહીં ઘસીને ખોલો ✨", width / 2, height / 2);
  }, [revealed]);

  const checkScratchProgress = () => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Sample pixel alpha lightly for fast check
    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let cleared = 0;
    const stride = 24;
    let sampled = 0;

    for (let i = 3; i < imgData.length; i += 4 * stride) {
      sampled += 1;
      if (imgData[i] < 40) cleared += 1;
    }

    if (sampled > 0 && cleared / sampled > 0.45) {
      setRevealed(true);
    }
  };

  const scratchAt = (clientX, clientY) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.save();
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    strokeCountRef.current += 1;
    if (strokeCountRef.current % 8 === 0) {
      checkScratchProgress();
    }
  };

  const { scratchCard } = weddingData;

  return (
    <section
      id="scratch-reveal"
      className={`section-shell bg-bandhani-ivory ${styles.scratchSection}`}
      aria-label="સ્ક્રેચ અને સરપ્રાઇઝ કાર્ડ"
    >
      <div className="container-narrow">
        <header className="section-header">
          <span className="section-eyebrow">{scratchCard.eyebrow}</span>
          <h2 className="section-title">{scratchCard.heading}</h2>
          <p className="section-subtitle">{scratchCard.instruction}</p>
        </header>

        <div className={styles.cardStage}>
          <div className={styles.revealCard}>
            <div className={styles.underlyingMessage}>
              <GoldOrnamentalDivider />
              <p className={styles.revealQuote}>{scratchCard.revealMessage}</p>
              <p className={styles.revealSign}>{scratchCard.revealSubtext}</p>
            </div>

            {!revealed && (
              <canvas
                ref={canvasRef}
                className={styles.foilCanvas}
                onPointerDown={(e) => {
                  isDrawingRef.current = true;
                  e.currentTarget.setPointerCapture(e.pointerId);
                  scratchAt(e.clientX, e.clientY);
                }}
                onPointerMove={(e) => {
                  if (!isDrawingRef.current) return;
                  scratchAt(e.clientX, e.clientY);
                }}
                onPointerUp={() => {
                  isDrawingRef.current = false;
                  checkScratchProgress();
                }}
                onPointerCancel={() => {
                  isDrawingRef.current = false;
                }}
              />
            )}

            {revealed && (
              <div className={styles.burstOverlay} aria-hidden="true">
                <Lottie src={sparkleGoldLottie} autoplay loop={false} />
              </div>
            )}
          </div>

          {!revealed && (
            <button
              type="button"
              onClick={() => setRevealed(true)}
              className="btn-outline-gold"
            >
              <Sparkles size={16} aria-hidden="true" />
              <span>{scratchCard.accessibleButton}</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
