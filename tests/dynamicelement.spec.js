const { test, expect } = require('@playwright/test');

test('Handle dynamic controls', async ({ page }) => {

  await page.goto('https://the-internet.herokuapp.com/dynamic_controls');

  // 🔹 LOCATORS
  const checkbox = page.locator("//input[@id='checkbox']");
  const removeBtn = page.getByRole('button', { name: 'Remove' });
  const addBtn = page.getByRole('button', { name: 'Add' });
  const message = page.locator('#message');

  const inputBox = page.locator('input[type="text"]');
  const enableBtn = page.getByRole('button', { name: 'Enable' });

  // =======================
  // 🧩 TASK 1: REMOVE CHECKBOX
  // =======================

  await expect(checkbox).toBeVisible();
  await removeBtn.click();

  await expect(checkbox).toBeHidden(); // waits until gone
  await expect(message).toHaveText("It's gone!");

  // Add it back
  await addBtn.click();

  await expect(checkbox).toBeVisible();
  await expect(message).toHaveText("It's back!");

  // =======================
  // 🧩 TASK 2: ENABLE INPUT
  // =======================

  await expect(inputBox).toBeDisabled();
  await enableBtn.click();

  await expect(inputBox).toBeEnabled(); // waits automatically
  await expect(message).toHaveText("It's enabled!");

  await inputBox.fill('Playwright rocks 🚀');

});
