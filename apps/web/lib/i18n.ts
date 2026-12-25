"use client";

import { useCallback, useSyncExternalStore } from "react";
import i18next from "i18next";

// The English text itself is the key, so English needs no dictionary and is always the fallback.
// Pages are rendered in English. Malay is loaded in the browser, only for people who use it.
export type Language = "en" | "ms";

const DEFAULT_LANGUAGE: Language = "en";
const STORAGE_KEY = "language";

const i18n = i18next.createInstance();
void i18n.init({
    lng: DEFAULT_LANGUAGE,
    fallbackLng: DEFAULT_LANGUAGE,
    resources: {},
    initAsync: false,
    // Keys are sentences, so dots and colons in them mean nothing special.
    keySeparator: false,
    nsSeparator: false,
    // React already escapes text.
    interpolation: { escapeValue: false },
});

const readSaved = (): string | null => {
    try {
        return localStorage.getItem(STORAGE_KEY);
    } catch {
        return null;
    }
};

let siteLoaded = false;
const addMalay = (texts: Record<string, string>) =>
    i18n.addResourceBundle("ms", "translation", texts, true, true);

/** Adds the Malay text of one article. Each has its own file, loaded only by its readers. */
export const loadArticle = async (slug: string) => {
    const { default: texts } = (await import(`@/content/ms/${slug}.json`)) as {
        default: Record<string, string>;
    };
    addMalay(texts);
};

const show = async (language: Language) => {
    if (language === "ms" && !siteLoaded) {
        const { ms } = await import("@/locales/ms");
        addMalay(ms);
        siteLoaded = true;
    }
    await i18n.changeLanguage(language);
    document.documentElement.lang = language;
};

/** Uses the saved choice, or Malay when it is the device's own language. */
export const showPreferredLanguage = () => {
    const preferred = readSaved() ?? navigator.language;
    if (/^ms\b/i.test(preferred)) void show("ms");
};

export const chooseLanguage = async (language: Language) => {
    await show(language);
    try {
        localStorage.setItem(STORAGE_KEY, language);
    } catch {
        // Storage can be blocked. The choice then lasts until the page is reloaded.
    }
};

// Counts changes of language and newly loaded text. Nothing has changed yet at 0, so it is English.
let revision = 0;
const listeners = new Set<() => void>();
const notify = () => {
    revision += 1;
    listeners.forEach((listener) => listener());
};
i18n.on("languageChanged", notify);
i18n.store.on("added", notify);

const subscribe = (onChange: () => void) => {
    listeners.add(onChange);
    return () => {
        listeners.delete(onChange);
    };
};

export const useTranslate = () => {
    // English while React takes over the page, so it always matches the server's HTML.
    const current = useSyncExternalStore(
        subscribe,
        () => revision,
        () => 0
    );
    const language: Language = current > 0 && i18n.language === "ms" ? "ms" : DEFAULT_LANGUAGE;
    const t = useCallback(
        (text: string, values?: Record<string, string>): string =>
            i18n.t(text, { ...values, lng: language }),
        [language]
    );
    const isTranslated = useCallback(
        (text: string): boolean => i18n.exists(text, { lng: "ms", fallbackLng: [] }),
        []
    );

    return { t, language, isTranslated };
};
