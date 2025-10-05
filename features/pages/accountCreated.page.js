class AccountCreatedPage {
  constructor(page) {
    this.page = page;

    // Locator for the "Account Created!" message
    this.accountCreatedMessage = page.locator('h2[data-qa="account-created"]');

    // Locator for the Continue button
    this.continueButton = page.getByRole('link', { name: 'Continue' });
  }

  // Method to verify we are on the "Account Created" page
  async verifyOnAccountCreatedPage() {
    await this.accountCreatedMessage.waitFor(); // wait until visible
    const text = await this.accountCreatedMessage.textContent();
    return text.includes('Account Created!');
  }

  // Method to click Continue and go to the Home page
  async clickContinue() {
    await this.continueButton.click();
    await this.page.waitForURL('https://www.automationexercise.com/'); // wait for home page
    return this.page.url() === 'https://www.automationexercise.com/';
  }
}

module.exports = { AccountCreatedPage };