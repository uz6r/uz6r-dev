"use client";

import { useTranslate } from "@/lib/i18n";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { EllipsisVertical, Share, SquarePlus, X } from "lucide-react";

// Matches the card's leave animation in globals.css.
const LEAVE_MS = 300;

interface StepProps {
    icon: ReactNode;
    children: ReactNode;
}

const Step = ({ icon, children }: StepProps) => (
    <li className="flex items-center gap-3 px-3 py-2.5">
        <span className="glass-fill grid size-9 shrink-0 place-items-center rounded-xl" aria-hidden>
            {icon}
        </span>
        <span className="text-sm leading-snug">{children}</span>
    </li>
);

interface A2HSPromptProps {
    isIOS: boolean;
    onNotNow: () => void;
    onDoNotShowAgain: () => void;
}

/** A floating glass card. It leaves the page usable, so it never traps focus or scrolling. */
export const A2HSPrompt = ({ isIOS, onNotNow, onDoNotShowAgain }: A2HSPromptProps) => {
    const { t, language } = useTranslate();
    const [leaving, setLeaving] = useState(false);
    const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        return () => {
            if (timer.current) clearTimeout(timer.current);
        };
    }, []);

    const leave = (onLeft: () => void) => {
        if (timer.current) return;
        setLeaving(true);
        timer.current = setTimeout(onLeft, LEAVE_MS);
    };

    return (
        <section
            className="glass-card a2hs-card"
            data-leaving={leaving}
            aria-labelledby="a2hs-title"
        >
            <div className="flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element -- a small static SVG */}
                <img src="/icon.svg" alt="" className="size-12 shrink-0 dark:invert" />
                <div className="min-w-0 flex-1">
                    <h2 id="a2hs-title" className="font-semibold tracking-tight">
                        {t("Add to Home Screen")}
                    </h2>
                    <p className="text-muted-foreground text-sm">
                        {t("Open this site like an app")}
                    </p>
                </div>
                <button
                    type="button"
                    onClick={() => leave(onNotNow)}
                    className="glass-fill grid size-11 shrink-0 place-items-center self-start rounded-full"
                    aria-label={t("Close")}
                >
                    <X className="size-4" strokeWidth={2.2} aria-hidden />
                </button>
            </div>

            {/* The steps name buttons that are in English on most phones here. */}
            <ol
                lang={language === "en" ? undefined : "en"}
                className="glass-fill divide-border/60 mt-4 divide-y rounded-2xl"
            >
                {isIOS ? (
                    <Step icon={<Share className="size-[18px]" />}>
                        Tap <strong>Share</strong> in Safari. It may be inside the{" "}
                        <strong>•••</strong> menu.
                    </Step>
                ) : (
                    <Step icon={<EllipsisVertical className="size-[18px]" />}>
                        Open your browser’s <strong>menu</strong>
                    </Step>
                )}
                <Step icon={<SquarePlus className="size-[18px]" />}>
                    Choose <strong>Add to Home Screen</strong>
                </Step>
            </ol>

            <div className="mt-4 flex gap-2.5 text-sm font-medium">
                <button
                    type="button"
                    onClick={() => leave(onDoNotShowAgain)}
                    className="glass-fill h-11 flex-1 rounded-full"
                >
                    {t("Don’t show again")}
                </button>
                <button
                    type="button"
                    onClick={() => leave(onNotNow)}
                    className="bg-foreground text-background h-11 flex-1 rounded-full"
                >
                    {t("Not now")}
                </button>
            </div>
        </section>
    );
};
