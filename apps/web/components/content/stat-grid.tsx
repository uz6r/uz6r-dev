import { cn } from "@repo/ui/utils";
import { Card, CardContent } from "@repo/ui/card";
import { T } from "@/components/language/translate";
import { Body } from "@/components/content/typography";

interface Stat {
    value: string;
    label: string;
}

interface StatGridProps {
    stats: Stat[];
    /** Columns from md up. Phones always show two. */
    columns?: 2 | 4;
}

export const StatGrid = ({ stats, columns = 4 }: StatGridProps) => {
    return (
        <div className={cn("grid grid-cols-2 gap-4", columns === 4 && "md:grid-cols-4")}>
            {stats.map(({ value, label }) => (
                <Card key={label} className="h-full py-4">
                    <CardContent className="space-y-1 px-4">
                        <p className="text-lg font-semibold tracking-tight">
                            <T>{value}</T>
                        </p>
                        <Body>{label}</Body>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
};
