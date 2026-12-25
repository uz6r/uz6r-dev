import { ChevronRightIcon } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@repo/ui/collapsible";
import { DateText } from "@/components/language/date-text";
import { T } from "@/components/language/translate";
import { RowList } from "@/components/content/row-list";
import { athlete } from "@/data/athlete";

const LATEST = 4;

export const Timeline = () => {
    const rows = athlete.timeline.map(({ date, text }) => ({
        title: text,
        detail: <DateText>{date}</DateText>,
    }));

    return (
        <Collapsible>
            <RowList rows={rows.slice(0, LATEST)} />
            <CollapsibleContent>
                <div className="mt-4 border-t pt-4">
                    <RowList rows={rows.slice(LATEST)} />
                </div>
            </CollapsibleContent>
            <CollapsibleTrigger className="-mb-1 mt-5 py-1 text-muted-foreground hover:text-foreground group inline-flex items-center gap-1.5 text-sm font-medium transition-colors">
                <T>Earlier races</T>
                <ChevronRightIcon
                    className="size-4 transition-transform group-data-[panel-open]:rotate-90"
                    aria-hidden
                />
            </CollapsibleTrigger>
        </Collapsible>
    );
};
