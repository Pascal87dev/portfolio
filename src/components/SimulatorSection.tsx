import Simulator from "./Simulator";
import { Container, SectionHead } from "./ui";

export default function SimulatorSection() {
  return (
    <section id="simulateur" className="border-y border-line bg-surface py-20 md:py-28">
      <Container>
        <SectionHead title="Estimez le prix de votre site en 30 secondes" intro="Répondez à quelques questions simples. Vous obtenez un prix indicatif tout de suite, et le devis précis sous 24 h." />
        <div className="mt-10"><Simulator /></div>
      </Container>
    </section>
  );
}
