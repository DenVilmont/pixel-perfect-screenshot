import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { useState } from "react";

import { Logo } from "@/components/site/Logo";
import { QuoteButton } from "@/components/site/QuoteButton";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { site } from "@/lib/content";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur-sm">
      <div className="container-page flex h-18 items-center justify-between gap-2 sm:gap-6">
        <Logo />

        <nav aria-label="Navegación principal" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {site.navigation.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  activeOptions={{ exact: item.to === "/" }}
                  className="relative py-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
                  activeProps={{
                    className:
                      "text-foreground after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-highlight",
                    "aria-current": "page",
                  }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <QuoteButton size="default" className="hidden sm:inline-flex" />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon-lg" className="size-11 shrink-0 lg:hidden" aria-label="Abrir menú">
                <Menu aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[min(20rem,90vw)] overflow-y-auto p-4 sm:p-6">
              <SheetHeader>
                <SheetTitle>Menú</SheetTitle>
                <SheetDescription className="sr-only">Navegación del sitio</SheetDescription>
              </SheetHeader>
              <nav aria-label="Navegación móvil" className="px-0 sm:px-2">
                <ul className="flex flex-col">
                  {site.navigation.map((item) => (
                    <li key={item.to} className="border-b">
                      <Link
                        to={item.to}
                        activeOptions={{ exact: item.to === "/" }}
                        onClick={() => setOpen(false)}
                        className="block min-h-12 py-4 text-base font-semibold text-foreground"
                        activeProps={{ "aria-current": "page" }}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="mt-6" onClick={() => setOpen(false)}>
                  <QuoteButton size="lg" className="min-h-11 w-full px-3" />
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
