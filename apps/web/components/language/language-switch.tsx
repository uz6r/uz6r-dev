"use client";

import { chooseLanguage, useTranslate } from "@/lib/i18n";

export const LanguageSwitch = () => {
    const { language } = useTranslate();
    const other = language === "en" ? "ms" : "en";

    // Written in its own language, so the people who need it can recognize it.
    return (
        <button
            type="button"
            lang={other}
            onClick={() => chooseLanguage(other)}
            className="-my-0.5 rounded-sm py-0.5 underline-offset-2 transition-colors hover:text-foreground hover:underline"
        >
            {other === "ms" ? "Bahasa Melayu" : "English"}
        </button>
    );
};
