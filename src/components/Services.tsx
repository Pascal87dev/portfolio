import Link from "next/link";
import { Check, Code2, Globe, RefreshCw, ShieldCheck, Workflow } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { services } from "@/data/site";
import { Container, SectionHead } from "./ui";

export const icons: Record<string, LucideIcon> = { globe: Globe, refresh: RefreshCw, workflow: Workflow, code: Code2, shield: ShieldCheck };

export default function Services() {
  return (
    <section id="services" className="border-y border-line bg-surface py-20 md:py-28">
      <Container>
        <SectionHead title="Ce que je peux faire pour votre activité" intro="Un site qui vous fait trouver, une automatisation qui vous fait gagner du temps : un seul prestataire pour tout le parcours." />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => {
            const Icon = icons[s.icon];
            return (
              <article key={s.slug} className="flex flex-col rounded-3xl border border-line bg-bg p-7">
                <span className="grid size-12 place-items-center rounded-2xl bg-brand text-on-brand"><Icon size={24} aria-hidden /></span>
                <h3 className="mt-5 font-display text-2xl font-bold leading-tight">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{s.text}</p>
                <ul className="mt-5 space-y-2 border-t border-line pt-5 text-[15px] font-medium">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-2"><Check size={16} className="text-brand" aria-hidden />{p}</li>
                  ))}
                </ul>
                <Link href={`/services/${s.slug}`} className="mt-6 font-semibold text-brand underline underline-offset-4">Voir le détail de ce service</Link>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
