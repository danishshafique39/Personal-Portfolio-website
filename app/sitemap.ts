import type { MetadataRoute } from "next"
import { caseStudies } from "@/lib/case-studies"
import { servicesList } from "@/lib/services"
import { SITE_URL } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, lastModified: new Date("2026-12-16"), changeFrequency: "monthly", priority: 1, images: [`${SITE_URL}/muhammad-danish-shafique.jpg`] },
    { url: `${SITE_URL}/about`, lastModified: new Date("2026-12-16"), changeFrequency: "monthly", priority: 0.9, images: [`${SITE_URL}/muhammad-danish-shafique.jpg`] },
    ...servicesList.map(({ slug }) => ({ url: `${SITE_URL}/services/${slug}`, lastModified: new Date("2026-12-16"), changeFrequency: "monthly" as const, priority: 0.9 })),
    ...caseStudies.map(({ slug }) => ({ url: `${SITE_URL}/work/${slug}`, changeFrequency: "yearly" as const, priority: 0.8 })),
  ]
}
