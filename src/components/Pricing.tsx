 import { Check } from "lucide-react";
import { included, priceTable } from "@/data/pricing";
import { Container, SectionHead } from "./ui";

export default function Pricing() {
  return (
    <section id="tarifs" className="py-20 md:py-28">
      <Container>
        <SectionHead title="Des tarifs affichés, sans mauvaise surprise" intro="Je travaille au projet, pas à l'heure : le prix est écrit dans le devis avant que je commence. Voici mes tarifs de départ." />
        <div className="mt-12 overflow-x-auto rounded-3xl border border-line bg-surface">
          <table className="w-full min-w-[34rem] text-left">
            <caption className="sr-only">Tarifs indicatifs par prestation</caption>
            <thead>
              <tr className="border-b border-line text-sm text-muted">
                <th scope="col" className="px-6 py-4 font-semibold">Prestation</th>
                <th scope="col" className="px-6 py-4 font-semibold">Prix</th>
                <th scope="col" className="px-6 py-4 font-semibold">Ce qui fait varier le prix</th>
              </tr>
            </thead>
            <tbody>
              {priceTable.map((r) => (
                <tr key={r.name} className="border-b border-line last:border-0">
                  <th scope="row" className="px-6 py-4 font-semibold">{r.name}</th>
                  <td className="px-6 py-4 font-display text-lg font-bold text-brand">{r.price}</td>
                  <td className="px-6 py-4 text-muted">{r.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-8 rounded-3xl border border-line bg-soft p-7">
          <h3 className="font-display text-xl font-bold">Inclus dans chaque site</h3>
          <ul className="mt-4 grid gap-3 md:grid-cols-2">
            {included.map((i) => (
              <li key={i} className="flex gap-2.5"><Check size={18} className="mt-0.5 shrink-0 text-brand" aria-hidden />{i}</li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-muted">Paiement en deux temps : une partie à la signature, le solde à la livraison.</p>
        </div>
      </Container>
    </section>
  );
}
 