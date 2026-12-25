"use client";

import { useEffect } from "react";
import { loadArticle, useTranslate } from "@/lib/i18n";

/** Fetches the Malay text of an article when it is being read in Malay. */
export const ArticleLoader = ({ slug }: { slug: string }) => {
    const { language } = useTranslate();
    useEffect(() => {
        // Without it the article simply stays in English.
        if (language === "ms") loadArticle(slug).catch(() => undefined);
    }, [language, slug]);
    return null;
};
