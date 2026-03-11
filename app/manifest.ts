import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "BrainStorm — Collaborate Visually in Real Time",
    short_name: "BrainStorm",
    description:
      "A lightweight whiteboard for remote teams. Create a room, share the link, and sketch ideas together — no accounts required.",
    start_url: "/",
    display: "standalone",
    background_color: "#09090b",
    theme_color: "#14b8a6",
    orientation: "any",
    categories: ["productivity", "utilities"],
    icons: [
      {
        src: "/logo-icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/maskable-icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "maskable",
      },
    ],
  };
}
