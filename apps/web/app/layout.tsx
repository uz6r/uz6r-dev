import { LanguageLoader } from "@/components/language/language-loader";
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/react";
import { CommandPaletteProvider } from "@/components/command-palette-context";
import { ToastProvider } from "@repo/ui/toast";
import { Footer } from "@/components/layout/footer";
import { MenuShell } from "@/components/menu-shell";
import { Navbar } from "@/components/navbar";
import { A2HSBanner } from "@/components/a2hs-banner";
import { PageCommandPalette } from "@/components/page-command-palette";
import { site } from "@/data/site";
import "./globals.css";

// Fallbacks only (such as the 404 page). Each page sets its own through pageMetadata.
export const metadata: Metadata = {
    metadataBase: new URL(site.url),
    title: site.name,
    description: site.description,
    manifest: "/manifest.json",
    icons: {
        icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
        apple: [{ url: "/icon.svg", type: "image/svg+xml" }],
    },
};

export const viewport: Viewport = {
    // themeColor keeps mobile browser chrome and status bar consistent with light/dark theme. avoids mismatched top bar.
    themeColor: [
        { media: "(prefers-color-scheme: light)", color: "oklch(0.98 0.002 0)" },
        { media: "(prefers-color-scheme: dark)", color: "oklch(0.18 0.008 0)" },
    ],
};

const RootLayout = ({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) => {
    return (
        <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
            <head>
                {/* External script: same output on server and client, no dangerouslySetInnerHTML hydration mismatch. */}
                <Script src="/theme-init.js" strategy="beforeInteractive" />
            </head>
            {/* suppressHydrationWarning: ignores attributes added by browser extensions (e.g. bis_skin_checked). */}
            <body
                className="root antialiased safe-area-insets bg-background text-foreground"
                suppressHydrationWarning
            >
                <CommandPaletteProvider>
                    <ToastProvider>
                        <MenuShell>
                            {/* Shared by every page, so it keeps its state between navigations. */}
                            <Navbar />
                            <div id="content" tabIndex={-1} className="min-h-0 flex-1 outline-none">
                                {children}
                            </div>
                            <Footer />
                        </MenuShell>
                        <PageCommandPalette />
                        <A2HSBanner />
                        <LanguageLoader />
                        <Analytics />
                    </ToastProvider>
                </CommandPaletteProvider>
            </body>
        </html>
    );
};

export default RootLayout;
