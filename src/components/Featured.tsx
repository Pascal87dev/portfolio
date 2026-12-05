import Link from "next/link";
import { Check } from "lucide-react";
import { projects } from "@/data/site";
import ProjectVisual from "./ProjectVisual";
import { Container } from "./ui";

export default function Featured() {
  const p = projects.find((x) => x.type === "Refonte") ?? projects[0];
  return (
    <section className="py-20 md:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
        <div>
          <p className="font-semibold text-brand">Projet à la une</p>
          <h2 className="mt-2 font-display text-3xl font-bold leading-[1.1] tracking-tight text-balance md:text-5xl">{p.name} : {p.tagline.toLowerCase()}</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">{p.challenge}</p>
          <ul className="mt-6 space-y-3">
            {p.results.map((r) => (
              <li key={r} className="flex gap-3"><Check size={20} className="mt-0.5 shrink-0 text-brand" aria-hidden />{r}</li>
            ))}
          </ul>
          <Link href={`/realisations/${p.slug}`} className="mt-8 inline-block font-semibold text-brand underline underline-offset-4">Lire l'étude de cas complète</Link>
        </div>
        <ProjectVisual project={p} />
      </Container>
    </section>
  );
}
