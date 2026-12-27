export interface Entry {
    id: string;
    type: string;
    title: string;
    slug?: string;
    description?: string;
    url?: string;
    /** The picture for light mode, then the one for dark mode. A single one is used for both. */
    image_urls?: string[];
    created?: string;
    updated?: string;
    published?: string;
    archived?: boolean;
    metadata?: ProjectMetadata;
}

export interface ProjectMetadata {
    tagline?: string;
    stack?: string[];
}
