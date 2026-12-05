import Link from "next/link";
import ProjectsGallery from "./ProjectsGallery";
import { Container, SectionHead } from "./ui";

export default function Projects() {
  return (
    <section id="realisations" className="py-20 md:py-28">
      <Container>
        <SectionHead title="Les sites et outils que j'ai réalisés, secteur par secteur" intro="Chaque projet répond à un problème précis. Ouvrez une fiche pour voir le défi, la solution et ce que ça a changé." />
        <div className="mt-10"><ProjectsGallery /></div>
        <p className="mt-12"><Link href="/realisations" className="font-semibold text-brand underline underline-offset-4">Voir toutes les réalisations</Link></p>
      </Container>
    </section>
  );
}
