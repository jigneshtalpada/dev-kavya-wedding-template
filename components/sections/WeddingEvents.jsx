"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Calendar, Clock, MapPin, Shirt, ExternalLink, CalendarPlus } from "lucide-react";
import { weddingData } from "@/data/weddingData";
import { buildGoogleCalendarUrl, downloadEventIcs } from "@/utils/calendar";
import styles from "./WeddingEvents.module.css";

gsap.registerPlugin(ScrollTrigger);

export default function WeddingEvents() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const cards = el.querySelectorAll("[data-event-card]");
      cards.forEach((card) => {
        gsap.from(card, {
          y: 40,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 82%",
            once: true,
          },
        });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const { events } = weddingData;

  return (
    <section
      ref={sectionRef}
      id="events"
      className={`section-shell bg-bandhani-ivory ${styles.eventsSection}`}
      aria-label="ગુજરાતી લગ્ન પ્રસંગો"
    >
      <div className="container">
        <header className="section-header">
          <span className="section-eyebrow">{events.eyebrow}</span>
          <h2 className="section-title">{events.heading}</h2>
          <p className="section-subtitle">{events.subtitle}</p>
        </header>

        <div className={styles.eventsFlow}>
          {events.items.map((ev) => {
            const variantClass = styles[ev.layoutVariant] || "";
            return (
              <article
                key={ev.id}
                data-event-card="true"
                className={`${styles.eventCard} ${variantClass}`}
                style={{ "--event-accent": ev.accentColor }}
              >
                <div className={styles.mediaColumn}>
                  <div className={styles.photoFrame}>
                    <Image
                      src={ev.image}
                      alt={ev.imageAlt}
                      fill
                      sizes="(max-width: 900px) 94vw, 520px"
                      className={styles.eventImg}
                    />
                    <span className={styles.badgeFloating}>{ev.badge}</span>
                  </div>
                </div>

                <div className={styles.infoColumn}>
                  <h3 className={styles.eventTitle}>{ev.title}</h3>
                  <p className={styles.eventLead}>{ev.description}</p>
                  <p className={styles.eventDetails}>{ev.details}</p>

                  <dl className={styles.metaGrid}>
                    <div className={styles.metaItem}>
                      <dt>
                        <Calendar size={16} aria-hidden="true" />
                        <span>{events.labels.date}</span>
                      </dt>
                      <dd>{ev.date}</dd>
                    </div>

                    <div className={styles.metaItem}>
                      <dt>
                        <Clock size={16} aria-hidden="true" />
                        <span>{events.labels.time}</span>
                      </dt>
                      <dd>{ev.time}</dd>
                    </div>

                    <div className={`${styles.metaItem} ${styles.metaWide}`}>
                      <dt>
                        <MapPin size={16} aria-hidden="true" />
                        <span>{events.labels.venue}</span>
                      </dt>
                      <dd>{ev.venue}</dd>
                    </div>

                    <div className={`${styles.metaItem} ${styles.metaWide}`}>
                      <dt>
                        <Shirt size={16} aria-hidden="true" />
                        <span>{events.labels.dressCode}</span>
                      </dt>
                      <dd>{ev.dressCode}</dd>
                    </div>
                  </dl>

                  <div className={styles.actionsRow}>
                    <a
                      href={ev.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline-gold"
                    >
                      <ExternalLink size={16} aria-hidden="true" />
                      <span>{events.labels.directions}</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => downloadEventIcs(ev)}
                      className="btn-royal"
                      data-magnetic="true"
                    >
                      <CalendarPlus size={16} aria-hidden="true" />
                      <span>{events.labels.addToCalendar}</span>
                    </button>

                    <a
                      href={buildGoogleCalendarUrl(ev)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.gcalLink}
                    >
                      Google Calendar ↗
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
