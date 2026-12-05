import Image from "next/image";
import { Star } from "lucide-react";
import { hero, site } from "@/data/site";
import { ButtonLink, Container } from "./ui";

export default function Hero() {
  return (
    <section className="border-b border-line">
      <Container className="grid gap-12 py-14 md:py-20 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-16">
        <div>
          <h1 className="font-display text-[2.5rem] font-extrabold leading-[1.04] tracking-tight text-balance sm:text-6xl">{hero.title}</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted md:text-xl">{hero.text}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/#simulateur">{hero.cta}</ButtonLink>
            <ButtonLink href={`tel:${site.phone.replace(/\s/g, "")}`} variant="ghost">{hero.call}</ButtonLink>
          </div>
          <div className="mt-8 flex items-center gap-3">
            <div className="flex text-sun" aria-hidden>
              {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
            </div>
            <p className="text-[15px]"><strong>{site.rating.score}</strong> <span className="text-muted">{site.rating.label}</span></p>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
          {/* Remplacez public/images/profil.svg par votre photo */}
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line bg-soft">
            <Image src="/images/hero.png" alt={`Portrait de ${site.name}`} fill priority sizes="(min-width: 1024px) 28rem, 90vw" className="object-cover" />
          </div>
          <div className="absolute -bottom-4 left-4 right-4 rounded-2xl border border-line bg-surface p-4 shadow-lg sm:left-auto sm:right-[-1rem] sm:max-w-[16rem]">
            <p className="font-display text-lg font-bold leading-tight">Devis sous 24 h</p>
            <p className="mt-1 text-sm text-muted">Prix fixé avant de commencer, sans engagement.</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
