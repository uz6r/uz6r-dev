import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@repo/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@repo/ui/card";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { athlete } from "@/data/athlete";

const TEASER_DISTANCES = ["5K", "10K", "Marathon"];

export const AthleteTeaser = () => {
    const bests = athlete.personalBests.filter((pb) => TEASER_DISTANCES.includes(pb.distance));

    return (
        <Section>
            <Container>
                <h2
                    className="animate-fade-in-up text-muted-foreground mb-8 text-sm font-medium uppercase tracking-wider opacity-0"
                    style={{ animationDelay: "100ms" }}
                >
                    Athlete
                </h2>
                <Link
                    href="/athlete"
                    className="animate-fade-in-up block opacity-0"
                    style={{ animationDelay: "200ms" }}
                >
                    <Card className="border transition-colors hover:border-primary/30">
                        <CardHeader>
                            <CardTitle className="text-base leading-snug">
                                {athlete.tagline}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-wrap items-center justify-between gap-4">
                            <div className="flex flex-wrap gap-1.5">
                                {bests.map(({ distance, time }) => (
                                    <Badge
                                        key={distance}
                                        variant="secondary"
                                        className="text-xs font-normal"
                                    >
                                        {distance} {time}
                                    </Badge>
                                ))}
                            </div>
                            <span className="inline-flex items-center gap-1.5 text-sm font-medium">
                                View athlete page
                                <ArrowRight className="size-4" aria-hidden />
                            </span>
                        </CardContent>
                    </Card>
                </Link>
            </Container>
        </Section>
    );
};
