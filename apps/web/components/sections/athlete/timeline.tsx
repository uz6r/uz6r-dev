import { ChevronRightIcon } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@repo/ui/collapsible";
import { RowList } from "@/components/content/row-list";
import { athlete } from "@/data/athlete";

const LATEST = 4;

export const Timeline = () => {
    const rows = athlete.timeline.map(({ date, text }) => ({ title: text, detail: date }));

    return (
        <Collapsible>
            <RowList rows={rows.slice(0, LATEST)} />
            <CollapsibleContent keepMounted>
                <div className="mt-4 border-t pt-4">
                    <RowList rows={rows.slice(LATEST)} />
                </div>
            </CollapsibleContent>
            <CollapsibleTrigger className="text-muted-foreground hover:text-foreground group mt-6 inline-flex items-center gap-1.5 text-sm font-medium transition-colors">
                Earlier races
                <ChevronRightIcon
                    className="size-4 transition-transform group-data-[panel-open]:rotate-90"
                    aria-hidden
                />
            </CollapsibleTrigger>
        </Collapsible>
    );
};
