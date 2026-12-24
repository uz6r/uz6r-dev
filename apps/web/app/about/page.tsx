import { LastUpdated } from "@/components/language/last-updated";
import { T } from "@/components/language/translate";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@repo/ui/card";
import { TagList } from "@/components/content/tag-list";
import { RowList } from "@/components/content/row-list";
import { TitledSection } from "@/components/content/titled-section";
import { Body } from "@/components/content/typography";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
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
            <main>
                <Section>
                    <Container>
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg">
                                    <h1>
                                        <T>About</T>
                                    </h1>
                                </CardTitle>
                                <CardDescription>{site.fullName}</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <p className="text-muted-foreground text-sm leading-relaxed">
                                    <T>{aboutData.intro}</T>
                                </p>
                                <p className="text-muted-foreground text-sm leading-relaxed">
                                    <T>{aboutData.role}</T>
                                </p>
                                <dl className="space-y-3">
                                    {aboutData.stack.map(({ group, items }) => (
                                        <div
                                            key={group}
                                            className="space-y-1.5 sm:flex sm:items-baseline sm:gap-4 sm:space-y-0"
                                        >
                                            <dt className="text-muted-foreground shrink-0 text-xs sm:w-20">
                                                <T>{group}</T>
                                            </dt>
                                            <dd>
                                                <TagList tags={items} />
                                            </dd>
                                        </div>
                                    ))}
                                </dl>
                                <div className="space-y-2 pt-2">
                                    <h2 className="inline text-muted-foreground text-xs font-medium uppercase tracking-wider">
                                        <T>Personal</T>
                                    </h2>
                                    <p className="text-muted-foreground text-sm leading-relaxed">
                                        <T>{aboutData.personal.athletics}</T>{" "}
                                        <T>{aboutData.personal.interests}</T>
                                    </p>
                                </div>
                                <p className="text-muted-foreground text-sm leading-relaxed">
                                    <T>{aboutData.philosophy}</T>
                                </p>
                                {/* Internal link encourages conversation while keeping navigation within the portfolio. */}
                                <p className="text-muted-foreground pt-2 text-sm leading-relaxed">
                                    <Link
                                        href="/contact"
                                        className="text-foreground underline decoration-muted-foreground/50 underline-offset-2 transition-colors hover:decoration-foreground"
                                    >
                                        <T>{"I'm always happy to talk."}</T>
                                    </Link>
                                </p>
                            </CardContent>
                        </Card>
                    </Container>
                </Section>
                <TitledSection title="Now">
                    <div className="space-y-6">
                        <RowList rows={aboutData.now.items} />
                        <Body>
                            <LastUpdated date={aboutData.now.updated} />
                        </Body>
                    </div>
                </TitledSection>
            </main>
        </>
    );
};

export default AboutPage;
