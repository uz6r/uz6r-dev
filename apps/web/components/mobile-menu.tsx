"use client";

import Link from "next/link";
import { CommandPaletteTrigger } from "@/components/command-palette-trigger";
import { Drawer, DrawerClose, DrawerContent, DrawerHeader, DrawerTitle } from "@repo/ui/drawer";

interface MobileMenuProps {
    links: readonly { href: string; label: string }[];
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export const MobileMenu = ({ links, open, onOpenChange }: MobileMenuProps) => {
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
                            onClick={() => onOpenChange(false)}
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
