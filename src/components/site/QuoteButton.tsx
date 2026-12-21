import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Button, type ButtonProps } from "@/components/ui/button";

export function QuoteButton({
  variant = "highlight",
  size = "xl",
  className,
}: Pick<ButtonProps, "variant" | "size" | "className">) {
  return (
    <Button asChild variant={variant} size={size} className={className}>
      <Link to="/contacto" hash="presupuesto">
        Solicitar presupuesto
        <ArrowRight aria-hidden="true" />
      </Link>
    </Button>
  );
}
