const { chromium } = require('playwright');

class SignUpPage {
  constructor(page) {
    this.page = page;
        // Account Information section
    this.titleMrs = page.locator('#id_gender2'); // "Mrs." radio button
    this.password = page.locator('input[data-qa="password"]');
    this.days = page.locator('select[data-qa="days"]');
    this.months = page.locator('select[data-qa="months"]');
    this.years = page.locator('select[data-qa="years"]');
    this.newsletter = page.locator('#newsletter'); // Using ID selector
    this.specialOffers = page.locator('input[data-qa="optin"]');

    // Address Information section
    this.firstName = page.locator('input[data-qa="first_name"]');
    this.lastName = page.locator('input[data-qa="last_name"]');
    this.company = page.locator('input[data-qa="company"]');
    this.address1 = page.locator('input[data-qa="address"]');
    this.country = page.locator('select[data-qa="country"]');
    this.state = page.locator('input[data-qa="state"]');
    this.city = page.locator('input[data-qa="city"]');
    this.zipcode = page.locator('input[data-qa="zipcode"]');
    this.mobileNumber = page.locator('input[data-qa="mobile_number"]');

    // Final action
    this.createAccountButton = page.getByRole('button', { name: 'Create Account' });
    }

    async fillAccountInfo(data) {
    // Wait for the form to be ready
    await this.password.waitFor({ state: 'visible', timeout: 10000 });
    
    if (data['Title'] === 'Mrs.') await this.titleMrs.check();
    await this.password.fill(data['Password']);

    // DOB format: "15 March 1995"
    const [day, month, year] = data['DOB'].split(' ');
    await this.days.selectOption(day);
    await this.months.selectOption(month);
    await this.years.selectOption(year);

    if (data['Newsletter'] === 'Yes') await this.newsletter.check();
    if (data['Special offers'] === 'Yes') await this.specialOffers.check();
    } 

    async fillAddressDetails(data) {
    await this.firstName.scrollIntoViewIfNeeded();
    await this.firstName.fill(data['First Name']);
    await this.lastName.fill(data['Last Name']);
    await this.company.fill(data['Company']);
    await this.address1.fill(data['Address']);
    await this.country.selectOption(data['Country']);
    await this.state.fill(data['State']);
    await this.city.fill(data['City']);
    await this.zipcode.fill(data['Zipcode']);
    await this.mobileNumber.fill(data['Mobile Number']);
    }

    async createAccount() {
    await this.createAccountButton.click();
    }

}

module.exports = { SignUpPage };