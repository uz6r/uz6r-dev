"use client";

import { useTranslate } from "@/lib/i18n";
import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useRef,
    useState,
    type PointerEvent,
    type ReactNode,
} from "react";
import { MobileMenu } from "@/components/mobile-menu";

// A little longer than the slide in globals.css, so the card shape goes away only once it has settled.
const SLIDE_MS = 560;
const SWIPE_DISTANCE = 40;
const DESKTOP_QUERY = "(min-width: 48rem)";

type MenuState = "closed" | "open" | "closing";

type MenuContextValue = {
    isOpen: boolean;
    openMenu: () => void;
};

const MenuContext = createContext<MenuContextValue | null>(null);

export const useMenu = () => {
    const ctx = useContext(MenuContext);
    if (!ctx) throw new Error("useMenu must be used inside MenuShell");
    return ctx;
};

/** Holds the page and the mobile menu behind it. Opening the menu slides the page aside. */
export const MenuShell = ({ children }: { children: ReactNode }) => {
    const { t } = useTranslate();
    const [state, setState] = useState<MenuState>("closed");
    const pageRef = useRef<HTMLDivElement>(null);
    const swipeStart = useRef<number | null>(null);
    const isOpen = state === "open";

    // The page is taller than the screen, so its card shape follows the visible part.
    const trackVisiblePart = useCallback(() => {
        const page = pageRef.current;
        if (!page) return;
        page.style.setProperty("--menu-y", `${Math.max(0, window.scrollY - page.offsetTop)}px`);
    }, []);

    const openMenu = useCallback(() => {
        trackVisiblePart();
        setState("open");
    }, [trackVisiblePart]);

    const closeMenu = useCallback(() => {
        setState((current) => (current === "open" ? "closing" : current));
    }, []);

    useEffect(() => {
        if (state === "closed") return;
        window.addEventListener("scroll", trackVisiblePart, { passive: true });
        return () => window.removeEventListener("scroll", trackVisiblePart);
    }, [state, trackVisiblePart]);

    useEffect(() => {
        if (state !== "closing") return;
        const timer = setTimeout(() => setState("closed"), SLIDE_MS);
        return () => clearTimeout(timer);
    }, [state]);

    useEffect(() => {
        if (!isOpen) return;

        const root = document.documentElement;
        const opener = document.activeElement;
        const desktop = window.matchMedia(DESKTOP_QUERY);
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") closeMenu();
        };

        root.style.overflow = "hidden";
        document.getElementById("mobile-menu")?.focus({ preventScroll: true });
        window.addEventListener("keydown", onKeyDown);
        desktop.addEventListener("change", closeMenu);
        return () => {
            root.style.overflow = "";
            window.removeEventListener("keydown", onKeyDown);
            desktop.removeEventListener("change", closeMenu);
            // The page is still inert here, so wait for it to accept focus again.
            requestAnimationFrame(() => {
                if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
            });
        };
    }, [isOpen, closeMenu]);

    const onSwipeEnd = (event: PointerEvent) => {
        if (swipeStart.current !== null && swipeStart.current - event.clientX > SWIPE_DISTANCE) {
            closeMenu();
        }
        swipeStart.current = null;
    };

    return (
        <MenuContext.Provider value={{ isOpen, openMenu }}>
            <a href="#content" className="skip-link" inert={isOpen}>
                {t("Skip to content")}
            </a>
            <MobileMenu open={isOpen} onClose={closeMenu} closeDelay={SLIDE_MS} />
            <div
                ref={pageRef}
                className="page-shell bg-background flex min-h-dvh flex-col"
                data-menu={state === "closed" ? undefined : state}
                inert={isOpen}
            >
                {children}
            </div>
            {isOpen && (
                <button
                    type="button"
                    className="menu-dismiss"
                    aria-label={t("Close menu")}
                    onClick={closeMenu}
                    onPointerDown={(event) => {
                        event.currentTarget.setPointerCapture(event.pointerId);
                        swipeStart.current = event.clientX;
                    }}
                    onPointerUp={onSwipeEnd}
                />
            )}
        </MenuContext.Provider>
    );
};
