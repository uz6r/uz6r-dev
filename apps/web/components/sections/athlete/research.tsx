import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@repo/ui/accordion";
import { T } from "@/components/language/translate";
import { Body, ItemTitle, Label, Quote } from "@/components/content/typography";
import { athlete } from "@/data/athlete";

export const Research = () => {
    const { title, intro, references, closing } = athlete.research;

    return (
        <div className="space-y-6">
            <ItemTitle>{title}</ItemTitle>
            <Body>{intro}</Body>
            <Accordion className="w-full">
                {references.map(({ name, knownFor, took }) => (
                    <AccordionItem key={name} value={name}>
                        <AccordionTrigger>
                            <T>{name}</T>
                        </AccordionTrigger>
                        <AccordionContent className="space-y-4">
                            <div className="space-y-1">
                                <Label>Known for</Label>
                                <Body>{knownFor}</Body>
                            </div>
                            <div className="space-y-1">
                                <Label>What I took</Label>
                                <Body>{took}</Body>
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
            <Quote>{closing}</Quote>
        </div>
    );
};
