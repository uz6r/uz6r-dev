"use client";

import { Fragment } from "react";
import { DateText } from "@/components/language/date-text";
import { T } from "@/components/language/translate";
import { useTranslate } from "@/lib/i18n";

interface JoinedTextProps {
    texts: string[];
    date?: string;
}

/** Short texts on one line with dots between them, each translated on its own. */
export const JoinedText = ({ texts, date }: JoinedTextProps) => {
    const { language } = useTranslate();
    // One piece of text in English, so letter spacing stays the same across the dots.
    if (language === "en") return [...texts, date].filter(Boolean).join(" · ");
    return (
        <>
            {texts.map((text, i) => (
                <Fragment key={text}>
                    {i > 0 && " · "}
                    <T>{text}</T>
                </Fragment>
            ))}
            {date && (
                <>
                    {" · "}
                    <DateText>{date}</DateText>
                </>
            )}
        </>
    );
};
