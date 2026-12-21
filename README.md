# ED Instalaciones Eléctricas

Web corporativa de ED Instalaciones Eléctricas (Madrid). React, TypeScript y Vite (TanStack Start).

## Editar el contenido

Todo el contenido está en `src/data/` y se puede modificar desde GitHub sin tocar los componentes:

| Archivo | Contenido |
| --- | --- |
| `site.json` | Nombre, logotipo, teléfono, WhatsApp, correo, zona de actuación, datos legales, configuración SEO, navegación y textos de Inicio y Sobre ED |
| `services.json` | Servicios. `order` cambia el orden y `visible: false` oculta una tarjeta |
| `projects.json` | Categorías y proyectos. `demo: true` añade la etiqueta "Imagen de demostración" |
| `qualifications.json` | Experiencia, titulaciones y habilitaciones. Un `value` vacío se muestra como pendiente |
| `schedule.json` | Horario de atención. `provisional: false` quita la nota de horario provisional |
| `announcements.json` | Avisos (vacaciones, festivos, cierres). Solo se muestran con `active: true` y entre `start` y `end`, en hora de Madrid. Fechas como `2027-08-09` o `2027-12-24T14:00` |

Las imágenes están en `public/images/` y se referencian por su ruta, por ejemplo `/images/services/cuadros.webp`.
Para usar el logotipo oficial, súbelo a `public/images/` e indica su ruta en `site.json` › `logo.image`.

## Desarrollo

```
bun install
bun run dev
bun run test
```

## Vista previa en GitHub Pages

`bun run build:pages` genera una aplicación estática de demostración en `dist-pages/` usando las mismas rutas, componentes y datos. Utiliza navegación por hash para funcionar desde cualquier subdirectorio de GitHub Pages sin un servidor. La versión de Lovable mantiene su configuración original. La vista previa muestra un aviso y tiene noindex; no debe usarse como web comercial oficial. No publicar datos privados en el repositorio.

El workflow de GitHub Actions construye y comprueba la vista previa; la publicación sólo se realiza desde `main` y requiere habilitar Pages con origen GitHub Actions. No se envían solicitudes del formulario.

## Preparación para publicar

- Las fotografías de la demostración se sirven en WebP; los originales JPEG siguen en el historial de Git. Si se cambia la portada, actualizar `hero.image` y `hero.imageSmall` (o dejar el segundo vacío).
- `site.json` › `seo.allowIndexing` permanece en `false`. La vista previa de Pages siempre lleva `noindex, nofollow`, aunque se cambie ese ajuste. No se debe bloquear el rastreador en robots.txt: debe poder leer noindex.
- Antes del lanzamiento: verificar habilitaciones, seguro, contactos y textos legales; usar dominio y rutas reales sin hash para SEO, establecer URL canónica y sitemap, y dar de alta el dominio en Search Console. No incluir datos personales no destinados a publicidad en GitHub. No activar indexación hasta que la web oficial esté aprobada.
- Los tests de navegador comprueban navegación, imágenes, formulario y accesibilidad automatizada en Chromium. No sustituyen la revisión manual con lectores de pantalla o dispositivos reales.
