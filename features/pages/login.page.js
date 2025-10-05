const { chromium } = require('playwright');

class LoginPage {
  constructor(page) {
    this.page = page;
    this.signUpName = page.locator('input[data-qa="signup-name"]');
    this.signupEmail = page.locator('input[data-qa="signup-email"]');
    this.signUpButton = page.getByRole('button', { name : 'Signup'});
    this.loginEmail = page.locator('input[data-qa="login-email"]');
    this.loginPassword = page.locator('input[data-qa="login-password"]');
    this.logInButton = page.getByRole('button', { name : 'Login'});
  }

  async enterSignUpDetails(name, email) {
    await this.signUpName.waitFor({ state: 'visible', timeout: 15000 });
    await this.signupEmail.waitFor({ state: 'visible', timeout: 15000 });
    await this.page.waitForTimeout(500); // short delay for modal/animation
    await this.signUpName.fill(name);
    await this.signupEmail.fill(email);
  }
  async clickSignUp() {
    await this.signUpButton.click();
  }

  async enterLoginDetails(email, password) {
    await this.loginEmail.fill(email);
    await this.loginPassword.fill(password);
}

  async clickLogIn() {
    await this.loginEmail.fill(email);
    await this.loginPassword.fill(password);
    await this.logInButton.click();
  }

}

module.exports = { LoginPage };