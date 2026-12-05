import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { icons } from "@/components/Services";
import { ButtonLink, Container } from "@/components/ui";
import { faq, services } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) return {};
  return { title: s.title, description: s.text, alternates: { canonical: `/services/${s.slug}` } };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  const Icon = icons[s.icon];
  const others = services.filter((x) => x.slug !== s.slug);

  return (
    <article className="py-14 md:py-20">
      <Container>
        <nav aria-label="Fil d'Ariane" className="text-sm text-muted">
          <Link href="/" className="hover:text-ink">Accueil</Link> <span aria-hidden>/</span> <Link href="/#services" className="hover:text-ink">Services</Link> <span aria-hidden>/</span> <span className="text-ink">{s.title}</span>
        </nav>
        <header className="mt-8 max-w-3xl">
          <span className="grid size-14 place-items-center rounded-2xl bg-brand text-on-brand"><Icon size={28} aria-hidden /></span>
          <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-balance md:text-6xl">{s.title}</h1>
          <p className="mt-5 text-xl leading-relaxed text-muted">{s.intro}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/#simulateur">Demander un devis</ButtonLink>
            <ButtonLink href="/#tarifs" variant="ghost">Voir les tarifs</ButtonLink>
          </div>
        </header>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          <section className="rounded-3xl border border-line bg-surface p-8">
            <h2 className="font-display text-2xl font-bold">Ce que comprend le service</h2>
            <ul className="mt-5 space-y-3">{s.includes.map((i) => <li key={i} className="flex gap-3"><Check size={20} className="mt-0.5 shrink-0 text-brand" aria-hidden />{i}</li>)}</ul>
          </section>
          <section className="rounded-3xl border border-line bg-soft p-8">
            <h2 className="font-display text-2xl font-bold">Pour qui ?</h2>
            <ul className="mt-5 space-y-3">{s.forWho.map((i) => <li key={i} className="flex gap-3"><Check size={20} className="mt-0.5 shrink-0 text-brand" aria-hidden />{i}</li>)}</ul>
          </section>
        </div>

        <section className="mt-16 max-w-3xl">
          <h2 className="font-display text-2xl font-bold">Questions fréquentes</h2>
          <div className="mt-4 divide-y divide-line border-y border-line">
            {faq.slice(0, 4).map((f) => (
              <details key={f.q} className="py-4">
                <summary className="flex cursor-pointer items-center justify-between gap-4 font-semibold">{f.q}<span className="faq-icon text-brand transition-transform" aria-hidden>+</span></summary>
                <p className="mt-2 leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="font-display text-2xl font-bold">Mes autres services</h2>
          <ul className="mt-4 flex flex-wrap gap-3">{others.map((o) => <li key={o.slug}><Link href={`/services/${o.slug}`} className="inline-block rounded-full border border-line bg-surface px-5 py-2.5 font-semibold hover:border-brand">{o.title}</Link></li>)}</ul>
        </section>
      </Container>
    </article>
  );
}
