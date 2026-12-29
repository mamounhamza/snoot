import type { MetadataRoute } from "next";
import { app } from "@/config/app";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: app.name,
    short_name: app.name,
    description: app.description,
    start_url: "/collection",
    display: "standalone",
    background_color: "#1c110f",
    theme_color: "#1c110f",
    icons: [
      { src: "/icons/192", sizes: "192x192", type: "image/png" },
      { src: "/icons/512", sizes: "512x512", type: "image/png" },
      { src: "/icons/512", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
