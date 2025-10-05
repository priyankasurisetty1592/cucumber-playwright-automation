const { setDefaultTimeout } = require('@cucumber/cucumber');
setDefaultTimeout(30 * 1000); // 30 seconds

const { When, Then, Given, After } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { firefox } = require('playwright');
const { PageManager } = require('../utils/pageManager');

let browser, context, page, pm;

Given('I am on the home page', async function () {
  [browser] = await Promise.all([
    firefox.launch({ headless: false })
  ]);
  [context] = await Promise.all([
    browser.newContext()
  ]);
  [page] = await Promise.all([
    context.newPage()
  ]);
  pm = new PageManager(page);
  
  // Navigate and handle consent popup sequentially
  await pm.getHomePage().goToHomePage();
  await pm.getHomePage().handleConsentPopup();
  
  // Wait for page to be ready after consent
  await page.waitForLoadState('networkidle');
});

When('I click on the {string}', async function (buttonText) {
  await pm.getHomePage().clickSignupLogin();
});

When('I enter {string} as name and {string} as email', async function (name, email) {
  await pm.getLoginPage().enterSignUpDetails(name, email);
});

When('I enter {string} as email and {string} as password', async function (email, password) {
  await pm.getLoginPage().enterLoginDetails(email, password);
});

When('I logout from the application', async function () {
  await pm.getHomePage().logout();
});

When('I click on {string}', async function (buttonText) {
  if (buttonText === 'Signup') {
    await pm.getLoginPage().clickSignUp();
  } else if (buttonText === 'Login') {
    await pm.getLoginPage().clickLogIn();
  } else {
    await page.click(`text=${buttonText}`);
  }
});

When('I fill in the account information with:', async function (dataTable) {
  const data = dataTable.rowsHash();
  await pm.getSignUpPage().fillAccountInfo(data);
});

When('I fill in the address details with:', async function (dataTable) {
  const data = dataTable.rowsHash();
  await pm.getSignUpPage().fillAddressDetails(data);
});

When('I click {string}', async function (buttonText) {
  if (buttonText === 'Create Account') {
    await pm.getSignUpPage().createAccount();
  } else {
    await page.click(`text=${buttonText}`);
  }
});

Then('I should see {string} message', async function (message) {
  if (message === 'Account Created!') {
    const isOnPage = await pm.getAccountCreatedPage().verifyOnAccountCreatedPage();
    expect(isOnPage).toBe(true);
  } else {
    await expect(page.locator(`text=${message}`)).toBeVisible({ timeout: 10000 });
  }
});

Then('I should be logged in as {string}', async function (username) {
  // First click Continue button if we're on Account Created page
  await pm.getAccountCreatedPage().clickContinue();
  // Then verify the username is visible on the home page using locator from HomePage
  const usernameLocator = pm.getHomePage().getLoggedInUsername(username);
  await expect(usernameLocator).toBeVisible({ timeout: 10000 });
});

// After hook 123 to delete the created account and close browser after each scenario
After({ tags: 'not @cart' }, async function () {
  console.log('Running cleanup - deleting test account...');
  
  // Check if user is logged in by looking for delete account link
  const deleteAccountLink = page.locator('a[href="/delete_account"]');
  const isDeleteLinkVisible = await deleteAccountLink.isVisible({ timeout: 2000 }).catch(() => false);
  
  if (isDeleteLinkVisible) {
    // Click delete account
    await deleteAccountLink.click();
    await page.waitForLoadState('networkidle');
    console.log('Test account deleted successfully');
    
    // Click Continue button on Account Deleted page if present
    const continueButton = page.locator('a:has-text("Continue")');
    const isContinueVisible = await continueButton.isVisible({ timeout: 2000 }).catch(() => false);
    if (isContinueVisible) {
      await continueButton.click();
    }
  } else {
    console.log('Delete account link not found - account may not exist or user not logged in');
  }
  
  // Close browser
  if (browser) {
    await browser.close();
    console.log('Browser closed');
  }
});