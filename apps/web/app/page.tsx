import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Experience } from "@/components/sections/experience";
import { AthleteTeaser } from "@/components/sections/athlete-teaser";
import { BlogSection } from "@/components/sections/blog-section";
import { Navbar } from "@/components/navbar";
import { heroData } from "@/data/hero";
import { entries } from "@/data/entries";
import { experience } from "@/data/experience";
import { getMediumPosts } from "@/lib/medium-rss";

const HomePage = async () => {
    const latestPosts = await getMediumPosts(2);

    return (
        <>
            <Navbar />
            <main>
                <Hero title={heroData.title} bio={heroData.bio} />
                <Experience items={experience} />
                <Projects entries={entries} />
                <AthleteTeaser />
                <BlogSection
                    posts={latestPosts}
                    showAllLink={{ href: "/blog", label: "View all posts" }}
                />
            </main>
        </>
    );
};

export default HomePage;
