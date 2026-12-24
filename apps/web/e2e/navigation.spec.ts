import { expect, openMenu, PAGES, setTheme, test, visit } from "./fixtures";

test("every page loads with its own title, description and canonical link", async ({ page }) => {
    const titles = new Set<string>();
    for (const path of PAGES) {
        const response = await visit(page, path);
        expect(response?.status(), path).toBe(200);
        titles.add(await page.title());
        const canonical = page.locator('link[rel="canonical"]');
        await expect(canonical).toHaveAttribute(
            "href",
            `https://uzairzahari.com${path === "/" ? "" : path}`
        );
        await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.{40,}/);
    }
    expect(titles.size).toBe(PAGES.length);
});

test("every internal link leads somewhere", async ({ page, request, isMobile }) => {
    test.skip(isMobile, "The links are the same on phones");
    const links = new Set<string>();
    for (const path of PAGES) {
        await page.goto(path);
        const found = await page
            .locator('a[href^="/"]')
            .evaluateAll((anchors) => anchors.map((anchor) => anchor.getAttribute("href") ?? ""));
        found.forEach((href) => links.add(href));
    }
    expect(links.size).toBeGreaterThan(PAGES.length);
    for (const link of links) expect((await request.get(link)).status(), link).toBe(200);
});

test("external links cannot control this page", async ({ page }) => {
    for (const path of PAGES) {
        await page.goto(path);
        for (const link of await page.locator('a[target="_blank"]').all()) {
            await expect(link).toHaveAttribute("rel", /noopener/);
        }
    }
});

test("a missing page explains itself and offers a way back", async ({ page }) => {
    const response = await visit(page, "/nope");
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
    await page.getByRole("link", { name: "Go to the home page" }).click();
    await expect(page).toHaveURL("/");
});

test("a missing article is a 404", async ({ request }) => {
    expect((await request.get("/blog/not-an-article")).status()).toBe(404);
});

test("/running moved to /athlete for good", async ({ request }) => {
    const response = await request.get("/running", { maxRedirects: 0 });
    expect(response.status()).toBe(308);
    expect(response.headers().location).toMatch(/\/athlete$/);
});

test("the current page is marked in the header", async ({ page, isMobile }) => {
    test.skip(isMobile, "Phones use the menu");
    await visit(page, "/projects/courtsite");
    const nav = page.locator("header").getByRole("navigation", { name: "Main" });
    await expect(nav.locator('[aria-current="page"]')).toHaveText("Projects");
});

test("back and forward keep working", async ({ page, isMobile }) => {
    test.skip(isMobile, "Phones use the menu");
    await visit(page, "/");
    const nav = page.locator("header").getByRole("navigation", { name: "Main" });
    await nav.getByRole("link", { name: "Blog" }).click();
    await expect(page).toHaveURL("/blog");
    await nav.getByRole("link", { name: "About" }).click();
    await expect(page).toHaveURL("/about");
    await page.goBack();
    await expect(page.getByRole("heading", { level: 1, name: "Blog" })).toBeVisible();
    await page.goForward();
    await expect(page).toHaveURL("/about");
});

test("a link to the current page returns to the top", async ({ page, isMobile }) => {
    await visit(page, "/");
    await page.evaluate(() => window.scrollTo({ top: 900, behavior: "instant" }));
    await page
        .locator("header")
        .getByRole("link", { name: isMobile ? "Uzair Zahari, home" : "Home" })
        .click();
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});

test.describe("phone menu", () => {
    test.beforeEach(({ isMobile }) => test.skip(!isMobile, "The menu only exists on phones"));

    test("opens pages and closes itself", async ({ page }) => {
        await visit(page, "/");
        await openMenu(page);
        await page
            .locator("#mobile-menu")
            .getByRole("link", { name: /^About/ })
            .click();
        await expect(page).toHaveURL("/about");
        await expect(page.locator("#mobile-menu")).toHaveAttribute("data-open", "false");
        await expect(page.locator(".page-shell")).not.toHaveAttribute("data-menu");
    });

    test("Escape closes it and focus returns to the button", async ({ page }) => {
        await visit(page, "/");
        await openMenu(page);
        await page.keyboard.press("Escape");
        await expect(page.locator(".page-shell")).not.toHaveAttribute("data-menu");
        await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
    });

    test("tapping the page closes it and keeps the scroll position", async ({ page }) => {
        await visit(page, "/");
        await page.evaluate(() => window.scrollTo({ top: 600, behavior: "instant" }));
        // A raw tap, because click() may scroll the page by itself.
        const box = await page.getByRole("button", { name: "Open menu" }).boundingBox();
        await page.touchscreen.tap((box?.x ?? 0) + 20, (box?.y ?? 0) + 20);
        await expect(page.getByRole("dialog", { name: "Menu" })).toBeVisible();
        const width = page.viewportSize()?.width ?? 0;
        await page.touchscreen.tap(width - 20, 400);
        await expect(page.locator(".page-shell")).not.toHaveAttribute("data-menu");
        expect(await page.evaluate(() => window.scrollY)).toBe(600);
    });

    test("the page behind it cannot be reached", async ({ page }) => {
        await visit(page, "/");
        await openMenu(page);
        for (let i = 0; i < 25; i++) {
            await page.keyboard.press("Tab");
            const trapped = await page.evaluate(
                () => !document.activeElement?.closest(".page-shell")
            );
            expect(trapped).toBe(true);
        }
    });

    test("survives being opened and closed quickly", async ({ page }) => {
        await visit(page, "/");
        for (let i = 0; i < 4; i++) {
            await page.getByRole("button", { name: "Open menu" }).click();
            await page.keyboard.press("Escape");
        }
        await expect(page.locator(".page-shell")).not.toHaveAttribute("data-menu");
        await expect(page.locator("html")).not.toHaveCSS("overflow-y", "hidden");
    });

    test("turning the phone to a wide screen closes it", async ({ page }) => {
        await visit(page, "/");
        await openMenu(page);
        await page.setViewportSize({ width: 1000, height: 420 });
        await expect(page.locator(".page-shell")).not.toHaveAttribute("data-menu");
    });
});

test.describe("page search", () => {
    test("opens with the keyboard, filters and goes to the page", async ({ page }) => {
        await visit(page, "/");
        await page.keyboard.press("Control+k");
        await expect(page.getByPlaceholder("Search pages…")).toBeFocused();
        await page.keyboard.type("resu");
        await expect(page.getByRole("option")).toHaveCount(1);
        await page.keyboard.press("Enter");
        await expect(page).toHaveURL("/resume");
    });

    test("says so when nothing matches, and Escape closes it", async ({ page }) => {
        await visit(page, "/");
        await page.keyboard.press("Control+k");
        await page.getByPlaceholder("Search pages…").fill("<script>alert(1)</script>");
        await expect(page.getByText("No page found.")).toBeVisible();
        await page.keyboard.press("Escape");
        await expect(page.getByRole("dialog", { name: "Go to page" })).toHaveCount(0);
    });
});

test("the theme choice survives a reload", async ({ page, isMobile }) => {
    await setTheme(page, "light");
    await visit(page, "/");
    if (isMobile) {
        await openMenu(page);
        await page.getByRole("button", { name: "Use dark mode" }).click();
    } else {
        await page.getByRole("switch", { name: "Dark mode" }).click();
    }
    await expect(page.locator("html")).toHaveClass(/dark/);
    await page.reload();
    await expect(page.locator("html")).toHaveClass(/dark/);
});

for (const colorScheme of ["light", "dark"] as const) {
    test(`the first visit follows a ${colorScheme} device`, async ({ page }) => {
        await page.emulateMedia({ colorScheme });
        await visit(page, "/");
        const isDark = await page.evaluate(() =>
            document.documentElement.classList.contains("dark")
        );
        expect(isDark).toBe(colorScheme === "dark");
    });
}
