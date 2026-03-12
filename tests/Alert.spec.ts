import { test, expect } from '@playwright/test';

test('handle alert on demoqa', async ({ page }) => {
    await page.goto('https://demoqa.com/alerts');

    page.once('dialog', async dialog => {
        await dialog.accept();
    });

    await page.click('#alertButton');
    // There is no result text for this alert, but you can check that the page is still visible
    await expect(page).toHaveURL('https://demoqa.com/alerts');
});

// another test to handle confirm alert
test('handle confirm alert on demoqa', async ({ page }) => {
    await page.goto('https://demoqa.com/alerts');

    page.once('dialog', async dialog => {
        await dialog.accept();
    });

    await page.click('#confirmButton');
    // There is no result text for this alert, but you can check that the page is still visible
    await expect(page).toHaveURL('https://demoqa.com/alerts');
});
