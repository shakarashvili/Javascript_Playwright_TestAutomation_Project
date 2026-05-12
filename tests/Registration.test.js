const { test, expect } = require('@playwright/test'); 
const { beforeTest, afterTest } = require('./utils/helpers');
const Registration_Data = require('../Data/Registration_Data'); // Importing your POM class

test.beforeEach(async ({ page }) => {
    await beforeTest(page); // Open homepage or setup environment (from utils/helpers)
});

test.afterEach(async ({ page }) => {
    await afterTest(page); // Cleanup (from utils/helpers)
});

test('Registration', async ({ page }) => {
    const RegData = new Registration_Data(page);

    // === Test Flow ===
    await RegData.openSignupLogin(); // Open signup/login page
    await RegData.fillSignupForm('John Doe', 'johndoe' + Date.now() + '@gmail.com'); // Enter name & unique email
    await RegData.selectGender(); // Choose gender
    await RegData.setPassword('StrongPass123!'); // Set password
    await RegData.selectBirthDate('10', '5', '1995'); // Select DOB (10 May 1995)
    await RegData.subscribeNewsletters(); // Subscribe to newsletters & offers
    await RegData.fillAddressDetails(
        'John',
        'Doe',
        'OpenAI',
        '123 Main Street',
        'Apt 45',
        'United States',
        'California',
        'Los Angeles',
        '90001',
        '+1234567890'
    ); // Fill address form
    await RegData.submitAccountCreation(); // Click "Create Account"

    // === Assertions ===
    await RegData.verifyAccountCreated(); // Verify account created successfully
    await RegData.continueAfterCreation(); // Continue after account creation

    // === Cleanup (optional) ===
    await RegData.logout(); // Log out from account
    await RegData.deleteAccount(); // Delete account to keep test repeatable
});

test('Register User with existing email', async ({ page }) => {
    const RegData = new Registration_Data(page);

    // === Test Flow ===
    await RegData.openSignupLogin(); // Open signup/login page
    await RegData.fillSignupForm('George95', 'George20@gmail.com'); // Enter name & unique email
    await RegData.ExistAccountCreatederrorsms();
    
    
});
