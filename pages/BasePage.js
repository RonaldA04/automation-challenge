const { By, until } = require('selenium-webdriver');

class BasePage {

    constructor(driver) {
        this.driver = driver;
    }

    async open(url) {
        await this.driver.get(url);
    }

    async click(locator) {
        const element = await this.driver.wait(
            until.elementLocated(locator),
            10000
        );

        await element.click();
    }

    async type(locator, text) {
        const element = await this.driver.wait(
            until.elementLocated(locator),
            10000
        );

        await element.clear();
        await element.sendKeys(text);
    }

    async getText(locator) {
        const element = await this.driver.wait(
            until.elementLocated(locator),
            10000
        );

        return element.getText();
    }

    async isVisible(locator) {
        const element = await this.driver.wait(
            until.elementLocated(locator),
            10000
        );

        return element.isDisplayed();
    }

}

module.exports = BasePage;