import Image from "next/image";
import { about, site } from "@/data/site";
import { ButtonLink, Container } from "./ui";

export default function About() {
  return (
    <section id="a-propos" className="border-y border-line bg-surface py-20 md:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          {/* Remplacez public/images/profil.svg par votre photo (ex: profil.jpg) et mettez à jour src */}
          <div className="relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded-3xl border border-line ">
            <Image src="/images/hero.png" alt={`Portrait de ${site.name}`} fill sizes="(min-width: 1024px) 24rem, 90vw" className="object-cover" priority={false} />
          </div>
        </div>

        <div>
          <h2 className="font-display text-3xl font-bold leading-[1.1] tracking-tight text-balance md:text-5xl">{about.title}</h2>
          <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-muted">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

         {/*  <dl className="mt-9 grid max-w-2xl gap-x-8 gap-y-5 sm:grid-cols-2">
            {about.facts.map((f) => (
              <div key={f.label} className="border-t border-line pt-3">
                <dt className="text-sm font-medium text-muted">{f.label}</dt>
                <dd className="mt-1 font-semibold">{f.value}</dd>
              </div>
            ))}
          </dl> */}

          <ButtonLink href="/#contact" className="mt-10">
            Parlons de votre projet
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
