 const { test, expect } = require('@playwright/test');

test.use({ storageState: 'auth.json' });

test("Open Channel testing P-A", async ({ page }) => {
    const channelLink = 'https://teams.microsoft.com/l/channel/19%3A52d413e37f7b4152993ea6262302d27c%40thread.tacv2/Channel%20testing%20P-A?groupId=9774fd3f-bb08-4b3d-8349-95a1fc60b423&tenantId=9f87aa2f-55c5-44e2-afd5-e9710a002e9e';

    // 1. Direct navigation (The "Open" step)
    await page.goto(channelLink);

    // 2. Handle the 'Use the web app instead' button if it appears
    const webAppButton = page.getByRole('button', { name: /Use the web app instead/i });
    if (await webAppButton.isVisible({ timeout: 5000 })) {
        await webAppButton.click();
    }

    // 3. Use your specific locator to verify the channel is open
    // We use .first() instead of .nth(1) because once you are IN the channel, 
    // it's usually the primary text on the screen.
    const channelTitle = page.locator('div').filter({ hasText: /^Channel testing P-A$/ }).first();
    
    // Wait for the channel name to be visible as a sign it loaded
    await channelTitle.waitFor({ state: 'visible', timeout: 30000 });

    // 4. Final check
    await expect(channelTitle).toBeVisible();
    console.log("Channel 'Channel testing P-A' is now open.");

    await page.pause();
    
});