// const { test, expect } = require('@playwright/test');

// test.use({ storageState: 'auth.json' });

// test('Click Activity and Teams tabs', async ({ page }) => {
//   await page.goto('https://teams.microsoft.com');
  
//   // Wait for the URL redirect to finish
//   await page.waitForURL('**/teams.cloud.microsoft/**', { timeout: 60000 });

//   // 1. Click Activity
//   // Try using getByTestId or getByLabel as Teams buttons are very specific
//   const activityBtn = page.getByRole('button', { name: /Activity/i }).or(page.getByLabel(/Activity/i));
//   await activityBtn.first().waitFor({ state: 'visible' });
//   await activityBtn.first().click();

//   // 2. Click Teams
//   const teamsBtn = page.getByRole('button', { name: /Teams/i }).or(page.getByLabel(/Teams/i));
//   await teamsBtn.first().click();

  

//   // Pause here so you can see if it worked
//   await page.pause();
// });      




// const { test, expect } = require('@playwright/test');

// test.use({ storageState: 'auth.json' });

// test('Post a message in Teams channel', async ({ page }) => {
//   await page.goto('https://teams.microsoft.com');
  
//   // 1. Navigate to the Teams tab
//   const teamsBtn = page.getByRole('button', { name: /Teams/i }).or(page.getByLabel(/Teams/i));
//   await teamsBtn.first().click();

//   // 2. Click "Post in channel" or "Start a post" 
//   // (Teams UI often changes this name, so we use the locator you provided)
//   await page.getByRole('button', { name: 'Post in channel' }).click();

//   // 3. Locate the empty paragraph and type your message
//   // Using .first() in case there are multiple editor boxes
//   const editor = page.getByRole('paragraph').filter({ hasText: /^$/ }).first();
//   await editor.waitFor({ state: 'visible' });
//   await editor.fill('Hello Team! This is an automated post from Playwright.');

//   // 4. Click the final "Post" button to send it
//   await page.getByRole('button', { name: 'Post', exact: true }).click();

//   // Optional: Pause to verify the post appears
//   await page.pause();
// });




// const { test } = require('@playwright/test');

// test.use({ storageState: 'auth.json' });

// test('Add Polly tab in Channel testing P-A', async ({ page }) => {

//   await page.goto('https://teams.microsoft.com', {
//     waitUntil: 'domcontentloaded',
//     timeout: 60000
//   });

//   // Wait for redirect to actual app shell
//   await page.waitForURL(/teams\.cloud\.microsoft/);

//   // Teams UI lives in iframe
//   const frame = page.frameLocator('iframe[src*="teams"]').first();


//   // Open Teams from sidebar
//   await frame.getByRole('button', { name: /Teams/i }).click();

//   // Open your Team
//   await frame.getByText('P - Team', { exact: true }).click();

//   // Open your Channel
//   await frame.getByText('Channel testing P-A', { exact: true }).click();

//   await page.pause();

// })



    
  





const { test } = require('@playwright/test');

test.use({ storageState: 'auth.json' });

test('Open specific chat', async ({ page }) => {

  await page.goto('https://teams.microsoft.com', {
    waitUntil: 'domcontentloaded',
    timeout: 60000
  });

  await page.waitForURL(/teams\.cloud\.microsoft/);

  const frame = page.frameLocator('iframe[src*="teams"]').first();

  // Click Chat in sidebar
  await frame.getByRole('button', { name: /Chat/i }).click();

  // Wait chat list to load
  await frame.getByRole('textbox', { name: /Search/i }).waitFor({ state: 'visible' });

  // Open the specific chat
  await frame.getByText('Group call Android Test', { exact: true }).click();

  await page.pause();
});





