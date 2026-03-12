import { test, expect } from '@playwright/test';

test('NopCommerce Assertions Demo', async ({ page }) => {
    // 1. Go to NopCommerce demo site
    await page.goto('https://demo.nopcommerce.com/');

    // 1) expect(page).toHaveURL()
    await expect(page).toHaveURL('https://demo.nopcommerce.com/');

    // 2) expect(page).toHaveTitle()
    await expect(page).toHaveTitle(/nopCommerce demo store/i);

    // 3) expect(locator).toBeVisible()
    const searchBox = page.locator('input#small-searchterms');
    await expect(searchBox).toBeVisible();

    // 4) expect(locator).toBeEnabled()
    await expect(searchBox).toBeEnabled();

    expect.soft(searchBox).toBeVisible();
    //- this will not fail the test if the assertion fails, it will continue with the next steps
    
    const nonExistingElement = page.locator('input#non-existing');

    await expect.soft(nonExistingElement).toBeVisible(); // This will fail but the test will continue

    // 5) expect(locator).toBeChecked()
    // Go to register page to find a checkbox/radio
    await page.click('//a[@class="ico-register"]');
    const genderMale = page.locator('//input[@id="gender-male"]');
    await expect(genderMale).toBeVisible();
    await expect(genderMale).toBeEnabled();
    await genderMale.check();
    await expect(genderMale).toBeChecked();

    // 6) expect(locator).toHaveAttribute()
    await expect(searchBox).toHaveAttribute('type', 'text');

    // 7) expect(locator).toHaveText()
    const registerHeader = page.locator('//div[@class="page-title"]/h1');
    await expect(registerHeader).toHaveText('Register');

    // 8) expect(locator).toContainText()
    const footer = page.locator('div.footer');
    await expect(footer).toContainText('nopCommerce');

    // 9) expect(locator).toHaveValue(value)
    await searchBox.fill('laptop');
    await expect(searchBox).toHaveValue('laptop');

    // 10) expect(locator).toHaveCount()
    // Go back to home and count featured products
    await page.goto('https://demo.nopcommerce.com/');
    const productBoxes = page.locator('.product-item');
    await expect(productBoxes).toHaveCount(4); // Usually 4 featured products on home page
});