const { until } = require('selenium-webdriver');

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

        await this.driver.wait(
            until.elementIsVisible(element),
            10000
        );

        await this.driver.wait(
            until.elementIsEnabled(element),
            10000
        );

        await this.driver.executeScript(
            "arguments[0].scrollIntoView({block:'center'});",
            element
        );

        // Espera un momento para evitar clics prematuros
        await this.driver.sleep(300);

        // Clic nativo de Selenium
        await element.click();

    }

    async type(locator, text) {

        const element = await this.driver.wait(
            until.elementLocated(locator),
            10000
        );

        await this.driver.wait(
            until.elementIsVisible(element),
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