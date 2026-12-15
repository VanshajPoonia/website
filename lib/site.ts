// One place for business facts. Confirmed by the owner on 2026-11-11.

export const site = {
  name: "KreativVantage",
  alternateName: "Kreativ Vantage",
  url: "https://www.kreativvantage.com",
  locale: "en_US",
  description:
    "KreativVantage builds AI automations, websites and online stores for small businesses in St. Louis, across the Midwest and the US. Leads, orders and bookings go where they need to go without anyone re-typing them.",
  phone: { display: "(314) 780-2331", href: "tel:+13147802331", e164: "+1-314-780-2331" },
  email: "hello@kreativvantage.com",
  legalName: "KreativVantage LLC",
  entity: "a Missouri limited liability company",
  location: { city: "St. Louis", region: "MO", regionName: "Missouri", country: "US" },
  jurisdiction: "the State of Missouri",
  areaServed: "United States",
  // Where we meet clients in person. Video calls everywhere else, or when a client prefers.
  // Confirmed by the owner on 2026-11-11.
  inPerson: "Missouri and Illinois",
  // Google Business Profile, listed as "Kreativ Vantage". Confirmed live 2026-11-11.
  googleMaps: "https://maps.google.com/?cid=1054968527674761563",
  // The online estimate in the client portal: a price range from our published plans.
  estimate: "https://portal.kreativvantage.com/start",
  // The reseller application in the portal.
  apply: "https://portal.kreativvantage.com/register",
  // The 30 minute consultation in Microsoft Bookings. These calls are recorded, so the link always carries a note.
  booking:
    "https://bookings.cloud.microsoft/bookwithme/user/21f9907ca7d748a58751b2c532935adf@virostl.com/meetingtype/dExR6yiSoU6iVCEgGlPv-Q2?anonymous&ismsaljsauthenabled",
  // The manual's revision stamp. Bumped by hand when the content changes.
  revision: "2026.12",
  updated: "2026-12-15",
} as const;

export type ChapterColor = "blue" | "green" | "yellow" | "purple";

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
] as const;

export const legalNav = [
  { href: "/privacy", label: "Privacy policy" },
  { href: "/terms", label: "Terms of service" },
  { href: "/accessibility", label: "Accessibility" },
  { href: "/sitemap.xml", label: "Sitemap" },
] as const;

export function absoluteUrl(path = "/") {
  return new URL(path, site.url).toString();
}
