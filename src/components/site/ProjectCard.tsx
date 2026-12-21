import { projectCategories, projectsContent, type Project } from "@/lib/content";

export function ProjectCard({ project }: { project: Project }) {
  const category = projectCategories.find((item) => item.id === project.category);
  return (
    <li className="reveal flex flex-col overflow-hidden rounded-md border bg-card">
      <figure className="relative aspect-[4/3] bg-secondary">
        <img
          src={project.image}
          alt={project.imageAlt}
          width={1200}
          height={900}
          loading="lazy"
          decoding="async"
          className="size-full object-cover"
        />
        {project.demo ? (
          <figcaption className="absolute top-3 left-3 rounded-sm bg-highlight px-2.5 py-1 text-xs font-extrabold text-highlight-foreground">
            {projectsContent.demoLabel}
          </figcaption>
        ) : null}
      </figure>
      <div className="flex flex-1 flex-col p-5">
        {category ? (
          <p className="text-xs font-bold tracking-wider text-muted-foreground uppercase">
            {category.label}
          </p>
        ) : null}
        <h3 className="mt-2 text-lg leading-snug font-bold">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
        {project.technical.length > 0 ? (
          <ul className="mt-4 grid gap-1.5 border-t pt-4 text-sm">
            {project.technical.map((line) => (
              <li key={line} className="flex items-start gap-2">
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 bg-highlight" />
                {line}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </li>
  );
}
