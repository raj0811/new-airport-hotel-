/** Single place to edit business details. `status` records how much we trust each value. */
export const restaurant = {
  name: "New Airport Restaurant",
  copyrightYear: 2026,
  shortLocation: "Marol, Mumbai",
  address: {
    lines: ["Noori Baugh, Opposite Star Chemical,", "Andheri–Kurla Road, Marol Naka,", "Andheri East, Mumbai 400059"],
    street: "Noori Baugh, Opposite Star Chemical, Andheri–Kurla Road, Marol Naka",
    locality: "Andheri East, Mumbai",
    region: "Maharashtra",
    postalCode: "400059",
  },
  phone: { display: "+91 99871 64755", tel: "+919987164755" },
  landline: { display: "022 2925 5552", tel: "+912229255552" },
  cuisines: ["Mughlai", "North Indian", "Chinese", "Biryani", "Kebabs", "Tandoori", "Fast Food"],
  /** Set to e.g. "11 am to 12 midnight, daily" only after the restaurant confirms. */
  hours: null as string | null,
  services: {
    dineIn: "Tables are available. Walk in or call ahead.",
    takeaway: "Order ahead and collect from the counter.",
    delivery: "Ask us about delivery to your address. The restaurant confirms area, charge and time.",
  },
  /** Add verified profile URLs here; the footer shows them automatically. */
  social: [] as { label: string; href: string }[],
  priceNote: "Prices are taken from public menu listings (updated October 2026) and are not yet confirmed by the restaurant. Your final amount is confirmed on WhatsApp or at the counter.",
  priceNoteShort: "Listed prices, confirmed when you order. Photos are illustrative.",
};

export const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919987164755").replace(/\D/g, "");
/** Keep false until the restaurant confirms it accepts orders on this number. */
export const orderingLive = process.env.NEXT_PUBLIC_ORDERING_LIVE === "true";
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

const mapQuery = encodeURIComponent("New Airport Restaurant, Noori Baugh, Andheri Kurla Road, Marol Naka, Andheri East, Mumbai 400059");
export const maps = {
  embed: `https://www.google.com/maps?q=${mapQuery}&output=embed`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`,
};
