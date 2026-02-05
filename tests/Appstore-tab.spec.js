 const { test, expect } = require('@playwright/test');
    
    test.use({ storageState: 'auth.json' });
    
    test('Post a message in Teams channel', async ({ page }) => {
    
        test.setTimeout(0);
      await page.goto('https://teams.microsoft.com');
      
      
    

      await page.getByRole('button',{name: 'Agents and apps'}).click()

      await page.getByRole('button',{name: 'See all Popular in your org'}).click()

      await page.getByText('YouTube',{exact: true}).click()

      await page.getByTestId('install-app-btn').click()
      
      await page.getByTestId('contextless-config-picker-search-input').fill("P")
      await page.getByText('Channel testing P-A').click()

      await page.getByTestId('go').click()
    
      
    
      
      await page.pause()
 
 
    
      
    
    
    
    
    })