
class ProductsPage {

    constructor(page) {
        this.page = page;

        // Product page elements
        this.inventoryList = page.locator('.inventory_list');

        this.cartIcon = page.locator('.shopping_cart_link');

        this.cartBadge = page.locator('.shopping_cart_badge');

        this.addBackpackButton = page.locator(
            '[data-test="add-to-cart-sauce-labs-backpack"]'
        );

        this.removeBackpackButton = page.locator(
            '[data-test="remove-sauce-labs-backpack"]'
        );

    }

    // Add backpack to cart
    async addBackpackToCart() {
        await this.addBackpackButton.click();
    }

    // Remove backpack from cart
    async removeBackpackFromCart() {
        await this.removeBackpackButton.click();
    }

    // Open shopping cart
    async openCart() {
        await this.cartIcon.click();
    }

}

module.exports = { ProductsPage };
