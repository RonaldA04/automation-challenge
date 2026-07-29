const { Builder } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');
const edge = require('selenium-webdriver/edge');
const config = require('../config/config');

class DriverFactory {

    static async createDriver() {

        let driver;

        console.log('===================================');
        console.log('Inicializando Driver...');
        console.log('Browser configurado:', config.browser);
        console.log('===================================');

        try {

            switch (config.browser.toLowerCase()) {

                case 'edge':

                    console.log('Configurando Microsoft Edge...');

                    const edgeOptions = new edge.Options();

                    edgeOptions.addArguments(
                        '--headless=new',
                        '--no-sandbox',
                        '--disable-dev-shm-usage',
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
                        '--no-sandbox',
                        '--disable-dev-shm-usage',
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

            console.log('Configurando ventana...');

            await driver.manage().window().maximize();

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
            console.error('ERROR AL CREAR EL DRIVER');
            console.error(error);
            console.error('===================================');

            throw error;
        }
    }
}

module.exports = DriverFactory;