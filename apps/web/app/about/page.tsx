import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@repo/ui/card";
import { Badge } from "@repo/ui/badge";
import { RowList } from "@/components/content/row-list";
import { TitledSection } from "@/components/content/titled-section";
import { Body } from "@/components/content/typography";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Navbar } from "@/components/navbar";
import { pageMetadata, profileJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { site } from "@/data/site";
import { aboutData } from "@/data/about";

export const metadata = pageMetadata({
    path: "/about",
    title: "About",
    description:
        "About Uzair Zahari, full name Al Uzair bin Ahmad Zahari: full stack engineer and marathoner based in Petaling Jaya, Malaysia.",
});

const AboutPage = () => {
    return (
        <>
            <JsonLd data={profileJsonLd("/about")} />
            <Navbar />
            <main>
                <Section>
                    <Container>
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg">
                                    <h1>About</h1>
                                </CardTitle>
                                <CardDescription>{site.fullName}</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <p className="text-muted-foreground text-sm leading-relaxed">
                                    {aboutData.intro}
                                </p>
                                <p className="text-muted-foreground text-sm leading-relaxed">
                                    {aboutData.role}
                                </p>
                                <dl className="space-y-3">
                                    {aboutData.stack.map(({ group, items }) => (
                                        <div
                                            key={group}
                                            className="space-y-1.5 sm:flex sm:items-baseline sm:gap-4 sm:space-y-0"
                                        >
                                            <dt className="text-muted-foreground shrink-0 text-xs sm:w-20">
                                                {group}
                                            </dt>
                                            <dd className="flex flex-wrap gap-1.5">
                                                {items.map((tech) => (
                                                    <Badge
                                                        key={tech}
                                                        variant="secondary"
                                                        className="text-xs font-normal"
                                                    >
                                                        {tech}
                                                    </Badge>
                                                ))}
                                            </dd>
                                        </div>
                                    ))}
                                </dl>
                                <div className="space-y-2 pt-2">
                                    <span className="text-muted-foreground text-xs font-medium uppercase tracking-wider">
                                        Personal
                                    </span>
                                    <p className="text-muted-foreground text-sm leading-relaxed">
                                        {aboutData.personal.athletics}{" "}
                                        {aboutData.personal.interests}
                                    </p>
                                </div>
                                <p className="text-muted-foreground text-sm leading-relaxed">
                                    {aboutData.philosophy}
                                </p>
                                {/* Internal link encourages conversation while keeping navigation within the portfolio. */}
                                <p className="text-muted-foreground pt-2 text-sm leading-relaxed">
                                    <Link
                                        href="/contact"
                                        className="text-foreground underline decoration-muted-foreground/50 underline-offset-2 transition-colors hover:decoration-foreground"
                                    >
                                        I&apos;m always happy to talk.
                                    </Link>
                                </p>
                            </CardContent>
                        </Card>
                    </Container>
                </Section>
                <TitledSection title="Now">
                    <div className="space-y-6">
                        <RowList rows={aboutData.now.items} />
                        <Body>Last updated {aboutData.now.updated}.</Body>
                    </div>
                </TitledSection>
            </main>
        </>
    );
};

export default AboutPage;
