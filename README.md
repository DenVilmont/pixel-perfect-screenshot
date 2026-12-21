# ED Instalaciones Eléctricas

Web corporativa de ED Instalaciones Eléctricas (Madrid). React, TypeScript y Vite (TanStack Start).

## Editar el contenido

Todo el contenido está en `src/data/` y se puede modificar desde GitHub sin tocar los componentes:

| Archivo | Contenido |
| --- | --- |
| `site.json` | Nombre, logotipo, teléfono, WhatsApp, correo, zona de actuación, datos legales, navegación y textos de Inicio y Sobre ED |
| `services.json` | Servicios. `order` cambia el orden y `visible: false` oculta una tarjeta |
| `projects.json` | Categorías y proyectos. `demo: true` añade la etiqueta "Imagen de demostración" |
| `qualifications.json` | Experiencia, titulaciones y habilitaciones. Un `value` vacío se muestra como pendiente |
| `schedule.json` | Horario de atención. `provisional: false` quita la nota de horario provisional |
| `announcements.json` | Avisos (vacaciones, festivos, cierres). Solo se muestran con `active: true` y entre `start` y `end`, en hora de Madrid. Fechas como `2027-08-09` o `2027-12-24T14:00` |

Las imágenes están en `public/images/` y se referencian por su ruta, por ejemplo `/images/services/cuadros.jpg`.
Para usar el logotipo oficial, súbelo a `public/images/` e indica su ruta en `site.json` › `logo.image`.

## Desarrollo

```
bun install
bun run dev
bun run test
```
