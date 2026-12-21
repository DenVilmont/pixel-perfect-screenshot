import { createFileRoute } from "@tanstack/react-router";

import { LegalPage, LegalSection } from "@/components/site/LegalPage";
import { Pending } from "@/components/site/Pending";
import { site } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/aviso-legal")({
  head: () => ({
    meta: pageMeta("Aviso legal", `Aviso legal e información del titular del sitio web de ${site.name}.`),
  }),
  component: LegalNoticePage,
});

function LegalNoticePage() {
  const { legal, contact } = site;
  const rows = [
    { label: "Titular", value: legal.ownerName },
    { label: "NIF", value: legal.taxId },
    { label: "Domicilio", value: legal.address },
    { label: "Correo electrónico", value: contact.email },
    { label: "Teléfono", value: contact.phoneDisplay || contact.phone },
  ];
  return (
    <LegalPage title="Aviso legal">
      <LegalSection title="Titular del sitio web">
        <dl className="grid gap-3">
          {rows.map((row) => (
            <div key={row.label} className="grid gap-1 sm:grid-cols-[12rem_minmax(0,1fr)]">
              <dt className="font-semibold text-foreground">{row.label}</dt>
              <dd>{row.value || <Pending />}</dd>
            </div>
          ))}
        </dl>
      </LegalSection>
      <LegalSection title="Objeto">
        <p>
          Este sitio web ofrece información sobre los servicios de instalaciones eléctricas de{" "}
          {site.name}.
        </p>
      </LegalSection>
      <LegalSection title="Texto legal completo">
        <p>
          <Pending label="Pendiente de redacción" /> El texto definitivo del aviso legal se
          incorporará antes de la publicación oficial del sitio.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
