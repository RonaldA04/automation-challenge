const { By } = require('selenium-webdriver');
const BasePage = require('./BasePage');

class CheckoutPage extends BasePage {

    constructor(driver) {

        super(driver);

        this.firstName = By.id('first-name');
        this.lastName = By.id('last-name');
        this.postalCode = By.id('postal-code');
        this.continueButton = By.id('continue');

    }

    async completeCheckout(firstName, lastName, postalCode) {

        await this.type(this.firstName, firstName);
        await this.type(this.lastName, lastName);
        await this.type(this.postalCode, postalCode);

        await this.click(this.continueButton);

    }

}

module.exports = CheckoutPage;