import type { Metadata } from "next";
import { site } from "@/data/site";
import type { Post } from "@/types/post";

interface PageMetadata {
    path: string;
    description: string;
    // Omit on the home page, which uses the site headline instead.
    title?: string;
}

// Next replaces a parent's openGraph rather than merging it, so each page sets the full object.
export const pageMetadata = ({ path, description, title }: PageMetadata): Metadata => {
    const fullTitle = title ? `${title} | ${site.name}` : `${site.name} | ${site.headline}`;

    return {
        title: { absolute: fullTitle },
        description,
        alternates: { canonical: path },
        openGraph: {
            type: "website",
            url: path,
            siteName: site.name,
            title: fullTitle,
            description,
            images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
        },
        twitter: {
            card: "summary_large_image",
            title: fullTitle,
            description,
            images: ["/opengraph-image"],
        },
    };
};

const person = {
    "@type": "Person",
    "@id": `${site.url}/#person`,
    name: site.name,
    alternateName: [site.fullName, "uz6r"],
    url: site.url,
    description: site.description,
    jobTitle: site.jobTitle,
    homeLocation: { "@type": "Country", name: site.country },
    sameAs: Object.values(site.profiles),
};

const website = {
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    alternateName: site.fullName,
    url: site.url,
    publisher: { "@id": person["@id"] },
};

// Tells search engines that the page is a profile of the same person on every page that uses it.
export const profileJsonLd = (path: string) => ({
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "ProfilePage",
            "@id": `${new URL(path, site.url).href}#profile`,
            url: new URL(path, site.url).href,
            isPartOf: { "@id": website["@id"] },
            mainEntity: person,
        },
        website,
    ],
});

export const postJsonLd = (post: Post, description: string) => {
    const url = new URL(`/blog/${post.slug}`, site.url).href;

    return {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "@id": url,
        url,
        mainEntityOfPage: url,
        headline: post.title,
        description,
        datePublished: post.published,
        author: { "@type": "Person", "@id": person["@id"], name: site.name, url: site.url },
        sameAs: post.mediumUrl,
    };
};
