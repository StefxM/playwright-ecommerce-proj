
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('/workspaces/playwright-ecommerce-proj/Pages/LoginPage.js');
const users = require('/workspaces/playwright-ecommerce-proj/test-data/users.json');

test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
});

test('Successful login with valid credentials', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.login(
        users.validUser.username,
        users.validUser.password
    );

    await expect(page).toHaveURL(/inventory/);

    await expect(page.locator('.inventory_list')).toBeVisible();

});

test('Unsuccessful login with invalid password', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.login(
    users.invalidUser.username,
    users.invalidUser.password
);

    await expect(loginPage.errorMessage)
        .toContainText('Username and password do not match');

});

test('Unsuccessful login with invalid username', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.login('wrong_user', 'secret_sauce');

    await expect(loginPage.errorMessage)
        .toContainText('Username and password do not match');

});

test('Login with empty username', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.login(
    users.emptyUsername.username,
    users.emptyUsername.password
);

    await expect(loginPage.errorMessage)
        .toContainText('Username is required');

});

test('Login with empty password', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.login('standard_user', '');

    await expect(loginPage.errorMessage)
        .toContainText('Password is required');

});


const invalidLoginScenarios = [
    {
        name: 'Invalid username',
        username: 'wrong_user',
        password: 'secret_sauce',
        expectedError: 'Username and password do not match'
    },
    {
        name: 'Invalid password',
        username: 'standard_user',
        password: 'wrong_password',
        expectedError: 'Username and password do not match'
    }
];

for (const scenario of invalidLoginScenarios) {

    test(`Data-driven login: ${scenario.name}`, async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.login(
            scenario.username,
            scenario.password
        );

        await expect(loginPage.errorMessage)
            .toContainText(scenario.expectedError);

    });

}
