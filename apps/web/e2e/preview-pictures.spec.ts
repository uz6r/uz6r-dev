import { test } from "@playwright/test";

for (const [name, path] of [
    ["home", "/"],
    ["projects", "/projects"],
    ["case-study", "/projects/tracepace"],
] as const) {
    for (const theme of ["light", "dark"] as const) {
        test(`picture of ${name} in ${theme}`, async ({ page }, info) => {
            await page.addInitScript((value) => localStorage.setItem("theme", value), theme);
            await page.goto(path);
            for (const picture of await page.locator("main img:visible").all()) {
                await picture.scrollIntoViewIfNeeded();
                await page.waitForTimeout(500);
            }
            await page.evaluate(() => window.scrollTo(0, 0));
            await page.waitForTimeout(1200);
            await page.screenshot({
                path: `test-results/pictures/${name}-${theme}-${info.project.name}.png`,
                fullPage: true,
            });
        });
    }
}
