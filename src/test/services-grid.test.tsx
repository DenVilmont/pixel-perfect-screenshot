import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ServicesGrid } from "@/components/site/ServicesGrid";
import { PageHeader } from "@/components/site/Section";
import { services, servicesContent } from "@/lib/content";

describe("ServicesGrid", () => {
  it("renders visible services in configured order", () => {
    render(<ServicesGrid />);
    expect(screen.getAllByRole("heading", { level: 3 }).map((node) => node.textContent)).toEqual(
      services.map((service) => service.title),
    );
  });

  it("provides a native disclosure and the configured details for each service with details", () => {
    const { container } = render(<ServicesGrid />);
    const disclosures = Array.from(container.querySelectorAll("details"));
    const detailedServices = services.filter((service) => service.details?.length);
    expect(disclosures).toHaveLength(detailedServices.length);
    disclosures.forEach((disclosure, index) => {
      expect(disclosure.open).toBe(false);
      expect(disclosure.querySelector("summary")).toHaveTextContent(servicesContent.detailsLabel);
      disclosure.open = true;
      for (const detail of detailedServices[index]?.details ?? []) {
        expect(within(disclosure).getByText(detail)).toBeInTheDocument();
      }
    });
  });
});

describe("PageHeader", () => {
  it("does not repeat an identical eyebrow and heading", () => {
    render(<PageHeader eyebrow="Servicios" title="Servicios" />);
    expect(screen.getByRole("heading", { name: "Servicios", level: 1 })).toBeInTheDocument();
    expect(screen.getAllByText("Servicios")).toHaveLength(1);
  });
});
