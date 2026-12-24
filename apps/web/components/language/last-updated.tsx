"use client";

import { useTranslate } from "@/lib/i18n";

export const LastUpdated = ({ date }: { date: string }) => {
    const { t } = useTranslate();
    return t("Last updated {{date}}.", { date: t(date) });
};
