import { Link } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";

import { Button, type ButtonProps } from "@/components/ui/button";
import { whatsappHref } from "@/lib/content";

// Opens WhatsApp when a number is configured in site.json; otherwise leads to the contact page.
export function WhatsAppButton({
  variant = "outline",
  size = "xl",
  className,
}: Pick<ButtonProps, "variant" | "size" | "className">) {
  return (
    <Button asChild variant={variant} size={size} className={className}>
      {whatsappHref ? (
        <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
          <MessageCircle aria-hidden="true" />
          Contactar por WhatsApp
        </a>
      ) : (
        <Link to="/contacto">
          <MessageCircle aria-hidden="true" />
          Contactar por WhatsApp
        </Link>
      )}
    </Button>
  );
}
