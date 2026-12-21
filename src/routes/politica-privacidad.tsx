import { createFileRoute } from "@tanstack/react-router";

import { LegalPage, LegalSection } from "@/components/site/LegalPage";
import { Pending } from "@/components/site/Pending";
import { site } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/politica-privacidad")({
  head: () => ({
    meta: pageMeta(
      "Política de privacidad",
      `Información sobre el tratamiento de datos personales en el sitio web de ${site.name}.`,
    ),
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <LegalPage title="Política de privacidad">
      <LegalSection title="Responsable del tratamiento">
        <p>{site.legal.ownerName || <Pending />}</p>
      </LegalSection>
      <LegalSection title="Datos que recoge este sitio">
        <p>
          En su versión actual, este sitio web no envía ni almacena los datos introducidos en el
          formulario de presupuesto.
        </p>
        <p>No se utilizan cookies no esenciales ni herramientas de analítica.</p>
      </LegalSection>
      <LegalSection title="Texto legal completo">
        <p>
          <Pending label="Pendiente de redacción" /> La política de privacidad definitiva se
          incorporará antes de la publicación oficial del sitio y de la activación del formulario.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
