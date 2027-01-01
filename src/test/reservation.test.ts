import { describe, expect, it } from "vitest";

import { TIME_SLOTS, reservationWhatsappUrl } from "@/lib/reservation";

describe("reservation request", () => {
  it("offers times from 5 PM to 11 PM only", () => {
    expect(TIME_SLOTS[0]).toBe("5:00 PM");
    expect(TIME_SLOTS.at(-1)).toBe("11:00 PM");
    expect(TIME_SLOTS).toContain("7:30 PM");
    expect(TIME_SLOTS).toHaveLength(13);
  });

  it("opens WhatsApp to +91 73977 78030 with the details filled in", () => {
    const url = reservationWhatsappUrl({
      name: "Asha",
      phone: "9876543210",
      date: "2027-02-14",
      time: "8:00 PM",
      guests: 2,
      occasion: "Date night",
    });
    expect(url.startsWith("https://wa.me/917397778030?text=")).toBe(true);
    const text = decodeURIComponent(url.split("?text=")[1] ?? "");
    expect(text).toContain("Name: Asha");
    expect(text).toContain("Phone: 9876543210");
    expect(text).toContain("14 Feb 2027");
    expect(text).toContain("Time: 8:00 PM");
    expect(text).toContain("Guests: 2");
    expect(text).toContain("Occasion: Date night");
  });
});
