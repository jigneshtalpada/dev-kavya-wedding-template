"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LottieLight as Lottie } from "lottie-react";
import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle, Users, HeartHandshake } from "lucide-react";
import { weddingData } from "@/data/weddingData";
import { buildWhatsAppRsvpUrl } from "@/utils/calendar";
import { toGujaratiDigits } from "@/utils/gujaratiText";
import { sparkleGoldLottie } from "@/components/lottie/lottieData";
import styles from "./InteractiveRsvp.module.css";

export default function InteractiveRsvp() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    attending: null,
    guests: 2,
    message: "",
  });

  const { rsvp } = weddingData;

  const validateStep = (targetStep) => {
    setErrorMsg("");
    if (targetStep === 0) {
      if (!form.name.trim()) {
        setErrorMsg(rsvp.validation.nameRequired);
        return false;
      }
      const digits = form.phone.replace(/\D/g, "");
      if (digits.length < 10) {
        setErrorMsg(rsvp.validation.phoneInvalid);
        return false;
      }
    }
    if (targetStep === 1 && form.attending === null) {
      setErrorMsg(rsvp.validation.attendanceRequired);
      return false;
    }
    return true;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((s) => Math.min(2, s + 1));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateStep(0)) {
      setStep(0);
      return;
    }
    if (!validateStep(1)) {
      setStep(1);
      return;
    }
    setSubmitted(true);
  };

  const whatsappUrl = buildWhatsAppRsvpUrl(rsvp.whatsappNumber, {
    name: form.name.trim(),
    phone: form.phone.trim(),
    attending: Boolean(form.attending),
    guests: form.guests,
    message: form.message.trim(),
  });

  return (
    <section
      id="rsvp"
      className={`section-shell bg-royal-burgundy ${styles.rsvpSection}`}
      aria-label="આમંત્રણ પ્રતિસાદ ફોર્મ"
    >
      <div className="container-narrow">
        <header className="section-header">
          <span className={`section-eyebrow ${styles.rsvpEyebrow}`}>{rsvp.eyebrow}</span>
          <h2 className={`section-title ${styles.rsvpTitle}`}>{rsvp.heading}</h2>
          <p className={`section-subtitle ${styles.rsvpSubtitle}`}>{rsvp.subtitle}</p>
        </header>

        <div className={styles.rsvpCard}>
          {!submitted ? (
            <form onSubmit={handleSubmit} noValidate>
              {/* Multi-step Progress Indicator */}
              <div className={styles.progressWrap} aria-label="ફોર્મ પ્રગતિ">
                {rsvp.steps.map((label, idx) => (
                  <div
                    key={label}
                    className={`${styles.progressStep} ${idx <= step ? styles.progressActive : ""}`}
                  >
                    <span className={styles.stepCircle}>{toGujaratiDigits(idx + 1)}</span>
                    <span className={styles.stepText}>{label}</span>
                  </div>
                ))}
              </div>

              {errorMsg && (
                <div className={styles.errorBanner} role="alert">
                  {errorMsg}
                </div>
              )}

              <AnimatePresence mode="wait">
                {step === 0 && (
                  <motion.div
                    key="step-0"
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -18 }}
                    transition={{ duration: 0.25 }}
                    className={styles.stepBody}
                  >
                    <div className={styles.fieldGroup}>
                      <label htmlFor="rsvp-name" className={styles.fieldLabel}>
                        {rsvp.fields.nameLabel} *
                      </label>
                      <input
                        id="rsvp-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder={rsvp.fields.namePlaceholder}
                        className={styles.textInput}
                        required
                      />
                    </div>

                    <div className={styles.fieldGroup}>
                      <label htmlFor="rsvp-phone" className={styles.fieldLabel}>
                        {rsvp.fields.phoneLabel} *
                      </label>
                      <input
                        id="rsvp-phone"
                        type="tel"
                        inputMode="numeric"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder={rsvp.fields.phonePlaceholder}
                        className={styles.textInput}
                        required
                      />
                    </div>
                  </motion.div>
                )}

                {step === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -18 }}
                    transition={{ duration: 0.25 }}
                    className={styles.stepBody}
                  >
                    <p className={styles.fieldLabel}>{rsvp.fields.attendanceLabel} *</p>
                    <div className={styles.choiceGrid}>
                      <button
                        type="button"
                        onClick={() => setForm({ ...form, attending: true })}
                        className={`${styles.choiceBtn} ${
                          form.attending === true ? styles.choiceSelected : ""
                        }`}
                      >
                        <HeartHandshake size={20} aria-hidden="true" />
                        <span>{rsvp.fields.attendYes}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setForm({ ...form, attending: false })}
                        className={`${styles.choiceBtn} ${
                          form.attending === false ? styles.choiceSelected : ""
                        }`}
                      >
                        <span>{rsvp.fields.attendNo}</span>
                      </button>
                    </div>

                    {form.attending !== false && (
                      <div className={styles.fieldGroup} style={{ marginTop: "1rem" }}>
                        <label htmlFor="rsvp-guests" className={styles.fieldLabel}>
                          <Users size={16} aria-hidden="true" />
                          <span>{rsvp.fields.guestsLabel}</span>
                        </label>
                        <div className={styles.guestSteppers}>
                          {[1, 2, 3, 4, 5, 6].map((num) => (
                            <button
                              key={num}
                              type="button"
                              onClick={() => setForm({ ...form, guests: num })}
                              className={`${styles.guestPill} ${
                                form.guests === num ? styles.guestPillActive : ""
                              }`}
                            >
                              {toGujaratiDigits(num)}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -18 }}
                    transition={{ duration: 0.25 }}
                    className={styles.stepBody}
                  >
                    <div className={styles.fieldGroup}>
                      <label htmlFor="rsvp-message" className={styles.fieldLabel}>
                        {rsvp.fields.messageLabel}
                      </label>
                      <textarea
                        id="rsvp-message"
                        rows={4}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder={rsvp.fields.messagePlaceholder}
                        className={styles.textArea}
                      />
                    </div>

                    <div className={styles.summaryPreview}>
                      <p><strong>નામ:</strong> {form.name}</p>
                      <p><strong>મોબાઇલ:</strong> {form.phone}</p>
                      <p>
                        <strong>નિર્ણય:</strong>{" "}
                        {form.attending ? rsvp.fields.attendYes : rsvp.fields.attendNo}
                      </p>
                      {form.attending && (
                        <p><strong>મહેમાનો:</strong> {toGujaratiDigits(form.guests)}</p>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className={styles.navActions}>
                {step > 0 ? (
                  <button
                    type="button"
                    onClick={() => {
                      setErrorMsg("");
                      setStep((s) => s - 1);
                    }}
                    className="btn-outline-gold"
                  >
                    <ArrowLeft size={16} aria-hidden="true" />
                    <span>{rsvp.actions.back}</span>
                  </button>
                ) : (
                  <span />
                )}

                {step < 2 ? (
                  <button type="button" onClick={handleNext} className="btn-royal" data-magnetic="true">
                    <span>{rsvp.actions.next}</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </button>
                ) : (
                  <button type="submit" className="btn-gold" data-magnetic="true">
                    <CheckCircle2 size={17} aria-hidden="true" />
                    <span>{rsvp.actions.submit}</span>
                  </button>
                )}
              </div>

              <p className={styles.honestNote}>{rsvp.honestNotice}</p>
            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className={styles.successState}
            >
              <div className={styles.lottieSuccess} aria-hidden="true">
                <Lottie src={sparkleGoldLottie} autoplay loop={false} />
              </div>

              <h3 className={styles.successTitle}>{rsvp.successTitle}</h3>
              <p className={styles.successBody}>{rsvp.successBody}</p>

              <div className={styles.successActions}>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold"
                  data-magnetic="true"
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  <span>{rsvp.actions.sendWhatsapp}</span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setStep(0);
                  }}
                  className="btn-outline-gold"
                >
                  {rsvp.actions.reset}
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
