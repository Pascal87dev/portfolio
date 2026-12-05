import { Plus } from "lucide-react";
import { faq } from "@/data/site";
import { Container, SectionHead } from "./ui";

export default function Faq() {
  return (
    <section id="faq" className="py-20 md:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHead title="Vos questions, mes réponses franches" intro="Votre question n'y est pas ? Écrivez-moi, je réponds rapidement." />
        <div className="divide-y divide-line border-y border-line">
          {faq.map((item) => (
            <details key={item.q} className="group py-5">
              <summary className="flex cursor-pointer items-center justify-between gap-6 font-display text-lg font-bold">
                {item.q}
                <Plus className="faq-icon shrink-0 text-brand transition-transform" size={22} aria-hidden />
              </summary>
              <p className="mt-3 max-w-2xl leading-relaxed text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
