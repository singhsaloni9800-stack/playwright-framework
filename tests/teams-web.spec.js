// const { test, expect } = require('@playwright/test');

// test.use({ storageState: 'auth.json' });

// test('Open Teams Activity', async ({ page }) => {
//   await page.goto('https://teams.microsoft.com');

//   const activity = page.getByRole('link', { name: 'Activity' });
//   await activity.click();

//   await page.pause();
// }); 


const { test, expect } = require('@playwright/test');

test.use({ storageState: 'auth.json' });
test('Click Activity tab', async ({ page }) => {
  await page.goto('https://teams.microsoft.com');
  await page.waitForLoadState('domcontentloaded');

 await page.waitForURL('https://teams.cloud.microsoft/',);
await page.getByRole('button', { name: 'Activity', exact: false }).click();
});

// await page.getByRole('button', { name: 'Teams (Ctrl+Shift+3)' }).click();
// await page.getByText('Mentions').click();
// await page.getByText('Mentions').click();