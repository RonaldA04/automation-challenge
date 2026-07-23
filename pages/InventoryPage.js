const { By } = require('selenium-webdriver');
const BasePage = require('./BasePage');

class InventoryPage extends BasePage {

    constructor(driver) {

        super(driver);

        this.pageTitle = By.css('.title');

        this.backpackButton =
            By.id('add-to-cart-sauce-labs-backpack');

        this.cartButton =
            By.className('shopping_cart_link');

    }

    async getPageTitle() {
        return await this.getText(this.pageTitle);
    }

    async addBackpackToCart() {
        await this.click(this.backpackButton);
    }

    async openCart() {
        await this.click(this.cartButton);
    }

}

module.exports = InventoryPage;