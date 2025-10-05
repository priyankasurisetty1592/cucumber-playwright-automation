

class HomePage {
  async handleConsentPopup() {
    try {
      // Wait for the consent dialog to appear
      await this.page.waitForSelector('button:has-text("Consent")', { timeout: 5000 });
      
      // Try clicking by button text in main page
      const consentButton = this.page.locator('button:has-text("Consent")');
      if (await consentButton.isVisible({ timeout: 2000 }).catch(() => false)) {
        await consentButton.click();
        await this.page.waitForTimeout(1000); // Wait for popup to close
        return;
      }
      
      // Check all frames (in case it's in an iframe)
      for (const frame of this.page.frames()) {
        const frameConsent = frame.locator('button:has-text("Consent")');
        if (await frameConsent.isVisible({ timeout: 1000 }).catch(() => false)) {
          await frameConsent.click();
          await this.page.waitForTimeout(1000);
          return;
        }
      }
      
      // Fallback: Use JavaScript to click the button
      await this.page.evaluate(() => {
        const buttons = Array.from(document.querySelectorAll('button'));
        const consentBtn = buttons.find(btn => btn.textContent.includes('Consent'));
        if (consentBtn) consentBtn.click();
      });
    } catch (error) {
      console.log('No consent popup found or already dismissed');
    }
  }
  constructor(page) {
    this.page = page;
    this.url = 'https://www.automationexercise.com/';
    // Use a robust selector for the Signup / Login button
  this.signupLoginLink = 'a[href="/login"]'; // Matches <a href="/login"><i class="fa fa-lock"></i> Signup / Login</a>
  this.logoutLink = 'a[href="/logout"]'; // Logout link
  this.deleteAccountLink = 'a[href="/delete_account"]'; // Delete Account link
  }
  
  getLoggedInUsername(username) {
    return this.page.getByText(username);
  }

  async goToHomePage() {
    await this.page.goto(this.url);
  }

  async clickSignupLogin() {
    await this.page.waitForSelector(this.signupLoginLink, { timeout: 15000 });
    await this.page.click(this.signupLoginLink, { force: true });
  }

  async logout() {
    await this.page.waitForSelector(this.logoutLink, { timeout: 15000 });
    await this.page.click(this.logoutLink);
    await this.page.waitForURL('**/login', { timeout: 10000 }); // Wait for redirect to login page
  }
}

module.exports = { HomePage };
