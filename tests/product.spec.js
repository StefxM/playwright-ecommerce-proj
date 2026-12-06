
const { test, expect } = require('@playwright/test');

const { LoginPage } = require('/workspaces/playwright-ecommerce-proj/Pages');
const { ProductsPage } = require('/workspaces/playwright-ecommerce-proj/Pages/ProductPage.js');

test.beforeEach(async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login('standard_user', 'secret_sauce');

});

test('Verify products are displayed', async ({ page }) => {

    const productsPage = new ProductsPage(page);

    await expect(productsPage.inventoryList).toBeVisible();

    await expect(page.locator('.inventory_item')).toHaveCount(6);

});

test('Add product to shopping cart', async ({ page }) => {

    const productsPage = new ProductsPage(page);

    await productsPage.addBackpackToCart();

    await expect(productsPage.cartBadge).toHaveText('1');

});

test('Add two products to shopping cart', async ({ page }) => {

    const productsPage = new ProductsPage(page);

    await productsPage.addBackpackToCart();

    await page.locator(
        '[data-test="add-to-cart-sauce-labs-bike-light"]'
    ).click();

    await expect(productsPage.cartBadge).toHaveText('2');

});

test('Remove product from shopping cart', async ({ page }) => {

    const productsPage = new ProductsPage(page);

    await productsPage.addBackpackToCart();

    await productsPage.removeBackpackFromCart();

    await expect(productsPage.cartBadge).toHaveCount(0);

});

test('Verify product appears in shopping cart', async ({ page }) => {

    const productsPage = new ProductsPage(page);

    await productsPage.addBackpackToCart();

    await productsPage.openCart();

    await expect(page.locator('.cart_item')).toHaveCount(1);

    await expect(page.locator('.inventory_item_name'))
        .toHaveText('Sauce Labs Backpack');

});
