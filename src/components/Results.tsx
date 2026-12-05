import Link from "next/link";
import { projects } from "@/data/site";
import { Container, SectionHead } from "./ui";

export default function Results() {
  const list = projects.filter((p) => p.metric).slice(0, 4);
  return (
    <section className="border-y border-line bg-surface py-20 md:py-28">
      <Container>
        <SectionHead title="Ce que mes sites ont changé pour leurs propriétaires" intro="Un site se juge à ce qu'il apporte. Voici quatre projets et leur effet concret." />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {list.map((p) => (
            <article key={p.slug} className="flex gap-6 rounded-3xl border border-line bg-bg p-7">
              <div className="w-28 shrink-0">
                <p className="font-display text-4xl font-extrabold text-brand">{p.metric!.value}</p>
                <p className="mt-1 text-sm leading-snug text-muted">{p.metric!.label}</p>
              </div>
              <div>
                <h3 className="font-display text-xl font-bold">{p.name}</h3>
                <p className="mt-2 leading-relaxed text-muted">{p.results[0]}.</p>
                <Link href={`/realisations/${p.slug}`} className="mt-3 inline-block font-semibold text-brand underline underline-offset-4">Lire le projet</Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
