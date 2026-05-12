// tests/Registration.test.js
const { test, expect } = require('@playwright/test');
const { beforeTest, afterTest } = require('./utils/helpers');
const { LoginUserData } = require('../Data/Login_User_Data');

test.beforeEach(async ({ page }) => {
    await beforeTest(page); // Open homepage
});

test.afterEach(async ({ page }) => {
    await afterTest(page); // Close page
});

test('Login with valid credentials', async ({ page }) => {
    const loginPage = new LoginUserData(page);

    // Perform login steps
    await loginPage.goToLoginPage();
    await loginPage.enterEmail("George20@gmail.com");
    await loginPage.enterPassword("123123");
    await loginPage.clickLoginButton();

    // Verify login successful (navbar visible, logout link visible)
    await loginPage.verifyNavbarVisible();
    await expect(loginPage.logoutLink).toBeVisible();
});

test('Login and then logout', async ({ page }) => {
    const loginPage = new LoginUserData(page);

    // Login first
    await loginPage.login("George20@gmail.com", "123123");

    // Logout
    await loginPage.clickLogout();
});

test('Login with incorrect credentials', async ({ page }) => {
    const loginPage = new LoginUserData(page);

    // Try invalid login
    await loginPage.goToLoginPage();
    await loginPage.enterEmail("wrong@email.com");
    await loginPage.enterPassword("wrongpass");
    await loginPage.clickLoginButton();

    // Verify login failed (Signup/Login link still visible)
    await expect(loginPage.signupLoginLink).toBeVisible();
});
