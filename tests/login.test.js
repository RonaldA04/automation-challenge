const DriverFactory = require('../utils/DriverFactory');
const LoginPage = require('../pages/LoginPage');
const InventoryPage = require('../pages/InventoryPage');
const config = require('../config/config');

describe('Login', () => {

    let driver;
    let loginPage;
    let inventoryPage;

    beforeAll(async () => {

        driver = await DriverFactory.createDriver();

        loginPage = new LoginPage(driver);
        inventoryPage = new InventoryPage(driver);

    });

    afterAll(async () => {

        if (driver) {
            await driver.quit();
        }

    });

    test('Debe iniciar sesión correctamente', async () => {

        await loginPage.open();

        await loginPage.login(
            config.credentials.web.username,
            config.credentials.web.password
        );

        expect(await inventoryPage.getPageTitle()).toBe('Products');

        

    });

});