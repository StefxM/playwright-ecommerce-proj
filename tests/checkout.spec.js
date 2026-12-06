
const { test, expect } = require('@playwright/test');

const { LoginPage } = require('/workspaces/playwright-ecommerce-proj/Pages/LoginPage.js');
const { ProductsPage } = require('/workspaces/playwright-ecommerce-proj/Pages/ProductPage.js');
const { CheckoutPage } = require('/workspaces/playwright-ecommerce-proj/Pages/CheckoutPage.js');

// Prepare a shopping cart before every test
test.beforeEach(async ({ page }) => {

    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);

    await loginPage.navigate();

    await loginPage.login('standard_user', 'secret_sauce');

    await productsPage.addBackpackToCart();

    await productsPage.openCart();

    await page.locator('[data-test="checkout"]').click();

});

// TEST 1: Successful checkout
test('Complete checkout successfully', async ({ page }) => {

    const checkoutPage = new CheckoutPage(page);

    await checkoutPage.enterCustomerInformation(
        'John',
        'Smith',
        '12345'
    );

    await checkoutPage.continueCheckout();

    // Verify order overview
    await expect(page).toHaveURL(/checkout-step-two/);

    await expect(checkoutPage.summaryItems).toHaveCount(1);

    // Complete purchase
    await checkoutPage.finishCheckout();

    // Verify order confirmation
    await expect(checkoutPage.completeHeader)
        .toHaveText('Thank you for your order!');

});

// TEST 2: Missing first name
test('Checkout with missing first name', async ({ page }) => {

    const checkoutPage = new CheckoutPage(page);

    await checkoutPage.enterCustomerInformation(
        '',
        'Smith',
        '12345'
    );

    await checkoutPage.continueCheckout();

    await expect(checkoutPage.errorMessage)
        .toContainText('First Name is required');

});

// TEST 3: Missing last name
test('Checkout with missing last name', async ({ page }) => {

    const checkoutPage = new CheckoutPage(page);

    await checkoutPage.enterCustomerInformation(
        'John',
        '',
        '12345'
    );

    await checkoutPage.continueCheckout();

    await expect(checkoutPage.errorMessage)
        .toContainText('Last Name is required');

});

// TEST 4: Missing postal code
test('Checkout with missing postal code', async ({ page }) => {

    const checkoutPage = new CheckoutPage(page);

    await checkoutPage.enterCustomerInformation(
        'John',
        'Smith',
        ''
    );

    await checkoutPage.continueCheckout();

    await expect(checkoutPage.errorMessage)
        .toContainText('Postal Code is required');

});
