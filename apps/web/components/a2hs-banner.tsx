"use client";

import { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { useToast } from "@repo/ui/toast";
import { useActiveTimer } from "@/lib/useActiveTimer";

// Shown only after 90 active seconds on a phone, so load it then.
const A2HSPrompt = dynamic(() => import("@/components/a2hs-prompt").then((m) => m.A2HSPrompt), {
    ssr: false,
});

const COOKIE_NAME = "a2hs";
const MAX_NOT_NOW = 7;
const COOKIE_MAX_AGE_DAYS = 365;
const A2HS_TOAST_ACTIVE_SECONDS = 90;

const getCookie = (name: string): string | null => {
    if (typeof document === "undefined") return null;
    const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
    const value = match?.[1];
    return value != null ? decodeURIComponent(value) : null;
};

const setCookie = (name: string, value: string) => {
    if (typeof document === "undefined") return;
    const maxAge = COOKIE_MAX_AGE_DAYS * 24 * 60 * 60;
    document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${maxAge}; SameSite=Lax`;
};

const isMobileIOS = (): boolean => {
    if (typeof navigator === "undefined") return false;
    // Prefer modern userAgentData API; fall back to deprecated UA string.
    const uad = (navigator as { userAgentData?: { platform?: string } }).userAgentData;
    if (uad?.platform) {
        return /iOS/i.test(uad.platform);
    }
    return (
        /iPad|iPhone|iPod/.test(navigator.userAgent) ||
        (navigator.maxTouchPoints > 1 && /Macintosh/i.test(navigator.userAgent))
    );
};

const isMobileAndroid = (): boolean => {
    if (typeof navigator === "undefined") return false;
    const uad = (navigator as { userAgentData?: { platform?: string } }).userAgentData;
    if (uad?.platform) {
        return /Android/i.test(uad.platform);
    }
    return /Android/.test(navigator.userAgent);
};

const isAlreadyInstalled = (): boolean => {
    if (typeof window === "undefined") return false;
    if (window.matchMedia("(display-mode: standalone)").matches) return true;
    if ("standalone" in navigator && (navigator as { standalone?: boolean }).standalone)
        return true;
    return false;
};

const shouldShowBanner = (): boolean => {
    if (isAlreadyInstalled()) return false;
    const val = getCookie(COOKIE_NAME);
    if (val === "permanent") return false;
    if (val !== null) {
        const n = parseInt(val, 10);
        if (!Number.isNaN(n) && n >= MAX_NOT_NOW) return false;
    }
    return isMobileIOS() || isMobileAndroid();
};

export const A2HSBanner = () => {
    const [visible, setVisible] = useState(false);
    const [isIOS, setIsIOS] = useState(false);
    const activeSeconds = useActiveTimer();
    const { add } = useToast();
    const toastShownRef = useRef(false);

    useEffect(() => {
        if (!shouldShowBanner()) return;
        queueMicrotask(() => {
            setIsIOS(isMobileIOS());
        });
    }, []);

    useEffect(() => {
        if (
            visible ||
            toastShownRef.current ||
            activeSeconds < A2HS_TOAST_ACTIVE_SECONDS ||
            !shouldShowBanner()
        ) {
            return;
        }
        toastShownRef.current = true;
        queueMicrotask(() => {
            setVisible(true);
            add({
                title: "Add to Home Screen",
                description: "Install this app for quick access from your home screen.",
                type: "info",
            });
        });
    }, [activeSeconds, add, visible]);

    const handleNotNow = () => {
        const val = getCookie(COOKIE_NAME);
        if (val === "permanent") return;
        const next = val ? Math.min(MAX_NOT_NOW, parseInt(val, 10) + 1) : 1;
        setCookie(COOKIE_NAME, String(next));
        setVisible(false);
    };

    const handleDoNotShowAgain = () => {
        setCookie(COOKIE_NAME, "permanent");
        setVisible(false);
    };

    if (!visible) return null;

    return (
        <A2HSPrompt isIOS={isIOS} onNotNow={handleNotNow} onDoNotShowAgain={handleDoNotShowAgain} />
    );
};
