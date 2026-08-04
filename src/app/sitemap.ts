import type { MetadataRoute } from "next";
import { site } from "@/content/site";

const routes = [
  { path: "", priority: 1, frequency: "weekly" as const },
  { path: "/o-hotel", priority: 0.8, frequency: "monthly" as const },
  { path: "/acomodacoes", priority: 0.9, frequency: "monthly" as const },
  { path: "/restaurante", priority: 0.7, frequency: "monthly" as const },
  { path: "/experiencias", priority: 0.8, frequency: "monthly" as const },
  { path: "/eventos", priority: 0.7, frequency: "monthly" as const },
  { path: "/galeria", priority: 0.6, frequency: "monthly" as const },
  { path: "/contato", priority: 0.6, frequency: "yearly" as const },
  { path: "/reservas", priority: 0.9, frequency: "monthly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return routes.map((route) => ({
    url: `${site.url}${route.path}`,
    lastModified: now,
    changeFrequency: route.frequency,
    priority: route.priority,
  }));
}
