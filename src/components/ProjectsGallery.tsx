"use client";

import Link from "next/link";
import { useState } from "react";
import { projects, sectors } from "@/data/site";
import ProjectVisual from "./ProjectVisual";

export default function ProjectsGallery() {
  const [sector, setSector] = useState("Tous");
  const filters = ["Tous", ...sectors];
  const list = sector === "Tous" ? projects : projects.filter((p) => p.sector === sector);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrer par secteur">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={sector === f}
            onClick={() => setSector(f)}
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${sector === f ? "border-brand bg-brand text-on-brand" : "border-line bg-surface hover:border-brand"}`}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2">
        {list.map((p) => (
          <article key={p.slug}>
            <Link href={`/realisations/${p.slug}`} aria-label={`Voir le projet ${p.name}`} className="block"><ProjectVisual project={p} /></Link>
            <div className="mt-5">
              <p className="text-sm font-semibold text-brand">{p.type} · {p.sector}</p>
              <h3 className="mt-1 font-display text-2xl font-bold leading-tight">
                <Link href={`/realisations/${p.slug}`} className="underline-offset-4 hover:underline">{p.name}</Link>
              </h3>
              <p className="mt-2 leading-relaxed text-muted">{p.summary}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
