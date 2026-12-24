import { T } from "@/components/language/translate";

/** Tells screen reader users that a link opens in a new tab. Put it last inside the link. */
export const NewTabHint = () => (
    <span className="sr-only">
        {" "}
        <T>(opens in a new tab)</T>
    </span>
);
