import { site } from "@/data/site";
import { ButtonLink, Container } from "./ui";

export default function CtaBand() {
  return (
    <section className="pb-20 md:pb-28">
      <Container>
        <div className="rounded-[2rem] bg-brand p-8 text-on-brand md:p-14">
          <h2 className="max-w-2xl font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-balance md:text-5xl">Un projet en tête ? Parlons-en cette semaine.</h2>
          <p className="mt-4 max-w-xl text-lg opacity-90">Votre devis arrive sous 24 h, et votre site peut être en ligne en quelques semaines.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/#simulateur" className="!bg-on-brand !text-brand hover:opacity-90">Demander un devis</ButtonLink>
            <ButtonLink href={`tel:${site.phone.replace(/\s/g, "")}`} variant="ghost" className="!border-on-brand/50 !bg-transparent !text-on-brand">Appeler {site.phone}</ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
