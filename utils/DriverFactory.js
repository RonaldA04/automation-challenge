const { Builder } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');
const edge = require('selenium-webdriver/edge');
const config = require('../config/config');

class DriverFactory {

    static async createDriver() {

        let driver;

        console.log('===================================');
        console.log('Inicializando Driver...');
        console.log('Node:', process.version);
        console.log('Selenium:', require('selenium-webdriver/package.json').version);
        console.log('Browser:', config.browser);
        console.log('===================================');

        try {

            switch ((config.browser || 'chrome').toLowerCase()) {

                case 'edge':

                    console.log('Configurando Microsoft Edge...');

                    const edgeOptions = new edge.Options();

                    edgeOptions.addArguments(
                        '--headless=new',
                        '--disable-gpu',
                        '--window-size=1920,1080'
                    );

                    console.log('Creando Edge Driver...');

                    driver = await new Builder()
                        .forBrowser('MicrosoftEdge')
                        .setEdgeOptions(edgeOptions)
                        .build();

                    console.log('Edge Driver creado correctamente.');

                    break;

                case 'chrome':
                default:

                    console.log('Configurando Google Chrome...');

                    const chromeOptions = new chrome.Options();

                    chromeOptions.addArguments(
                        '--headless=new',
                        '--disable-gpu',
                        '--window-size=1920,1080'
                    );

                    console.log('Creando Chrome Driver...');

                    driver = await new Builder()
                        .forBrowser('chrome')
                        .setChromeOptions(chromeOptions)
                        .build();

                    console.log('Chrome Driver creado correctamente.');

                    break;
            }

            console.log('Configurando timeouts...');

            await driver.manage().setTimeouts({
                implicit: 5000,
                pageLoad: 15000,
                script: 15000
            });

            console.log('Driver inicializado correctamente.');

            return driver;

        } catch (error) {

            console.error('===================================');
            console.error('ERROR CREANDO EL DRIVER');
            console.error('Mensaje:', error.message);
            console.error('Stack:', error.stack);
            console.error('===================================');

            throw error;
        }
    }
}

module.exports = DriverFactory;