import type { Entry } from "@/types/entry";

export const entries: Entry[] = [
    {
        id: "tracepace",
        type: "project",
        slug: "tracepace",
        title: "TracePace",
        description:
            "High-performance race data visualizer that transforms fitness activity files (.fit and .gpx) into minimalist, gallery-quality race posters.",
        url: "https://tracepace.app",
        image_urls: [
            "/projects/tracepace-home-search-light.webp",
            "/projects/tracepace-home-search.webp",
        ],
        published: "2026",
        metadata: {
            tagline: "Momentum turned into modern art.",
            stack: ["Next.js", "TypeScript", "Go"],
        },
    },
];
