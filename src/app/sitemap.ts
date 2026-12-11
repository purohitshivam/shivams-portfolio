import type { MetadataRoute } from "next";
import { PROFESSIONAL_MILESTONES } from "@/content/professional";
import { PERSONAL_MILESTONES } from "@/content/personal";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://shivams-portfolio-delta.vercel.app";
  const lastModified = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${baseUrl}/overview`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/summit`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/resume`, lastModified, changeFrequency: "monthly", priority: 0.85 },
    { url: `${baseUrl}/contact`, lastModified, changeFrequency: "monthly", priority: 0.8 },
  ];

  const proRoutes: MetadataRoute.Sitemap = PROFESSIONAL_MILESTONES.map((m) => ({
    url: `${baseUrl}/journey/professional/${m.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const personalRoutes: MetadataRoute.Sitemap = PERSONAL_MILESTONES.map((m) => ({
    url: `${baseUrl}/journey/personal/${m.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [...staticRoutes, ...proRoutes, ...personalRoutes];
}
