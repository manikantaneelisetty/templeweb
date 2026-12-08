import type { MetadataRoute } from "next";

const BASE_URL = "https://eyeingta.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/darshan",
    "/events",
    "/services",
    "/gallery",
    "/donate",
    "/contact",
    "/terms",
  ];

  const lastModified = new Date();

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified,
    changeFrequency: route === "" || route === "/events" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
