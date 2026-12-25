import type { ReactNode } from "react";
import { Body, ItemTitle } from "@/components/content/typography";

interface Row {
    title: string;
    detail?: ReactNode;
    value?: ReactNode;
}

// Static counterpart of the Experience accordion rows.
export const RowList = ({ rows }: { rows: Row[] }) => {
    return (
        <ul>
            {rows.map(({ title, detail, value }) => (
                <li
                    key={title}
                    className="flex items-center justify-between gap-4 border-b py-4 first:pt-0 last:border-b-0 last:pb-0"
                >
                    <div className="space-y-1">
                        <ItemTitle>{title}</ItemTitle>
                        {detail && <Body>{detail}</Body>}
                    </div>
                    {value && (
                        <span className="shrink-0 text-sm font-medium tabular-nums">{value}</span>
                    )}
                </li>
            ))}
        </ul>
    );
};
