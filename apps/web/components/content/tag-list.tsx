import { Badge } from "@repo/ui/badge";

/** A row of small tags. A real list, so screen readers announce each tag on its own. */
export const TagList = ({ tags, label }: { tags: string[]; label?: string }) => (
    // Safari drops list semantics from unstyled lists, hence the explicit role.
    <ul role="list" aria-label={label} className="flex flex-wrap gap-1.5">
        {tags.map((tag) => (
            <li key={tag} className="flex">
                <Badge variant="secondary" className="text-xs font-normal">
                    {tag}
                </Badge>
            </li>
        ))}
    </ul>
);
