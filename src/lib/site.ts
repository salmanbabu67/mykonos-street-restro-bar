// Venue facts used across the site. Change them here only.
export const site = {
  name: "Mykonos Street",
  tagline: "Greek Rooftop Restobar",
  phoneDisplay: "+91 73977 78030",
  phoneTel: "+917397778030",
  whatsappNumber: "917397778030",
  instagram: "https://www.instagram.com/mykonosstreetcbe/",
  mapLink: "https://maps.app.goo.gl/DnCNSC1P8TkLNfh7A",
  mapEmbed:
    "https://www.google.com/maps?q=Ginger+Hotel+Avinashi+Road+Sitra+Coimbatore+641014&output=embed",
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
