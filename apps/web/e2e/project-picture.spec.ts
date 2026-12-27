import { expect, test } from "@playwright/test";

for (const path of ["/", "/projects"]) {
    for (const theme of ["light", "dark"] as const) {
        test(`${path} shows the ${theme} picture of TracePace in ${theme} mode`, async ({
            page,
        }) => {
            await page.addInitScript((value) => localStorage.setItem("theme", value), theme);
            await page.goto(path);

            const picture = page.getByRole("img", { name: "TracePace home page" });
            await expect(picture).toHaveCount(1);
            await picture.scrollIntoViewIfNeeded();
            await expect(picture).toHaveJSProperty("complete", true);
            const file = theme === "light" ? /home-search-light\.webp/ : /home-search\.webp/;
            await expect(picture).toHaveAttribute("src", file);
        });
    }
}
