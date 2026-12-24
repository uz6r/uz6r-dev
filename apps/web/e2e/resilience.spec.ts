import { inflateSync } from "node:zlib";
import type { Browser } from "@playwright/test";
import { expect, isDeployed, PAGES, setTheme, test, visit } from "./fixtures";

const ACTIVE_SECONDS = 90;

test("pages can be read without JavaScript", async ({ browser, baseURL, isMobile }) => {
    test.skip(isMobile, "Same HTML on phones");
    const context = await browser.newContext({ baseURL, javaScriptEnabled: false });
    const page = await context.newPage();
    for (const path of PAGES) {
        await page.goto(path);
        await expect(page.locator("h1"), path).toBeVisible();
    }
    await context.close();
});

test("the site still works when the browser blocks storage", async ({ page }) => {
    await page.addInitScript(() => {
        Object.defineProperty(window, "localStorage", {
            get: () => {
                throw new DOMException("Blocked", "SecurityError");
            },
        });
    });
    await visit(page, "/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("a visited page still opens without a connection", async ({ browser, baseURL }) => {
    const context = await browser.newContext({ baseURL });
    const page = await context.newPage();
    await page.goto("/");
    await page.evaluate(async () => {
        await navigator.serviceWorker.ready;
        if (navigator.serviceWorker.controller) return;
        await new Promise((resolve) =>
            navigator.serviceWorker.addEventListener("controllerchange", resolve, { once: true })
        );
    });
    await page.reload();
    await context.setOffline(true);
    await page.reload();
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await context.close();
});

test("photos that fail to load do not break an article", async ({ page, pageErrors }) => {
    await page.route(/\/_next\/image/, (route) => route.abort());
    await visit(page, "/blog/the-lie-of-balance");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    pageErrors.length = 0;
});

test("every article photo has a description", async ({ page, isMobile }) => {
    test.skip(isMobile, "Same HTML on phones");
    await page.goto("/blog");
    const hrefs = await page
        .locator('main a[href^="/blog/"]')
        .evaluateAll((links) => links.map((link) => link.getAttribute("href") ?? ""));
    expect(hrefs.length).toBeGreaterThan(0);
    for (const href of hrefs) {
        await page.goto(href);
        for (const image of await page.locator("main figure img").all()) {
            await expect(image).toHaveAttribute("alt", /.{10,}/);
        }
    }
});

test("search engines get a sitemap, robots file and valid structured data", async ({
    page,
    request,
}) => {
    const sitemap = await (await request.get("/sitemap.xml")).text();
    for (const path of PAGES) expect(sitemap).toContain(`https://uzairzahari.com${path}<`);
    expect(await (await request.get("/robots.txt")).text()).toContain("sitemap.xml");
    await page.goto("/");
    const jsonLd = page.locator('script[type="application/ld+json"]').first();
    expect(JSON.parse((await jsonLd.textContent()) ?? "")).toHaveProperty("@context");
});

test("the files the site points to exist", async ({ request }) => {
    for (const path of ["/manifest.json", "/icon.svg", "/opengraph-image", "/sw.js"]) {
        expect((await request.get(path)).status(), path).toBe(200);
    }
});

test("source code maps are not published", async ({ page, request }) => {
    await page.goto("/");
    const scripts = await page
        .locator('script[src^="/_next/"]')
        .evaluateAll((elements) => elements.map((element) => element.getAttribute("src") ?? ""));
    expect(scripts.length).toBeGreaterThan(0);
    for (const src of scripts) {
        const map = await request.get(`${src.split("?")[0]}.map`);
        expect(map.status(), src).toBe(404);
    }
});

for (const file of ["/uzair-zahari-resume.pdf", "/uzair-zahari-cv.pdf"]) {
    test(`${file} downloads and has no phone or email link`, async ({ request }) => {
        const response = await request.get(file);
        expect(response.status()).toBe(200);
        const pdf = await response.body();
        expect(pdf.subarray(0, 5).toString()).toBe("%PDF-");
        // Links can sit in compressed parts of the file, so unpack those too.
        const raw = pdf.toString("latin1");
        const unpacked = [...raw.matchAll(/stream\r?\n([\s\S]*?)endstream/g)].map(([, part]) => {
            try {
                return inflateSync(Buffer.from(part ?? "", "latin1")).toString("latin1");
            } catch {
                return "";
            }
        });
        expect([raw, ...unpacked].join("\n")).not.toMatch(/mailto:|tel:/);
    });
}

test("pages never show a personal email address or phone number", async ({ page }) => {
    for (const path of PAGES) {
        await page.goto(path);
        const text = await page.locator("body").innerText();
        expect(text, path).not.toMatch(/[\w.]+@(gmail|yahoo|outlook|hotmail)\.|\+?60\d{8,}/i);
    }
});

test("the server refuses a form without the right fields", async ({ page, pageErrors }) => {
    test.skip(isDeployed, "Never submits to the real site");
    await visit(page, "/contact");
    const status = await page.evaluate(
        async () => (await fetch("/contact", { method: "POST", body: new FormData() })).status
    );
    expect(status).toBeLessThan(500);
    pageErrors.length = 0;
});

const phone = async (browser: Browser, baseURL: string | undefined, cookie?: string) => {
    const context = await browser.newContext({
        baseURL,
        viewport: { width: 390, height: 760 },
        isMobile: true,
        hasTouch: true,
        userAgent:
            "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148",
    });
    if (cookie && baseURL)
        await context.addCookies([{ name: "a2hs", value: cookie, url: baseURL }]);
    const page = await context.newPage();
    // Chromium still reports its real platform, which the site checks first.
    await page.addInitScript(() =>
        Object.defineProperty(navigator, "userAgentData", { get: () => undefined })
    );
    await page.clock.install();
    await setTheme(page, "light");
    await visit(page, "/");
    const card = page.locator(".a2hs-card");
    for (let i = 0; i < ACTIVE_SECONDS + 5 && (await card.count()) === 0; i++) {
        await page.clock.runFor(1000);
    }
    return { context, page, card };
};

test.describe("add to home screen card", () => {
    test.beforeEach(({ isMobile }) => test.skip(!isMobile, "Only on phones"));

    test("appears after a while, and can be turned off for good", async ({ browser, baseURL }) => {
        const { context, page, card } = await phone(browser, baseURL);
        await expect(card).toBeVisible();
        await card.getByText(/show again/).click();
        await page.clock.runFor(1000);
        await expect(card).toHaveCount(0);
        const cookies = await context.cookies();
        expect(cookies.find(({ name }) => name === "a2hs")?.value).toBe("permanent");
        await context.close();
    });

    test("stays away once turned off", async ({ browser, baseURL }) => {
        const { context, card } = await phone(browser, baseURL, "permanent");
        await expect(card).toHaveCount(0);
        await context.close();
    });
});
