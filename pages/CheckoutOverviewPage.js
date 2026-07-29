const { By, until } = require('selenium-webdriver');
const BasePage = require('./BasePage');

class CheckoutOverviewPage extends BasePage {

    constructor(driver) {

        super(driver);

        this.pageTitle = By.css('.title');
        this.finishButton = By.id('finish');

    }

    async waitForPage() {

        await this.driver.wait(
            until.elementLocated(this.finishButton),
            15000
        );

        const button = await this.driver.findElement(this.finishButton);

        await this.driver.wait(
            until.elementIsVisible(button),
            15000
        );

    }

    async finishOrder() {

        await this.waitForPage();
        await this.click(this.finishButton);

    }

}

module.exports = CheckoutOverviewPage;