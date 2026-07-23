const DriverFactory = require('../utils/DriverFactory');

describe('Browser Launch', () => {

    let driver;

    beforeAll(async () => {
        driver = await DriverFactory.createDriver();
    });

    afterAll(async () => {
        if (driver) {
            await driver.quit();
        }
    });

    test('Debe abrir SauceDemo', async () => {

        await driver.get('https://www.saucedemo.com');

        const title = await driver.getTitle();

        expect(title).toContain('Swag Labs');

    });

});