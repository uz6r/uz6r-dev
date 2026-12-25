import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@repo/ui/accordion";
import { T } from "@/components/language/translate";
import { Body } from "@/components/content/typography";
import { athlete } from "@/data/athlete";

export const Story = () => {
    return (
        <Accordion className="w-full" defaultValue={[athlete.story[0]?.title]}>
            {athlete.story.map(({ title, text }) => (
                <AccordionItem key={title} value={title}>
                    <AccordionTrigger className="py-4 hover:no-underline">
                        <T>{title}</T>
                    </AccordionTrigger>
                    <AccordionContent>
                        <Body>{text}</Body>
                    </AccordionContent>
                </AccordionItem>
            ))}
        </Accordion>
    );
};
