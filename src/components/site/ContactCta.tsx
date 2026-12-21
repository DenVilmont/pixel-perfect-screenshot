import { ContactDetails } from "@/components/site/ContactDetails";
import { QuoteButton } from "@/components/site/QuoteButton";
import { Eyebrow } from "@/components/site/Section";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";

export function ContactCta() {
  return (
    <section className="py-12 md:py-16">
      <div className="container-page">
        <div className="reveal grid min-w-0 gap-8 rounded-md bg-primary p-4 sm:p-6 text-primary-foreground md:p-10 lg:grid-cols-2">
          <div>
            <Eyebrow onDark>Contacto</Eyebrow>
            <h2 className="mt-4 text-3xl leading-tight font-extrabold md:text-4xl">
              Cuéntanos qué instalación necesitas
            </h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-primary-foreground/75">
              Describe el trabajo y recibirás una valoración técnica y un presupuesto detallado.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <QuoteButton className="min-h-12 whitespace-normal px-3 sm:px-6" />
              <WhatsAppButton variant="onDark" className="min-h-12 whitespace-normal px-3 sm:px-6" />
            </div>
          </div>
          <ContactDetails onDark />
        </div>
      </div>
    </section>
  );
}
