import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { RowList } from "@/components/content/row-list";
import { TitledSection } from "@/components/content/titled-section";
import { Body, Quote } from "@/components/content/typography";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Navbar } from "@/components/navbar";
import { courtsite } from "@/data/courtsite";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
    path: "/projects/courtsite",
    title: "Owning products at Courtsite",
    description:
        "Four short stories from Uzair Zahari about owning products: finding a court, fair access, booking add-ons and court lights.",
});

const CourtsitePage = () => {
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
                            {courtsite.title}
                        </h1>
                        <p className="text-muted-foreground mt-2 text-lg">{courtsite.tagline}</p>
                        <div className="mt-4 max-w-xl">
                            <Body>{courtsite.intro}</Body>
                        </div>
                    </Container>
                </Section>

                {courtsite.products.map(({ title, paragraphs, lesson }) => (
                    <TitledSection key={title} title={title}>
                        <div className="space-y-4">
                            {paragraphs.map((text) => (
                                <Body key={text}>{text}</Body>
                            ))}
                            <Quote>{lesson}</Quote>
                        </div>
                    </TitledSection>
                ))}

                <TitledSection title="How I own a product">
                    <RowList
                        rows={courtsite.ownership.map(({ title, text }) => ({
                            title,
                            detail: text,
                        }))}
                    />
                </TitledSection>
            </main>
        </>
    );
};

export default CourtsitePage;
