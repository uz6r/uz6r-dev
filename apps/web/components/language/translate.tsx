"use client";

import { useTranslate } from "@/lib/i18n";

interface TranslateProps {
    /** The English text. */
    children: string;
    values?: Record<string, string>;
}

/**
 * Shows text in the chosen language, or in English when there is no translation. On a page in
 * Malay both are marked, so screen readers pronounce each with the right voice.
 */
export const T = ({ children, values }: TranslateProps) => {
    const { t, language, isTranslated } = useTranslate();
    // Numbers and signs on their own read the same in both.
    if (language === "en" || !/\p{L}/u.test(children)) return t(children, values);
    return <span lang={isTranslated(children) ? language : "en"}>{t(children, values)}</span>;
};
