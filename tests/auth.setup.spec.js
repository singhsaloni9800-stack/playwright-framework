const { test } = require('@playwright/test');

test('login and save auth', async ({ page }) => {
  // ✅ force navigation to resolve first
  await page.goto('https://teams.microsoft.com', { waitUntil: 'domcontentloaded' });

  // ✅ wait until Teams shell actually exists
  await page.waitForURL(/teams\.microsoft\.com/, { timeout: 60000 });

  // ✅ NOW pause (Inspector will open AND page will be loaded)
  await page.pause();

  // ✅ runs only after you press Resume
  await page.context().storageState({ path: 'auth.json' });
});