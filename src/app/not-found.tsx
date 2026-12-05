import { ButtonLink, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="py-32">
      <h1 className="font-display text-5xl font-extrabold tracking-tight">Cette page n'existe pas</h1>
      <p className="mt-4 max-w-xl text-lg text-muted">Le lien est peut-être incorrect ou la page a été déplacée. Retournez à l'accueil pour continuer.</p>
      <ButtonLink href="/" className="mt-8">Retour à l'accueil</ButtonLink>
    </Container>
  );
}
