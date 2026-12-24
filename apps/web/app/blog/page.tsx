import { T } from "@/components/language/translate";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { BlogSection } from "@/components/sections/blog-section";
import { pageMetadata } from "@/lib/seo";
import { getPostPreviews } from "@/lib/posts";

export const metadata = pageMetadata({
    path: "/blog",
    title: "Blog",
    description: "Essays and notes by Uzair Zahari on software, sustainability, and the long game.",
});

const BlogPage = async () => {
    const posts = await getPostPreviews();

    return (
        <main>
            <Section className="border-b">
                <Container>
                    <h1 className="text-2xl font-semibold tracking-tight">
                        <T>Blog</T>
                    </h1>
                    <p className="text-muted-foreground mt-2 max-w-xl text-sm leading-relaxed">
                        <T>Essays and notes on software, sustainability, and the long game.</T>
                    </p>
                </Container>
            </Section>
            <BlogSection posts={posts} />
        </main>
    );
};

export default BlogPage;
