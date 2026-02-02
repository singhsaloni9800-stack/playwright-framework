const { test, expect } = require('@playwright/test');
const testdata = require('../tests/testdata.json');

testdata.forEach((data) => {

  test(`Login test for ${data.username}`, async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');
    await page.locator('//input[@name="user-name"]').fill(data.username);
    await page.locator('//input[@name="password"]').fill(data.password);
    await page.locator('#login-button').click();

  });

});
