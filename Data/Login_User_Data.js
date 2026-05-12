// tests/pages/Login_User_Data.js
const { expect } = require('@playwright/test');

class LoginUserData {
    constructor(page) {
        this.page = page;

        // ===== Locators =====
        this.signupLoginLink = page.locator('text=Signup / Login'); // Top nav link to go to signup/login page
        this.emailField = page.locator('input[name="email"]').first();      // Email input field
        this.passwordField = page.locator('input[name="password"]');// Password input field
        this.loginButton = page.locator('.btn:nth-child(4)');       // Login button on the form
        this.navbar = page.locator('.navbar-nav');                  // Navbar container
        this.logoutLink = page.locator('text=Logout');              // Logout link in navbar
    }

    // ===== Actions =====

    async goToLoginPage() {
        // Click on "Signup / Login" link
        await this.signupLoginLink.click();
        await expect(this.page).toHaveURL(/.*login/); // verify that we are on login page
    }

    async enterEmail(email) {
        // Fill in email field
        await this.emailField.click();
        await this.emailField.fill(email);
    }

    async enterPassword(password) {
        // Fill in password field
        await this.passwordField.click();
        await this.passwordField.fill(password);
    }

    async clickLoginButton() {
        // Click on login button
        await this.loginButton.click();
    }

    async verifyNavbarVisible() {
        // Check that navbar is visible after login
        await expect(this.navbar).toBeVisible();
    }

    async clickLogout() {
        // Click on "Logout" link
        await this.logoutLink.click();
        // Verify that we are logged out (Signup/Login should be visible again)
        await expect(this.signupLoginLink).toBeVisible();
    }

    async login(email, password) {
        // Full login flow
        await this.goToLoginPage();
        await this.enterEmail(email);
        await this.enterPassword(password);
        await this.clickLoginButton();
        await this.verifyNavbarVisible();
    }
}

module.exports = { LoginUserData };
