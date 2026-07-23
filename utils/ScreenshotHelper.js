const fs = require('fs');
const path = require('path');
const { addAttach } = require('jest-html-reporters/helper');

class ScreenshotHelper {

    static async capture(driver, testName) {

        const image = await driver.takeScreenshot();

        const fileName = `${testName}-${Date.now()}.png`;

        const screenshotPath = path.join(
            __dirname,
            '..',
            'screenshots',
            fileName
        );

        fs.writeFileSync(screenshotPath, image, 'base64');

        // Adjuntar al reporte HTML
        await addAttach({
            attach: Buffer.from(image, 'base64'),
            description: `Screenshot - ${testName}`,
        });

        console.log(`📸 Screenshot guardado: ${fileName}`);

        return screenshotPath;
    }
}

module.exports = ScreenshotHelper;