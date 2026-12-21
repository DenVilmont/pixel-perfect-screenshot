import { site } from "@/lib/content";

// The demo is always excluded; the official build also stays non-indexable until explicitly enabled.
export function robotsDirective(isDemo = import.meta.env.VITE_ED_DEMO === "true") {
  return isDemo || !site.seo.allowIndexing ? "noindex, nofollow" : "index, follow";
}

/** Per-page head metadata. `title` is the page's own title; the site name is appended. */
export function pageMeta(title: string, description: string) {
  const fullTitle = `${title} | ${site.name}`;
  return [
    { title: fullTitle },
    { name: "description", content: description },
    { name: "robots", content: robotsDirective() },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:locale", content: "es_ES" },
    { property: "og:site_name", content: site.name },
    { name: "twitter:card", content: "summary" },
    { name: "twitter:title", content: fullTitle },
    { name: "twitter:description", content: description },
  ];
}
