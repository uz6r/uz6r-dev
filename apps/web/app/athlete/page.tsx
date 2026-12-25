import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@repo/ui/accordion";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { AthleteHero } from "@/components/sections/athlete/athlete-hero";
import { TitledSection } from "@/components/content/titled-section";
import { JoinedText } from "@/components/language/joined-text";
import { T } from "@/components/language/translate";
import { RowList } from "@/components/content/row-list";
import { Season } from "@/components/sections/athlete/season";
import { StatGrid } from "@/components/content/stat-grid";
import { Story } from "@/components/sections/athlete/story";
import { Timeline } from "@/components/sections/athlete/timeline";
import { Training } from "@/components/sections/athlete/training";
import { Body, Quote } from "@/components/content/typography";
import { pageMetadata, profileJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { athlete } from "@/data/athlete";

export const metadata = pageMetadata({
    path: "/athlete",
    title: "Hybrid Athlete",
    description:
        "Uzair Zahari (Al Uzair bin Ahmad Zahari), self-taught hybrid athlete in Malaysia: running personal bests, race timeline, strength numbers and training.",
});

const AthletePage = () => {
    const { philosophy } = athlete;

    return (
        <>
            <JsonLd data={profileJsonLd("/athlete")} />
            <main>
                <AthleteHero />

                <TitledSection title="At a glance">
                    <StatGrid
                        stats={athlete.stats.map(({ value, unit, label }) => ({
                            value: [value, unit].filter(Boolean).join(" "),
                            label,
                        }))}
                    />
                </TitledSection>

                <TitledSection title="Personal bests">
                    <RowList
                        rows={athlete.personalBests.map(({ distance, time, event, date }) => ({
                            title: distance,
                            detail: <JoinedText texts={[event]} date={date} />,
                            value: time,
                        }))}
                    />
                </TitledSection>

                <TitledSection title="Race and training timeline">
                    <Timeline />
                </TitledSection>

                <TitledSection title="My story">
                    <Story />
                </TitledSection>

                <TitledSection title={athlete.season.title}>
                    <Season />
                </TitledSection>

                <TitledSection title="Training">
                    <Training />
                </TitledSection>

                <TitledSection title="Training philosophy">
                    <div className="mb-6">
                        <Quote>{philosophy.quote}</Quote>
                    </div>
                    <Accordion className="w-full">
                        {philosophy.values.map(({ title, text }) => (
                            <AccordionItem key={title} value={title}>
                                <AccordionTrigger>
                                    <T>{title}</T>
                                </AccordionTrigger>
                                <AccordionContent>
                                    <Body>{text}</Body>
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </TitledSection>

                <TitledSection title="Community & content">
                    <RowList
                        rows={athlete.community.map(({ title, text }) => ({ title, detail: text }))}
                    />
                </TitledSection>

                <TitledSection title="Gear">
                    <Body>{athlete.gear}</Body>
                </TitledSection>

                <Section>
                    <Container>
                        <Quote>{athlete.closing}</Quote>
                    </Container>
                </Section>
            </main>
        </>
    );
};

export default AthletePage;
