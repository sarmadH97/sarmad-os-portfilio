import type { MetadataRoute } from "next";
import { caseStudies } from "@/data/case-studies";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://sarmadhussain.dev";
  const routes = [
    "",
    "/projects",
    "/experience",
    "/work-with-founders",
    "/founder-engineering",
    "/recommendations",
    ...caseStudies.map(({ slug }) => `/projects/${slug}`),
  ];

  return routes.map((route) => ({ url: `${baseUrl}${route}` }));
}
