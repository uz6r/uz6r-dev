import { test as base, expect, type Page } from "@playwright/test";

export const PAGES = [
    "/",
    "/projects",
    "/projects/courtsite",
    "/projects/tracepace",
    "/athlete",
    "/blog",
    "/blog/playing-the-long-game-in-a-sprint-obsessed-industry",
    "/about",
    "/resume",
    "/contact",
];

export const isDeployed = Boolean(process.env.E2E_BASE_URL);

const PIXEL = Buffer.from("R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7", "base64");

// Analytics are not part of the site: missing outside Vercel, and blocked in tests.
const isExpected = (text: string) =>
    /_vercel\/|cloudflareinsights|status of 404.*\/nope/.test(text);

interface Fixtures {
    /** Errors the page reported. Every test fails if any are left at the end. */
    pageErrors: string[];
}

export const test = base.extend<Fixtures>({
    pageErrors: [
        async ({ page }, use) => {
            const errors: string[] = [];
            page.on("pageerror", (error) => errors.push(error.message));
            page.on("console", (message) => {
                if (message.type() !== "error") return;
                const text = `${message.text()} ${message.location().url}`;
                if (!isExpected(text)) errors.push(text);
            });
            // Photos come from Medium. Tests must not depend on it.
            await page.route(/\/_next\/image\?url=https/, (route) =>
                route.fulfill({ contentType: "image/gif", body: PIXEL })
            );
            // Cloudflare adds its own analytics to the deployed site.
            await page.route("https://static.cloudflareinsights.com/**", (route) => route.abort());
            // Second safety net: nothing may reach the form on the real site.
            if (isDeployed) {
                await page.route("**/contact", (route) =>
                    route.request().method() === "POST" ? route.abort() : route.fallback()
                );
            }
            // The offline cache would answer requests before a test can fake them.
            await page.addInitScript(() => {
                Reflect.deleteProperty(Navigator.prototype, "serviceWorker");
            });
            await use(errors);
            expect(errors, "errors reported by the page").toEqual([]);
        },
        { auto: true },
    ],
});

export { expect };

/** Loads a page and waits until React has taken over, so clicks are not lost. */
export const visit = async (page: Page, path: string) => {
    const response = await page.goto(path);
    await page.waitForFunction(() =>
        Object.keys(document.querySelector(".page-shell") ?? {}).some((key) =>
            key.startsWith("__reactProps")
        )
    );
    return response;
};

export const setTheme = (page: Page, theme: "light" | "dark") =>
    page.addInitScript((value) => {
        if (!localStorage.getItem("theme")) localStorage.setItem("theme", value);
    }, theme);

export const openMenu = async (page: Page) => {
    await page.getByRole("button", { name: "Open menu" }).click();
    await expect(page.getByRole("dialog", { name: "Menu" })).toBeVisible();
};

export const overflow = (page: Page) =>
    page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
