import Image from "next/image";
import type { Project } from "@/data/site";

/** Affiche la capture du projet si `image` est renseigné, sinon une maquette stylisée. */
export default function ProjectVisual({ project, priority = false }: { project: Project; priority?: boolean }) {
  return (
    <div
      className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-line"
      style={{ background: `linear-gradient(135deg, ${project.colors[0]}, ${project.colors[1]})` }}
    >
      {project.image ? (
        <Image
          src={project.image}
          alt={`Aperçu du site ${project.name}`}
          fill
          sizes="(min-width: 1024px) 40rem, 100vw"
          className="object-cover"
          priority={priority}
        />
      ) : (
        <div className="absolute inset-[10%] flex flex-col overflow-hidden rounded-xl bg-white/95 shadow-xl">
          <div className="flex items-center gap-1.5 border-b border-black/10 px-3 py-2" aria-hidden>
            <span className="size-2 rounded-full bg-black/20" />
            <span className="size-2 rounded-full bg-black/20" />
            <span className="size-2 rounded-full bg-black/20" />
          </div>
          <div className="flex flex-1 flex-col justify-center gap-2 p-5 text-slate-900">
            <p className="font-display text-xl font-extrabold leading-tight md:text-2xl">{project.name}</p>
            <p className="text-xs text-slate-600 md:text-sm">{project.tagline}</p>
            <span className="mt-2 h-7 w-24 rounded-full" style={{ background: project.colors[0] }} aria-hidden />
          </div>
        </div>
      )}
    </div>
  );
}
