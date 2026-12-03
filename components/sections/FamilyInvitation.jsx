"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { weddingData } from "@/data/weddingData";
import { GoldOrnamentalDivider } from "@/components/svg/CulturalArt";
import styles from "./FamilyInvitation.module.css";

gsap.registerPlugin(ScrollTrigger);

export default function FamilyInvitation() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-fam-reveal]", {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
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

  const { familyInvitation, couple } = weddingData;

  return (
    <section
      ref={sectionRef}
      id="family-invitation"
      className={`section-shell bg-bandhani-ivory ${styles.familySection}`}
      aria-label="પરિવાર તરફથી સ્નેહ આમંત્રણ"
    >
      <div className="container">
        <div className={styles.kankotriCard}>
          {/* Decorative Corner Motifs */}
          <svg className={`${styles.floralCorner} ${styles.cornerTL}`} viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path d="M4 60 C4 26 26 4 60 4" stroke="#C8A45D" strokeWidth="1.8" />
            <circle cx="14" cy="14" r="4" fill="#C83D32" />
            <path d="M18 14 C28 10 34 16 26 24 C18 32 10 26 14 18" stroke="#641D2D" strokeWidth="1.4" />
          </svg>
          <svg className={`${styles.floralCorner} ${styles.cornerTR}`} viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path d="M4 60 C4 26 26 4 60 4" stroke="#C8A45D" strokeWidth="1.8" />
            <circle cx="14" cy="14" r="4" fill="#C83D32" />
            <path d="M18 14 C28 10 34 16 26 24 C18 32 10 26 14 18" stroke="#641D2D" strokeWidth="1.4" />
          </svg>

          <div className={styles.headerBlock} data-fam-reveal>
            <span className="section-eyebrow">{familyInvitation.eyebrow}</span>
            <h2 className="section-title">{familyInvitation.heading}</h2>
            <p className={styles.leadMessage}>{familyInvitation.message}</p>
          </div>

          <GoldOrnamentalDivider />

          <div className={styles.familiesGrid}>
            {/* Groom Family */}
            <article className={styles.familyPanel} data-fam-reveal>
              <span className={styles.roleBadge}>{familyInvitation.groomFamilyTitle}</span>
              <h3 className={styles.familyTitle}>{familyInvitation.groomFamilyName}</h3>
              <p className={styles.couplePerson}>{couple.groom.fullName}</p>
              <p className={styles.parentsNote}>{couple.groom.parents}</p>
              <ul className={styles.memberList}>
                {familyInvitation.groomFamilyMembers.map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
            </article>

            {/* Center Union Emblem */}
            <div className={styles.unionMedallion} data-fam-reveal aria-hidden="true">
              <div className={styles.medallionRing}>
                <span>{couple.groom.firstName}</span>
                <span className={styles.heartMark}>♥</span>
                <span>{couple.bride.firstName}</span>
              </div>
            </div>

            {/* Bride Family */}
            <article className={styles.familyPanel} data-fam-reveal>
              <span className={styles.roleBadge}>{familyInvitation.brideFamilyTitle}</span>
              <h3 className={styles.familyTitle}>{familyInvitation.brideFamilyName}</h3>
              <p className={styles.couplePerson}>{couple.bride.fullName}</p>
              <p className={styles.parentsNote}>{couple.bride.parents}</p>
              <ul className={styles.memberList}>
                {familyInvitation.brideFamilyMembers.map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
            </article>
          </div>

          <GoldOrnamentalDivider />

          <p className={styles.closingLine} data-fam-reveal>
            {familyInvitation.closingLine}
          </p>
        </div>
      </div>
    </section>
  );
}
