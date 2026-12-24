import { Card, CardDescription, CardHeader, CardTitle } from "@repo/ui/card";
import { athlete } from "@/data/athlete";

export const Season = () => {
    const { intro, stats, phases, closing } = athlete.season;

    return (
        <>
            <p className="text-muted-foreground text-sm leading-relaxed">{intro}</p>
            <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
                {stats.map(({ value, label }) => (
                    <Card key={label} className="h-full py-4">
                        <CardHeader className="px-4">
                            <CardTitle className="text-xl tracking-tight">{value}</CardTitle>
                            <CardDescription>{label}</CardDescription>
                        </CardHeader>
                    </Card>
                ))}
            </div>
            {/* The rule runs down the left on phones and along the top from md up. */}
            <ol className="mt-10 border-l text-sm md:grid md:grid-cols-4 md:border-t md:border-l-0">
                {phases.map(({ period, title, text }) => (
                    <li
                        key={title}
                        className="relative pb-8 pl-6 last:pb-0 md:pt-6 md:pr-5 md:pb-0 md:pl-0 md:last:pr-0"
                    >
                        <span
                            aria-hidden
                            className="bg-muted-foreground absolute top-1.5 -left-1 size-2 rounded-full md:-top-1 md:left-0"
                        />
                        <div className="flex flex-col gap-1">
                            <span className="text-muted-foreground">{period}</span>
                            <h3 className="font-medium">{title}</h3>
                        </div>
                        <p className="text-muted-foreground mt-2 leading-relaxed">{text}</p>
                    </li>
                ))}
            </ol>
            <p className="mt-10 text-lg">{closing}</p>
        </>
    );
};
