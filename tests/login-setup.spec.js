 const { test } = require('@playwright/test');

test('Login once and save session', async ({ page }) => {

  await page.goto('https://teams.cloud.com');

  await page.fill('input[type="email"]', 'YOUR_EMAIL');
  await page.click('input[type="submit"]');

  await page.fill('input[type="password"]', 'YOUR_PASSWORD');
  await page.click('input[type="submit"]');

  console.log('👉 Complete MFA manually...');
  await page.pause();   // Browser waits here

  await page.context().storageState({ path: 'storageState.json' });

  console.log('✅ Session saved!');
});
