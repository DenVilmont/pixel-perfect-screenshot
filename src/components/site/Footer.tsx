import { Link } from "@tanstack/react-router";

import { ContactDetails } from "@/components/site/ContactDetails";
import { Logo } from "@/components/site/Logo";
import { site } from "@/lib/content";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-page grid gap-12 py-16 md:grid-cols-[1.2fr_0.8fr_1.2fr]">
        <div>
          <Logo onDark />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-primary-foreground/70">
            {site.description}
          </p>
        </div>
        <nav aria-label="Navegación del pie de página">
          <h2 className="text-xs font-bold tracking-wider text-primary-foreground/60 uppercase">
            Navegación
          </h2>
          <ul className="mt-4 grid gap-3 text-sm font-semibold">
            {site.navigation.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="underline-offset-4 hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="mb-4 text-xs font-bold tracking-wider text-primary-foreground/60 uppercase">
            Contacto
          </h2>
          <ContactDetails onDark />
        </div>
      </div>
      <div className="border-t border-primary-foreground/15">
        <div className="container-page flex flex-col gap-3 py-6 text-sm text-primary-foreground/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.name}. Todos los derechos reservados.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {site.footerLinks.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="underline-offset-4 hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
