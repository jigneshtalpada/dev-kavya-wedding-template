"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LottieLight as Lottie } from "lottie-react";
import { Gift, Copy, Check, QrCode } from "lucide-react";
import { weddingData } from "@/data/weddingData";
import { sparkleGoldLottie } from "@/components/lottie/lottieData";
import styles from "./DigitalGift.module.css";

export default function DigitalGift() {
  const [opened, setOpened] = useState(false);
  const [copied, setCopied] = useState(false);
  const { digitalGift } = weddingData;

  const handleCopyUpi = async () => {
    try {
      await navigator.clipboard.writeText(digitalGift.upiId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="digital-gift"
      className={`section-shell bg-bandhani-ivory ${styles.giftSection}`}
      aria-label="ડિજિટલ શુભ ભેટ"
    >
      <div className="container-narrow">
        <header className="section-header">
          <span className="section-eyebrow">{digitalGift.eyebrow}</span>
          <h2 className="section-title">{digitalGift.heading}</h2>
          <p className="section-subtitle">{digitalGift.subtitle}</p>
        </header>

        <div className={styles.giftVault}>
          <AnimatePresence mode="wait">
            {!opened ? (
              <motion.div
                key="gift-closed"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92 }}
                className={styles.closedBoxWrap}
              >
                <motion.button
                  type="button"
                  onClick={() => setOpened(true)}
                  className={styles.giftBoxInteractive}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  aria-label={digitalGift.openGiftLabel}
                >
                  <div className={styles.giftLid}>
                    <span className={styles.ribbonBow} />
                  </div>
                  <div className={styles.giftBody}>
                    <span className={styles.ribbonVert} />
                    <Gift size={42} className={styles.giftIcon} aria-hidden="true" />
                  </div>
                </motion.button>

                <button
                  type="button"
                  onClick={() => setOpened(true)}
                  className="btn-royal"
                  data-magnetic="true"
                >
                  <Gift size={17} aria-hidden="true" />
                  <span>{digitalGift.openGiftLabel}</span>
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="gift-open"
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.45 }}
                className={styles.openedContent}
              >
                <div className={styles.lottieBurst} aria-hidden="true">
                  <Lottie src={sparkleGoldLottie} autoplay loop={false} />
                </div>

                <span className={styles.openedPill}>{digitalGift.openedLabel}</span>

                {/* Configurable Demo QR Placeholder */}
                <div className={styles.qrFrame}>
                  <div className={styles.qrDemoBox} aria-label="ડેમો QR પ્લેસહોલ્ડર">
                    <QrCode size={84} strokeWidth={1.4} className={styles.qrIcon} aria-hidden="true" />
                    <span className={styles.qrTag}>DEMO QR PLACEHOLDER</span>
                  </div>

                  <div className={styles.upiPanel}>
                    <p className={styles.upiLabel}>કન્ફિગરેબલ UPI ID (ડેમો):</p>
                    <code className={styles.upiCode}>{digitalGift.upiId}</code>
                    <button
                      type="button"
                      onClick={handleCopyUpi}
                      className="btn-gold"
                    >
                      {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                      <span>{copied ? digitalGift.copiedUpiToast : digitalGift.copyUpiLabel}</span>
                    </button>
                  </div>
                </div>

                <p className={styles.upiNotice}>{digitalGift.upiNotice}</p>
                <p className={styles.thankYouNote}>{digitalGift.thankYouMessage}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
