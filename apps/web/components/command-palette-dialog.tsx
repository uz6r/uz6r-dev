"use client";

import { useRouter } from "next/navigation";
import { BookOpen, FileText, FolderOpen, Home, Mail, Medal, User } from "lucide-react";
import {
    CommandDialog,
    CommandInput,
    CommandList,
    CommandGroup,
    CommandItem,
    CommandEmpty,
} from "@repo/ui/command";

const PAGE_LINKS = [
    { href: "/", label: "Home", icon: Home },
    { href: "/projects", label: "Projects", icon: FolderOpen },
    { href: "/athlete", label: "Athlete", icon: Medal },
    { href: "/blog", label: "Blog", icon: BookOpen },
    { href: "/about", label: "About", icon: User },
    { href: "/resume", label: "Resume", icon: FileText },
    { href: "/contact", label: "Contact", icon: Mail },
] as const;

interface CommandPaletteDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export const CommandPaletteDialog = ({ open, onOpenChange }: CommandPaletteDialogProps) => {
    const router = useRouter();

    const run = (href: string) => {
        router.push(href);
        onOpenChange(false);
    };

    return (
        <CommandDialog
            open={open}
            onOpenChange={onOpenChange}
            title="Go to page"
            className="page-command-palette border-0 shadow-none"
        >
            <CommandInput placeholder="Search pages…" />
            <CommandList>
                <CommandEmpty>No page found.</CommandEmpty>
                <CommandGroup heading="Pages">
                    {PAGE_LINKS.map(({ href, label, icon: Icon }) => (
                        <CommandItem key={href} value={label} onSelect={() => run(href)}>
                            <Icon className="size-4" aria-hidden />
                            {label}
                        </CommandItem>
                    ))}
                </CommandGroup>
            </CommandList>
        </CommandDialog>
    );
};
