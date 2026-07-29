const { By, until } = require('selenium-webdriver');
const BasePage = require('./BasePage');

class CheckoutPage extends BasePage {

    constructor(driver) {

        super(driver);

        this.firstName = By.id('first-name');
        this.lastName = By.id('last-name');
        this.postalCode = By.id('postal-code');
        this.continueButton = By.id('continue');
        this.pageTitle = By.css('.title');

    }

    async waitForPage() {

        await this.driver.wait(
            until.elementLocated(this.firstName),
            15000
        );

        const element = await this.driver.findElement(this.firstName);

        await this.driver.wait(
            until.elementIsVisible(element),
            15000
        );

    }

    async completeCheckout(firstName, lastName, postalCode) {

        await this.waitForPage();

        await this.type(this.firstName, firstName);
        await this.type(this.lastName, lastName);
        await this.type(this.postalCode, postalCode);

        await this.click(this.continueButton);

    }

}

module.exports = CheckoutPage;