import { createFileRoute, Link } from "@tanstack/react-router";

import { ContactCta } from "@/components/site/ContactCta";
import { ProjectCard } from "@/components/site/ProjectCard";
import { PageHeader } from "@/components/site/Section";
import { projectCategories, projects, projectsContent } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/proyectos")({
  validateSearch: (search): { categoria?: string } => {
    const value = search["categoria"];
    return typeof value === "string" && value ? { categoria: value } : {};
  },
  head: () => ({
    meta: pageMeta(
      "Proyectos de instalaciones eléctricas",
      "Galería de trabajos de instalaciones eléctricas de baja tensión, clasificados por categoría y con su descripción técnica.",
    ),
  }),
  component: ProjectsPage,
});

const chip =
  "inline-flex min-h-11 items-center rounded-sm border px-4 text-sm font-semibold transition-colors";

function ProjectsPage() {
  const { categoria } = Route.useSearch();
  const active = projectCategories.some((item) => item.id === categoria) ? categoria : undefined;
  const list = active ? projects.filter((project) => project.category === active) : projects;

  return (
    <>
      <PageHeader eyebrow="Proyectos" title={projectsContent.title} intro={projectsContent.intro} />
      <section className="py-10 md:py-14">
        <div className="container-page">
          {projects.some((project) => project.demo) ? (
            <p className="mb-10 max-w-3xl border-l-2 border-highlight pl-4 text-sm text-muted-foreground">
              {projectsContent.demoNotice}
            </p>
          ) : null}

          <nav aria-label="Categorías de proyectos">
            <ul className="flex flex-wrap gap-2">
              <li>
                <Link
                  to="/proyectos"
                  search={{}}
                  aria-current={active ? undefined : "true"}
                  className={cn(
                    chip,
                    active
                      ? "bg-background hover:bg-secondary"
                      : "border-primary bg-primary text-primary-foreground",
                  )}
                >
                  Todos
                </Link>
              </li>
              {projectCategories.map((category) => (
                <li key={category.id}>
                  <Link
                    to="/proyectos"
                    search={{ categoria: category.id }}
                    aria-current={active === category.id ? "true" : undefined}
                    className={cn(
                      chip,
                      active === category.id
                        ? "border-primary bg-primary text-primary-foreground"
                        : "bg-background hover:bg-secondary",
                    )}
                  >
                    {category.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <h2 className="sr-only">Galería</h2>
          {list.length > 0 ? (
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </ul>
          ) : (
            <p className="mt-10 text-muted-foreground">Todavía no hay proyectos en esta categoría.</p>
          )}
        </div>
      </section>
      <ContactCta />
    </>
  );
}
