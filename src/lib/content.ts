// Single entry point for the editable content in src/data/*.json.
// Components read content from here and never hard-code it.
import announcementsJson from "@/data/announcements.json";
import projectsJson from "@/data/projects.json";
import qualificationsJson from "@/data/qualifications.json";
import scheduleJson from "@/data/schedule.json";
import servicesJson from "@/data/services.json";
import siteJson from "@/data/site.json";
import type { Announcement } from "@/lib/announcements";

export type AppPath =
  | "/"
  | "/servicios"
  | "/proyectos"
  | "/sobre-ed"
  | "/contacto"
  | "/aviso-legal"
  | "/politica-privacidad";

export interface NavItem {
  label: string;
  to: AppPath;
}

export interface Service {
  id: string;
  order: number;
  visible: boolean;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  details?: string[];
}

export interface Project {
  id: string;
  visible: boolean;
  demo: boolean;
  category: string;
  title: string;
  description: string;
  technical: string[];
  image: string;
  imageAlt: string;
  gallery?: { image: string; imageAlt: string }[];
}

export interface Qualification {
  id: string;
  visible: boolean;
  title: string;
  description: string;
  value: string;
}

/** Public assets must work under a GitHub Pages project subdirectory. */
function publicAsset(path: string) {
  return path.startsWith("/") && !path.startsWith("//")
    ? `${import.meta.env.BASE_URL}${path.slice(1)}`
    : path;
}

export const site = {
  ...siteJson,
  logo: { ...siteJson.logo, image: publicAsset(siteJson.logo.image) },
  hero: {
    ...siteJson.hero,
    image: publicAsset(siteJson.hero.image),
    imageSmall: publicAsset(siteJson.hero.imageSmall),
  },
  about: { ...siteJson.about, image: publicAsset(siteJson.about.image) },
  navigation: siteJson.navigation as NavItem[],
  footerLinks: siteJson.footerLinks as NavItem[],
};

export const servicesContent = servicesJson;
export const services: Service[] = [...servicesJson.services]
  .filter((service) => service.visible)
  .sort((a, b) => a.order - b.order)
  .map((service) => ({ ...service, image: publicAsset(service.image) }));

export const projectsContent = projectsJson;
export const projects: Project[] = projectsJson.projects
  .filter((project) => project.visible)
  .map((project) => ({
    ...project,
    image: publicAsset(project.image),
    gallery: project.gallery.map((photo) => ({ ...photo, image: publicAsset(photo.image) })),
  }));
export const projectCategories = projectsJson.categories.filter((category) =>
  projects.some((project) => project.category === category.id),
);

export const qualificationsContent = qualificationsJson;
export const qualifications: Qualification[] = qualificationsJson.items.filter(
  (item) => item.visible,
);

export const schedule = scheduleJson;
export const announcements: Announcement[] = announcementsJson.announcements;

const digits = (value: string) => value.replace(/[^\d+]/g, "");

export const phoneHref = site.contact.phone ? `tel:${digits(site.contact.phone)}` : null;
export const phoneLabel = site.contact.phoneDisplay || site.contact.phone;
export const emailHref = site.contact.email ? `mailto:${site.contact.email}` : null;
export const whatsappHref = site.contact.whatsapp
  ? `https://wa.me/${site.contact.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(site.contact.whatsappMessage)}`
  : null;
