import { Card, CardContent } from "@repo/ui/card";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Navbar } from "@/components/navbar";
import { AthleteHero } from "@/components/sections/athlete/athlete-hero";
import { AthleteSection } from "@/components/sections/athlete/athlete-section";
import { Research } from "@/components/sections/athlete/research";
import { RowList } from "@/components/sections/athlete/row-list";
import { Season } from "@/components/sections/athlete/season";
import { StatGrid } from "@/components/sections/athlete/stat-grid";
import { Story } from "@/components/sections/athlete/story";
import { Body, ItemTitle, Label, Quote } from "@/components/sections/athlete/typography";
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
    const { strength, philosophy } = athlete;

    return (
        <>
            <JsonLd data={profileJsonLd("/athlete")} />
            <Navbar />
            <main>
                <AthleteHero />

                <AthleteSection title="At a glance">
                    <StatGrid
                        stats={athlete.stats.map(({ value, unit, label }) => ({
                            value: [value, unit].filter(Boolean).join(" "),
                            label,
                        }))}
                    />
                </AthleteSection>

                <AthleteSection title="Personal bests">
                    <RowList
                        rows={athlete.personalBests.map(({ distance, time, event, date }) => ({
                            title: distance,
                            detail: `${event} · ${date}`,
                            value: time,
                        }))}
                    />
                </AthleteSection>

                <AthleteSection title="Race and training timeline">
                    <RowList
                        rows={athlete.timeline.map(({ date, text }) => ({
                            title: text,
                            detail: date,
                        }))}
                    />
                </AthleteSection>

                <AthleteSection title="My story">
                    <Story />
                </AthleteSection>

                <AthleteSection title={athlete.season.title}>
                    <Season />
                </AthleteSection>

                <AthleteSection title="Strength: where it started">
                    <Card>
                        <CardContent className="space-y-6">
                            <Body>{strength.intro}</Body>
                            <div className="space-y-2">
                                <Label>Current block</Label>
                                <Body>{strength.currentBlock}</Body>
                            </div>
                            <div className="space-y-4">
                                <Label>Best working sets, not 1-rep maxes</Label>
                                <RowList
                                    rows={strength.lifts.map(({ lift, best }) => ({
                                        title: lift,
                                        value: best,
                                    }))}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Body</Label>
                                <Body>{strength.body}</Body>
                            </div>
                        </CardContent>
                    </Card>
                </AthleteSection>

                <AthleteSection title={athlete.training.title}>
                    <Body>{athlete.training.intro}</Body>
                    <div className="mt-6">
                        <RowList
                            rows={athlete.training.parts.map(({ title, text }) => ({
                                title,
                                detail: text,
                            }))}
                        />
                    </div>
                </AthleteSection>

                <AthleteSection title={athlete.research.title}>
                    <Research />
                </AthleteSection>

                <AthleteSection title="Training philosophy">
                    <div className="mb-6">
                        <Quote>{philosophy.quote}</Quote>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                        {philosophy.values.map(({ title, text }) => (
                            <Card key={title} className="h-full">
                                <CardContent className="space-y-1">
                                    <ItemTitle>{title}</ItemTitle>
                                    <Body>{text}</Body>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </AthleteSection>

                <AthleteSection title="Community & content">
                    <RowList
                        rows={athlete.community.map(({ title, text }) => ({ title, detail: text }))}
                    />
                </AthleteSection>

                <AthleteSection title="Gear">
                    <Body>{athlete.gear}</Body>
                </AthleteSection>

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
