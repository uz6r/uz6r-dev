"use client";

import { useTranslate } from "@/lib/i18n";

/** A date such as "Oct 2025" or "Jun 2026 – Present", with its words in the chosen language. */
export const DateText = ({ children }: { children: string }) => {
    const { t } = useTranslate();
    return children.replace(/[A-Za-z]+/g, (word) => t(word));
};
