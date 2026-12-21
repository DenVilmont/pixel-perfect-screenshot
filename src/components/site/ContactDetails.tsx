import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import type { ReactNode } from "react";

import { Pending } from "@/components/site/Pending";
import { emailHref, phoneHref, phoneLabel, site, whatsappHref } from "@/lib/content";
import { cn } from "@/lib/utils";

function Row({
  icon,
  label,
  onDark,
  children,
}: {
  icon: ReactNode;
  label: string;
  onDark: boolean;
  children: ReactNode;
}) {
  return (
    <li className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4">
      <span
        aria-hidden="true"
        className={cn(
          "grid size-10 shrink-0 place-items-center rounded-sm [&_svg]:size-5",
          onDark ? "bg-primary-foreground/10 text-highlight" : "bg-secondary text-foreground",
        )}
      >
        {icon}
      </span>
      <div className="min-w-0">
        <p
          className={cn(
            "text-xs font-bold tracking-wider uppercase",
            onDark ? "text-primary-foreground/60" : "text-muted-foreground",
          )}
        >
          {label}
        </p>
        <div className="mt-1 text-base font-semibold break-words">{children}</div>
      </div>
    </li>
  );
}

export function ContactDetails({
  onDark = false,
  showArea = true,
}: {
  onDark?: boolean;
  showArea?: boolean;
}) {
  const link = "underline-offset-4 hover:underline";
  return (
    <ul className="grid gap-6">
      <Row icon={<Phone />} label="Teléfono" onDark={onDark}>
        {phoneHref ? (
          <a href={phoneHref} className={link}>
            {phoneLabel}
          </a>
        ) : (
          <Pending onDark={onDark} />
        )}
      </Row>
      <Row icon={<MessageCircle />} label="WhatsApp" onDark={onDark}>
        {whatsappHref ? (
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={link}>
            Escribir por WhatsApp
          </a>
        ) : (
          <Pending onDark={onDark} />
        )}
      </Row>
      <Row icon={<Mail />} label="Correo electrónico" onDark={onDark}>
        {emailHref ? (
          <a href={emailHref} className={link}>
            {site.contact.email}
          </a>
        ) : (
          <Pending onDark={onDark} />
        )}
      </Row>
      {showArea ? (
        <Row icon={<MapPin />} label="Zona de actuación" onDark={onDark}>
          {site.area.primary}
          <p
            className={cn(
              "mt-1 text-sm font-normal",
              onDark ? "text-primary-foreground/70" : "text-muted-foreground",
            )}
          >
            {site.area.secondary}
          </p>
        </Row>
      ) : null}
    </ul>
  );
}
