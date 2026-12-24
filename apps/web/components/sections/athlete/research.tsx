import { Card, CardContent, CardHeader, CardTitle } from "@repo/ui/card";
import { athlete } from "@/data/athlete";

const LABEL = "text-muted-foreground text-xs font-medium uppercase tracking-wider";

export const Research = () => {
    const { intro, references, closing } = athlete.research;

    return (
        <>
            <p className="text-muted-foreground text-sm leading-relaxed">{intro}</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {references.map(({ name, knownFor, took }) => (
                    <Card key={name} className="h-full">
                        <CardHeader>
                            <CardTitle className="text-base leading-snug">{name}</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4 text-sm leading-relaxed">
                            <div className="space-y-1">
                                <h3 className={LABEL}>Known for</h3>
                                <p className="text-muted-foreground">{knownFor}</p>
                            </div>
                            <div className="space-y-1">
                                <h3 className={LABEL}>What I took</h3>
                                <p>{took}</p>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
            <p className="mt-8 text-lg">{closing}</p>
        </>
    );
};
