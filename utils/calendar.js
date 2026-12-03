/**
 * Calendar (.ics / Google Calendar) and WhatsApp Helpers
 */

function toIcsUtcStamp(isoString) {
  const date = new Date(isoString);
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}

export function buildGoogleCalendarUrl(event) {
  const start = toIcsUtcStamp(event.isoStart);
  const end = toIcsUtcStamp(event.isoEnd);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${event.title} — દેવ & કાવ્યા શુભલગ્ન`,
    dates: `${start}/${end}`,
    details: `${event.description}\n${event.details}\nપહેરવેશ: ${event.dressCode}`,
    location: event.venue,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadEventIcs(event) {
  const start = toIcsUtcStamp(event.isoStart);
  const end = toIcsUtcStamp(event.isoEnd);
  const uid = `${event.id}-dev-kavya-2027@shubhlagna.in`;
  const now = toIcsUtcStamp(new Date().toISOString());

  const icsContent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Shubhlagna//Gujarati Wedding Invitation//GU",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${uid}`,
    `DTSTAMP:${now}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${event.title} — દેવ & કાવ્યા શુભલગ્ન`,
    `DESCRIPTION:${event.description} (${event.dressCode})`,
    `LOCATION:${event.venue}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${event.id}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function buildWhatsAppRsvpUrl(whatsappNumber, payload) {
  const cleanNumber = String(whatsappNumber || "").replace(/\D/g, "");
  const statusText = payload.attending
    ? "હા, અમે જરૂરથી શુભલગ્નમાં પધારીશું."
    : "માફ કરશો, અનિવાર્ય કારણોસર અમે પધારી શકીશું નહીં, પરંતુ અમારા હાર્દિક આશીર્વાદ આપની સાથે છે.";

  const lines = [
    "🙏 *જય શ્રી ગણેશ — શુભલગ્ન આમંત્રણ પ્રતિસાદ* 🙏",
    "",
    `*દેવ ♥ કાવ્યા* (14 ફેબ્રુઆરી 2027)`,
    `• નામ: ${payload.name}`,
    `• મોબાઇલ: ${payload.phone}`,
    `• ઉપસ્થિતિ: ${statusText}`,
    payload.attending ? `• મહેમાનોની સંખ્યા: ${payload.guests}` : null,
    payload.message ? `• ખાસ સંદેશ: ${payload.message}` : null,
    "",
    "સ્નેહાધીન — પટેલ અને શાહ પરિવાર",
  ].filter(Boolean);

  const encoded = encodeURIComponent(lines.join("\n"));
  return `https://wa.me/${cleanNumber}?text=${encoded}`;
}

export function buildWhatsAppWishUrl(whatsappNumber, guestName, wishMessage) {
  const cleanNumber = String(whatsappNumber || "").replace(/\D/g, "");
  const lines = [
    "🌸 *નવદંપતી દેવ ♥ કાવ્યા માટે શુભેચ્છા સંદેશ* 🌸",
    "",
    `“${wishMessage}”`,
    "",
    `— ${guestName}`,
  ];
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
}
