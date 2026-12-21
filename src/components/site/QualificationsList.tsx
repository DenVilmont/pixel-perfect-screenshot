import { Pending } from "@/components/site/Pending";
import { qualifications, qualificationsContent } from "@/lib/content";
import { cn } from "@/lib/utils";

// Items come from src/data/qualifications.json; an empty "value" is shown as pending, never invented.
export function QualificationsList({ onDark = false }: { onDark?: boolean }) {
  return (
    <ul
      className={cn(
        "grid gap-px overflow-hidden rounded-md border sm:grid-cols-2 lg:grid-cols-3",
        onDark ? "border-primary-foreground/15 bg-primary-foreground/15" : "bg-border",
      )}
    >
      {qualifications.map((item, index) => (
        <li key={item.id} className={cn("p-6", onDark ? "bg-primary" : "bg-card")}>
          <p className="text-xs font-bold tracking-wider text-highlight tabular-nums">
            <span className={cn(!onDark && "text-muted-foreground")}>
              {String(index + 1).padStart(2, "0")}
            </span>
          </p>
          <h3 className="mt-3 text-lg font-bold">{item.title}</h3>
          <p
            className={cn(
              "mt-2 text-sm leading-relaxed",
              onDark ? "text-primary-foreground/70" : "text-muted-foreground",
            )}
          >
            {item.description}
          </p>
          <div className="mt-4 text-sm font-semibold">
            {item.value ? (
              item.value
            ) : (
              <Pending label={qualificationsContent.pendingLabel} onDark={onDark} />
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
