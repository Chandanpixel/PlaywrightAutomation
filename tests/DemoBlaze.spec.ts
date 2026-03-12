import {test,expect} from '@playwright/test'

test('Login the page' ,async ({page}) => {

await page.goto("https://www.demoblaze.com/index.html");
const title= await page.title();
console.log(title);
await expect(page).toHaveTitle("STORE");
await expect(page).toHaveURL("https://www.demoblaze.com/index.html");

await expect(page.locator('.navbar-nav')).toBeVisible();
await page.locator('#login2').click();
await page.locator('#loginusername').fill('Chandanpixel');
await page.locator('#loginpassword').fill('Chandan123');
await page.locator("[onclick='logIn()']").click();
page.close();
})

test('Login the page by using getBy' ,async ({page}) => {

await page.goto("https://www.demoblaze.com/index.html");
await page.getByRole('button', { name: 'Log in' }).click();
await page.getByRole('textbox', { name: 'Username' }).fill('testuser');
await page.getByTitle('Username').fill('testuser');
await page.getByLabel('Username').fill('testuser');
await page.getByText('Username').fill('testuser');
await page.getByTestId('username-input').fill('testuser');
await page.getByPlaceholder('Username').fill('testuser');
await page.getByPlaceholder('Password').fill('testpassword');
await page.getByRole('button', { name: 'Log in' }).click();


})