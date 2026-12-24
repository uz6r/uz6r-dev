"use client";

import { useTranslate } from "@/lib/i18n";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "@/components/layout/container";
import { ThemeToggle } from "@/components/theme-toggle";
import { CommandPaletteTrigger } from "@/components/command-palette-trigger";
import { useMenu } from "@/components/menu-shell";
import { isActiveLink, navLinks } from "@/data/navigation";
import { scrollToTop } from "@/lib/scroll";
import { useEffect, useState } from "react";

// Far enough that a small bounce at the top does not flip the header.
const SCROLL_THRESHOLD = 8;

export const Navbar = () => {
    const { t } = useTranslate();
    const pathname = usePathname();
    const { isOpen, openMenu } = useMenu();
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // A link to the page you are already on goes back to the top.
    const scrollToTopIfCurrent = (href: string) => {
        if (href === pathname) scrollToTop();
    };

    return (
        <header className="site-header" data-scrolled={scrolled}>
            <Container className="site-header-bar flex items-center gap-2 py-3 md:justify-between md:gap-4">
                {/* Mobile: menu button, on the side that stays visible while the menu is open */}
                <button
                    type="button"
                    onClick={openMenu}
                    className="menu-button -ml-2"
                    aria-label={t("Open menu")}
                    aria-expanded={isOpen}
                    aria-controls="mobile-menu"
                >
                    <span />
                    <span />
                </button>

                {/* Site name (top left, mobile only) */}
                <Link
                    href="/"
                    onClick={() => scrollToTopIfCurrent("/")}
                    className="text-foreground md:hidden shrink-0 text-lg font-semibold tracking-tight transition-colors hover:opacity-80"
                    aria-label={t("Uzair Zahari, home")}
                >
                    Uzair Zahari
                </Link>

                {/* Desktop: horizontal nav + command palette */}
                <nav
                    aria-label={t("Main")}
                    className="hidden min-w-0 flex-1 items-center gap-4 text-sm md:flex lg:gap-5"
                >
                    {navLinks.map(({ href, label }) => (
                        <Link
                            key={href}
                            href={href}
                            onClick={() => scrollToTopIfCurrent(href)}
                            aria-current={isActiveLink(href, pathname) ? "page" : undefined}
                            className="text-muted-foreground whitespace-nowrap transition-colors duration-200 hover:text-foreground"
                        >
                            {t(label)}
                        </Link>
                    ))}
                    <div className="flex-1" />
                    <CommandPaletteTrigger />
                </nav>

                {/* Desktop: theme toggle (right) */}
                <div className="hidden md:block">
                    <ThemeToggle />
                </div>
            </Container>
        </header>
    );
};
