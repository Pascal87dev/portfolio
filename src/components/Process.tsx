import { steps } from "@/data/site";
import { Container, SectionHead } from "./ui";

export default function Process() {
  return (
    <section className="border-y border-line bg-surface py-20 md:py-28">
      <Container>
        <SectionHead title="De votre premier message à la mise en ligne" intro="Cinq étapes, un seul interlocuteur. Vous savez toujours où on en est et ce qui vient ensuite." />
        <ol className="mt-12 grid gap-4 md:grid-cols-5">
          {steps.map((step, i) => (
            <li key={step.title} className="rounded-2xl border border-line bg-bg p-6">
              <span className="font-display text-4xl font-extrabold text-brand" aria-hidden>{i + 1}</span>
              <h3 className="mt-3 font-display text-lg font-bold leading-snug">{step.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
