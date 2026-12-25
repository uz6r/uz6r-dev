import { Badge } from "@repo/ui/badge";
import { NewTabHint } from "@/components/content/new-tab-hint";
import { T } from "@/components/language/translate";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { athlete } from "@/data/athlete";

export const AthleteHero = () => {
    return (
        <Section className="border-b">
            <Container>
                <div className="flex flex-col gap-2">
                    <p className="animate-fade-in-up text-muted-foreground text-sm opacity-0">
                        <T>{athlete.kicker}</T>
                    </p>
                    <h1
                        className="animate-fade-in-up text-2xl font-semibold tracking-tight opacity-0 md:text-3xl"
                        style={{ animationDelay: "100ms" }}
                    >
                        {athlete.name}
                    </h1>
                    <p
                        className="animate-fade-in-up text-muted-foreground text-lg opacity-0"
                        style={{ animationDelay: "200ms" }}
                    >
                        <T>{athlete.tagline}</T>
                    </p>
                    <div
                        className="animate-fade-in-up mt-2 flex flex-wrap gap-1.5 opacity-0"
                        style={{ animationDelay: "300ms" }}
                    >
                        <Badge variant="secondary" className="font-normal">
                            <T>{athlete.location}</T>
                        </Badge>
                        <Badge variant="secondary" className="font-normal">
                            <T>{athlete.clubs}</T>
                        </Badge>
                        {athlete.socials.map(({ platform, handle, href }) => (
                            <a
                                key={platform}
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex"
                            >
                                <Badge
                                    variant="outline"
                                    className="font-normal transition-colors hover:bg-accent"
                                >
                                    {platform} {handle}
                                </Badge>
                                <NewTabHint />
                            </a>
                        ))}
                    </div>
                </div>
            </Container>
        </Section>
    );
};
