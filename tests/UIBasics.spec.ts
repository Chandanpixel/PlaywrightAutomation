import { test, expect, } from '@playwright/test';
import { describe } from 'node:test';

test('first playwright test', async ({browser,page}) =>
{
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
 console.log(await page.title());  // get title
await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");   // verify the title
await page.locator('#username').fill('rahulshettyacademy');
await page.locator("[type='password']").fill('learnings');
await page.locator('#signInBtn').click();


})


