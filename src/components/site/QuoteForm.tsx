import { Info } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { services } from "@/lib/content";

const clientTypes = ["Particular", "Comercio", "Oficina", "Constructora", "Industria"];

// Visual interface only: nothing is sent or stored yet, and no success message is shown.
export function QuoteForm() {
  return (
    <form onSubmit={(event) => event.preventDefault()} noValidate className="grid gap-5">
      <div className="grid min-w-0 gap-5 sm:grid-cols-2">
        <div className="grid min-w-0 gap-2">
          <Label htmlFor="quote-name">Nombre y apellidos</Label>
          <Input id="quote-name" name="name" autoComplete="name" className="h-11" />
        </div>
        <div className="grid min-w-0 gap-2">
          <Label htmlFor="quote-phone">Teléfono</Label>
          <Input id="quote-phone" name="phone" type="tel" autoComplete="tel" className="h-11" />
        </div>
      </div>
      <div className="grid min-w-0 gap-2">
        <Label htmlFor="quote-email">Correo electrónico</Label>
        <Input id="quote-email" name="email" type="email" autoComplete="email" className="h-11" />
      </div>
      <div className="grid min-w-0 items-start gap-5 sm:grid-cols-[9.5rem_minmax(0,1fr)]">
        <div className="grid min-w-0 gap-2">
          <Label htmlFor="quote-client">Tipo de cliente</Label>
          <Select name="clientType">
            <SelectTrigger id="quote-client" className="h-auto min-h-11 w-full min-w-0 whitespace-normal text-left text-base md:text-sm [&>span]:line-clamp-none [&>span]:min-w-0 [&>svg]:shrink-0">
              <SelectValue placeholder="Selecciona" />
            </SelectTrigger>
            <SelectContent className="w-[var(--radix-select-trigger-width)] min-w-0 max-w-[calc(100vw-2rem)]">
              {clientTypes.map((type) => (
                <SelectItem className="min-h-11 whitespace-normal break-words" key={type} value={type}>
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="grid min-w-0 gap-2">
          <Label htmlFor="quote-service">Servicio</Label>
          <Select name="service">
            <SelectTrigger id="quote-service" className="h-auto min-h-11 w-full min-w-0 whitespace-normal text-left text-base md:text-sm [&>span]:line-clamp-none [&>span]:min-w-0 [&>svg]:shrink-0">
              <SelectValue placeholder="Selecciona un servicio" />
            </SelectTrigger>
            <SelectContent className="w-[var(--radix-select-trigger-width)] min-w-0 max-w-[calc(100vw-2rem)]">
              {services.map((service) => (
                <SelectItem className="min-h-11 whitespace-normal break-words sm:min-h-9" key={service.id} value={service.id}>
                  {service.title}
                </SelectItem>
              ))}
              <SelectItem className="min-h-11 sm:min-h-9" value="otro">Otro</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="grid min-w-0 gap-2">
        <Label htmlFor="quote-message">Descripción del trabajo</Label>
        <Textarea
          id="quote-message"
          name="message"
          rows={5}
          placeholder="Tipo de inmueble, localidad y trabajo que necesitas."
        />
      </div>
      <p
        id="quote-status"
        className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-md bg-secondary p-4 text-sm"
      >
        <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
        <span>
          <strong className="font-bold">El envío en línea todavía no está activo.</strong> Este
          formulario es una vista previa: los datos que escribas no se envían ni se guardan.
        </span>
      </p>
      <Button type="submit" variant="highlight" size="xl" disabled aria-describedby="quote-status">
        Enviar solicitud
      </Button>
    </form>
  );
}
