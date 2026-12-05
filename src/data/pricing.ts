/** Tarifs indicatifs du simulateur — À REMPLACER par vos vrais prix (en EUR). */
 export const pricing = {
  currency: "EUR",
  onePage: 229,
  fivePages: 457,
  extraPage: 53, // au-delà de 5 pages
  ecommerceExtra: 229, // supplément boutique en ligne
  appFrom: 1_372, // application sur mesure : à partir de
  languageRate: 0.25, // +25 % par langue supplémentaire
  hosting: 76,
  domain: 23,
  redesignDiscount: 0, // ex: 0.1 pour -10 % en cas de refonte
};

export type Answers = {
  mode: "creation" | "refonte";
  kind: "vitrine" | "ecommerce" | "app";
  pages: number;
  languages: string[];
  hosting: "oui" | "non" | "nsp";
  domain: "oui" | "non" | "nsp";
};

const round = (n: number) => Math.round(n);

export function estimate(a: Answers) {
  const p = pricing;
  const pages = Math.max(1, a.pages);
  let base =
    pages <= 1
      ? p.onePage
      : pages <= 5
        ? p.onePage + ((pages - 1) * (p.fivePages - p.onePage)) / 4
        : p.fivePages + (pages - 5) * p.extraPage;
  if (a.kind === "ecommerce") base += p.ecommerceExtra;
  if (a.kind === "app") base = Math.max(p.appFrom, base * 3);
  base *= 1 + a.languages.length * p.languageRate;
  if (a.mode === "refonte") base *= 1 - p.redesignDiscount;
  let extras = 0;
  if (a.hosting !== "oui") extras += p.hosting;
  if (a.domain !== "oui") extras += p.domain;
  return { total: round(base + extras), isFrom: a.kind === "app" };
}

export const fmt = (n: number) =>
  new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: pricing.currency,
    maximumFractionDigits: 0,
  }).format(n).replace(/\u202f|\u00a0/g, " ");

export const priceTable = [
  { name: "Site d'une page", price: fmt(pricing.onePage), note: "Idéal pour démarrer et présenter votre activité" },
  { name: "Site de 5 pages", price: fmt(pricing.fivePages), note: `${fmt(pricing.extraPage)} par page supplémentaire` },
  { name: "Boutique en ligne", price: `dès ${fmt(pricing.fivePages + pricing.ecommerceExtra)}`, note: "Selon le nombre de produits et les moyens de paiement" },
  { name: "Refonte d'un site existant", price: `dès ${fmt(pricing.onePage)}`, note: "Selon le nombre de pages du nouveau site" },
  { name: "Automatisation", price: "Sur devis", note: "Selon les outils à relier et le nombre de scénarios" },
  { name: "Maintenance mensuelle", price: `${fmt(15)} à ${fmt(61)} / mois`, note: "Selon le temps de modification inclus chaque mois" },
];

export const included = [
  "Deux propositions de design à valider",
  "Textes rédigés pour vos clients et pour Google",
  "Site rapide et adapté au téléphone",
  "Formation pour modifier votre site seul",
  "Hébergement et nom de domaine pendant 12 mois (si pris en charge)",
];
 