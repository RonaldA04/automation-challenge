const checkoutData = require('../data/checkout.json');
const DriverFactory = require('../utils/DriverFactory');
const LoginPage = require('../pages/LoginPage');
const InventoryPage = require('../pages/InventoryPage');
const CartPage = require('../pages/CartPage');
const CheckoutPage = require('../pages/CheckoutPage');
const CheckoutOverviewPage = require('../pages/CheckoutOverviewPage');
const CheckoutCompletePage = require('../pages/CheckoutCompletePage');
const config = require('../config/config');

describe('Purchase Flow', () => {

    let driver;
    let loginPage;
    let inventoryPage;
    let cartPage;
    let checkoutPage;
    let overviewPage;
    let completePage;

    beforeAll(async () => {

        driver = await DriverFactory.createDriver();

        loginPage = new LoginPage(driver);
        inventoryPage = new InventoryPage(driver);
        cartPage = new CartPage(driver);
        checkoutPage = new CheckoutPage(driver);
        overviewPage = new CheckoutOverviewPage(driver);
        completePage = new CheckoutCompletePage(driver);

    });

    afterAll(async () => {

        if (driver) {
            await driver.quit();
        }

    });

    test('Debe completar una compra exitosamente', async () => {

        // Login
        await loginPage.open();

        await loginPage.login(
            config.credentials.web.username,
            config.credentials.web.password
        );

        expect(await inventoryPage.getPageTitle()).toBe('Products');

        // Agregar producto
        await inventoryPage.addBackpackToCart();

        // Ir al carrito
        await inventoryPage.openCart();

        expect(await cartPage.getPageTitle()).toBe('Your Cart');

        // Checkout
        await cartPage.goToCheckout();

        await checkoutPage.completeCheckout(
        checkoutData.firstName,
        checkoutData.lastName,
        checkoutData.postalCode
        );

        // Finalizar compra
        await overviewPage.finishOrder();

        // Validación final
        expect(
            await completePage.getConfirmationMessage()
        ).toBe('Thank you for your order!');

    });

});