import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Experience } from "@/components/sections/experience";
import { BlogSection } from "@/components/sections/blog-section";
import { Navbar } from "@/components/navbar";
import { heroData } from "@/data/hero";
import { entries } from "@/data/entries";
import { experience } from "@/data/experience";
import { pageMetadata, profileJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { site } from "@/data/site";
import { getMediumPosts } from "@/lib/medium-rss";

export const metadata = pageMetadata({ path: "/", description: site.description });

const HomePage = async () => {
    const latestPosts = await getMediumPosts(2);

    return (
        <>
            <JsonLd data={profileJsonLd("/")} />
            <Navbar />
            <main>
                <Hero title={heroData.title} bio={heroData.bio} />
                <Experience items={experience} />
                <Projects entries={entries} />
                <BlogSection
                    posts={latestPosts}
                    showAllLink={{ href: "/blog", label: "View all posts" }}
                />
            </main>
        </>
    );
};

export default HomePage;
