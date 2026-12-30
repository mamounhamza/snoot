import type { MetadataRoute } from "next";
import { app } from "@/config/app";

/** Thin matchup pages aren't blocked here, because a crawler must open them to see "noindex". */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/collection", "/layers", "/rank/", "/settings", "/share", "/wear", "/taste", "/add", "/submit"] },
    sitemap: `${app.url}/sitemap.xml`,
  };
}
