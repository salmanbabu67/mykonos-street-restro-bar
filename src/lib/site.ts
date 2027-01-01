// Venue facts used across the site. Change them here only.
export const site = {
  name: "Mykonos Street",
  tagline: "Greek Rooftop Restobar",
  phoneDisplay: "+91 73977 78030",
  phoneTel: "+917397778030",
  whatsappNumber: "917397778030",
  instagram: "https://www.instagram.com/mykonosstreetcbe/",
  consultant: {
    credit: "Curated by Restobar Consultant",
    handle: "@gourmetsage",
    instagram: "https://www.instagram.com/gourmetsage/",
  },
  mapLink: "https://www.google.com/maps/place/Mykonos+Street/data=!4m2!3m1!1s0x0:0x1c52d08002b58ea3?sa=X&ved=1t:2428&ictx=111",
  mapEmbed:
    "https://www.google.com/maps?cid=2040922829372100259&output=embed",
  addressLines: [
    "Rooftop, Ginger Hotel",
    "574/2B2, 574/9, Avinashi Road",
    "Opposite Kovai Medical Center, Sitra",
    "Coimbatore 641014",
  ],
  hours: "5 PM to 11 PM",
  djNights: "Wednesday to Sunday, 7 PM onwards",
} as const;

export function whatsappUrl(text?: string): string {
  const base = `https://wa.me/${site.whatsappNumber}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
