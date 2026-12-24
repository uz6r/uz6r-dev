import postsJson from "@/content/posts.json";
import { fmtLocalDt } from "@/lib/date";
import { getMediumPosts } from "@/lib/medium-rss";
import type { Post } from "@/types/post";

const SNIPPET_LENGTH = 160;

// Articles hosted on this site. The full text lives in content/posts.json.
export const posts = postsJson as Post[];

export interface PostPreview {
    title: string;
    href: string;
    external: boolean;
    published: string;
    pubDate: string;
    snippet: string;
    imageUrl?: string;
}

export const getPost = (slug: string) => posts.find((post) => post.slug === slug);

export const postSummary = (post: Post): string => {
    const opening = post.blocks.find((block) => block.type === "paragraph");
    const text =
        post.subtitle ??
        (opening && "content" in opening
            ? opening.content.map((span) => span.text).join("")
            : post.title);
    return text.length <= SNIPPET_LENGTH ? text : `${text.slice(0, SNIPPET_LENGTH).trim()}…`;
};

export const postImage = (post: Post) =>
    post.blocks.flatMap((block) => (block.type === "image" ? [block.src] : []))[0];

const toPreview = (post: Post): PostPreview => ({
    title: post.title,
    href: `/blog/${post.slug}`,
    external: false,
    published: post.published,
    pubDate: fmtLocalDt(post.published),
    snippet: postSummary(post),
    imageUrl: postImage(post),
});

// Hosted articles, plus anything newer that is only on Medium so far.
export const getPostPreviews = async (limit?: number): Promise<PostPreview[]> => {
    const onMedium = await getMediumPosts();
    const mediumOnly = onMedium
        .filter(({ link }) => !posts.some(({ mediumId }) => link.includes(mediumId)))
        .map(({ link, ...post }) => ({ ...post, href: link, external: true }));

    return [...posts.map(toPreview), ...mediumOnly]
        .sort((a, b) => b.published.localeCompare(a.published))
        .slice(0, limit);
};
