import { DateText } from "@/components/language/date-text";
import { StatGrid } from "@/components/content/stat-grid";
import { Body, ItemTitle, Quote } from "@/components/content/typography";
import { athlete } from "@/data/athlete";

export const Season = () => {
    const { intro, stats, phases, closing } = athlete.season;

    return (
        <div className="space-y-6">
            <Body>{intro}</Body>
            <StatGrid stats={stats} />
            {/* The rule runs down the left on phones and along the top from md up. */}
            <ol className="ml-1 border-l md:mt-8 md:ml-0 md:grid md:grid-cols-4 md:border-t md:border-l-0">
                {phases.map(({ period, title, text }) => (
                    <li
                        key={title}
                        className="relative space-y-1 pb-8 pl-6 last:pb-0 md:pt-6 md:pr-5 md:pb-0 md:pl-0 md:last:pr-0"
                    >
                        <span
                            aria-hidden
                            className="bg-muted-foreground absolute top-2 -left-1 size-2 rounded-full md:-top-1 md:left-0"
                        />
                        <Body>
                            <DateText>{period}</DateText>
                        </Body>
                        <ItemTitle>{title}</ItemTitle>
                        <Body>{text}</Body>
                    </li>
                ))}
            </ol>
            <Quote>{closing}</Quote>
        </div>
    );
};
