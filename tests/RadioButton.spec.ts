import { test, expect } from '@playwright/test';

test('should select a radio button', async ({ page }) => {
    await page.goto('https://demoqa.com/radio-button');

    // Select the "Yes" radio button
    await page.getByLabel('Yes').check();

    // Assert that the "Yes" radio button is checked
    await expect(page.getByLabel('Yes')).toBeChecked();

    // Optionally, check another radio button
    await page.getByLabel('Impressive').check();
    await expect(page.getByLabel('Impressive')).toBeChecked();

    // "No" radio button is disabled, so you can check its state
    await expect(page.getByLabel('No')).toBeDisabled();
});

