import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('listitem').filter({ hasText: 'Alex Tst' }).locator('i').click();
  await page.getByRole('menuitem', { name: 'Logout' }).click();
});

//npx playwright codegen -o tests/MyTest.spec.js
// npx playwright test tests/MyTest.spec.js --headed --project=chromium
//npx playwright codegen --target=javascript/typescript/python.....
//npx playwright codegen --target=javascript -b chromium
//npx playwright codegen --target=javascript --browser=chromiumx 
//--device= iPhone 12
//--viewport="1920x1080"