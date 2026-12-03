"use client";

import { useEffect, useRef } from "react";

/**
 * Lightweight, performance-capped marigold & rose petal canvas.
 * Pauses automatically when out of viewport or under prefers-reduced-motion.
 */
export default function PetalCanvas({ count = 14, className = "" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = null;
    let isVisible = true;
    const isSmallScreen = window.innerWidth < 640;
    const particleCount = isSmallScreen ? Math.min(8, count) : Math.min(16, count);

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
    };
    resize();

    const palette = ["#E8B94E", "#F29E2E", "#C83D32", "#EBC4A7"];
    const petals = Array.from({ length: particleCount }, (_, i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: 5 + Math.random() * 6,
      vy: 0.45 + Math.random() * 0.65,
      vx: (Math.random() - 0.5) * 0.45,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.025,
      swayOffset: Math.random() * Math.PI * 2,
      color: palette[i % palette.length],
      opacity: 0.45 + Math.random() * 0.35,
    }));

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    let tick = 0;
    const render = () => {
      rafId = requestAnimationFrame(render);
      if (!isVisible) return;
      tick += 0.02;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const p of petals) {
        p.y += p.vy;
        p.x += p.vx + Math.sin(tick + p.swayOffset) * 0.35;
        p.angle += p.spin;

        if (p.y > canvas.height + 16) {
          p.y = -14;
          p.x = Math.random() * canvas.width;
        }
        if (p.x > canvas.width + 16) p.x = -12;
        if (p.x < -16) p.x = canvas.width + 12;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.56, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };

    rafId = requestAnimationFrame(render);
    window.addEventListener("resize", resize);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, [count]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 2,
      }}
    />
  );
}
