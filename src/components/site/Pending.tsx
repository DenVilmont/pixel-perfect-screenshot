import { cn } from "@/lib/utils";

// Marks a value that has not been provided yet, instead of inventing one.
export function Pending({
  label = "Pendiente de configurar",
  onDark = false,
}: {
  label?: string;
  onDark?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-block rounded-sm border border-dashed px-2 py-0.5 text-xs font-semibold",
        onDark
          ? "border-primary-foreground/40 text-primary-foreground/70"
          : "border-input text-muted-foreground",
      )}
    >
      {label}
    </span>
  );
}
