import type { MetadataRoute } from "next";
import { projects, services, site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: site.url, lastModified: now, priority: 1 },
    ...projects.map((p) => ({ url: `${site.url}/realisations/${p.slug}`, lastModified: now, priority: 0.7 })),
    { url: `${site.url}/realisations`, lastModified: now, priority: 0.8 },
    ...services.map((s) => ({ url: `${site.url}/services/${s.slug}`, lastModified: now, priority: 0.8 })),
    { url: `${site.url}/mentions-legales`, lastModified: now, priority: 0.2 },
  ];
}
