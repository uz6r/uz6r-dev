import { T } from "@/components/language/translate";
import type { ReactNode } from "react";

// Shared type scale for the athlete and project pages. Use these rather than setting text sizes per section.

// Plain text can be translated. Anything else takes care of itself.
const translated = (children: ReactNode) =>
    typeof children === "string" ? <T>{children}</T> : children;

interface TextProps {
    children: ReactNode;
}

export const Body = ({ children }: TextProps) => (
    <p className="text-muted-foreground text-sm leading-relaxed">{translated(children)}</p>
);

export const ItemTitle = ({ children }: TextProps) => (
    <h3 className="text-sm leading-relaxed font-medium">{translated(children)}</h3>
);

interface LabelProps extends TextProps {
    /** Use a heading level where the label starts its own part of the page. */
    as?: "p" | "h3" | "h4";
}

export const Label = ({ children, as: Tag = "p" }: LabelProps) => (
    <Tag className="text-muted-foreground text-xs font-medium uppercase tracking-wider">
        {translated(children)}
    </Tag>
);

export const Quote = ({ children }: TextProps) => (
    <blockquote className="border-foreground/30 border-l-2 pl-4 text-sm leading-relaxed italic">
        {translated(children)}
    </blockquote>
);
