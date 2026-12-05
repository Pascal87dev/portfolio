import { Check, X } from "lucide-react";
import { afterLaunch, compare, pitfalls, prepare, whyCode, zone } from "@/data/site";
import { Container, SectionHead } from "./ui";

export function AfterLaunch() {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <SectionHead title="Et après la mise en ligne ?" intro="Vous n'êtes jamais laissé seul face à votre site." />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {afterLaunch.map((i) => (
            <article key={i.title} className="rounded-3xl border border-line bg-surface p-7">
              <h3 className="font-display text-xl font-bold">{i.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{i.text}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function WhyCode() {
  return (
    <section className="border-y border-line bg-surface py-20 md:py-28">
      <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <h2 className="font-display text-3xl font-bold leading-[1.1] tracking-tight text-balance md:text-5xl">{whyCode.title}</h2>
        <div className="space-y-4 text-lg leading-relaxed text-muted">{whyCode.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
      </Container>
    </section>
  );
}

export function Compare() {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <SectionHead title="Développeur indépendant, agence ou plateforme : que choisir ?" intro="Les trois peuvent livrer un bon site. Ce tableau montre ce qui change réellement pour vous." />
        <div className="mt-12 overflow-x-auto rounded-3xl border border-line bg-surface">
          <table className="w-full min-w-[44rem] text-left">
            <caption className="sr-only">Comparatif des trois options</caption>
            <thead>
              <tr className="border-b border-line">
                <td className="px-6 py-4" />
                {compare.cols.map((c, i) => (
                  <th key={c} scope="col" className={`px-6 py-4 font-display text-lg font-bold ${i === 0 ? "bg-soft text-brand" : ""}`}>{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {compare.rows.map((r) => (
                <tr key={r.label} className="border-b border-line align-top last:border-0">
                  <th scope="row" className="px-6 py-4 font-semibold">{r.label}</th>
                  {r.values.map((v, i) => <td key={i} className={`px-6 py-4 text-muted ${i === 0 ? "bg-soft" : ""}`}>{v}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed"><strong>Mon avis :</strong> <span className="text-muted">{compare.verdict}</span></p>
      </Container>
    </section>
  );
}

export function Prepare() {
  return (
    <section className="border-y border-line bg-surface py-20 md:py-28">
      <Container>
        <SectionHead title="Que préparer avant de me contacter ?" intro="Cinq informations suffisent pour obtenir un devis juste dès le premier échange. Pas de panique s'il vous manque des éléments." />
        <ul className="mt-12 grid gap-4 md:grid-cols-5">
          {prepare.map((p) => (
            <li key={p.title} className="rounded-2xl border border-line bg-bg p-6">
              <Check className="text-brand" size={22} aria-hidden />
              <h3 className="mt-3 font-display text-lg font-bold leading-snug">{p.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function Pitfalls() {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <SectionHead title="Les pièges à éviter quand on choisit qui crée son site" intro="Je les ai tous vus. Voici comment les repérer avant de signer, avec moi ou avec quelqu'un d'autre." />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {pitfalls.map((p) => (
            <article key={p.title} className="rounded-3xl border border-line bg-surface p-7">
              <X className="text-red-600 dark:text-red-400" size={24} aria-hidden />
              <h3 className="mt-3 font-display text-xl font-bold leading-snug">{p.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{p.text}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Zone() {
  return (
    <section className="border-y border-line bg-surface py-20 md:py-28">
      <Container className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="font-display text-3xl font-bold leading-[1.1] tracking-tight text-balance md:text-5xl">{zone.title}</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">{zone.text}</p>
        </div>
        <ul className="flex flex-wrap content-start gap-3">
          {zone.places.map((p) => <li key={p} className="rounded-full border border-line bg-bg px-5 py-2.5 font-semibold">{p}</li>)}
        </ul>
      </Container>
    </section>
  );
}
