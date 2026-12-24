"use client";

import { useEffect } from "react";
import { showPreferredLanguage } from "@/lib/i18n";

export const LanguageLoader = () => {
    useEffect(showPreferredLanguage, []);
    return null;
};
