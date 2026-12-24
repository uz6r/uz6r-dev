"use client";

import { useTranslate } from "@/lib/i18n";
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
    const { t } = useTranslate();

    const run = (href: string) => {
        router.push(href);
        onOpenChange(false);
    };

    return (
        <CommandDialog
            open={open}
            onOpenChange={onOpenChange}
            title={t("Go to page")}
            className="glass-card page-command-palette"
        >
            <CommandInput placeholder={t("Search pages…")} />
            <CommandList>
                <CommandEmpty>{t("No page found.")}</CommandEmpty>
                <CommandGroup heading={t("Pages")}>
                    {PAGE_LINKS.map(({ href, label, icon: Icon }) => (
                        <CommandItem
                            key={href}
                            value={t(label)}
                            // English names keep working in Malay.
                            keywords={[label]}
                            onSelect={() => run(href)}
                        >
                            <Icon className="size-4" aria-hidden />
                            {t(label)}
                        </CommandItem>
                    ))}
                </CommandGroup>
            </CommandList>
        </CommandDialog>
    );
};
