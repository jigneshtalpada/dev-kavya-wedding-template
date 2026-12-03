"use client";

import { useState } from "react";
import Image from "next/image";
import { MapPin, Calendar, Clock, Copy, Check, Navigation, Plane, Train, Car } from "lucide-react";
import { weddingData } from "@/data/weddingData";
import styles from "./VenueLocation.module.css";

export default function VenueLocation() {
  const [copied, setCopied] = useState(false);
  const { venue } = weddingData;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${venue.nameGujarati}, ${venue.address}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  const transportIcons = [Plane, Train, Car];

  return (
    <section
      id="venue"
      className={`section-shell ${styles.venueSection}`}
      aria-label="લગ્ન સ્થળ અને સરનામું"
    >
      <div className="container">
        <header className="section-header">
          <span className="section-eyebrow">{venue.eyebrow}</span>
          <h2 className="section-title">{venue.heading}</h2>
          <p className="section-subtitle">{venue.nameGujarati}</p>
        </header>

        <div className={styles.venueGrid}>
          {/* Left: Royal Palace Photo & Embedded Map */}
          <div className={styles.visualCol}>
            <div className={styles.palacePhotoWrap}>
              <Image
                src={venue.image}
                alt={venue.imageAlt}
                fill
                sizes="(max-width: 920px) 94vw, 580px"
                className={styles.palaceImg}
              />
              <span className={styles.palaceBadge}>{venue.nameLatin}</span>
            </div>

            <div className={styles.mapCard}>
              <iframe
                title="અમદાવાદ લગ્ન સ્થળ નકશો"
                src={venue.mapEmbedUrl}
                loading="lazy"
                className={styles.mapFrame}
              />
            </div>
          </div>

          {/* Right: Address, Timing, Copy, Directions & Transport */}
          <div className={styles.detailsCol}>
            <div className={styles.addressCard}>
              <h3 className={styles.venueTitle}>{venue.nameGujarati}</h3>
              <p className={styles.addressText}>
                <MapPin size={18} className={styles.inlineIcon} aria-hidden="true" />
                <span>{venue.address}</span>
              </p>

              <div className={styles.infoRows}>
                <div className={styles.infoRow}>
                  <Calendar size={17} aria-hidden="true" />
                  <span>{venue.dateSummary}</span>
                </div>
                <div className={styles.infoRow}>
                  <Clock size={17} aria-hidden="true" />
                  <span>{venue.ceremonyTime}</span>
                </div>
              </div>

              <div className={styles.btnGroup}>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="btn-outline-gold"
                >
                  {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                  <span>{copied ? venue.copiedToast : venue.copyButton}</span>
                </button>

                <a
                  href={venue.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-royal"
                  data-magnetic="true"
                >
                  <Navigation size={16} aria-hidden="true" />
                  <span>{venue.directionsButton}</span>
                </a>
              </div>

              <div className={styles.transportBox}>
                <p className={styles.transportHeading}>{venue.transportNote}</p>
                <ul className={styles.transportList}>
                  {venue.transportItems.map((item, idx) => {
                    const Icon = transportIcons[idx] || Car;
                    return (
                      <li key={idx}>
                        <Icon size={16} className={styles.transportIcon} aria-hidden="true" />
                        <div>
                          <strong>{item.label}</strong>
                          <span>{item.distance}</span>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
