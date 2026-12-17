import type { MetadataRoute } from "next";
import { getArticles } from "@/lib/articles";

const SITE_URL = "https://www.maxmediapr.cz";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const articles = getArticles();
  const articleEntries: MetadataRoute.Sitemap = articles.length
    ? [
        { url: `${SITE_URL}/z-praxe`, lastModified, changeFrequency: "weekly", priority: 0.6 },
        ...articles.map((a) => ({
          url: `${SITE_URL}/z-praxe/${a.slug}`,
          lastModified: new Date(a.date),
          changeFrequency: "yearly" as const,
          priority: 0.5,
        })),
      ]
    : [];

  return [
    { url: `${SITE_URL}/`, lastModified, changeFrequency: "monthly", priority: 1 },
    {
      url: `${SITE_URL}/ochrana-osobnich-udaju`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    { url: `${SITE_URL}/cookies`, lastModified, changeFrequency: "yearly", priority: 0.2 },
    ...articleEntries,
  ];
}
