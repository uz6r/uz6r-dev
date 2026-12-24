"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CommandPaletteTrigger } from "@/components/command-palette-trigger";
import { Drawer, DrawerClose, DrawerContent, DrawerHeader, DrawerTitle } from "@repo/ui/drawer";

// Matches the drawer's own close animation.
const DRAWER_CLOSE_MS = 500;

interface MobileMenuProps {
    links: readonly { href: string; label: string }[];
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export const MobileMenu = ({ links, open, onOpenChange }: MobileMenuProps) => {
    const pathname = usePathname();

    const handleLinkClick = (href: string) => {
        onOpenChange(false);
        // A link to the current page goes back to the top, once the drawer has unlocked scrolling.
        if (href === pathname) {
            setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), DRAWER_CLOSE_MS);
        }
    };

    return (
        <Drawer open={open} onOpenChange={onOpenChange} direction="left">
            <DrawerContent className="max-h-full w-[min(100vw-2rem,280px)]">
                <DrawerHeader>
                    <DrawerTitle>Menu</DrawerTitle>
                </DrawerHeader>
                <nav className="flex flex-col gap-1 px-4 pb-6">
                    {links.map(({ href, label }) => (
                        <Link
                            key={href}
                            href={href}
                            onClick={() => handleLinkClick(href)}
                            className="text-muted-foreground hover:text-foreground hover:bg-accent rounded-md px-3 py-2 text-sm font-medium transition-colors"
                        >
                            {label}
                        </Link>
                    ))}
                    <div className="mt-4 border-t border-border pt-4">
                        <CommandPaletteTrigger />
                    </div>
                </nav>
                <div className="mt-auto border-t border-border p-4">
                    <DrawerClose className="text-muted-foreground hover:text-foreground w-full rounded-md border border-input bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent">
                        Close
                    </DrawerClose>
                </div>
            </DrawerContent>
        </Drawer>
    );
};
