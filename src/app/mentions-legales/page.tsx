import type { Metadata } from "next";
import { Container } from "@/components/ui";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Mentions légales et confidentialité", robots: { index: false } };

export default function Legal() {
  return (
    <Container className="max-w-3xl py-16 md:py-24">
      <h1 className="font-display text-4xl font-extrabold tracking-tight">Mentions légales et confidentialité</h1>
      <div className="mt-8 space-y-8 leading-relaxed text-muted [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-ink">
        {/* À COMPLÉTER : adaptez ces informations à votre statut juridique (entreprise, IFU, RCCM…) */}
        <section>
          <h2>Éditeur du site</h2>
          <p>{site.name}, exerçant sous le nom {site.brand}. Siège : {site.location}. Email : {site.email}. Téléphone : {site.phone}.</p>
        </section>
        <section>
          <h2>Hébergement</h2>
          <p>Nom de l'hébergeur et adresse : à compléter.</p>
        </section>
        <section>
          <h2>Données personnelles</h2>
          <p>Les informations saisies dans le formulaire de contact (nom, email, téléphone, message) servent uniquement à vous répondre. Elles ne sont ni vendues ni cédées. Vous pouvez demander leur suppression à tout moment par email.</p>
        </section>
        <section>
          <h2>Propriété intellectuelle</h2>
          <p>Les textes, visuels et réalisations présentés sur ce site sont la propriété de leurs auteurs. Toute reproduction sans accord est interdite.</p>
        </section>
      </div>
    </Container>
  );
}
