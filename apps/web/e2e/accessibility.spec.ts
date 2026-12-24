import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";
import { expect, openMenu, overflow, PAGES, setTheme, test, visit } from "./fixtures";

const RULES = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"];

const scan = async (page: Page) => {
    const { violations } = await new AxeBuilder({ page }).withTags(RULES).analyze();
    return violations.flatMap(({ id, nodes }) =>
        nodes.map(({ target, failureSummary }) => `${id}: ${target.join(" ")} ${failureSummary}`)
    );
};

test.use({ contextOptions: { reducedMotion: "reduce" } });

for (const theme of ["light", "dark"] as const) {
    test.describe(`${theme} theme`, () => {
        test.beforeEach(({ page }) => setTheme(page, theme));

        for (const path of [...PAGES, "/nope"]) {
            test(`${path} has no accessibility problems`, async ({ page }) => {
                await visit(page, path);
                expect(await scan(page)).toEqual([]);
            });
        }

        test("every opened section on the athlete page is accessible", async ({ page }) => {
            await visit(page, "/athlete");
            // Opening one section can close another, so check after each one.
            for (const trigger of await page.locator("main button[aria-expanded]:visible").all()) {
                if ((await trigger.getAttribute("aria-expanded")) === "false") {
                    await trigger.click();
                }
                await expect(trigger).toHaveAttribute("aria-expanded", "true");
                expect(await scan(page)).toEqual([]);
            }
        });

        test("page search is accessible", async ({ page }) => {
            await visit(page, "/");
            await page.keyboard.press("Control+k");
            await expect(page.getByRole("dialog", { name: "Go to page" })).toBeVisible();
            expect(await scan(page)).toEqual([]);
        });

        test("form errors are accessible", async ({ page }) => {
            await visit(page, "/contact");
            await page.getByRole("button", { name: "Send" }).click();
            await expect(page.getByText("Name is required")).toBeVisible();
            expect(await scan(page)).toEqual([]);
        });

        test("the phone menu is accessible", async ({ page, isMobile }) => {
            test.skip(!isMobile, "The menu only exists on phones");
            await visit(page, "/");
            await openMenu(page);
            expect(await scan(page)).toEqual([]);
        });
    });
}

for (const path of [...PAGES, "/nope"]) {
    test(`${path} has one h1 and no skipped heading levels`, async ({ page }) => {
        await visit(page, path);
        const levels = await page
            .locator("h1:visible, h2:visible, h3:visible, h4:visible, h5:visible")
            .evaluateAll((headings) => headings.map(({ tagName }) => Number(tagName[1])));
        expect(levels.filter((level) => level === 1)).toHaveLength(1);
        levels.forEach((level, i) => expect(level).toBeLessThanOrEqual((levels[i - 1] ?? 0) + 1));
    });

    test(`${path} says when a link opens a new tab`, async ({ page }) => {
        await visit(page, path);
        for (const link of await page.locator('a[target="_blank"]').all()) {
            await expect(link).toHaveAccessibleName(/opens in a new tab/);
        }
    });
}

test("the first Tab offers a way past the header", async ({ page, isMobile }) => {
    test.skip(isMobile, "Keyboard test");
    await visit(page, "/about");
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: "Skip to content" });
    await expect(skip).toBeFocused();
    await expect(skip).toBeInViewport();
    await page.keyboard.press("Enter");
    await expect(page.locator("#content")).toBeFocused();
});

test("every Tab stop is visible, outlined and clear of the header", async ({ page, isMobile }) => {
    test.skip(isMobile, "Keyboard test");
    for (const path of ["/", "/contact", "/athlete", "/projects"]) {
        await visit(page, path);
        for (let i = 0; i < 60; i++) {
            await page.keyboard.press("Tab");
            const findProblem = () =>
                page.evaluate(() => {
                    const element = document.activeElement;
                    if (!element || element === document.body) return "end";
                    const box = element.getBoundingClientRect();
                    const header = document
                        .querySelector(".site-header-bar")
                        ?.getBoundingClientRect();
                    const { outlineStyle, boxShadow } = getComputedStyle(element);
                    const name = element.textContent || element.getAttribute("aria-label");
                    if (box.bottom < 0 || box.top > innerHeight) return `off screen: ${name}`;
                    if (!element.closest("header") && header && box.bottom < header.bottom)
                        return element.matches(".skip-link") ? null : `under the header: ${name}`;
                    if (outlineStyle === "none" && boxShadow === "none")
                        return `no outline: ${name}`;
                    return null;
                });
            if ((await findProblem()) === "end") break;
            await expect.poll(findProblem, path).toBeNull();
        }
    }
});

test("nothing is cut off on a tiny screen or at 200% text size", async ({ page, isMobile }) => {
    test.skip(isMobile, "Sizes are set by the test");
    for (const path of PAGES) {
        await page.setViewportSize({ width: 320, height: 256 });
        await visit(page, path);
        expect(await overflow(page), `${path} at 320px`).toBeLessThanOrEqual(0);
        await page.setViewportSize({ width: 1280, height: 800 });
        await page.addStyleTag({ content: "html { font-size: 200% !important }" });
        expect(await overflow(page), `${path} at 200% text`).toBeLessThanOrEqual(0);
    }
});

test("touch targets are at least 24px", async ({ page, isMobile }) => {
    test.skip(!isMobile, "Touch test");
    for (const path of PAGES) {
        await visit(page, path);
        const small = await page.locator("button:visible, nav a:visible").evaluateAll((elements) =>
            elements
                .map((element) => ({ element, box: element.getBoundingClientRect() }))
                .filter(({ box }) => box.width > 0 && Math.min(box.width, box.height) < 24)
                .map(({ element }) => element.outerHTML.slice(0, 120))
        );
        expect(small, path).toEqual([]);
    }
});

test("the changing job titles can be paused", async ({ browser, baseURL }) => {
    const context = await browser.newContext({ baseURL, reducedMotion: "no-preference" });
    const page = await context.newPage();
    await visit(page, "/");
    const titles = page.getByRole("button", { name: /Pause animation/ });
    await titles.click();
    await expect(titles).toHaveAttribute("aria-pressed", "true");
    const text = await titles.textContent();
    await page.waitForTimeout(3000);
    expect(await titles.textContent()).toBe(text);
    await context.close();
});

test("the job titles stay still for people who prefer less motion", async ({ page }) => {
    await visit(page, "/");
    await expect(page.getByRole("button", { name: /Pause animation/ })).toHaveCount(0);
    await expect(page.getByText("full stack developer", { exact: true })).toBeVisible();
});

test("controls keep an outline in Windows high contrast", async ({ page, isMobile }) => {
    await page.emulateMedia({ forcedColors: "active" });
    await visit(page, "/");
    if (isMobile) await openMenu(page);
    else await page.keyboard.press("Control+k");
    const surface = page.locator(isMobile ? ".menu-fill" : ".glass-card").first();
    await expect(surface).toHaveCSS("border-top-style", "solid");
});
