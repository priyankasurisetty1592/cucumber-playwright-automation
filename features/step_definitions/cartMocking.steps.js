const { Given, When, Then, After } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { firefox } = require('playwright');
const { PageManager } = require('../utils/pageManager');

let browser, context, page, pm;

Given('I navigate to the home page for cart testing', async function () {
  browser = await firefox.launch({ headless: false });
  context = await browser.newContext();
  page = await context.newPage();
  pm = new PageManager(page);
  
  await pm.getHomePage().goToHomePage();
  await pm.getHomePage().handleConsentPopup();
  await page.waitForLoadState('networkidle');
});

Given('I mock the cart API to always return empty response', async function () {
  // Mock the cart page to always show empty cart regardless of actual cart state
  await page.route('**/view_cart', async route => {
    // Fetch the original response
    const response = await route.fetch();
    const body = await response.text();
    
    // Modify HTML to show empty cart - remove all cart items from tbody
    let modifiedBody = body.replace(/<tbody id="cart_info">[\s\S]*?<\/tbody>/g, '<tbody id="cart_info"></tbody>');
    
    // Ensure empty cart message is visible if it exists
    modifiedBody = modifiedBody.replace(/display:\s*none/g, 'display:block');
    
    await route.fulfill({
      status: 200,
      contentType: 'text/html',
      body: modifiedBody
    });
  });
  
  // Mock any cart-related API endpoints to return empty data
  await page.route('**/api/cart**', async route => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        items: [],
        total: 0,
        count: 0,
        message: 'Cart is empty'
      })
    });
  });
  
  console.log('Cart API mocked to always return empty response');
});

When('I add a product to the cart', async function () {
  // Navigate to products page
  await page.click('a[href="/products"]');
  await page.waitForLoadState('networkidle');
  
  // Add first product to cart
  await page.locator('.product-image-wrapper').first().scrollIntoViewIfNeeded();
  await page.locator('.product-overlay .add-to-cart').first().click({ force: true });
  
  // Wait for confirmation
  await page.waitForTimeout(2000);
  
  console.log('Product added to cart');
});

When('I navigate to the cart page', async function () {
  // Navigate directly to cart page
  await page.goto('https://www.automationexercise.com/view_cart');
  await page.waitForLoadState('networkidle');
  console.log('Navigated to cart page');
});

Then('I should see the empty cart message', async function () {
  // Wait for page to load
  await page.waitForTimeout(1000);
  
  // Check for empty cart indicators
  const cartTableRows = page.locator('#cart_info_table tbody#cart_info tr');
  const rowCount = await cartTableRows.count();
  
  // Verify no products in cart table
  expect(rowCount).toBe(0);
  console.log('Verified: Empty cart message displayed - No products in cart table');
});

Then('the cart should display zero items', async function () {
  // Verify cart table is empty
  const cartItems = page.locator('#cart_info_table tbody#cart_info tr');
  const itemCount = await cartItems.count();
  
  expect(itemCount).toBe(0);
  console.log(`Verified: Cart displays ${itemCount} items (expected 0)`);
});

After({ tags: '@cart' }, async function () {
  if (browser) {
    await browser.close();
    console.log('Browser closed');
  }
});
