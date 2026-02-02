 const { test, expect } = require('@playwright/test');
const testdata = require('../tests/testdata2.json');

test.describe('Login DDT Tests', () => {

  for (const data of testdata) {

    test(`Login data for : ${data.username}`, async ({ page }) => {

      await page.goto("https://the-internet.herokuapp.com/login");
      await page.locator('#username').fill(data.username);
      await page.locator('#password').fill(data.password);
      await page.getByRole('button', { name: "Login" }).click();

      const outcomeMessage = page.locator('#flash');
      await expect(outcomeMessage).toContainText(data.expected);

    });   // 🔥 THIS WAS THE MISSING PART

  }

});
