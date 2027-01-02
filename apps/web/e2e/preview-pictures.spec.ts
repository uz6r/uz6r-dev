import { expect, test } from "@playwright/test";

for (const language of ["en", "ms"] as const) {
    for (const theme of ["light", "dark"] as const) {
        test(`picture of case study in ${language} ${theme}`, async ({ page }, info) => {
            await page.addInitScript(
                ({ mode, lang }) => {
                    localStorage.setItem("theme", mode);
                    localStorage.setItem("language", lang);
                },
                { mode: theme, lang: language }
            );
            await page.goto("/projects/tracepace");
            await expect(page.locator("html")).toHaveAttribute("lang", language);
            for (const picture of await page.locator("main figure img").all()) {
                await picture.scrollIntoViewIfNeeded();
                await expect
                    .poll(() => picture.evaluate((img: HTMLImageElement) => img.naturalWidth))
                    .toBeGreaterThan(0);
                await picture.evaluate((img: HTMLImageElement) => img.decode());
            }
            await page.evaluate(() => window.scrollTo(0, 0));
            await page.waitForTimeout(1200);
            await page.screenshot({
                path: `test-results/pictures/case-${language}-${theme}-${info.project.name}.png`,
                fullPage: true,
            });
        });
    }
}
