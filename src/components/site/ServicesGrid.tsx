import { services, type Service } from "@/lib/content";

function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <li className="reveal group flex flex-col overflow-hidden rounded-md border bg-card">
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
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-bold tracking-wider text-muted-foreground tabular-nums">
          {String(index + 1).padStart(2, "0")}
        </p>
        <h3 className="mt-2 text-lg leading-snug font-bold">{service.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{service.description}</p>
      </div>
    </li>
  );
}

// The cards come from src/data/services.json: add, remove, reorder ("order") or hide ("visible") there.
export function ServicesGrid() {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {services.map((service, index) => (
        <ServiceCard key={service.id} service={service} index={index} />
      ))}
    </ul>
  );
}
