import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Badge } from "@repo/ui/badge";
import { RowList } from "@/components/content/row-list";
import { StatGrid } from "@/components/content/stat-grid";
import { TitledSection } from "@/components/content/titled-section";
import { Body, Quote } from "@/components/content/typography";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Navbar } from "@/components/navbar";
import { tracepace } from "@/data/tracepace";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
    path: "/projects/tracepace",
    title: "TracePace case study",
    description:
        "How Uzair Zahari built TracePace: turning .fit and .gpx run files into posters with Go, Next.js and SVG.",
});

const TracePacePage = () => {
    const { decision } = tracepace;

    return (
        <>
            <Navbar />
            <main>
                <Section className="border-b">
                    <Container>
                        <Link
                            href="/projects"
                            className="text-muted-foreground hover:text-foreground mb-6 inline-flex items-center gap-1.5 text-sm transition-colors"
                        >
                            <ArrowLeft className="size-4" aria-hidden />
                            Projects
                        </Link>
                        <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
                            {tracepace.title}
                        </h1>
                        <p className="text-muted-foreground mt-2 text-lg">{tracepace.tagline}</p>
                        <div className="mt-4 max-w-xl space-y-4">
                            <Body>{tracepace.intro}</Body>
                            <Body>{tracepace.meta}</Body>
                        </div>
                        <div className="mt-4 flex flex-wrap gap-1.5">
                            {tracepace.stack.map((tech) => (
                                <Badge
                                    key={tech}
                                    variant="secondary"
                                    className="text-xs font-normal"
                                >
                                    {tech}
                                </Badge>
                            ))}
                        </div>
                        <a
                            href={tracepace.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-foreground text-background mt-6 inline-flex items-center gap-1.5 rounded-md px-4 py-2 text-sm font-medium transition-opacity hover:opacity-85"
                        >
                            Visit {new URL(tracepace.url).hostname}
                            <ArrowUpRight className="size-4" aria-hidden />
                        </a>
                        <div className="mt-4 max-w-xl">
                            <Body>{tracepace.status}</Body>
                        </div>
                    </Container>
                </Section>

                <TitledSection title="The poster">
                    <figure className="mx-auto max-w-sm space-y-4">
                        <Image
                            src={tracepace.poster.src}
                            alt={tracepace.poster.alt}
                            width={1200}
                            height={1600}
                            sizes="(min-width: 432px) 384px, 90vw"
                            className="h-auto w-full rounded-lg border"
                        />
                        <figcaption>
                            <Body>{tracepace.poster.caption}</Body>
                        </figcaption>
                    </figure>
                </TitledSection>

                <TitledSection title="From file to poster">
                    <RowList
                        rows={tracepace.steps.map(({ title, text }) => ({ title, detail: text }))}
                    />
                </TitledSection>

                <TitledSection title={decision.title}>
                    <div className="space-y-6">
                        <div className="space-y-4">
                            {decision.paragraphs.map((text) => (
                                <Body key={text}>{text}</Body>
                            ))}
                        </div>
                        <StatGrid stats={decision.stats} columns={2} />
                        <Quote>{decision.takeaway}</Quote>
                    </div>
                </TitledSection>
            </main>
        </>
    );
};

export default TracePacePage;
