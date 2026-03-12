import { test, expect } from '@playwright/test';

test('Handle checkbox on demoqa.com', async ({ page }) => {
    // Navigate to the checkbox page
    await page.goto('https://demoqa.com/checkbox');

    // Expand the Home folder

    await page.click('//span[@class="rc-tree-switcher rc-tree-switcher_close"]');

    // Click the checkbox for "Desktop"
    await page.click('//span[@aria-label="Select Desktop"]');

    // Assert that the "Desktop" checkbox is checked
    const desktopCheckbox = page.locator('//span[@aria-label="Select Desktop"]');
    await expect(desktopCheckbox).toBeChecked();
});
