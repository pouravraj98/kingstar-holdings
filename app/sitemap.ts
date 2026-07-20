import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { serviceSlugs } from "@/content/services";
import { getLegalSlugs } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/services", "/about", "/partners", "/contact"];

  const routes = [
    ...staticRoutes,
    ...serviceSlugs.map((s) => `/services/${s}`),
    ...getLegalSlugs().map((s) => `/legal/${s}`),
  ];

  return routes.map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: "weekly",
    priority: path === "" ? 1 : path.startsWith("/legal/") ? 0.3 : 0.7,
  }));
}
