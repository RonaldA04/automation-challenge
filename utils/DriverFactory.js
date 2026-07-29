const { Builder } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');
const edge = require('selenium-webdriver/edge');
const config = require('../config/config');

class DriverFactory {

    static async createDriver() {

        let driver;

        switch (config.browser.toLowerCase()) {

            case 'edge':

                driver = await new Builder()
                    .forBrowser('MicrosoftEdge')
                    .setEdgeOptions(new edge.Options())
                    .build();

                break;

            case 'chrome':

            default:

                const options = new chrome.Options();

                options.addArguments(
                    '--headless=new',
                    '--no-sandbox',
                    '--disable-dev-shm-usage',
                    '--disable-gpu',
                    '--window-size=1920,1080'
                );

                driver = await new Builder()
                    .forBrowser('chrome')
                    .setChromeOptions(options)
                    .build();

                break;
        }

        // Configuración común para cualquier navegador
        await driver.manage().window().maximize();

        await driver.manage().setTimeouts({
            implicit: 5000,
            pageLoad: 15000,
            script: 15000
        });

        return driver;
    }

}

module.exports = DriverFactory;