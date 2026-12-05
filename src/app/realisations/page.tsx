import type { Metadata } from "next";
import ProjectsGallery from "@/components/ProjectsGallery";
import { Container } from "@/components/ui";

export const metadata: Metadata = { title: "Réalisations", description: "Tous les sites, applications et automatisations réalisés, classés par secteur.", alternates: { canonical: "/realisations" } };

export default function Realisations() {
  return (
    <Container className="py-14 md:py-20">
      <h1 className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-balance md:text-6xl">Toutes mes réalisations</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">Création, refonte, automatisation : filtrez par secteur pour trouver un projet proche du vôtre.</p>
      <div className="mt-10"><ProjectsGallery /></div>
    </Container>
  );
}
