import { DateText } from "@/components/language/date-text";
import { T } from "@/components/language/translate";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@repo/ui/accordion";
import { TagList } from "@/components/content/tag-list";
import { Separator } from "@repo/ui/separator";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import type { ExperienceItem } from "@/data/experience";

interface ExperienceProps {
    items: ExperienceItem[];
    title?: string;
}

export const Experience = ({ items, title = "Experience" }: ExperienceProps) => {
    return (
        <Section>
            <Container>
                <h2
                    className="animate-fade-in-up text-muted-foreground mb-8 text-sm font-medium uppercase tracking-wider opacity-0"
                    style={{ animationDelay: "100ms" }}
                >
                    <T>{title}</T>
                </h2>
                <Accordion className="w-full" defaultValue={items.slice(0, 1).map(({ id }) => id)}>
                    {items.map((item, i) => (
                        <AccordionItem
                            key={item.id}
                            value={item.id}
                            className="animate-fade-in-up opacity-0"
                            style={{ animationDelay: `${180 + i * 70}ms` }}
                        >
                            <AccordionTrigger className="py-4 hover:no-underline">
                                <div className="flex flex-col items-start gap-1 text-left">
                                    <span className="font-medium">
                                        <T>{item.role}</T>
                                    </span>
                                    <span className="text-muted-foreground text-sm">
                                        <span lang="en">{item.company}</span> ·{" "}
                                        <DateText>{item.period}</DateText>
                                    </span>
                                </div>
                            </AccordionTrigger>
                            <AccordionContent>
                                {item.summary ? (
                                    <p className="text-muted-foreground mb-3 text-sm leading-relaxed">
                                        <T>{item.summary}</T>
                                    </p>
                                ) : null}
                                {item.highlights?.length ? (
                                    <>
                                        {item.summary ? <Separator className="mb-3" /> : null}
                                        <ul className="text-muted-foreground list-disc space-y-1 pl-4 text-sm">
                                            {item.highlights.map((h, idx) => (
                                                <li key={idx}>
                                                    <T>{h}</T>
                                                </li>
                                            ))}
                                        </ul>
                                    </>
                                ) : null}
                                {item.skills?.length ? (
                                    <div className="mt-3">
                                        <TagList tags={item.skills} label="Skills" />
                                    </div>
                                ) : null}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </Container>
        </Section>
    );
};
