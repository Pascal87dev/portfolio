import { clients } from "@/data/site";
import { Container } from "./ui";

export default function ClientsStrip() {
  const list = [...clients, ...clients];
  return (
    <section aria-label="Ils m'ont fait confiance" className="border-b border-line bg-surface py-8">
      <Container>
        <p className="mb-5 text-sm font-semibold text-muted text-center">Ils m'ont confié leur projet</p>
        <div className="marquee overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
          <ul className="marquee-track flex gap-12 font-display text-xl font-bold text-muted">
            {list.map((c, i) => (
              <li key={i} aria-hidden={i >= clients.length} className="whitespace-nowrap">{c}</li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
