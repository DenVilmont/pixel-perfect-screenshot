import { site } from "@/lib/content";

/** Per-page head metadata. `title` is the page's own title; the site name is appended. */
export function pageMeta(title: string, description: string) {
  const fullTitle = `${title} | ${site.name}`;
  return [
    { title: fullTitle },
    { name: "description", content: description },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:locale", content: "es_ES" },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}
