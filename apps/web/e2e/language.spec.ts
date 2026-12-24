import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import AxeBuilder from "@axe-core/playwright";
import { ms } from "../locales/ms";
import { expect, overflow, PAGES, test, visit } from "./fixtures";

const useMalay = async (page: Parameters<typeof visit>[0]) =>
    page.addInitScript(() => {
        if (!localStorage.getItem("language")) localStorage.setItem("language", "ms");
    });

test("English comes first, whatever the server is asked for", async ({ request }) => {
    const html = await (await request.get("/", { headers: { "Accept-Language": "ms" } })).text();
    expect(html).toContain('<html lang="en"');
    expect(html).toContain("Uzair</h1>");
    expect(html).not.toContain("Hubungi");
});

test("a device in English never downloads the Malay text", async ({ page }) => {
    const bodies: Promise<string>[] = [];
    page.on("response", (response) => {
        if (response.url().includes("/_next/static/")) bodies.push(response.text().catch(() => ""));
    });
    await visit(page, "/");
    await page.waitForLoadState("networkidle");
    expect((await Promise.all(bodies)).some((body) => body.includes("Sila isi nama"))).toBe(false);
});

test("the switch changes the language and remembers it", async ({ page }) => {
    await visit(page, "/contact");
    await page.getByRole("button", { name: "Bahasa Melayu" }).click();
    await expect(page.getByRole("heading", { level: 1, name: "Hubungi" })).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("lang", "ms");
    await page.reload();
    await expect(page.getByRole("heading", { level: 1, name: "Hubungi" })).toBeVisible();
    await page.getByRole("button", { name: "English" }).click();
    await expect(page.getByRole("heading", { level: 1, name: "Contact" })).toBeVisible();
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("a device in Malay gets Malay, until English is chosen", async ({ browser, baseURL }) => {
    const context = await browser.newContext({ baseURL, locale: "ms-MY" });
    const page = await context.newPage();
    await visit(page, "/about");
    await expect(page.getByRole("heading", { level: 1, name: "Tentang" })).toBeVisible();
    await page.getByRole("button", { name: "English" }).click();
    await page.reload();
    await page.waitForTimeout(500);
    await expect(page.getByRole("heading", { level: 1, name: "About" })).toBeVisible();
    await context.close();
});

test("the form explains problems in Malay", async ({ page }) => {
    await useMalay(page);
    await visit(page, "/contact");
    await page.getByRole("button", { name: "Hantar" }).click();
    await expect(page.getByRole("textbox", { name: "Nama" })).toHaveAccessibleDescription(
        "Sila isi nama"
    );
});

test("page search finds Malay and English names", async ({ page }) => {
    await useMalay(page);
    await visit(page, "/");
    await expect(page.locator("html")).toHaveAttribute("lang", "ms");
    await page.keyboard.press("Control+k");
    const input = page.getByPlaceholder("Cari halaman…");
    for (const query of ["hubungi", "contact"]) {
        await input.fill(query);
        await expect(page.getByRole("option").first()).toHaveText("Hubungi");
    }
});

for (const path of [...PAGES, "/nope"]) {
    test(`${path} in Malay is accessible and fits`, async ({ page }) => {
        await page.emulateMedia({ reducedMotion: "reduce" });
        await useMalay(page);
        await visit(page, path);
        await expect(page.locator("html")).toHaveAttribute("lang", "ms");
        const { violations } = await new AxeBuilder({ page }).analyze();
        expect(violations.map(({ id, nodes }) => [id, nodes[0]?.html])).toEqual([]);
        expect(await overflow(page)).toBeLessThanOrEqual(0);
    });
}

test("the phone menu is in Malay", async ({ page, isMobile }) => {
    test.skip(!isMobile, "The menu only exists on phones");
    await visit(page, "/");
    await page.getByRole("button", { name: "Bahasa Melayu" }).click();
    await page.getByRole("button", { name: "Buka menu" }).click();
    await expect(
        page.locator("#mobile-menu").getByRole("link", { name: /^Tentang/ })
    ).toBeVisible();
});

test("the header fits in Malay on a small laptop or tablet", async ({ page, isMobile }) => {
    test.skip(isMobile, "Phones use the menu");
    await useMalay(page);
    for (const width of [768, 820, 1024]) {
        await page.setViewportSize({ width, height: 800 });
        await visit(page, "/");
        await expect(page.locator("html")).toHaveAttribute("lang", "ms");
        const inside = await page.locator("header [role=switch]").evaluate((element) => {
            const nav = document.querySelector("header nav")?.getBoundingClientRect();
            const box = element.getBoundingClientRect();
            return box.right <= window.innerWidth && (nav?.right ?? 0) <= box.left;
        });
        expect(inside, `${width}px`).toBe(true);
        const heights = await page
            .locator("header nav a")
            .evaluateAll((links) => links.map((link) => link.getBoundingClientRect().height));
        expect(Math.max(...heights), `${width}px wraps`).toBeLessThan(30);
    }
});

test("every translation still belongs to text on the site", ({ isMobile }) => {
    test.skip(isMobile, "Reads files only");
    const source = ["app", "components", "data"]
        .flatMap((folder) =>
            readdirSync(folder, { recursive: true, encoding: "utf8" })
                .filter((file) => /\.tsx?$/.test(file))
                .map((file) => readFileSync(join(folder, file), "utf8"))
        )
        .join("\n")
        .replace(/\s+/g, " ");
    expect(Object.keys(ms).filter((text) => !source.includes(text))).toEqual([]);
});
