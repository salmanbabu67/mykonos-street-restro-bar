import { site, whatsappUrl } from "./site";

export interface ReservationRequest {
  name: string;
  phone: string;
  date: string; // yyyy-mm-dd
  time: string; // e.g. "7:30 PM"
  guests: number;
  occasion: string;
}

// Half-hour slots while the restaurant is open: first at 5 PM, last at 11 PM.
export const TIME_SLOTS: string[] = (() => {
  const slots: string[] = [];
  for (let minutes = 17 * 60; minutes <= 23 * 60; minutes += 30) {
    const hour = Math.floor(minutes / 60) - 12;
    const min = minutes % 60;
    slots.push(`${hour}:${min === 0 ? "00" : String(min)} PM`);
  }
  return slots;
})();

export const OCCASIONS = [
  "Just dining",
  "Date night",
  "Birthday",
  "Anniversary",
  "Celebration",
  "Group get-together",
  "Other",
] as const;

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// "2027-02-14" becomes "Sun, 14 Feb 2027", the same on every device.
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  const day = DAYS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()] ?? "";
  return `${day}, ${String(d)} ${MONTHS[m - 1] ?? ""} ${String(y)}`;
}

export function reservationMessage(r: ReservationRequest): string {
  return [
    `Hello ${site.name}, I would like to request a table.`,
    "",
    `Name: ${r.name.trim()}`,
    `Phone: ${r.phone.trim()}`,
    `Date: ${formatDate(r.date)}`,
    `Time: ${r.time}`,
    `Guests: ${String(r.guests)}`,
    `Occasion: ${r.occasion}`,
  ].join("\n");
}

export function reservationWhatsappUrl(r: ReservationRequest): string {
  return whatsappUrl(reservationMessage(r));
}
