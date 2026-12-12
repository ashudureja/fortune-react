/* Business details: the one place to change phone, address and hours. */
export const BUSINESS = {
  name: "Fortune Cafe & Grill",
  phone: "0425 124 768",
  tel: "tel:+61425124768",
  instagram: "@fortunecafeandgrill",
  instagramUrl: "https://www.instagram.com/fortunecafeandgrill/",
  street: "Shop K77b, Lake Haven Shopping Centre",
  suburb: "43 Lake Haven Dr, Lake Haven NSW 2263",
  // Opening hours (24h "H:MM"). Every label on the site is made from this list.
  hours: [
    { day: "Monday", open: "7:30", close: "17:00" },
    { day: "Tuesday", open: "7:30", close: "17:00" },
    { day: "Wednesday", open: "7:30", close: "17:00" },
    { day: "Thursday", open: "7:30", close: "17:00" },
    { day: "Friday", open: "7:30", close: "17:00" },
    { day: "Saturday", open: "7:30", close: "17:00" },
    { day: "Sunday", open: "7:30", close: "16:00" },
  ],
};

export const DIRECTIONS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=" +
  encodeURIComponent("Fortune Cafe Lake Haven Shopping Centre, 43 Lake Haven Dr, Lake Haven NSW 2263");

export const MAP_EMBED_URL =
  "https://maps.google.com/maps?q=" +
  encodeURIComponent("Lake Haven Shopping Centre, 43 Lake Haven Dr, Lake Haven NSW 2263") +
  "&z=16&output=embed";

/* "17:00" -> 1020 */
export const toMinutes = (time) => {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
};

/* "17:00" -> "5pm", "7:30" -> "7:30am" */
export const formatTime = (time) => {
  const [h, m] = time.split(":").map(Number);
  return `${((h + 11) % 12) + 1}${m ? ":" + String(m).padStart(2, "0") : ""}${h < 12 ? "am" : "pm"}`;
};

export const hoursText = (h) => `${formatTime(h.open)} – ${formatTime(h.close)}`;

/* 0 = Monday … 6 = Sunday, to match the list above */
export const todayIndex = (now = new Date()) => (now.getDay() + 6) % 7;

export function openStatus(now = new Date()) {
  const i = todayIndex(now);
  const today = BUSINESS.hours[i];
  const minutes = now.getHours() * 60 + now.getMinutes();
  if (minutes < toMinutes(today.open)) return { open: false, label: `Opens ${formatTime(today.open)} today` };
  if (minutes < toMinutes(today.close)) return { open: true, label: `Open now · until ${formatTime(today.close)}` };
  const tomorrow = BUSINESS.hours[(i + 1) % 7];
  return { open: false, label: `Closed · opens ${formatTime(tomorrow.open)} tomorrow` };
}
