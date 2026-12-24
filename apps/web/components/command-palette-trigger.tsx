"use client";

import { useTranslate } from "@/lib/i18n";
import { Search } from "lucide-react";
import { useCommandPalette } from "@/components/command-palette-context";

export const CommandPaletteTrigger = () => {
    const ctx = useCommandPalette();
    const { t } = useTranslate();
    if (!ctx) return null;

    return (
        <button
            type="button"
            onClick={ctx.openPalette}
            className="text-muted-foreground hover:text-foreground flex w-full min-w-0 max-w-[200px] items-center gap-2 rounded-md border border-input bg-transparent px-3 py-1.5 text-left text-sm transition-colors sm:max-w-[240px]"
            aria-haspopup="dialog"
            aria-keyshortcuts="Meta+K Control+K"
        >
            <span className="shrink-0 opacity-60" aria-hidden>
                <Search className="size-3.5" aria-hidden />
            </span>
            <span className="truncate">{t("Search")}</span>
            <kbd
                aria-hidden
                className="text-muted-foreground ml-auto hidden shrink-0 text-[10px] sm:inline"
            >
                ⌘K
            </kbd>
        </button>
    );
};
