import type { MetadataRoute } from "next";
import { home, settings } from "@/lib/content/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: settings.name,
    short_name: settings.shortName,
    description: home.seo.description,
    start_url: "/",
    display: "browser",
    background_color: "#F6F4EF",
    theme_color: "#252A2D",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/icon-512.png", sizes: "512x512", type: "image/png" },
      {
        src: "/brand/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
