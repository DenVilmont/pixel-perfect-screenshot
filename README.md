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

## Vista previa en GitHub Pages

`bun run build:pages` genera una aplicación estática de demostración en `dist-pages/` usando las mismas rutas, componentes y datos. Utiliza navegación por hash para funcionar desde cualquier subdirectorio de GitHub Pages sin un servidor. La versión de Lovable mantiene su configuración original. La vista previa muestra un aviso y tiene noindex; no debe usarse como web comercial oficial. No publicar datos privados en el repositorio.

El workflow de GitHub Actions construye y comprueba la vista previa; la publicación sólo se realiza desde `main` y requiere habilitar Pages con origen GitHub Actions. No se envían solicitudes del formulario.
