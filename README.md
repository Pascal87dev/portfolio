# Portfolio — Akoudo Pascal / NEXA Automation

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4

## Démarrer
```bash
npm install
cp .env.example .env.local   # puis remplissez les valeurs
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

## Personnaliser (3 endroits seulement)
1. `src/data/site.ts` : coordonnées, textes, services, projets, avis, FAQ, comparatif. Cherchez « À REMPLACER ».
   `src/data/pricing.ts` : vos tarifs en FCFA (ils alimentent le tableau et le simulateur de prix).
2. `public/images/profil.svg` : remplacez par votre photo, puis changez le `src` dans `Hero.tsx` et `About.tsx`.
3. `.env.local` : `NEXT_PUBLIC_SITE_URL`, et pour le formulaire `RESEND_API_KEY`, `CONTACT_TO_EMAIL`.

## Ajouter un projet
Ajoutez un objet dans `projects` (`src/data/site.ts`). La page `/realisations/votre-slug`, le sitemap et la carte d'accueil se créent seuls.
Pour une capture : placez l'image dans `public/images/projets/` et renseignez `image: "/images/projets/nom.jpg"`.

## Déploiement
Vercel (recommandé) : importez le dépôt, ajoutez les variables d'environnement, connectez votre domaine.
