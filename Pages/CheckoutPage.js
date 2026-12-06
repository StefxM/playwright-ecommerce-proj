
class CheckoutPage {

    constructor(page) {
        this.page = page;

        // Customer information fields
        this.firstNameInput = page.locator('[data-test="firstName"]');
        this.lastNameInput = page.locator('[data-test="lastName"]');
        this.postalCodeInput = page.locator('[data-test="postalCode"]');

        // Checkout buttons
        this.continueButton = page.locator('[data-test="continue"]');
        this.finishButton = page.locator('[data-test="finish"]');

        // Checkout elements
        this.errorMessage = page.locator('[data-test="error"]');
        this.summaryItems = page.locator('.cart_item');
        this.completeHeader = page.locator('.complete-header');
    }

    // Enter customer information
    async enterCustomerInformation(firstName, lastName, postalCode) {
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.postalCodeInput.fill(postalCode);
    }

    // Continue to order overview
    async continueCheckout() {
        await this.continueButton.click();
    }

    // Complete purchase
    async finishCheckout() {
        await this.finishButton.click();
    }
}

module.exports = { CheckoutPage };
