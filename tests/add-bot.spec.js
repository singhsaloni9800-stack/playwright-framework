   const { test, expect } = require('@playwright/test');
   
   test.use({ storageState: 'auth.json' });
   
   test('Post a message in Teams channel', async ({ page }) => {
   
       test.setTimeout(0);
     await page.goto('https://teams.microsoft.com');
     
     
     const teamsBtn = page.getByRole('button', { name: /Teams/i }).or(page.getByLabel(/Teams/i));
     await teamsBtn.first().click();
   
     await page.getByText('Channel testing P-A').click()

     await page.getByTestId('channel-add-apps-button').click()

     await page.getByRole('textbox',{name: 'Search for agents and bots'}).fill("Remind")

     await page.getByRole('button', { name: 'Post in channel' }).click()
     

     await page.getByRole('menuitem',{name:'Remind'}).click()

     await page.getByRole('button',{name:'Post'}).click()

     await page.pause()


   
     
   
   
   
   
   })