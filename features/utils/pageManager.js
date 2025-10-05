const { HomePage } = require('../pages/home.page');
const { LoginPage } = require('../pages/login.page');
const { CartPage } = require('../pages/cart.page');
const { SignUpPage } = require('../pages/signUp.page');
const { AccountCreatedPage } = require('../pages/accountCreated.page');

class PageManager {
    constructor(page) {
        this.page = page;
        this.homePage = new HomePage(page);
        this.loginPage = new LoginPage(page);
        this.cartPage = new CartPage(page);
        this.signUpPage = new SignUpPage(page);
        this.accountCreatedPage = new AccountCreatedPage(page);
    }

    getHomePage() {
        return this.homePage;
    }

    getLoginPage() {
        return this.loginPage;
    }

    getCartPage() {
        return this.cartPage;
    }

    getSignUpPage() {
        return this.signUpPage;
    }

    getAccountCreatedPage() {
        return this.accountCreatedPage;
    }
}

module.exports = { PageManager };