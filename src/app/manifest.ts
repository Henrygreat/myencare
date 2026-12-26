import type { MetadataRoute } from "next";
import { SITE_META } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_META.title,
    short_name: SITE_META.name,
    description: SITE_META.description,
    start_url: "/",
    display: "standalone",
    background_color: "#F4F7F6",
    theme_color: "#237E78",
    lang: "en-GB",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      {
        src: "/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
