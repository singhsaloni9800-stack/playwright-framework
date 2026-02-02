 const base = require('@playwright/test');

exports.test = base.test.extend({

  loggedInPage: async ({ page }, use) => {

    // Step 1: Open site
    await page.goto('https://www.saucedemo.com/');

    // Step 2: Login
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    // Step 3: Give logged in page to test
    await use(page);

    // Step 4: After test finishes
    await page.close();
  }

});

exports.expect = base.expect;
