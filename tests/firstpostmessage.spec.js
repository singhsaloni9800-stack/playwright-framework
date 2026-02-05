//  const { test, expect } = require('@playwright/test');

// test.use({ storageState: 'auth.json' });

// test('Post a message in Teams channel', async ({ page }) => {
//   await page.goto('https://teams.microsoft.com');
  
  
//   const teamsBtn = page.getByRole('button', { name: /Teams/i }).or(page.getByLabel(/Teams/i));
//   await teamsBtn.first().click();
//   await page.getByRole('button', { name: 'Post in channel' }).click();

 
//   const editor = page.getByRole('paragraph').filter({ hasText: /^$/ }).first();
//   await editor.waitFor({ state: 'visible' });
//   await editor.fill('Hello Team! ');

  
//   await page.getByRole('button', { name: 'Post', exact: true }).click();

  
//   await page.pause();
// });




// const { test, expect } = require('@playwright/test');

// test.use({ storageState: 'auth.json' });

// test('Post a message in Teams channel', async ({ page }) => {

//     test.setTimeout(0);
//   await page.goto('https://teams.microsoft.com');
  
  
//   const teamsBtn = page.getByRole('button', { name: /Teams/i }).or(page.getByLabel(/Teams/i));
//   await teamsBtn.first().click();

//   const tabBtn = page.getByRole('tab', { name: 'Add a tab' })

//   await tabBtn.waitFor({ state: 'visible' });

//   await tabBtn.first().click()
  

//   await page.getByText('Apps').click()

//   await page.getByRole('textbox', { name: 'Search for apps' }).fill("Polly")

//   await page.getByRole('menuitem', { name: 'Polly icon Polly' }).click()

//   await page.getByTestId('tab-save-btn').click()



//   await page.pause()


// })



const { test, expect } = require('@playwright/test');

test.use({ storageState: 'auth.json' });

test('Post a message in Teams channel', async ({ page }) => {

    test.setTimeout(0);
  await page.goto('https://teams.microsoft.com');
  
  
  const teamsBtn = page.getByRole('button', { name: /Teams/i }).or(page.getByLabel(/Teams/i));
  await teamsBtn.first().click();

  await page.getByText('Channel testing P-A').click()

  await page.getByRole('tab', { name: 'Add a tab' }).click()
  await page.getByText('Apps').click()
  await page.getByRole('textbox', { name: 'Search for apps' }).fill("Polly")
  await page.getByRole('menuitem', { name: 'Polly icon Polly' }).click()
  await page.getByTestId('tab-save-btn').click()

  await page.pause()




})