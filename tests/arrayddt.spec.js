 const { test, expect } = require('@playwright/test');

const loginData = [
  { username: "standard_user", password: "secret_sauce", expected: "success" },
  { username: "locked_out_user", password: "secret_sauce", expected: "error" },
  { username: "problem_user", password: "secret_sauce", expected: "success" }
];

// Loop through each data set
loginData.forEach((data) => {

  test(`Login test for ${data.username}`, async ({ page }) => {

    // Step 1: Open website
    await page.goto('https://www.saucedemo.com/');

    // Step 2: Enter username & password from test data
    await page.locator('#user-name').fill(data.username);
    await page.locator('#password').fill(data.password);

    // Step 3: Click login
    await page.locator('#login-button').click();

    // Step 4: Assertion based on expected result
    if (data.expected === "success") {

      // Successful login validations
      await expect(page).toHaveURL(/inventory/);
      await expect(page.locator('.title')).toHaveText('Products');

    } else {

      // Error login validation
      await expect(page.locator('[data-test="error"]')).toBeVisible();

    }

  });

});
