const { By } = require('selenium-webdriver');
const BasePage = require('./BasePage');

class CheckoutCompletePage extends BasePage {

    constructor(driver) {

        super(driver);

        this.completeHeader = By.css('.complete-header');

    }

    async getConfirmationMessage() {

        return await this.getText(this.completeHeader);

    }

}

module.exports = CheckoutCompletePage;