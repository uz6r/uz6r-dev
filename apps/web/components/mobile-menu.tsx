"use client";

import { useTranslate } from "@/lib/i18n";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    Activity,
    BookOpen,
    FileText,
    House,
    Layers,
    Mail,
    Moon,
    Search,
    Sun,
    User,
    type LucideIcon,
} from "lucide-react";
import { useCommandPalette } from "@/components/command-palette-context";
import { useTheme } from "@/components/theme-toggle";
import { isActiveLink, navLinks } from "@/data/navigation";
import { scrollToTop } from "@/lib/scroll";

const icons: Record<(typeof navLinks)[number]["href"], LucideIcon> = {
    "/": House,
    "/projects": Layers,
    "/athlete": Activity,
    "/blog": BookOpen,
    "/about": User,
    "/resume": FileText,
    "/contact": Mail,
};

interface MobileMenuProps {
    open: boolean;
    onClose: () => void;
    /** How long the page takes to slide back, in ms. */
    closeDelay: number;
}

export const MobileMenu = ({ open, onClose, closeDelay }: MobileMenuProps) => {
    const pathname = usePathname();
    const { t } = useTranslate();
    const palette = useCommandPalette();
    const { isDark, setTheme } = useTheme();

    const handleLinkClick = (href: string) => {
        onClose();
        // A link to the current page goes back to the top, once the page is back in place.
        if (href === pathname) {
            setTimeout(scrollToTop, closeDelay);
        }
    };

    const handleSearch = () => {
        onClose();
        setTimeout(() => palette?.openPalette(), closeDelay);
    };

    return (
        <div
            id="mobile-menu"
            role="dialog"
            aria-label={t("Menu")}
            tabIndex={-1}
            className="menu-panel"
            data-open={open}
            inert={!open}
        >
            <p className="border-border mx-2 border-b pt-2 pb-4 text-xl font-semibold tracking-tight">
                Uzair Zahari
            </p>
            <nav
                aria-label={t("Main")}
                className="-mx-1 flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto overscroll-contain px-1 py-3"
            >
                {navLinks.map(({ href, label, hint }) => {
                    const Icon = icons[href];
                    const active = isActiveLink(href, pathname);
                    return (
                        <Link
                            key={href}
                            href={href}
                            onClick={() => handleLinkClick(href)}
                            aria-current={active ? "page" : undefined}
                            className="menu-link"
                        >
                            <span className="menu-fill grid size-10 shrink-0 place-items-center rounded-xl">
                                <Icon className="size-5" strokeWidth={1.8} aria-hidden />
                            </span>
                            <span className="min-w-0">
                                <span className="block font-semibold tracking-tight">
                                    {t(label)}
                                </span>
                                <span className="text-muted-foreground block truncate text-xs">
                                    {t(hint)}
                                </span>
                            </span>
                        </Link>
                    );
                })}
            </nav>
            <div className="flex shrink-0 items-center gap-2.5 pt-2">
                <button
                    type="button"
                    onClick={handleSearch}
                    className="menu-fill text-muted-foreground flex h-12 flex-1 items-center gap-2.5 rounded-full px-4 text-sm"
                >
                    <Search className="size-5" strokeWidth={1.8} aria-hidden />
                    {t("Search")}
                </button>
                <button
                    type="button"
                    onClick={() => setTheme(!isDark)}
                    className="menu-fill grid size-12 place-items-center rounded-full"
                    aria-label={t(isDark ? "Use light mode" : "Use dark mode")}
                >
                    {isDark ? (
                        <Sun className="size-5" strokeWidth={1.8} aria-hidden />
                    ) : (
                        <Moon className="size-5" strokeWidth={1.8} aria-hidden />
                    )}
                </button>
            </div>
        </div>
    );
};
