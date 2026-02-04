import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://login.microsoftonline.com/common/oauth2/v2.0/authorize?client_id=5e3ce6c0-2b1f-4285-8d4b-75ee78787346&scope=openId%20profile%20openid%20offline_access&redirect_uri=https%3A%2F%2Fteams.microsoft.com%2Fv2&client-request-id=019c2831-b4a2-7a63-9cb9-a6813102673d&response_mode=fragment&response_type=code&x-client-SKU=msal.js.browser&x-client-VER=3.30.0&client_info=1&code_challenge=D__qFcAhMsNIKztfwsxG9On7NCTswNP2uBYZgyBQCc0&code_challenge_method=S256&nonce=019c2831-b4a3-7823-924e-f5609357d0b7&state=eyJpZCI6IjAxOWMyODMxLWI0YTMtN2IxZS04NDM4LTdlYjM3ZDNmZGMyZiIsIm1ldGEiOnsiaW50ZXJhY3Rpb25UeXBlIjoicmVkaXJlY3QifX0%3D%7Chttps%3A%2F%2Fteams.microsoft.com%2Fv2%2F%3Fenablemcasfort21%3Dtrue');
  await page.getByRole('textbox', { name: 'Enter your email, phone, or' }).click();
  await page.getByRole('textbox', { name: 'Enter your email, phone, or' }).fill('IrvinS@M365x66927192.OnMicrosoft.com');
  await page.getByRole('button', { name: 'Next' }).click();
  await page.getByRole('textbox', { name: 'Enter the password for irvins' }).click();
  await page.getByRole('textbox', { name: 'Enter the password for irvins' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Enter the password for irvins' }).fill('Ext@12345pass');
  await page.getByRole('textbox', { name: 'Enter the password for irvins' }).press('Enter');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.goto('https://login.microsoftonline.com/common/SAS/ProcessAuth');
  await page.getByRole('button', { name: 'Yes' }).click();
  await page.goto('https://teams.cloud.microsoft/');
  await page.getByRole('button', { name: 'Teams (Ctrl+Shift+3)' }).click();
  await page.getByText('Channel testing P-A').click();
  await page.getByText('Channel testing P-A').click();
  await page.getByText('Channel testing P-A').click();
  await page.getByText('Channel testing P-A').click();
  await page.getByText('Channel testing P-A').click();
  await page.locator('div').filter({ hasText: /^P - Team$/ }).nth(2).click();
  await page.getByText('P - Team').click();
  await page.getByText('Channel testing P-A').click();
  await page.getByRole('tab', { name: 'Add a tab' }).click();
  await page.getByText('Apps').click();
  await page.getByRole('button', { name: 'Close' }).click();
  await page.getByTestId('sc-channel-list-item-19:52d413e37f7b4152993ea6262302d27c@thread.tacv2').getByText('Channel testing P-A').click();
});