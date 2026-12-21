import { services, servicesContent, type Service } from "@/lib/content";

function ServiceCard({ service }: { service: Service }) {
  return (
    <li className="group flex flex-col overflow-hidden rounded-md border bg-card">
      <div className="aspect-[4/3] overflow-hidden bg-secondary">
        <img
          src={service.image}
          alt={service.imageAlt}
          width={1200}
          height={900}
          loading="lazy"
          decoding="async"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-4 lg:p-5">
        <h3 className="text-lg leading-snug font-bold">{service.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{service.description}</p>
        {service.details?.length ? (
          <details className="mt-4 border-t">
            <summary className="min-h-11 cursor-pointer py-3 text-sm font-bold text-primary hover:underline">
              {servicesContent.detailsLabel}
            </summary>
            <ul className="mt-1 list-disc space-y-2 pl-4 text-sm leading-relaxed text-muted-foreground">
              {service.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          </details>
        ) : null}
      </div>
    </li>
  );
}

// The cards come from src/data/services.json: add, remove, reorder ("order") or hide ("visible") there.
export function ServicesGrid() {
  return (
    <ul className="grid gap-4 min-[480px]:grid-cols-2 lg:grid-cols-4 lg:gap-6">
      {services.map((service) => (
        <ServiceCard key={service.id} service={service} />
      ))}
    </ul>
  );
}
