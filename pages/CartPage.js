const { By } = require('selenium-webdriver');
const BasePage = require('./BasePage');

class CartPage extends BasePage {

    constructor(driver) {
        super(driver);

        this.pageTitle = By.css('.title');
        this.checkoutButton = By.id('checkout');
    }

    async getPageTitle() {
        return await this.getText(this.pageTitle);
    }

    async goToCheckout() {
        await this.click(this.checkoutButton);
    }

}

module.exports = CartPage;