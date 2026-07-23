const { By } = require('selenium-webdriver');
const BasePage = require('./BasePage');

class CheckoutOverviewPage extends BasePage {

    constructor(driver) {

        super(driver);

        this.finishButton = By.id('finish');

    }

    async finishOrder() {

        await this.click(this.finishButton);

    }

}

module.exports = CheckoutOverviewPage;