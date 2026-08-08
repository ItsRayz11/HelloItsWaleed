import { MetadataRoute } from "next";
import { SITE } from "@/data/site-config";
import { PROJECTS } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/resume"].map((path) => ({
    url: `${SITE.domain}${path}`,
    lastModified: new Date(),
  }));

  const projectRoutes = PROJECTS.map((p) => ({
    url: `${SITE.domain}/projects/${p.slug}`,
    lastModified: new Date(),
  }));

  return [...routes, ...projectRoutes];
}
