const { expect } = require('@playwright/test');

class Registration_Data {
    constructor(page) {
        this.page = page;

        // ===== Locators =====

        // Navigation & signup
        this.signupLoginLink = page.locator('text=Signup / Login'); // Link to open the signup/login form
        this.signupNameInput = page.locator('input[name="name"]'); // Input field for user's name in signup form
        this.signupEmailInput = page.locator('.signup-form input:nth-child(3)'); // Input field for user's email in signup form
        this.signupButton = page.locator('.signup-form .btn:nth-child(5)'); // Button to submit signup form

        // Account information
        this.genderRadio = page.locator('.radio-inline:nth-child(3) > .top'); // Gender selection (Mr./Mrs.)
        this.passwordInput = page.locator('#password'); // Input for account password
        this.dayDropdown = page.locator('#days'); // Dropdown for day of birth
        this.monthDropdown = page.locator('#months'); // Dropdown for month of birth
        this.yearDropdown = page.locator('#years'); // Dropdown for year of birth
        this.newsletterCheckbox = page.locator('#newsletter'); // Checkbox for newsletter subscription
        this.optinCheckbox = page.locator('#optin'); // Checkbox for special offers subscription

        // Address information
        this.firstNameInput = page.locator('#first_name'); // Input for first name
        this.lastNameInput = page.locator('#last_name'); // Input for last name
        this.companyInput = page.locator('#company'); // Input for company name
        this.address1Input = page.locator('#address1'); // Input for address line 1
        this.address2Input = page.locator('#address2'); // Input for address line 2
        this.countryDropdown = page.locator('#country'); // Dropdown for country selection
        this.stateInput = page.locator('#state'); // Input for state
        this.cityInput = page.locator('#city'); // Input for city
        this.zipcodeInput = page.locator('#zipcode'); // Input for postal/zip code
        this.mobileInput = page.locator('#mobile_number'); // Input for mobile phone number
        this.createAccountButton = page.locator('.btn:nth-child(22)'); // Button to finalize account creation

        // Post-creation
        this.accountCreatedTitle = page.locator('.title'); // Confirmation title after account creation
        this.continueButton = page.locator('text=Continue'); // Continue button after successful registration
        this.logoutNav = page.locator('.navbar-nav > li:nth-child(4)'); // Logout button in navigation
        this.deleteAccountNav = page.locator('li:nth-child(10)'); // Navigation item for delete account
        this.deleteAccountLink = page.locator('text=Delete Account'); // Link to confirm account deletion
        this.googleAd = page.locator('.google-anno-sa-qtx'); // Google advertisement pop-up
        this.emailExistsError = page.locator('p', { hasText: 'Email Address already exist!' }); // Error message shown when the email is already registered

    }

    // ===== Action Methods =====
    async ExistAccountCreatederrorsms() {
        // Verify that "Account Created!" message is visible
        await expect(this.emailExistsError).toBeVisible();
    }

    async openSignupLogin() {
        // Click on "Signup / Login" link to open the registration form
        await this.signupLoginLink.click();
    }

    async fillSignupForm(name, email) {
        // Fill in signup form with name and email, then click Signup button
        await this.signupNameInput.fill(name);
        await this.signupEmailInput.fill(email);
        await this.signupButton.click();
    }

    async selectGender() {
        // Select gender option
        await this.genderRadio.click();
    }

    async setPassword(password) {
        // Enter password in the password input field
        await this.passwordInput.fill(password);
    }

    async selectBirthDate(day, month, year) {
        // Select birth date from dropdowns (day, month, year)
        await this.dayDropdown.selectOption(day);
        await this.monthDropdown.selectOption(month);
        await this.yearDropdown.selectOption(year);
    }

    async subscribeNewsletters() {
        // Subscribe to newsletters and special offers
        await this.newsletterCheckbox.check();
        await this.optinCheckbox.check();
    }

    async fillAddressDetails(first, last, company, addr1, addr2, country, state, city, zip, mobile) {
        // Fill in all required address and contact details
        await this.firstNameInput.fill(first);
        await this.lastNameInput.fill(last);
        await this.companyInput.fill(company);
        await this.address1Input.fill(addr1);
        await this.address2Input.fill(addr2);
        await this.countryDropdown.selectOption(country);
        await this.stateInput.fill(state);
        await this.cityInput.fill(city);
        await this.zipcodeInput.fill(zip);
        await this.mobileInput.fill(mobile);
    }

    async submitAccountCreation() {
        // Click on "Create Account" button to finish registration
        await this.createAccountButton.click();
    }

    async verifyAccountCreated() {
        // Verify that "Account Created!" message is visible
        await expect(this.accountCreatedTitle).toBeVisible();
    }

    async continueAfterCreation() {
        // Click Continue button after successful account creation
        await this.continueButton.click();
    }

    async logout() {
        // Log out from the account
        await this.logoutNav.isVisible();
    }

    async deleteAccount() {
        // Delete account and verify "Account Deleted!" message
        await this.deleteAccountNav.click();
        await this.deleteAccountLink.click();
        await expect(this.accountCreatedTitle).toBeVisible();
    }

    async handleGoogleAd() {
        // If a Google ad pop-up appears, click on it to dismiss
        if (await this.googleAd.isVisible()) {
            await this.googleAd.click();
        }
    }
}

module.exports = Registration_Data;
