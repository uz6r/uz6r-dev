"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useCommandPalette } from "@/components/command-palette-context";

// Loaded on first open, so pages do not ship the search dialog up front.
const CommandPaletteDialog = dynamic(
    () => import("@/components/command-palette-dialog").then((m) => m.CommandPaletteDialog),
    { ssr: false }
);

export const PageCommandPalette = () => {
    const ctx = useCommandPalette();
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        if (!ctx) return;
        const down = (e: KeyboardEvent) => {
            if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                ctx.setOpen((o) => !o);
            }
        };
        document.addEventListener("keydown", down);
        return () => document.removeEventListener("keydown", down);
    }, [ctx]);

    // Stay mounted after the first open so closing can animate.
    if (ctx?.open && !loaded) setLoaded(true);

    if (!ctx || !loaded) return null;

    return <CommandPaletteDialog open={ctx.open} onOpenChange={ctx.setOpen} />;
};
