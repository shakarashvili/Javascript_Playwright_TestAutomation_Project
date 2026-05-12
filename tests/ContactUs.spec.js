const { test, expect } = require('@playwright/test');
const { beforeTest, afterTest } = require('./utils/helpers');
const { ContactUsPage } = require('../Data/ContactUs_Data');

test.beforeEach(async ({ page }) => {
    await beforeTest(page); // Open homepage
});

test.afterEach(async ({ page }) => {
    await afterTest(page); // Close page
});

test('Contact Us Form Test', async ({ page }) => {

    const contactUsPage = new ContactUsPage(page);

    // Accept alert
    await contactUsPage.acceptAlert();

    // Open Contact Us page
    await contactUsPage.clickContactUs();

    // Fill form
    await contactUsPage.enterName('George95');
    await contactUsPage.enterEmail('George20@gmail.com');
    await contactUsPage.enterSubject('test');
    await contactUsPage.enterMessage('test2');

    // Upload file
    await contactUsPage.uploadFile(
        'C:/Users/user/Desktop/432.png'
    );

    // Submit form
    await contactUsPage.clickSubmit();

    // Wait 3 seconds
    await page.waitForTimeout(10000);

    // Success message locator
    const successMessage = page.locator('.status.alert.alert-success');

    // Validate success message is visible
    await expect(successMessage).toBeVisible();

    await successMessage.scrollIntoViewIfNeeded();

    await expect(successMessage)
    .toContainText('Success! Your details have been submitted successfully.');
});