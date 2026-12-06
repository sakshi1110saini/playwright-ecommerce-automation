
import { test, expect } from '@playwright/test';

test.describe('SauceDemo Login Tests', () => {

  test('Verify successful login', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username')
      .fill('standard_user');

    await page.getByPlaceholder('Password')
      .fill('secret_sauce');

    await page.getByRole('button', { name: 'Login' })
      .click();

    await expect(page).toHaveURL(/inventory.html/);

    await expect(
      page.getByText('Products', { exact: true })
    ).toBeVisible();

  });

  test('Verify login with invalid password', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username')
      .fill('standard_user');

    await page.getByPlaceholder('Password')
      .fill('wrong_password');

    await page.getByRole('button', { name: 'Login' })
      .click();

    await expect(page.locator('[data-test="error"]'))
      .toBeVisible();

  });

  test('Verify locked out user cannot login', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username')
      .fill('locked_out_user');

    await page.getByPlaceholder('Password')
      .fill('secret_sauce');

    await page.getByRole('button', { name: 'Login' })
      .click();

    await expect(page.locator('[data-test="error"]'))
      .toContainText('locked out');

  });

});
