import { test, expect } from "@playwright/test";

test.describe("Login", () => {

    test.beforeEach(async ({ page }) => {
        await page.goto("login");
    });

    test("Login de usuario", async ({ page }) => {
        // Iniciando sesion
        await page.getByRole("textbox", { name: "Usuario" }).fill("blass");
        await page.getByRole("textbox", { name: "Clave" }).fill("blass");
        await page.getByRole("button", { name: "Ingresar" }).click();

        // Validando mensaje de error
        await expect.soft(page.getByText("Usuario o clave incorrectos. Intente de nuevo.")).toBeVisible();
    });

    test("UI Test", async ({ page }) => {
        // Validando que los elementos de la pagina sean visibles
        await expect.soft(page.getByRole("textbox", { name: "Usuario" })).toBeVisible();
        await expect.soft(page.getByRole("textbox", { name: "Clave" })).toBeVisible();
        await expect.soft(page.getByRole("textbox", { name: "Usuario" })).toBeEnabled();
        await expect.soft(page.getByRole("textbox", { name: "Clave" })).toBeEnabled();
        await expect.soft(page.getByRole("button", { name: "Ingresar" })).toBeVisible();
        await expect.soft(page.getByRole("button", { name: "Ingresar" })).toBeDisabled();
        await expect.soft(page.getByRole("heading", { name: "Login" })).toBeVisible();
    });


    test("Iniciar Sesion", async ({ page }) => {

        await expect(page).toHaveURL("https://tutorials.blassacademy.com/login");

        // Iniciando sesion
        await page.getByRole("textbox", { name: "Usuario" }).fill("blass_academy");
        await page.getByRole("textbox", { name: "Clave" }).fill("web_blass");
        await page.getByRole("button", { name: "Ingresar" }).click();

        // Validando mensaje de exito
        await expect.soft(page.getByRole("heading", { name: "Login Exitoso" })).toBeVisible();
        await expect.soft(page.getByText('Este es su intranet privada')).toBeVisible();
        await expect.soft(page.getByRole("button", { name: "Logout" })).toBeVisible();
        await expect.soft(page.getByRole("button", { name: "Logout" })).toBeEnabled();

    });
    test("Logout", async ({ page }) => {

        await expect(page).toHaveURL("https://tutorials.blassacademy.com/login");

        // Iniciando sesion
        await page.getByRole("textbox", { name: "Usuario" }).fill("blass_academy");
        await page.getByRole("textbox", { name: "Clave" }).fill("web_blass");
        await page.getByRole("button", { name: "Ingresar" }).click();

        // Validando mensaje de exito
        await expect.soft(page.getByRole("heading", { name: "Login Exitoso" })).toBeVisible();
        await expect.soft(page.getByText('Este es su intranet privada')).toBeVisible();
        await expect.soft(page.getByRole("button", { name: "Logout" })).toBeVisible();
        await expect.soft(page.getByRole("button", { name: "Logout" })).toBeEnabled();
        // Cerrando sesion
        await page.getByRole("button", { name: "Logout" }).click();
        // Verificar titulo de Inicio de Sesion
        await expect.soft(page.getByRole("heading", { name: "Login" })).toBeVisible();

    });

});