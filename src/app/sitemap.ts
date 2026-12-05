import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { projects } from "@/content/portfolio";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/services", "/portfolio", "/request-quote", "/contact", "/privacy-policy", "/terms", "/cookie-policy",
    ...services.map((s) => `/services/${s.slug}`), ...projects.map((p) => `/portfolio/${p.slug}`)].map((p) => ({ url: `${site.url}${p}` }));
}
