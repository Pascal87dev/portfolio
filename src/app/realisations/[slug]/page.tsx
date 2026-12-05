import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ExternalLink } from "lucide-react";
import ProjectVisual from "@/components/ProjectVisual";
import { ButtonLink, Container } from "@/components/ui";
import { projects } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.name} : ${project.type}`,
    description: project.summary,
    alternates: { canonical: `/realisations/${project.slug}` },
    openGraph: { title: project.name, description: project.summary, url: `/realisations/${project.slug}` },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="py-14 md:py-20">
      <Container>
        <nav aria-label="Fil d'Ariane" className="text-sm text-muted">
          <Link href="/" className="hover:text-ink">Accueil</Link> <span aria-hidden>/</span>{" "}
          <Link href="/#realisations" className="hover:text-ink">Réalisations</Link> <span aria-hidden>/</span>{" "}
          <span className="text-ink">{project.name}</span>
        </nav>

        <header className="mt-8 max-w-3xl">
          <p className="font-semibold text-brand">{project.type} · {project.sector}{project.year && ` · ${project.year}`}</p>
          <h1 className="mt-2 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-balance md:text-6xl">{project.name}</h1>
          <p className="mt-5 text-xl leading-relaxed text-muted">{project.tagline}</p>
          {project.url && (
            <a href={project.url} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 font-semibold text-brand underline underline-offset-4">
              Visiter le site <ExternalLink size={16} aria-hidden />
            </a>
          )}
        </header>

        <div className="mt-10 max-w-4xl">
          <ProjectVisual project={project} priority />
        </div>

        <div className="mt-14 grid max-w-4xl gap-10 md:grid-cols-2">
          <section>
            <h2 className="font-display text-2xl font-bold">Le défi</h2>
            <p className="mt-3 leading-relaxed text-muted">{project.challenge}</p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-bold">La solution</h2>
            <p className="mt-3 leading-relaxed text-muted">{project.solution}</p>
          </section>
        </div>

        <section className="mt-12 max-w-4xl rounded-3xl border border-line bg-surface p-7 md:p-9">
          <h2 className="font-display text-2xl font-bold">Fonctionnalités principales</h2>
          <ul className="mt-5 space-y-3">
            {project.results.map((r) => (
              <li key={r} className="flex gap-3 text-lg">
                <Check className="mt-1 shrink-0 text-brand" size={20} aria-hidden />
                {r}
              </li>
            ))}
          </ul>
          {project.stack.length > 0 && <p className="mt-6 text-sm text-muted">Technologies : {project.stack.join(", ")}</p>}
        </section>

        <div className="mt-14 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/#contact">Je veux un résultat similaire</ButtonLink>
          <ButtonLink href={`/realisations/${next.slug}`} variant="ghost">
            Projet suivant : {next.name}
          </ButtonLink>
        </div>
      </Container>
    </article>
  );
}
