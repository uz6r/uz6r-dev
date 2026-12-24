export interface TextSpan {
    text: string;
    bold?: boolean;
    italic?: boolean;
    href?: string;
}

export type PostBlock =
    | { type: "paragraph" | "heading" | "quote" | "code"; content: TextSpan[] }
    | { type: "list"; ordered: boolean; items: TextSpan[][] }
    | { type: "image"; src: string; alt?: string; caption: TextSpan[] };

export interface Post {
    slug: string;
    mediumId: string;
    mediumUrl: string;
    title: string;
    subtitle: string | null;
    /** ISO date. */
    published: string;
    blocks: PostBlock[];
}
