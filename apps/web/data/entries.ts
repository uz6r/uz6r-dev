import type { Entry } from "@/types/entry";

export const entries: Entry[] = [
    {
        id: "tracepace",
        type: "project",
        slug: "tracepace",
        title: "TracePace",
        description:
            "Race data visualizer that turns runs, rides, hikes and swims into minimalist, gallery-quality posters, from a .fit or .gpx file or straight from COROS. It also has a training pace calculator that adjusts for today's heat.",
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
