import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { CaseStudyLink } from "@/components/sections/case-study-link";
import { Projects } from "@/components/sections/projects";
import { Navbar } from "@/components/navbar";
import { pageMetadata } from "@/lib/seo";
import { entries } from "@/data/entries";

export const metadata = pageMetadata({
    path: "/projects",
    title: "Projects",
    description:
        "Projects by Uzair Zahari: owning products at Courtsite, and TracePace, which turns .fit and .gpx run files into race posters.",
});

const ProjectsPage = () => {
    return (
        <>
            <Navbar />
            <main>
                <Section className="border-b">
                    <Container>
                        <h1 className="text-2xl font-semibold tracking-tight">Projects</h1>
                        <p className="text-muted-foreground mt-1 text-sm">
                            Selected work and side projects.
                        </p>
                    </Container>
                </Section>
                <CaseStudyLink />
                <Projects entries={entries} title="Side project" />
            </main>
        </>
    );
};

export default ProjectsPage;
