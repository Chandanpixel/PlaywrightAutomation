import { test, expect } from '@playwright/test';

test('Handle input boxes on demoqa.com/text-box', async ({ page }) => {
    // Navigate to the page
    await page.goto('https://demoqa.com/text-box');

    // Fill in the input fields
    await page.fill('#userName', 'John Doe');
    await page.fill('#userEmail', 'john.doe@example.com');
    await page.fill('#currentAddress', '123 Main St, City');
    await page.fill('#permanentAddress', '456 Another St, City');

    // Click the submit button
    await page.click('#submit');

    // Assert the output contains the entered values
    const output = page.locator('#output');
    const name = output.locator('#name');
    const email = output.locator('#email');
    const currentAddress = output.locator('#currentAddress');
    const permanentAddress = output.locator('#permanentAddress');

    await expect(output).toBeVisible();
    await expect(name).toHaveText('Name:John Doe');
    await expect(email).toHaveText('Email:john.doe@example.com');
    await expect(currentAddress).toHaveText('Current Address :123 Main St, City');

    // Alternatively, you can directly assert the text without creating separate locators
    await expect(page.locator('#output #name')).toHaveText('Name:John Doe');
    await expect(page.locator('#output #email')).toHaveText('Email:john.doe@example.com');
    await expect(page.locator('#output #currentAddress')).toHaveText('Current Address :123 Main St, City');
});