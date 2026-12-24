import { Card, CardContent } from "@repo/ui/card";
import { Body } from "@/components/sections/athlete/typography";

interface Stat {
    value: string;
    label: string;
}

export const StatGrid = ({ stats }: { stats: Stat[] }) => {
    return (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {stats.map(({ value, label }) => (
                <Card key={label} className="h-full py-4">
                    <CardContent className="space-y-1 px-4">
                        <p className="text-lg font-semibold tracking-tight">{value}</p>
                        <Body>{label}</Body>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
};
