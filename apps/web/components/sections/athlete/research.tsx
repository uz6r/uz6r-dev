import { Card, CardContent } from "@repo/ui/card";
import { Body, ItemTitle, Label, Quote } from "@/components/sections/athlete/typography";
import { athlete } from "@/data/athlete";

export const Research = () => {
    const { intro, references, closing } = athlete.research;

    return (
        <div className="space-y-6">
            <Body>{intro}</Body>
            <div className="grid gap-4 sm:grid-cols-2">
                {references.map(({ name, knownFor, took }) => (
                    <Card key={name} className="h-full">
                        <CardContent className="space-y-4">
                            <ItemTitle>{name}</ItemTitle>
                            <div className="space-y-1">
                                <Label>Known for</Label>
                                <Body>{knownFor}</Body>
                            </div>
                            <div className="space-y-1">
                                <Label>What I took</Label>
                                <Body>{took}</Body>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
            <Quote>{closing}</Quote>
        </div>
    );
};
