import Link from "next/link";
import { nav, services, site } from "@/data/site";
import { Container } from "./ui";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <p className="font-display text-xl font-bold">{site.brand}</p>
          <p className="mt-3 max-w-sm leading-relaxed text-muted">
            Sites web et automatisations sur mesure, conçus pour vous apporter des clients et du temps libre.
          </p>
        </div>
        <div>
          <p className="font-semibold">Services</p>
          <ul className="mt-3 space-y-2 text-muted">
            {services.map((s) => (
              <li key={s.slug}><Link href={`/services/${s.slug}`} className="hover:text-ink">{s.title}</Link></li>
            ))}
          </ul>
        </div>
        <nav aria-label="Pied de page">
          <p className="font-semibold">Navigation</p>
          <ul className="mt-3 space-y-2 text-muted">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-ink">{n.label}</Link>
              </li>
            ))}
            <li><Link href="/realisations" className="hover:text-ink">Toutes les réalisations</Link></li>
          </ul>
        </nav>
        <div>
          <p className="font-semibold">Suivez-moi</p>
          <ul className="mt-3 space-y-2 text-muted">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-ink">{s.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
      <div className="border-t border-line">
        <Container className="flex flex-col gap-2 py-6 text-sm text-muted sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name} · {site.brand}</p>
          <Link href="/mentions-legales" className="hover:text-ink">Mentions légales et confidentialité</Link>
        </Container>
      </div>
    </footer>
  );
}
