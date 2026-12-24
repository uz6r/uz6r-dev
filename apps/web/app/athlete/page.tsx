import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@repo/ui/card";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Navbar } from "@/components/navbar";
import { AthleteHero } from "@/components/sections/athlete/athlete-hero";
import { AthleteSection } from "@/components/sections/athlete/athlete-section";
import { Research } from "@/components/sections/athlete/research";
import { RowList } from "@/components/sections/athlete/row-list";
import { Season } from "@/components/sections/athlete/season";
import { Story } from "@/components/sections/athlete/story";
import { athlete } from "@/data/athlete";

export const metadata = {
    title: "Athlete",
    description: athlete.tagline,
};

const LABEL = "text-muted-foreground text-xs font-medium uppercase tracking-wider";
const BODY = "text-muted-foreground text-sm leading-relaxed";

const AthletePage = () => {
    const { strength, philosophy } = athlete;

    return (
        <>
            <Navbar />
            <main>
                <AthleteHero />

                <AthleteSection title="At a glance">
                    <div className="grid gap-4 sm:grid-cols-2">
                        {athlete.stats.map(({ value, unit, label }) => (
                            <Card key={label} className="h-full">
                                <CardHeader>
                                    <CardTitle className="text-2xl tracking-tight">
                                        {value} {unit}
                                    </CardTitle>
                                    <CardDescription>{label}</CardDescription>
                                </CardHeader>
                            </Card>
                        ))}
                    </div>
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
                            <p className={BODY}>{strength.intro}</p>
                            <div className="space-y-2">
                                <h3 className={LABEL}>Current block</h3>
                                <p className={BODY}>{strength.currentBlock}</p>
                            </div>
                            <div>
                                <h3 className={LABEL}>Best working sets, not 1-rep maxes</h3>
                                <RowList
                                    rows={strength.lifts.map(({ lift, best }) => ({
                                        title: lift,
                                        value: best,
                                    }))}
                                />
                            </div>
                            <div className="space-y-2">
                                <h3 className={LABEL}>Body</h3>
                                <p className={BODY}>{strength.body}</p>
                            </div>
                        </CardContent>
                    </Card>
                </AthleteSection>

                <AthleteSection title={athlete.training.title}>
                    <p className={BODY}>{athlete.training.intro}</p>
                    <div className="mt-2">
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
                    <blockquote className="mb-8 text-lg">“{philosophy.quote}”</blockquote>
                    <div className="grid gap-4 sm:grid-cols-2">
                        {philosophy.values.map(({ title, text }) => (
                            <Card key={title} className="h-full">
                                <CardHeader>
                                    <CardTitle className="text-base">{title}</CardTitle>
                                    <CardDescription className="leading-relaxed">
                                        {text}
                                    </CardDescription>
                                </CardHeader>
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
                    <p className={BODY}>{athlete.gear}</p>
                </AthleteSection>

                <Section>
                    <Container>
                        <blockquote className="text-lg">“{athlete.closing}”</blockquote>
                    </Container>
                </Section>
            </main>
        </>
    );
};

export default AthletePage;
