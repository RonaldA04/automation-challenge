const DriverFactory = require('../utils/DriverFactory');
const LoginPage = require('../pages/LoginPage');
const config = require('../config/config');

describe('Login - Casos Negativos', () => {

    let driver;
    let loginPage;

    beforeAll(async () => {
        driver = await DriverFactory.createDriver();
        loginPage = new LoginPage(driver);
    });

    afterAll(async () => {
        if (driver) {
            await driver.quit();
        }
    });

    test('Debe mostrar un mensaje de error con credenciales inválidas', async () => {

        // Arrange
        await loginPage.open();

        // Act
        await loginPage.login(
            config.credentials.web.username,
            'password_incorrecto'
        );

        // Assert
        expect(await loginPage.getErrorMessage())
            .toBe('Epic sadface: Username and password do not match any user in this service');

    });

});