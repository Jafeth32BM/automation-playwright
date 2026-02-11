import { expect, test } from "@playwright/test";

test.describe("Register", () => {
    test.beforeEach(async ({ page }) => {
        await page.goto("register");
    });

    test("Register UI", async ({ page }) => {
        // Preferencias - Deportes
        await expect.soft(page.getByRole("checkbox", { name: "Deportes" })).not.toBeChecked();
        await expect.soft(page.getByRole("checkbox", { name: "Deportes" })).toBeEnabled();
        await expect.soft(page.getByRole("checkbox", { name: "Deportes" })).toBeVisible();
        // Preferencias - Videojuegos
        await expect.soft(page.getByRole("checkbox", { name: "Videojuegos" })).not.toBeChecked();
        await expect.soft(page.getByRole("checkbox", { name: "Videojuegos" })).toBeEnabled();
        await expect.soft(page.getByRole("checkbox", { name: "Videojuegos" })).toBeVisible();
        // Preferencias - Peliculas
        await expect.soft(page.getByRole("checkbox", { name: "Peliculas" })).not.toBeChecked();
        await expect.soft(page.getByRole("checkbox", { name: "Peliculas" })).toBeEnabled();
        await expect.soft(page.getByRole("checkbox", { name: "Peliculas" })).toBeVisible();
        // Preferencias - Libros
        await expect.soft(page.getByRole("checkbox", { name: "Libros" })).not.toBeChecked();
        await expect.soft(page.getByRole("checkbox", { name: "Libros" })).toBeEnabled();
        await expect.soft(page.getByRole("checkbox", { name: "Libros" })).toBeVisible();

        // Frecuencia - Diario
        await expect.soft(page.getByRole("radio", { name: "Diario" })).not.toBeChecked();
        await expect.soft(page.getByRole("radio", { name: "Diario" })).toBeEnabled();
        await expect.soft(page.getByRole("radio", { name: "Diario" })).toBeVisible();
        // Frecuencia - Semanal
        await expect.soft(page.getByRole("radio", { name: "Semanal" })).not.toBeChecked();
        await expect.soft(page.getByRole("radio", { name: "Semanal" })).toBeEnabled();
        await expect.soft(page.getByRole("radio", { name: "Semanal" })).toBeVisible();
        // Frecuencia - Mensual
        await expect.soft(page.getByRole("radio", { name: "Mensual" })).not.toBeChecked();
        await expect.soft(page.getByRole("radio", { name: "Mensual" })).toBeEnabled();
        await expect.soft(page.getByRole("radio", { name: "Mensual" })).toBeVisible();

        // Boton - Registrarse
        await expect.soft(page.getByRole("button", { name: "Registrar" })).toBeVisible();
        await expect.soft(page.getByRole("button", { name: "Registrar" })).toBeDisabled();
    });

    test("Radio Semanal", async ({ page }) => {
        // Seleccionar frecuencia Semanal
        await page.getByRole("radio", { name: "Semanal" }).check();
        // Verificar Radio Semanal Seleccionado
        await expect.soft(page.getByRole("radio", { name: "Semanal" })).toBeChecked();
    });
    test("Chkbox Peliculas", async ({ page }) => {
        // Seleccionar Peliculas
        await page.getByRole("checkbox", { name: "Peliculas" }).check();
        // Verificar Peliculas Seleccionado
        await expect.soft(page.getByRole("checkbox", { name: "Peliculas" })).toBeChecked();
    });

    test("Todas las Preferencias", async ({ page }) => {
        const check = page.getByRole("checkbox");
        for (const chk of await check.all()) {
            await chk.check();
            await expect.soft(chk).toBeChecked();
        }
    })
});