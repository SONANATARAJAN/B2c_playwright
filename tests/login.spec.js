import { test, expect } from '@playwright/test';

test.use({
  ignoreHTTPSErrors: true
});

test('test', async ({ page }) => {
  await page.goto('https://localhost:10005/app/login');
   await page.getByRole('textbox', { name: 'Enter username' }).fill('superadmin');
   await page.getByRole('textbox', { name: 'Enter password' }).fill('superadmin');
  await page.getByRole('button', { name: 'Login' }).click();
   await page.getByRole('button', { name: 'Object Type' }).click();
  await page.getByRole('checkbox').first().check();
  await page.getByRole('button').nth(5).click();
  await page.getByRole('group', { name: 'Object Type' }).getByRole('img').click();
  await page.getByRole('button', { name: 'Object Type' }).click();
  await page.getByRole('checkbox').nth(1).check();
  await page.getByRole('button').nth(5).click();
  await page.waitForTimeout(3000);
  await page.getByText('S', { exact: true }).click();
  await page.getByText('Logout').click();
  await page.getByRole('button', { name: 'Yes' }).click();
});