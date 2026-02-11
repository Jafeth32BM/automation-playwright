import { test, expect } from "@playwright/test";

test.describe("Multiclic", () => {
    test.beforeEach(async ({ page }) => {
        // Ir a la pagina Multi Click
        await page.goto("multi-click");
    })

    test("Verificar contador en 0 y botones sin presionar", async ({ page }) => {
        // Verificar el contador en 0
        await expect(page.getByTestId("counter")).toHaveText("0");
        // Verificar que todos los botones digan "Hazme Click!"
        const botones = page.locator(".clickable-item");
        for (const boton of await botones.all()) {
            await expect(boton).toHaveText("Hazme Click!");
        }
    })

    test("Presionar todos los botones, verificar el contador en 9 y que los botones digan Gracias", async ({ page }) => {
        // Presionar todos los botones
        const botones = page.locator(".clickable-item");
        for (const boton of await botones.all()) {
            await boton.click();
            await expect.soft(boton).toHaveText("Gracias!");
        }

        // Verificar el contador en 9
        await expect(page.getByTestId("counter")).toHaveText("9");
    })
})