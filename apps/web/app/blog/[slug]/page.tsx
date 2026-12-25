import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { DateText } from "@/components/language/date-text";
import { ArticleLoader } from "@/components/language/article-loader";
import { T } from "@/components/language/translate";
import { NewTabHint } from "@/components/content/new-tab-hint";
import { PostBody } from "@/components/content/post-body";
import { Body } from "@/components/content/typography";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { fmtLocalDt } from "@/lib/date";
import { getPost, posts, postSummary } from "@/lib/posts";
import { pageMetadata, postJsonLd } from "@/lib/seo";

interface PostPageProps {
    params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

export const generateMetadata = async ({ params }: PostPageProps): Promise<Metadata> => {
    const post = getPost((await params).slug);
    if (!post) return {};
    return pageMetadata({
        path: `/blog/${post.slug}`,
        title: post.title,
        description: postSummary(post),
    });
};

const PostPage = async ({ params }: PostPageProps) => {
    const post = getPost((await params).slug);
    if (!post) notFound();

    return (
        <>
            <JsonLd data={postJsonLd(post, postSummary(post))} />
            <main>
                <Section>
                    <Container>
                        <article>
                            <ArticleLoader slug={post.slug} />
                            <Link
                                href="/blog"
                                className="text-muted-foreground hover:text-foreground mb-6 inline-flex items-center gap-1.5 text-sm transition-colors"
                            >
                                <ArrowLeft className="size-4" aria-hidden />
                                <T>Blog</T>
                            </Link>
                            <h1 className="text-2xl font-semibold tracking-tight text-balance md:text-3xl">
                                <T>{post.title}</T>
                            </h1>
                            {post.subtitle && (
                                <p className="text-muted-foreground mt-2 text-lg">
                                    <T>{post.subtitle}</T>
                                </p>
                            )}
                            <div className="mt-4 mb-8">
                                <Body>
                                    <time dateTime={post.published}>
                                        <DateText>{fmtLocalDt(post.published)}</DateText>
                                    </time>
                                    {" · "}
                                    <a
                                        href={post.mediumUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="hover:text-foreground underline underline-offset-2 transition-colors"
                                    >
                                        <T>Also on Medium</T>
                                        <NewTabHint />
                                    </a>
                                </Body>
                            </div>
                            <PostBody blocks={post.blocks} />
                        </article>
                    </Container>
                </Section>
            </main>
        </>
    );
};

export default PostPage;
