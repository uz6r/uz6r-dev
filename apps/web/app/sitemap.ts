import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { posts } from "@/lib/posts";

const PATHS = [
    "/",
    "/athlete",
    "/about",
    "/projects",
    "/projects/courtsite",
    "/projects/tracepace",
    "/resume",
    "/blog",
    "/contact",
];

const sitemap = (): MetadataRoute.Sitemap => [
    ...PATHS.map((path) => ({ url: new URL(path, site.url).href })),
    ...posts.map(({ slug, published }) => ({
        url: new URL(`/blog/${slug}`, site.url).href,
        lastModified: published,
    })),
];

export default sitemap;
