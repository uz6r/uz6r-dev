import { LanguageSwitch } from "@/components/language/language-switch";
import Link from "next/link";
import { Separator } from "@repo/ui/separator";
import { site } from "@/data/site";
import { NewTabHint } from "@/components/content/new-tab-hint";
import { Container } from "@/components/layout/container";
import {
    GithubIcon,
    InstagramIcon,
    LinkedinIcon,
    TikTokIcon,
    TwitterIcon,
} from "@/components/social-icons";

// Footer intentionally minimal.
// Portfolio prioritises content signal over promotional UI elements.

const BUY_ME_A_COFFEE_URL = "https://buymeacoffee.com/uzer";

const SOCIAL_LINKS = [
    { href: site.profiles.github, label: "GitHub", icon: GithubIcon },
    { href: site.profiles.instagram, label: "Instagram", icon: InstagramIcon },
    { href: site.profiles.x, label: "X (Twitter)", icon: TwitterIcon },
    { href: site.profiles.linkedin, label: "LinkedIn", icon: LinkedinIcon },
    { href: site.profiles.tiktok, label: "TikTok", icon: TikTokIcon },
] as const;

export const Footer = () => {
    return (
        <footer className="py-6">
            <Separator className="mb-6" />
            <Container className="flex flex-col items-center gap-4 text-center text-sm text-muted-foreground sm:flex-row sm:justify-between sm:text-left">
                <span className="flex items-center gap-2">
                    Uzair Zahari 2026
                    <span aria-hidden>·</span>
                    <LanguageSwitch />
                </span>
                <div className="flex items-center gap-4">
                    {SOCIAL_LINKS.map(({ href, label, icon: Icon }) => (
                        <Link
                            key={href}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-muted-foreground transition-colors hover:text-foreground"
                        >
                            <Icon className="size-[18px]" aria-hidden />
                            <span className="sr-only">{label}</span>
                            <NewTabHint />
                        </Link>
                    ))}
                    <Link
                        href={BUY_ME_A_COFFEE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-foreground underline-offset-2 hover:underline"
                    >
                        Buy Me A Coffee
                        <NewTabHint />
                    </Link>
                </div>
            </Container>
        </footer>
    );
};
