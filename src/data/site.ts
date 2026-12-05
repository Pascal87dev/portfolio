/**
 * ============================================================
 *  TOUT LE CONTENU DU SITE SE MODIFIE ICI
 *  Les mentions "À REMPLACER" signalent des exemples fictifs.
 * ============================================================
 */

export const site = {
  name: "Akoudo Pascal",
  brand: "Pascal",
  role: "Développeur web & automatisation",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://votre-domaine.com", // À REMPLACER
  location: "Cotonou, Bénin",
  email: "pascalakoudo14@gmail.com", // À REMPLACER
  phone: "+229 0141166097", // À REMPLACER
  whatsapp: "+2290141166097", // À REMPLACER (chiffres, avec indicatif)
  hours: "Du lundi au samedi, 8 h – 19 h (GMT+1)",
  rating: { score: "5/5", label: "d'après les avis de mes clients" }, // À REMPLACER par une vraie note
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/pascal-akoudo-dev/" },
    
  ], // À REMPLACER
};

export const nav = [
  { label: "À propos", href: "/#a-propos" },
  { label: "Réalisations", href: "/#realisations" },
  { label: "Contact", href: "/#contact" },
];

export const hero = {
  title: "Des sites web qui vous rapportent des clients, pas seulement des visites",
  text: "Je suis Pascal, développeur web et automatisation IA. Je crée des sites sur mesure pour les commerces, artisans et PME : livrés en quelques semaines, au prix annoncé avant de commencer.",
  cta: "Demander un devis",
  call: "Appeler maintenant",
};

// À REMPLACER : noms de vos clients (ou logos, voir ClientsStrip.tsx)
export const clients = ["Gophase1", "Trendez", "Ndeyecoiffure", "Vestedoudoune", "Luminut", "Pharmacie", "Espoir", "Atelier Kora"];

// À REMPLACER : exemples fictifs, mettez de vrais avis
export const reviews = [
  { name: "Gophase1", text: "Pascal a pris le temps de comprendre mon activité. Mon site est clair, rapide, et les réservations arrivent maintenant directement sur WhatsApp." },
  { name: "Trendez",  text: "Je perdais des heures à noter les commandes à la main. Tout est automatique aujourd'hui, et mes clientes sont prévenues à chaque étape." },
  { name: "Ndeyecoiffure",  text: "Délais tenus, prix identique au devis, et une vraie formation à la fin. Je modifie mon site sans l'appeler à chaque fois." },
  { name: "Vestedoudoune", text: "Réactif et honnête. Il m'a dit ce qui valait la peine et ce qui ne servait à rien. Je recommande sans hésiter." },
  { name: "Luminut", text: "Mon ancien site ne m'apportait rien. Depuis la refonte, je reçois des demandes de devis chaque semaine." },
  { name: "Pharmacie",  text: "Un travail soigné et une vraie écoute. Le site est simple à tenir à jour, même pour quelqu'un qui n'y connaît rien." },
];

export const about = {
  title: "Qui est derrière votre futur site, et pourquoi lui faire confiance ?",
  paragraphs: [
    "Je m'appelle Pascal AKOUDO, développeur web et automatisation IA. Mon métier : transformer un site qui existe en un site qui travaille pour vous.",
    "Avant d'écrire une ligne de code, je cherche à comprendre qui sont vos clients, ce qu'ils cherchent et ce qui les fait hésiter. C'est cette étape qui fait la différence entre un site joli et un site rentable.",
    "Je reste ensuite à vos côtés : formation, conseils, ajustements. Vous avez un interlocuteur, toujours le même, du premier message à la mise en ligne.",
  ], // À RÉÉCRIRE avec votre histoire
   /* facts: [
    { label: "Basé à", value: "Parakou, Bénin" },
    { label: "Clients", value: "Bénin, Afrique de l'Ouest, à distance" },
    { label: "Langues", value: "Français (anglais sur demande)" },
    { label: "Disponibilité", value: "Nouveaux projets acceptés" },
  ],  */
};

export type Service = {
  slug: string;
  icon: "globe" | "refresh" | "workflow" | "code" | "shield";
  title: string;
  text: string;
  points: string[];
  intro: string;
  includes: string[];
  forWho: string[];
};

export const services: Service[] = [
  {
    slug: "creation-site-web",
    icon: "globe",
    title: "Création de site web",
    text: "Site vitrine, page de vente ou boutique en ligne, conçu de zéro pour attirer et convaincre.",
    points: ["Design sur mesure", "Rapide sur téléphone", "Prêt pour Google"],
    intro: "Vous n'avez pas encore de site, ou celui que vous avez ne vous représente plus ? Je le conçois pour qu'un visiteur comprenne en quelques secondes ce que vous faites, pourquoi vous choisir et comment vous joindre.",
    includes: ["Étude de votre activité et de vos clients", "Deux propositions de maquette", "Rédaction des textes", "Développement sur mesure", "Optimisation mobile et vitesse", "Formation à la prise en main"],
    forWho: ["Commerces et restaurants", "Artisans et prestataires de services", "Indépendants et consultants", "Associations et écoles"],
  },
  {
    slug: "refonte-site-web",
    icon: "refresh",
    title: "Refonte de site",
    text: "Votre site est lent, daté ou ne rapporte rien ? Je le reconstruis sans perdre ce qui marche.",
    points: ["Audit de l'existant", "Nouveau design", "Pages importantes conservées"],
    intro: "Une refonte ne consiste pas à repeindre un vieux site. On analyse ce qui fonctionne, on garde ce qui rapporte, et on reconstruit le reste pour qu'il soit rapide, clair et agréable à utiliser.",
    includes: ["Audit : vitesse, contenu, visibilité", "Nouvelle structure des pages", "Nouveau design", "Reprise de vos contenus utiles", "Redirections des anciennes adresses", "Mise en ligne sans interruption"],
    forWho: ["Sites vieillissants", "Sites lents ou peu lisibles sur mobile", "Entreprises qui ont changé d'offre", "Sites qui ne génèrent aucune demande"],
  },
  {
    slug: "automatisation",
    icon: "workflow",
    title: "Automatisation métier",
    text: "Réponses WhatsApp, devis, relances, suivi de commandes : fini les tâches répétitives.",
    points: ["Gain de temps réel", "Moins d'oublis", "Vos outils actuels"],
    intro: "Si vous recopiez les mêmes informations d'un outil à l'autre, relancez les clients à la main ou perdez des demandes dans vos messages, une automatisation peut le faire à votre place, tous les jours, sans erreur.",
    includes: ["Repérage des tâches qui vous font perdre du temps", "Scénarios sur mesure", "Connexion à vos outils (WhatsApp, Google Sheets, email…)", "Tests avant mise en service", "Explication simple du fonctionnement", "Ajustements après lancement"],
    forWho: ["Boutiques qui reçoivent des commandes par message", "Prestataires qui envoient des devis", "Équipes qui suivent leurs clients sur des tableaux", "Toute entreprise qui répète les mêmes gestes chaque jour"],
  },
  {
    slug: "application-sur-mesure",
    icon: "code",
    title: "Application web sur mesure",
    text: "Espace client, réservation, gestion de stock : un outil qui colle à votre façon de travailler.",
    points: ["Cahier des charges clair", "Livraison par étapes", "Évolutive"],
    intro: "Quand aucun outil du marché ne correspond à votre activité, on construit le vôtre. Le projet avance par étapes courtes, vous testez à chaque fois, et on corrige avant d'aller plus loin.",
    includes: ["Atelier de cadrage du besoin", "Maquettes interactives", "Développement par étapes", "Comptes utilisateurs et sécurité", "Tableaux de bord", "Documentation et formation"],
    forWho: ["Entreprises qui gèrent clients, stocks ou livraisons", "Écoles et centres de formation", "Services qui prennent des rendez-vous", "Équipes qui travaillent encore sur papier ou sur tableur"],
  },
  {
    slug: "maintenance",
    icon: "shield",
    title: "Maintenance & support",
    text: "Mises à jour, sauvegardes, sécurité et petites modifications, pour que votre site reste en ligne.",
    points: ["Sauvegardes régulières", "Réponse rapide", "Sans engagement long"],
    intro: "Un site non entretenu finit par ralentir, tomber en panne ou devenir vulnérable. Avec une formule mensuelle, vous êtes tranquille : je surveille, je mets à jour et je corrige.",
    includes: ["Mises à jour techniques", "Sauvegardes automatiques", "Surveillance de la disponibilité", "Petites modifications de contenu", "Support par WhatsApp ou email", "Rapport simple chaque mois"],
    forWho: ["Entrepreneurs qui n'ont pas le temps", "Sites qui doivent rester disponibles", "Boutiques en ligne", "Clients dont j'ai livré le site"],
  },
];

export type Project = {
  slug: string;
  name: string;
  sector: string;
  type: "Création" | "Refonte" | "Automatisation" | "Application";
  tagline: string;
  summary: string;
  challenge: string;
  solution: string;
  results: string[];
  metric?: { value: string; label: string };
  stack: string[];
  year?: string;
  url?: string;
  image?: string; // ex: "/images/projets/mon-projet.jpg" (16/10)
  colors: [string, string];
};

export const sectors = ["Restauration et commerce", "Services et conseil", "Transport et logistique", "Artisans et bâtiment"];

// Réalisations
export const projects: Project[] = [
  {
    slug: "phase1-movement", name: "Phase1 Movement", sector: "Services et conseil", type: "Création",
    tagline: "Des solutions technologiques adaptées, sans frais inutiles.",
    summary: "Site vitrine présentant l'accompagnement gratuit de Phase1 Movement dans le choix de services technologiques.",
    challenge: "Comparer les offres en télécommunications, paiement et sécurité peut être complexe et coûteux.",
    solution: "Le site présente un accompagnement indépendant et invite les visiteurs à demander une analyse gratuite.",
    results: ["Présentation des services télécom, paiement et sécurité", "Accès à une analyse gratuite", "Explication de l'accompagnement indépendant"],
    stack: [], url: "https://gophase1.com", image: "/assets/phase1.png", colors: ["#101436", "#6D28D9"],
  },
  {
    slug: "trenderz", name: "Trenderz", sector: "Services et conseil", type: "Application",
    tagline: "La recommandation sociale, votre nouveau canal de réservation.",
    summary: "Plateforme qui aide les établissements à générer des réservations traçables grâce aux recommandations.",
    challenge: "Les établissements ont besoin de relier les recommandations de leurs clients à des réservations mesurables.",
    solution: "La plateforme permet de créer des pages de réservation et de partager des liens personnalisés.",
    results: ["Pages de réservation pour les établissements", "Liens personnalisés pour suivre les recommandations", "Modèle sans frais fixes, basé sur la performance"],
    stack: [], url: "https://trenderz.io", image: "/assets/trenderz.png", colors: ["#4BA6E5", "#F50065"],
  },
  {
    slug: "ndeye-coiffure", name: "Ndeye Coiffure", sector: "Restauration et commerce", type: "Création",
    tagline: "Le guichet unique de la coiffure afro.",
    summary: "Plateforme dédiée à la coiffure afro, avec formations, diagnostic capillaire, boutique et inspirations.",
    challenge: "Réunir dans un même espace des ressources pour apprendre, découvrir et acheter autour de la coiffure afro.",
    solution: "Le site centralise formations, diagnostic capillaire, inspirations, contenus et produits.",
    results: ["Formations de tressage", "Diagnostic capillaire", "Contenus et produits dédiés à la coiffure afro"],
    stack: [], url: "https://ndeyecoiffure.fr", image: "/assets/ndeyecoiffure.png", colors: ["#E879B8", "#75B6EA"],
  },
  {
    slug: "veste-doudoune", name: "Veste Doudoune", sector: "Restauration et commerce", type: "Création",
    tagline: "Une boutique en ligne dédiée aux doudounes.",
    summary: "Boutique e-commerce spécialisée dans les doudounes pour femme et homme.",
    challenge: "Présenter un catalogue de doudounes et aider les visiteurs à trouver les modèles qui leur conviennent.",
    solution: "La boutique organise les produits par catégories et met en avant les collections et les articles.",
    results: ["Collections femme et homme", "Recherche de produits", "Fiches produits avec prix"],
    stack: [], url: "https://vestedoudoune.com", image: "/assets/veste.png", colors: ["#6B4E35", "#B9D2E5"],
  },
  {
    slug: "luminuit", name: "Luminuit", sector: "Restauration et commerce", type: "Création",
    tagline: "Éclairez vos nuits avec nos lampes de chevet.",
    summary: "Boutique en ligne spécialisée dans les lampes de chevet et l'éclairage.",
    challenge: "Mettre en valeur une gamme variée de lampes de chevet et faciliter les achats en ligne.",
    solution: "La boutique organise le catalogue par catégories et met en avant les produits populaires.",
    results: ["Navigation par ambiance, caractéristiques, matière et couleur", "Sélection de meilleures ventes", "Informations sur la livraison et les retours"],
    stack: [], url: "https://luminuit.com", image: "/assets/luminuit.png", colors: ["#363636", "#F3B425"],
  },
];

export const steps = [
  { title: "Premier échange", text: "Appel ou message pour comprendre votre activité, vos clients et vos objectifs." },
  { title: "Devis clair", text: "Vous recevez sous 24 h un devis détaillé, avec le prix et le délai écrits à l'avance." },
  { title: "Deux maquettes", text: "Je vous propose deux directions de design. Vous choisissez, je corrige jusqu'à ce que ce soit juste." },
  { title: "Construction", text: "Développement, rédaction, optimisation. Vous suivez l'avancement et validez les étapes." },
  { title: "Lancement et formation", text: "Mise en ligne, puis une formation pour modifier le site seul. Je reste joignable après." },
];

export const afterLaunch = [
  { title: "Vous êtes formé", text: "Je vous montre comment changer un texte, une photo ou un prix. Pas besoin de m'appeler pour les petites choses." },
  { title: "Hébergement inclus la première année", text: "Votre site est en ligne pendant 12 mois sans frais supplémentaires. Ensuite, vous le gardez chez l'hébergeur ou vous me le confiez." },
  { title: "Maintenance si vous la souhaitez", text: "Vous pouvez tout gérer vous-même ou déléguer les mises à jour, sauvegardes et petites modifications à une formule mensuelle." },
]; // À ADAPTER

export const whyCode = {
  title: "Pourquoi un site codé sur mesure plutôt qu'un modèle tout fait ?",
  paragraphs: [
    "Les modèles à bas prix se ressemblent tous, se chargent lentement et traînent des dizaines d'extensions dont personne ne sait plus à quoi elles servent. Résultat : un site qui ressemble à celui du voisin et qui plante à la première mise à jour.",
    "Je construis avec Next.js, React et Tailwind CSS : des technologies modernes, rapides et solides, utilisées par de grandes entreprises. Chaque page est pensée pour votre activité, légère, bien référencée et simple à faire évoluer.",
    "Vous ne dépendez jamais de moi : le code, le domaine et l'hébergement sont à votre nom, et n'importe quel développeur pourra reprendre le projet.",
  ], // À ADAPTER à votre manière de travailler
};

export const compare = {
  cols: ["Développeur indépendant", "Agence web", "Plateforme de freelances"],
  rows: [
    { label: "Interlocuteur", values: ["Une seule personne, du devis à la mise en ligne", "Commercial, chef de projet, puis équipe technique", "Le freelance choisi, avec la plateforme entre vous"] },
    { label: "Ce que vous payez", values: ["Le travail uniquement", "Le travail, l'équipe et les locaux", "Le travail et la commission de la plateforme"] },
    { label: "Délai", values: ["Souvent quelques semaines", "Souvent plus long, selon le planning", "Variable selon le profil"] },
    { label: "Après la livraison", values: ["Suivi direct par la même personne", "Par ticket ou par contrat", "À renégocier à chaque mission"] },
    { label: "Le point de vigilance", values: ["Vérifier que le domaine est à votre nom", "Payer une équipe pour un projet simple", "Comparer uniquement des prix à la journée"] },
  ],
  verdict: "Pour un site vitrine, une boutique ou une automatisation, un développeur indépendant vous répond plus vite et coûte souvent moins cher. Pour un très gros projet qui mobilise plusieurs métiers pendant des mois, demandez aussi un devis à une agence.",
};

export const prepare = [
  { title: "L'objectif du site", text: "Recevoir des appels, des demandes de devis, des réservations ou vendre en ligne ?" },
  { title: "Les pages souhaitées", text: "Une simple liste de vos services suffit, je propose ensuite la structure." },
  { title: "Deux ou trois sites que vous aimez", text: "Même dans un autre métier, ils m'indiquent le style qui vous parle." },
  { title: "Vos textes et photos", text: "Envoyez ce que vous avez, même en vrac. Je rédige ce qui manque." },
  { title: "Votre budget", text: "Une fourchette suffit pour choisir le bon nombre de pages et de fonctionnalités." },
];

export const pitfalls = [
  { title: "Un nom de domaine au nom du prestataire", text: "Si vous voulez partir un jour, l'adresse de votre site ne vous appartient pas. Exigez qu'elle soit enregistrée à votre nom." },
  { title: "Un site livré sans formation", text: "Chaque modification devient une facture. Quelques heures de formation suffisent pour être autonome." },
  { title: "Une refonte sans redirections", text: "Les anciennes adresses mènent à des erreurs et Google oublie vos pages. Demandez la liste des redirections avant le lancement." },
  { title: "Un prix très bas sans les textes", text: "Certains devis oublient la rédaction et les images : le site est livré vide. Vérifiez ce qui est vraiment inclus." },
  { title: "Un site invisible sur téléphone", text: "La majorité de vos visiteurs viennent de leur mobile. Un site pensé seulement pour ordinateur vous fait perdre des clients." },
  { title: "Aucune mention légale ni politique de confidentialité", text: "Un site professionnel doit informer ses visiteurs. Je les prépare avec le site." },
];

export const zone = {
  title: "Où se trouvent mes clients ?",
  text: "Je suis au Bénin, mais je travaille avec des entreprises partout dans le monde. Un appel, un échange WhatsApp ou une visio suffisent pour lancer un projet : vous suivez chaque étape depuis votre bureau.",
  places: ["Paris", "Marseille", "Lyon", "Toulouse", "Nantes", "Bordeaux", "Lille", "Rennes", "Strasbourg", "Montpellier", "Nice",  ],
}; // À ADAPTER

export const faq = [
  { q: "Combien coûte un site web ?", a: "Le prix dépend du nombre de pages et des fonctionnalités. Le simulateur ci-dessus vous donne une estimation en 30 secondes, et le devis détaillé confirme le prix exact avant tout engagement." },
  { q: "En combien de temps mon site sera-t-il en ligne ?", a: "Comptez en général 1 à 3 semaines pour un site vitrine, selon la rapidité de vos validations. Le délai est écrit dans le devis." },
  { q: "Pourrai-je modifier mon site moi-même ?", a: "Oui. Une formation à la livraison vous apprend à changer textes, images et prix. Si vous préférez ne pas y toucher, je m'en charge." },
  { q: "C'est quoi, concrètement, une automatisation ?", a: "C'est une tâche répétitive qu'un outil fait à votre place : répondre à un premier message, envoyer un devis, relancer un client ou vous prévenir d'une nouvelle commande." },
  { q: "Le domaine et l'hébergement seront-ils à mon nom ?", a: "Toujours. Vous restez propriétaire de votre adresse, de votre site et de votre contenu." },
  { q: "Travaillez-vous à distance ?", a: "Oui. La plupart des échanges se font par téléphone, WhatsApp ou visio, avec un point régulier à chaque étape." },
  { q: "Vous occupez-vous aussi du référencement sur Google ?", a: "Chaque site est préparé pour Google dès sa conception : structure claire, pages rapides, textes travaillés. Le référencement demande ensuite un peu de temps pour porter ses fruits." },
  { q: "Comment lancer mon projet ?", a: "Envoyez votre demande par le formulaire, WhatsApp ou téléphone. On échange, vous recevez un devis, et le travail démarre dès votre accord et le premier règlement." },
]; // À ADAPTER
