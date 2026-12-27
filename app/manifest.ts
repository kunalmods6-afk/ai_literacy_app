import type { MetadataRoute } from "next";

// Lets students add Alzara to a phone or computer home screen, like an app.

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Alzara: learn how AI works",
    short_name: "Alzara",
    description: "Hands-on lessons that help middle schoolers understand AI.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#1769d6",
    icons: [
      { src: "/icon/192", sizes: "192x192", type: "image/png" },
      { src: "/icon/512", sizes: "512x512", type: "image/png" },
    ],
  };
}
