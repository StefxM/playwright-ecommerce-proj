
class LoginPage {

    constructor(page) {
        this.page = page;

        // Website elements
        this.usernameInput = page.locator('[data-test="username"]');
        this.passwordInput = page.locator('[data-test="password"]');
        this.loginButton = page.locator('[data-test="login-button"]');
        this.errorMessage = page.locator('[data-test="error"]');
    }

    // Navigate to login page
    async navigate() {
        await this.page.goto('/');
    }

    // Login method
    async login(username, password) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

}

module.exports = { LoginPage };
