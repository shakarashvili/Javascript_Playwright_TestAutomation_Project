class ContactUsPage {
    constructor(page) {
        this.page = page;

        // Locators
        this.contactUsButton = page.locator('a[href="/contact_us"]');
        this.nameInput = page.locator('input[name="name"]');
        this.emailInput = page.locator('input[name="email"]');
        this.subjectInput = page.locator('input[name="subject"]');
        this.messageInput = page.locator('#message');
        this.uploadFileInput = page.locator('input[name="upload_file"]');
        this.submitButton = page.locator('input[name="submit"]');
    }

    // Action Methods

    async clickContactUs() {
        await this.contactUsButton.click();
    }

    async enterName(name) {
        await this.nameInput.fill(name);
    }

    async enterEmail(email) {
        await this.emailInput.fill(email);
    }

    async enterSubject(subject) {
        await this.subjectInput.fill(subject);
    }

    async enterMessage(message) {
        await this.messageInput.fill(message);
    }

    async uploadFile(filePath) {
        await this.uploadFileInput.setInputFiles(filePath);
    }

    async clickSubmit() {

    // Scroll to submit button
    await this.submitButton.scrollIntoViewIfNeeded();

    // Wait before click
    await this.page.waitForTimeout(2000);

    // Click submit button
    await this.submitButton.click();

    // Wait after click
    await this.page.waitForTimeout(3000);
}

    async acceptAlert() {
        this.page.on('dialog', async dialog => {
            console.log(dialog.message());
            await dialog.accept();
        });
    }
}

module.exports = { ContactUsPage };