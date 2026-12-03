"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { weddingData } from "@/data/weddingData";
import { toGujaratiDigits } from "@/utils/gujaratiText";
import styles from "./PhotoGallery.module.css";

gsap.registerPlugin(ScrollTrigger);

export default function PhotoGallery() {
  const sectionRef = useRef(null);
  const touchStartX = useRef(null);
  const [activeIndex, setActiveIndex] = useState(null);

  const photos = weddingData.gallery.photos;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const items = el.querySelectorAll("[data-gallery-tile]");
      gsap.from(items, {
        y: 34,
        opacity: 0,
        duration: 0.78,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 75%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
  }, [photos.length]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev - 1 + photos.length) % photos.length));
  }, [photos.length]);

  const closeModal = useCallback(() => {
    setActiveIndex(null);
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, closeModal, goNext, goPrev]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 42) {
      if (diff > 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  };

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className={`section-shell bg-bandhani-ivory ${styles.gallerySection}`}
      aria-label="સ્મૃતિ ચિત્રો ગેલેરી"
    >
      <div className="container">
        <header className="section-header">
          <span className="section-eyebrow">{weddingData.gallery.eyebrow}</span>
          <h2 className="section-title">{weddingData.gallery.heading}</h2>
          <p className="section-subtitle">{weddingData.gallery.subtitle}</p>
        </header>

        <div className={styles.masonryGrid}>
          {photos.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              data-gallery-tile="true"
              onClick={() => setActiveIndex(index)}
              className={`${styles.tileButton} ${
                photo.orientation === "portrait" ? styles.tilePortrait : styles.tileLandscape
              }`}
              aria-label={`${photo.caption} — મોટું ચિત્ર જુઓ`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 380px"
                className={styles.tileImg}
              />
              <span className={styles.tileOverlay}>
                <span className={styles.tileCaption}>{photo.caption}</span>
                <span className={styles.expandChip} aria-hidden="true">
                  <Expand size={15} />
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            className={styles.lightboxBackdrop}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption}
            onClick={closeModal}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div className={styles.lightboxHeader} onClick={(e) => e.stopPropagation()}>
              <span className={styles.counterBadge}>
                {toGujaratiDigits(activeIndex + 1)} / {toGujaratiDigits(photos.length)}
              </span>
              <button
                type="button"
                onClick={closeModal}
                className={styles.closeBtn}
                aria-label={weddingData.gallery.closeLabel}
              >
                <X size={20} />
              </button>
            </div>

            <motion.div
              key={activePhoto.id}
              className={styles.lightboxStage}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className={styles.lightboxImageWrap}>
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fill
                  sizes="92vw"
                  className={styles.lightboxImg}
                />
              </div>
              <p className={styles.lightboxCaption}>{activePhoto.caption}</p>
            </motion.div>

            <button
              type="button"
              className={`${styles.navArrow} ${styles.navPrev}`}
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              aria-label={weddingData.gallery.prevLabel}
            >
              <ChevronLeft size={24} />
            </button>

            <button
              type="button"
              className={`${styles.navArrow} ${styles.navNext}`}
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              aria-label={weddingData.gallery.nextLabel}
            >
              <ChevronRight size={24} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
