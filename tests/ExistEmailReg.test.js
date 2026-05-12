const { test, expect } = require('@playwright/test');
const { beforeTest, afterTest } = require('./utils/helpers');
const { LoginUserData } = require('../Data/Login_User_Data');
const Registration_Data = require('../Data/Registration_Data');


test.beforeEach(async ({ page }) => {
    await beforeTest(page); // Open homepage
});

test.afterEach(async ({ page }) => {
    await afterTest(page); // Close page
});

test('Register User with existing email', async ({ page }) => {
    const RegData = new Registration_Data(page);


    // Perform login steps
    await RegData.openSignupLogin(); // Open signup/login page
    await RegData.fillSignupForm('George95', 'George20@gmail.com'); // Enter name & unique email
    await RegData.ExistAccountCreatederrorsms();


    });