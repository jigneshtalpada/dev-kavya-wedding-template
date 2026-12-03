/**
 * Gujarati-safe Unicode Text Segmentation Utilities
 * -------------------------------------------------
 * Prevents breaking Gujarati conjuncts (e.g. જ્ઞ, ક્ષ, શ્ર) or separating
 * vowel signs / matras (િ, ી, ુ, ૂ, ે, ૈ, ો, ૌ, ં, ્) from base consonants.
 */

/**
 * Segments a Gujarati string into rendered grapheme clusters using Intl.Segmenter.
 * Falls back gracefully to whole-word tokens if Intl.Segmenter is unavailable.
 */
export function splitGujaratiGraphemes(text) {
  if (!text) return [];
  if (typeof Intl !== "undefined" && typeof Intl.Segmenter === "function") {
    const segmenter = new Intl.Segmenter("gu", { granularity: "grapheme" });
    return Array.from(segmenter.segment(text), (part) => part.segment);
  }
  return text.trim().split(/\s+/);
}

/**
 * Splits Gujarati text into safe whitespace-delimited words (recommended default
 * for paragraph & heading animations so Indic shaping stays 100% intact).
 */
export function splitGujaratiWords(text) {
  if (!text) return [];
  return text.trim().split(/\s+/);
}

/**
 * Converts Western digits 0-9 into Gujarati numerals ૦-૯ where desired.
 */
const GUJARATI_DIGITS = ["૦", "૧", "૨", "૩", "૪", "૫", "૬", "૭", "૮", "૯"];

export function toGujaratiDigits(value) {
  return String(value).replace(/\d/g, (d) => GUJARATI_DIGITS[Number(d)] ?? d);
}
