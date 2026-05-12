// tests/utils/helpers.js
async function beforeTest(page) {
    // Opens the base URL before each test
    await page.goto('https://www.automationexercise.com/');
}

async function afterTest(page) {
    // Closes the page after each test
    await page.close();
}

module.exports = { beforeTest, afterTest };
