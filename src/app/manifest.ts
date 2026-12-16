import type { MetadataRoute } from "next";
import { STORE } from "@/lib/config";
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: STORE.name, short_name: STORE.shortName, description: STORE.description, lang: "pt-BR",
    start_url: "/", display: "standalone", background_color: "#ffffff", theme_color: "#0A5C3A",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" }],
  };
}
