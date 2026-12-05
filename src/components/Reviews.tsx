import { Star } from "lucide-react";
import { reviews, site } from "@/data/site";
import { Container, SectionHead } from "./ui";

export default function Reviews() {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <SectionHead title="Pourquoi mes clients me recommandent" intro="Ils parlent de ma disponibilité, de mon écoute et de la formation qui leur permet de gérer leur site seuls." />
        <p className="mt-6 flex items-center gap-2 font-semibold">
          <Star size={20} className="text-sun" fill="currentColor" aria-hidden /> {site.rating.score}
          <span className="font-normal text-muted">{site.rating.label}</span>
        </p>
      </Container>
      <div className="scroll-row mt-10 flex snap-x gap-5 overflow-x-auto px-5 pb-4 md:px-[max(2rem,calc((100vw-72rem)/2+2rem))]" tabIndex={0} role="region" aria-label="Avis clients">
        {reviews.map((r, i) => (
          <figure key={i} className="flex w-[85%] shrink-0 snap-start flex-col justify-between rounded-3xl border border-line bg-surface p-7 sm:w-[26rem]">
            <div>
              <div className="flex text-sun" aria-label="5 étoiles sur 5">
                {Array.from({ length: 5 }).map((_, k) => <Star key={k} size={18} fill="currentColor" aria-hidden />)}
              </div>
              <blockquote className="mt-4 leading-relaxed">{r.text}</blockquote>
            </div>
            <figcaption className="mt-6 border-t border-line pt-4">
              <p className="font-semibold">{r.name}</p>
              <p className="text-sm text-muted">{r.role}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
