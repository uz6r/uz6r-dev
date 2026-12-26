import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { T } from "@/components/language/translate";
import { TranslatedImage } from "@/components/language/translated-image";
import { NewTabHint } from "@/components/content/new-tab-hint";
import { TagList } from "@/components/content/tag-list";
import { RowList } from "@/components/content/row-list";
import { StatGrid } from "@/components/content/stat-grid";
import { TitledSection } from "@/components/content/titled-section";
import { Body, Quote } from "@/components/content/typography";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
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
        <main>
            <Section className="border-b">
                <Container>
                    <Link
                        href="/projects"
                        className="text-muted-foreground hover:text-foreground mb-6 inline-flex items-center gap-1.5 text-sm transition-colors"
                    >
                        <ArrowLeft className="size-4" aria-hidden />
                        <T>Projects</T>
                    </Link>
                    <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
                        <T>{tracepace.title}</T>
                    </h1>
                    <p className="text-muted-foreground mt-2 text-lg">
                        <T>{tracepace.tagline}</T>
                    </p>
                    <div className="mt-4 max-w-xl space-y-4">
                        <Body>{tracepace.intro}</Body>
                        <Body>{tracepace.meta}</Body>
                    </div>
                    <div className="mt-4">
                        <TagList tags={tracepace.stack} label="Built with" />
                    </div>
                    <div className="mt-6 flex flex-wrap gap-3">
                        <a
                            href={tracepace.sampleUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-foreground text-background inline-flex items-center gap-1.5 rounded-md px-4 py-2 text-sm font-medium transition-opacity hover:opacity-85"
                        >
                            <T>Try a sample run</T>
                            <ArrowUpRight className="size-4" aria-hidden />
                            <NewTabHint />
                        </a>
                        <a
                            href={tracepace.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:bg-accent inline-flex items-center gap-1.5 rounded-md border px-4 py-2 text-sm font-medium transition-colors"
                        >
                            <T values={{ site: new URL(tracepace.url).hostname }}>
                                {"Visit {{site}}"}
                            </T>
                            <ArrowUpRight className="size-4" aria-hidden />
                            <NewTabHint />
                        </a>
                    </div>
                    <div className="mt-4 max-w-xl">
                        <Body>{tracepace.status}</Body>
                    </div>
                </Container>
            </Section>

            <TitledSection title="The posters">
                <div className="grid items-start gap-8 sm:grid-cols-2">
                    {tracepace.posters.map(({ src, alt, caption, height }) => (
                        <figure key={src} className="space-y-4">
                            <TranslatedImage
                                src={src}
                                alt={alt}
                                width={1200}
                                height={height}
                                sizes="(min-width: 768px) 344px, (min-width: 640px) 46vw, 90vw"
                                className="h-auto w-full rounded-lg border"
                            />
                            <figcaption>
                                <Body>{caption}</Body>
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </TitledSection>

            <TitledSection title="From file to poster">
                <RowList
                    rows={tracepace.steps.map(({ title, text }) => ({ title, detail: text }))}
                />
            </TitledSection>

            <TitledSection title="What it does now">
                <RowList
                    rows={tracepace.features.map(({ title, text }) => ({ title, detail: text }))}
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
    );
};

export default TracePacePage;
