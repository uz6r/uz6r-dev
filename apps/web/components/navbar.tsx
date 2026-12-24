"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { Container } from "@/components/layout/container";
import { ThemeToggle } from "@/components/theme-toggle";
import { CommandPaletteTrigger } from "@/components/command-palette-trigger";
import { useEffect, useState } from "react";

// Loaded on first open, so pages do not ship the drawer up front.
const MobileMenu = dynamic(() => import("@/components/mobile-menu").then((m) => m.MobileMenu), {
    ssr: false,
});

// Far enough that a small bounce at the top does not flip the header.
const SCROLL_THRESHOLD = 8;

const links = [
    { href: "/", label: "Home" },
    { href: "/projects", label: "Projects" },
    { href: "/athlete", label: "Athlete" },
    { href: "/blog", label: "Blog" },
    { href: "/about", label: "About" },
    { href: "/resume", label: "Resume" },
    { href: "/contact", label: "Contact" },
] as const;

export const Navbar = () => {
    const pathname = usePathname();
    const [menuOpen, setMenuOpen] = useState(false);
    const [menuLoaded, setMenuLoaded] = useState(false);

    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // A link to the page you are already on goes back to the top.
    const scrollToTopIfCurrent = (href: string) => {
        if (href === pathname) window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const openMenu = () => {
        setMenuLoaded(true);
        setMenuOpen(true);
    };

    return (
        <header className="site-header" data-scrolled={scrolled}>
            <Container className="site-header-bar flex items-center justify-between gap-4 py-3">
                {/* Site name (top left, mobile only) */}
                <Link
                    href="/"
                    onClick={() => scrollToTopIfCurrent("/")}
                    className="text-foreground md:hidden shrink-0 text-lg font-semibold tracking-tight transition-colors hover:opacity-80"
                    aria-label="Home"
                >
                    Uzair Zahari
                </Link>

                {/* Desktop: horizontal nav + command palette */}
                <nav className="hidden flex-1 items-center gap-4 text-sm md:flex lg:gap-6">
                    {links.map(({ href, label }) => (
                        <Link
                            key={href}
                            href={href}
                            onClick={() => scrollToTopIfCurrent(href)}
                            className="text-muted-foreground transition-colors duration-200 hover:text-foreground"
                        >
                            {label}
                        </Link>
                    ))}
                    <div className="flex-1" />
                    <CommandPaletteTrigger />
                </nav>

                {/* Mobile: hamburger + theme toggle */}
                <div className="flex flex-1 items-center justify-end gap-2 md:hidden">
                    <button
                        type="button"
                        onClick={openMenu}
                        className="text-muted-foreground hover:text-foreground inline-flex size-9 items-center justify-center rounded-md transition-colors"
                        aria-label="Open menu"
                    >
                        <Menu className="size-5" aria-hidden />
                    </button>
                    <ThemeToggle />
                </div>

                {/* Desktop: theme toggle (right) */}
                <div className="hidden md:block">
                    <ThemeToggle />
                </div>
            </Container>

            {menuLoaded && <MobileMenu links={links} open={menuOpen} onOpenChange={setMenuOpen} />}
        </header>
    );
};
