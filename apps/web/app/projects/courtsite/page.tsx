import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { T } from "@/components/language/translate";
import { RowList } from "@/components/content/row-list";
import { TitledSection } from "@/components/content/titled-section";
import { Body, Label, Quote } from "@/components/content/typography";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { courtsite } from "@/data/courtsite";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
    path: "/projects/courtsite",
    title: "Owning products at Courtsite",
    description:
        "Seven short stories from Uzair Zahari about owning products at Courtsite, from finding a court to payments, reschedules and court lights.",
});

const CourtsitePage = () => {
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
                        <T>{courtsite.title}</T>
                    </h1>
                    <p className="text-muted-foreground mt-2 text-lg">
                        <T>{courtsite.tagline}</T>
                    </p>
                    <div className="mt-4 max-w-xl space-y-4">
                        {courtsite.intro.map((text) => (
                            <Body key={text}>{text}</Body>
                        ))}
                    </div>
                </Container>
            </Section>

            {courtsite.products.map(({ title, need, hard, thinking, lesson }) => (
                <TitledSection key={title} title={title}>
                    <div className="space-y-5">
                        {[
                            ["What players needed", need],
                            ["What made it hard", hard],
                            ["How I thought about it", thinking],
                        ].map(([label, text]) => (
                            <div key={label} className="space-y-1">
                                <Label as="h3">{label}</Label>
                                <Body>{text}</Body>
                            </div>
                        ))}
                        <Quote>{lesson}</Quote>
                    </div>
                </TitledSection>
            ))}

            <TitledSection title="How I own a product">
                <div className="space-y-6">
                    <RowList
                        rows={courtsite.ownership.map(({ title, text }) => ({
                            title,
                            detail: text,
                        }))}
                    />
                    <Quote>{courtsite.closing}</Quote>
                </div>
            </TitledSection>
        </main>
    );
};

export default CourtsitePage;
