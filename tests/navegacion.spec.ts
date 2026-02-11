import { test, expect } from "@playwright/test";

test.describe("Navegacion", () => {

    test.beforeEach(async ({ page }) => {
        await page.goto("");
    });

    test("URL de la pagina", async ({ page }) => {
        const titulo = page.url();
        console.log(titulo);
        await expect(page).toHaveURL("https://tutorials.blassacademy.com/");
        // se obtuvo con getByText
        await page.getByText("Generics").click();
        // se obtuvo con SelectorHub
        // await page.locator("//div[normalize-space()='Generics']").click();

        /* para obtener un elemento por su locator se hace de la sig manera:
        page.locator(#id)                              ||  page.locator(#buttonId)
        page.locator(.class)                           ||  page.locator(.add_to_cart_btn)
        page.locator(tagname[attribute='value'])       ||  page.locator("div[data-test='hello world']")
        page.locator(//tagname[@attribute='value'])    ||  page.locator(//div[@image='test.png'])
        */

    });

});