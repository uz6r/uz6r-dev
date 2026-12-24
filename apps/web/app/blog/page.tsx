import { Navbar } from "@/components/navbar";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { BlogSection } from "@/components/sections/blog-section";
import { pageMetadata } from "@/lib/seo";
import { getMediumPosts } from "@/lib/medium-rss";

export const metadata = pageMetadata({
    path: "/blog",
    title: "Blog",
    description: "Essays and notes by Uzair Zahari on software, sustainability, and the long game.",
});

const BlogPage = async () => {
    const posts = await getMediumPosts(20);

    return (
        <>
            <Navbar />
            <main>
                <Section className="border-b">
                    <Container>
                        <h1 className="text-2xl font-semibold tracking-tight">Blog</h1>
                        <p className="text-muted-foreground mt-2 max-w-xl text-sm leading-relaxed">
                            Essays and notes from Medium — on software, sustainability, and the long
                            game.
                        </p>
                    </Container>
                </Section>
                <BlogSection posts={posts} />
            </main>
        </>
    );
};

export default BlogPage;
