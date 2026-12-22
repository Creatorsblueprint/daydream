import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getPublishedProjects } from "@/data/projects";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl;
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${baseUrl}/studio/`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${baseUrl}/technologies/`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${baseUrl}/labs/`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${baseUrl}/work/`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/about/`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/contact/`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
  ];

  const projectRoutes: MetadataRoute.Sitemap = getPublishedProjects().map(
    (project) => ({
      url: `${baseUrl}/work/${project.slug}/`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: project.featured ? 0.9 : 0.75,
    })
  );

  return [...staticRoutes, ...projectRoutes];
}
