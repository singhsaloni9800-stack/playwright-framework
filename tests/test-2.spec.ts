import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.amazon.com/');
  await page.getByRole('searchbox', { name: 'Search Amazon' }).click();
  await page.getByRole('searchbox', { name: 'Search Amazon' }).fill('water bottle');
  await page.getByRole('button', { name: 'Go', exact: true }).click();
  await page.getByRole('link', { name: 'items in cart' }).click();
  await page.getByRole('button', { name: 'Open All Categories Menu' }).click();
  await page.getByRole('button', { name: 'Electronics' }).click();
  await page.getByRole('link', { name: 'Headphones' }).click();
  await page.getByRole('button', { name: 'Open All Categories Menu' }).click();
  await page.getByRole('button', { name: 'Close menu' }).click();
  await page.getByRole('searchbox', { name: 'Search Amazon' }).click();
  await page.getByRole('searchbox', { name: 'Search Amazon' }).fill('bag');
  await page.getByRole('searchbox', { name: 'Search Amazon' }).fill('bag');
});