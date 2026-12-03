"use client";

import { useState } from "react";
import { Heart, MessageCircle, Info } from "lucide-react";
import { weddingData } from "@/data/weddingData";
import { buildWhatsAppWishUrl } from "@/utils/calendar";
import styles from "./WeddingWishes.module.css";

export default function WeddingWishes() {
  const [guestName, setGuestName] = useState("");
  const [wishText, setWishText] = useState("");

  const { wishes, rsvp } = weddingData;
  const canSend = guestName.trim().length > 0 && wishText.trim().length > 0;
  const whatsappWishHref = canSend
    ? buildWhatsAppWishUrl(rsvp.whatsappNumber, guestName.trim(), wishText.trim())
    : null;

  return (
    <section
      id="wishes"
      className={`section-shell ${styles.wishesSection}`}
      aria-label="નવદંપતી માટે શુભકામનાઓ"
    >
      <div className="container">
        <header className="section-header">
          <span className="section-eyebrow">{wishes.eyebrow}</span>
          <h2 className="section-title">{wishes.heading}</h2>
          <p className="section-subtitle">{wishes.subtitle}</p>
        </header>

        <div className={styles.demoNotice} role="note">
          <Info size={17} className={styles.noticeIcon} aria-hidden="true" />
          <span>{wishes.demoDisclosure}</span>
        </div>

        <div className={styles.wishesGrid}>
          {wishes.sampleWishes.map((item) => (
            <article key={item.id} className={styles.wishCard}>
              <div className={styles.cardCornerAccent} aria-hidden="true">
                <Heart size={15} />
              </div>
              <p className={styles.wishMessage}>“{item.message}”</p>
              <div className={styles.wishFooter}>
                <h3 className={styles.guestName}>{item.guestName}</h3>
                <p className={styles.relationLabel}>{item.relation}</p>
              </div>
            </article>
          ))}
        </div>

        <div className={styles.composerCard}>
          <h3 className={styles.composerHeading}>{wishes.composeTitle}</h3>
          <div className={styles.composerFields}>
            <input
              type="text"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder={wishes.composeNamePlaceholder}
              aria-label={wishes.composeNamePlaceholder}
              className={styles.composerInput}
            />
            <textarea
              rows={3}
              value={wishText}
              onChange={(e) => setWishText(e.target.value)}
              placeholder={wishes.composeMsgPlaceholder}
              aria-label={wishes.composeMsgPlaceholder}
              className={styles.composerTextarea}
            />
          </div>

          <div className={styles.composerAction}>
            {whatsappWishHref ? (
              <a
                href={whatsappWishHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-royal"
                data-magnetic="true"
              >
                <MessageCircle size={17} aria-hidden="true" />
                <span>{wishes.composePreviewBtn}</span>
              </a>
            ) : (
              <button
                type="button"
                disabled
                className={`btn-royal ${styles.disabledBtn}`}
              >
                <MessageCircle size={17} aria-hidden="true" />
                <span>{wishes.composePreviewBtn}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
