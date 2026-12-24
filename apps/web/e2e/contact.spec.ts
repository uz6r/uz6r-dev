import type { Page } from "@playwright/test";
import { expect, isDeployed, test, visit } from "./fixtures";

const field = (page: Page, name: string) => page.getByRole("textbox", { name });

const fillIn = async (page: Page) => {
    await field(page, "Name").fill("Test Visitor");
    await field(page, "Email").fill("visitor@example.com");
    await field(page, "Message").fill("Hello there");
};

const send = (page: Page) => page.getByRole("button", { name: "Send" });

/** Answers the form's request in the browser, so nothing reaches the server. */
const answerWith = (page: Page, result: object, delay = 0) =>
    page.route("**/contact", async (route) => {
        if (route.request().method() !== "POST") return route.fallback();
        await new Promise((resolve) => setTimeout(resolve, delay));
        await route.fulfill({
            contentType: "text/x-component",
            body: `0:{"a":"$@1","f":"","b":""}\n1:${JSON.stringify(result)}\n`,
        });
    });

test("sending an empty form points to the first problem", async ({ page }) => {
    await visit(page, "/contact");
    await send(page).click();
    const name = field(page, "Name");
    await expect(name).toBeFocused();
    await expect(name).toHaveAttribute("aria-invalid", "true");
    await expect(name).toHaveAccessibleDescription("Name is required");
    await expect(page.getByRole("alert").filter({ hasText: "is required" })).toHaveCount(3);
});

test("a wrong email is explained after leaving the field, not while typing", async ({ page }) => {
    await visit(page, "/contact");
    await field(page, "Email").pressSequentially("nope");
    await expect(page.getByText("Invalid email")).toHaveCount(0);
    await field(page, "Message").focus();
    await expect(page.getByText("Invalid email")).toBeVisible();
    await field(page, "Email").fill("visitor@example.com");
    await expect(page.getByText("Invalid email")).toHaveCount(0);
});

test("spaces alone do not count as an answer", async ({ page }) => {
    await visit(page, "/contact");
    await fillIn(page);
    await field(page, "Message").fill("     ");
    await send(page).click();
    await expect(page.getByText("Message is required")).toBeVisible();
});

test("a sent message is confirmed and the form is cleared", async ({ page }) => {
    await answerWith(page, { ok: true });
    await visit(page, "/contact");
    await fillIn(page);
    await send(page).click();
    const toast = page.locator('[data-slot="toast"]');
    await expect(toast).toContainText("Message sent successfully.");
    // Clickable means it is in front of the page.
    await toast.click({ trial: true });
    await expect(field(page, "Name")).toHaveValue("");
    await expect(page.getByRole("alert").filter({ hasText: "is required" })).toHaveCount(0);
});

test("pressing send many times sends once", async ({ page }) => {
    let sent = 0;
    page.on("request", (request) => {
        if (request.method() === "POST" && request.url().endsWith("/contact")) sent++;
    });
    await answerWith(page, { ok: true }, 800);
    await visit(page, "/contact");
    await fillIn(page);
    await send(page).evaluate((button: HTMLButtonElement) => {
        for (let i = 0; i < 5; i++) button.click();
    });
    await expect(page.getByRole("button", { name: "Sending" })).toBeVisible();
    await expect(page.locator('[data-slot="toast"]')).toBeVisible();
    expect(sent).toBe(1);
});

test("a server failure keeps the message and stays until closed", async ({ page }) => {
    test.skip(isDeployed, "Never submits to the real site");
    await visit(page, "/contact");
    await fillIn(page);
    await send(page).click();
    const toast = page.locator('[data-slot="toast"]');
    await expect(toast).toContainText("could not be sent");
    await expect(toast).not.toContainText(/RESEND|API|key/i);
    await expect(field(page, "Message")).toHaveValue("Hello there");
    await toast.getByLabel("Close message").click();
    await expect(toast).toHaveCount(0);
});

test("losing the connection is explained", async ({ page, pageErrors }) => {
    await visit(page, "/contact");
    await fillIn(page);
    await page.route("**/contact", (route) => route.abort("internetdisconnected"));
    await send(page).click();
    await expect(page.locator('[data-slot="toast"]')).toContainText("could not be sent");
    await expect(field(page, "Message")).toHaveValue("Hello there");
    // The browser itself reports the lost request.
    pageErrors.length = 0;
});
