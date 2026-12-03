"use client";

import { useState, useEffect } from "react";
import { Menu, X, ArrowUp } from "lucide-react";
import { weddingData } from "@/data/weddingData";
import styles from "./FloatingNav.module.css";

export default function FloatingNav({ visible }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 320);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToId = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (!el) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { offset: -24 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  if (!visible) return null;

  return (
    <>
      <nav
        className={`${styles.floatingBar} ${scrolled ? styles.floatingBarVisible : ""}`}
        aria-label="મુખ્ય વિભાગ માર્ગદર્શન"
      >
        <button
          type="button"
          className={styles.brandMark}
          onClick={() => scrollToId("hero")}
          aria-label="શરૂઆત પર જાઓ"
        >
          {weddingData.brand.titleGujarati}
        </button>

        <div className={styles.linksDesktop}>
          {weddingData.navigation.map((item) => (
            <button
              key={item.id}
              type="button"
              className={styles.navLink}
              onClick={() => scrollToId(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          className={styles.mobileToggle}
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "મેનુ બંધ કરો" : "મેનુ ખોલો"}
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          <span>મેનુ</span>
        </button>
      </nav>

      {mobileOpen && (
        <div className={styles.mobileDrawer} role="dialog" aria-label="મોબાઇલ વિભાગ મેનુ">
          <div className={styles.mobileGrid}>
            {weddingData.navigation.map((item) => (
              <button
                key={item.id}
                type="button"
                className={styles.mobileLink}
                onClick={() => scrollToId(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {scrolled && (
        <button
          type="button"
          className={styles.backToTop}
          onClick={() => scrollToId("hero")}
          aria-label="ઉપર જાઓ"
        >
          <ArrowUp size={18} />
        </button>
      )}
    </>
  );
}
