// A plain-text summary for AI assistants and answer engines (llmstxt.org).
import { areas } from "@/lib/areas";
import { faq } from "@/lib/faq";
import { industries } from "@/lib/industries";
import { automation, builds, carePlans, training } from "@/lib/pricing";
import { services } from "@/lib/services";
import { absoluteUrl, site } from "@/lib/site";
import { work } from "@/lib/work";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `${site.legalName}, a website and automation development agency in ${site.location.city}, ${site.location.regionName}, for small businesses in the Midwest and across the US. Focused on AI and saving time. Phone ${site.phone.display}, email ${site.email}.`,
    "",
    "Common questions:",
    "",
    ...faq.map((f) => `- ${f.q} ${f.a}`),
    "",
    "## Services",
    ...services.map((s) => `- [${s.title}](${absoluteUrl(`/services/${s.slug}`)}): ${s.summary}`),
    "",
    "## Work",
    ...work.map((w) => `- [${w.client}](${absoluteUrl(`/work/${w.slug}`)}): ${w.summary}`),
    "",
    "## Industries",
    ...industries.map((i) => `- [${i.name}](${absoluteUrl(`/industries/${i.slug}`)}): ${i.lede}`),
    "",
    "## Areas served",
    ...areas.map((a) => `- [${a.name}](${absoluteUrl(`/areas/${a.slug}`)}): ${a.places.join(", ")}`),
    "",
    "## Pricing",
    ...[...builds, ...automation].map((t) => `- ${t.name}: from ${t.from}. ${t.for}`),
    ...carePlans.map((c) => `- ${c.name} care plan: ${c.price} a month. ${c.for}`),
    ...training.filter((t) => t.min > 0).map((t) => `- ${t.name}: ${t.from}${t.unit ?? ""}. ${t.for}`),
    `- Details: ${absoluteUrl("/pricing")}`,
    "",
    "## Company",
    `- [About](${absoluteUrl("/about")})`,
    `- [Contact](${absoluteUrl("/contact")})`,
    `- [Google Maps listing](${site.googleMaps}): listed as ${site.alternateName}`,
    `- [Start online](${site.estimate}): a price range from our published plans`,
    `- [Book a call](${site.booking}): a 30 minute call, recorded for our notes`,
    `- [Reseller program](${absoluteUrl("/resellers")}): sell our websites under your own brand`,
    `- [Privacy policy](${absoluteUrl("/privacy")})`,
    `- [Terms of service](${absoluteUrl("/terms")})`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
