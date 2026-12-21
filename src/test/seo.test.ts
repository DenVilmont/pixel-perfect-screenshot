import { describe, expect, it } from "vitest";
import { pageMeta, robotsDirective } from "@/lib/seo";

describe("SEO safety before launch", () => {
  it("keeps the Pages demo out of indexing", () => {
    expect(robotsDirective(true)).toBe("noindex, nofollow");
  });
  it("keeps the official build non-indexable pending approval", () => {
    expect(robotsDirective(false)).toBe("noindex, nofollow");
  });
  it("provides unique page titles, descriptions and Spanish metadata", () => {
    const meta = pageMeta("Servicios", "Instalaciones de baja tensión en Madrid.");
    expect(meta).toContainEqual({ title: "Servicios | ED Instalaciones Eléctricas" });
    expect(meta).toContainEqual({ name: "description", content: "Instalaciones de baja tensión en Madrid." });
    expect(meta).toContainEqual({ property: "og:locale", content: "es_ES" });
  });
});
