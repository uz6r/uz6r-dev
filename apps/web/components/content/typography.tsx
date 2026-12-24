import type { ReactNode } from "react";

// Shared type scale for the athlete and project pages. Use these rather than setting text sizes per section.

interface TextProps {
    children: ReactNode;
}

export const Body = ({ children }: TextProps) => (
    <p className="text-muted-foreground text-sm leading-relaxed">{children}</p>
);

export const ItemTitle = ({ children }: TextProps) => (
    <h3 className="text-sm leading-relaxed font-medium">{children}</h3>
);

interface LabelProps extends TextProps {
    /** Use a heading level where the label starts its own part of the page. */
    as?: "p" | "h3" | "h4";
}

export const Label = ({ children, as: Tag = "p" }: LabelProps) => (
    <Tag className="text-muted-foreground text-xs font-medium uppercase tracking-wider">
        {children}
    </Tag>
);

export const Quote = ({ children }: TextProps) => (
    <blockquote className="border-foreground/30 border-l-2 pl-4 text-sm leading-relaxed italic">
        {children}
    </blockquote>
);
