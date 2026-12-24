interface Row {
    title: string;
    detail?: string;
    value?: string;
}

// Static counterpart of the Experience accordion rows.
export const RowList = ({ rows }: { rows: Row[] }) => {
    return (
        <ul className="text-sm">
            {rows.map(({ title, detail, value }) => (
                <li
                    key={`${title}-${detail}`}
                    className="flex items-center justify-between gap-4 border-b py-4 last:border-b-0"
                >
                    <div className="flex flex-col gap-1">
                        <span className="font-medium">{title}</span>
                        {detail && <span className="text-muted-foreground">{detail}</span>}
                    </div>
                    {value && <span className="shrink-0 font-medium tabular-nums">{value}</span>}
                </li>
            ))}
        </ul>
    );
};
