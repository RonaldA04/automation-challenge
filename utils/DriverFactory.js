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

                    console.log('Configurando Edge...');

                    const edgeOptions = new edge.Options();

                    edgeOptions.addArguments(
                        '--window-size=1920,1080'
                    );

                    console.log('Creando Edge Driver...');

                    driver = await new Builder()
                        .forBrowser('MicrosoftEdge')
                        .setEdgeOptions(edgeOptions)
                        .build();

                    break;

                case 'chrome':
                default:

                    console.log('Configurando Chrome...');

                    const chromeOptions = new chrome.Options();

                    // Deshabilita Password Manager y advertencias
                    chromeOptions.setUserPreferences({
                        "credentials_enable_service": false,
                        "profile.password_manager_enabled": false,
                        "profile.password_manager_leak_detection": false
                    });

                    chromeOptions.addArguments(
                        '--window-size=1920,1080',
                        '--disable-notifications',
                        '--disable-save-password-bubble',
                        '--disable-popup-blocking',
                        '--disable-features=PasswordLeakDetection',
                        '--disable-infobars'
                    );

                    console.log('Creando Chrome Driver...');

                    driver = await new Builder()
                        .forBrowser('chrome')
                        .setChromeOptions(chromeOptions)
                        .build();

                    break;
            }

            console.log('Driver creado correctamente.');

            await driver.manage().window().maximize();

            await driver.manage().setTimeouts({
                implicit: 5000,
                pageLoad: 15000,
                script: 15000
            });

            console.log('Timeouts configurados.');

            return driver;

        } catch (error) {

            console.error('===================================');
            console.error('ERROR CREANDO DRIVER');
            console.error('Mensaje:', error.message);
            console.error('Nombre:', error.name);
            console.error('Stack:');
            console.error(error.stack);

            if (error.cause) {
                console.error('Cause:');
                console.error(error.cause);
            }

            console.error('===================================');

            throw error;
        }
    }
}

module.exports = DriverFactory;