import { useState } from "react";
import { ChevronLeft, ChevronRight, Images } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { projectCategories, projectsContent, type Project } from "@/lib/content";

export function ProjectCard({ project }: { project: Project }) {
  const category = projectCategories.find((item) => item.id === project.category);
  const photos = [{ image: project.image, imageAlt: project.imageAlt }, ...(project.gallery ?? [])];
  const [active, setActive] = useState(0);
  const current = photos[active] ?? photos[0];

  return (
    <li className="reveal flex flex-col overflow-hidden rounded-md border bg-card">
      <figure className="relative aspect-[4/3] bg-secondary">
        <Dialog onOpenChange={(open) => { if (open) setActive(0); }}>
          <DialogTrigger asChild>
            <button
              type="button"
              aria-label={`Ver fotografías de ${project.title}`}
              className="group relative block size-full cursor-zoom-in overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-highlight"
            >
              <img
                src={project.image}
                alt={project.imageAlt}
                width={1200}
                height={900}
                loading="lazy"
                decoding="async"
                className="size-full object-cover transition-transform group-hover:scale-[1.02] motion-reduce:transform-none"
              />
              <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-sm bg-black/80 px-2.5 py-1.5 text-sm font-semibold text-white">
                <Images aria-hidden="true" className="size-4" />
                {photos.length} {photos.length === 1 ? "foto" : "fotos"}
              </span>
            </button>
          </DialogTrigger>
          <DialogContent className="max-h-[92dvh] w-[96vw] max-w-4xl overflow-y-auto p-4 sm:p-6">
            <DialogTitle className="pr-7">{project.title}</DialogTitle>
            <DialogDescription aria-live="polite">{current.imageAlt}</DialogDescription>
            <div className="flex items-center justify-center rounded-sm bg-secondary">
              <img
                src={current.image}
                alt={current.imageAlt}
                className="max-h-[64dvh] w-full object-contain"
              />
            </div>
            {photos.length > 1 ? (
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  aria-label="Foto anterior"
                  onClick={() => setActive((index) => (index + photos.length - 1) % photos.length)}
                  className="grid size-11 shrink-0 place-items-center rounded-sm border hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <ChevronLeft aria-hidden="true" className="size-5" />
                </button>
                <span aria-live="polite" className="text-sm font-semibold tabular-nums">
                  {active + 1} / {photos.length}
                </span>
                <button
                  type="button"
                  aria-label="Siguiente foto"
                  onClick={() => setActive((index) => (index + 1) % photos.length)}
                  className="grid size-11 shrink-0 place-items-center rounded-sm border hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <ChevronRight aria-hidden="true" className="size-5" />
                </button>
              </div>
            ) : null}
          </DialogContent>
        </Dialog>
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
