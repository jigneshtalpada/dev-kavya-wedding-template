"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * Luxury desktop-only golden ring cursor & magnetic button interaction.
 * Automatically disabled on touch devices and when prefers-reduced-motion is set.
 */
export default function CustomCursor() {
  const ringRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) return;

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    gsap.set([ring, dot], { xPercent: -50, yPercent: -50, opacity: 0 });

    const moveRingX = gsap.quickTo(ring, "x", { duration: 0.28, ease: "power3.out" });
    const moveRingY = gsap.quickTo(ring, "y", { duration: 0.28, ease: "power3.out" });
    const moveDotX = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power2.out" });
    const moveDotY = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power2.out" });

    let activeMagnetic = null;

    const onMove = (e) => {
      gsap.to([ring, dot], { opacity: 1, duration: 0.2, overwrite: "auto" });
      moveRingX(e.clientX);
      moveRingY(e.clientY);
      moveDotX(e.clientX);
      moveDotY(e.clientY);

      const target = e.target.closest("[data-magnetic]");
      if (target) {
        activeMagnetic = target;
        const rect = target.getBoundingClientRect();
        const offsetX = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
        const offsetY = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
        gsap.to(target, { x: offsetX, y: offsetY, duration: 0.3, ease: "power2.out" });
      } else if (activeMagnetic) {
        gsap.to(activeMagnetic, { x: 0, y: 0, duration: 0.35, ease: "elastic.out(1, 0.5)" });
        activeMagnetic = null;
      }
    };

    const onOver = (e) => {
      const interactive = e.target.closest("a, button, [role='button'], input, textarea, select");
      if (interactive) {
        gsap.to(ring, { scale: 1.55, borderColor: "rgba(232,185,78,0.95)", duration: 0.22 });
      }
    };

    const onOut = (e) => {
      const interactive = e.target.closest("a, button, [role='button'], input, textarea, select");
      if (interactive) {
        gsap.to(ring, { scale: 1, borderColor: "rgba(200,164,93,0.7)", duration: 0.22 });
      }
    };

    const onLeaveWindow = () => {
      gsap.to([ring, dot], { opacity: 0, duration: 0.2 });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mouseout", onOut, { passive: true });
    document.addEventListener("mouseleave", onLeaveWindow);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      document.removeEventListener("mouseleave", onLeaveWindow);
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 34,
          height: 34,
          borderRadius: "50%",
          border: "1.5px solid rgba(200,164,93,0.7)",
          pointerEvents: "none",
          zIndex: 9998,
          opacity: 0,
          mixBlendMode: "difference",
        }}
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 6,
          height: 6,
          borderRadius: "50%",
          backgroundColor: "#E8B94E",
          pointerEvents: "none",
          zIndex: 9999,
          opacity: 0,
        }}
      />
    </>
  );
}
