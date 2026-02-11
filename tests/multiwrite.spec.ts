import { expect, test } from "@playwright/test";

test.describe("Multiwrite", () => {
    test.beforeEach(async ({ page }) => {
        await page.goto("multi-write");
    });
    test("Multiwrite UI", async ({ page }) => {
        // Colocar el mismo texto en todos los campos
        const campos = page.getByRole("textbox");
        const text = "Hola Mundo";
        for (const campo of await campos.all()) {
            await campo.fill(text);
        }

        // Validar con el boton
        await page.getByRole("button", { name: "Validar" }).click();
        // Verificar mensaje de exito
        await expect.soft(page.getByTestId("result")).toBeVisible();
        await expect.soft(page.getByTestId("result")).toContainText("Son Iguales");
    });
});

