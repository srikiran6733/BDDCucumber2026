import { test, expect } from '@playwright/test';

test('should load home page and verify title and URL', async ({ page }) => {
  await page.goto('https://demoblaze.com/');

  // Verify the title of the page
  
  await expect(page).toHaveTitle('STORE');

  // Verify the URL of the page
  await expect(page).toHaveURL('https://demoblaze.com/');
});
