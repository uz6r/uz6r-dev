import type { MetadataRoute } from "next";
import { site } from "@/data/site";

const PATHS = ["/", "/athlete", "/about", "/projects", "/blog", "/contact"];

const sitemap = (): MetadataRoute.Sitemap =>
    PATHS.map((path) => ({ url: new URL(path, site.url).href }));

export default sitemap;
