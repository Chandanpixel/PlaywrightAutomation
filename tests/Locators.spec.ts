import {test,expect} from '@playwright/test'
test('Locators' ,async ({page}) => {

    //click on the element by using locator property
    await page.goto("https://www.demoblaze.com/index.html");
    await page.locator('id=login2').click();
   
   // await page.click('#login2');

   // By Using CSS selector
    await page.locator('#loginusername').fill('Chandanpixel'); // by  using ID
    await page.locator("[type='password']").fill('Chandan123'); // by using attribute
    await page.locator("//input[@id='loginpassword']").fill('Chandan123'); //by using xpath

    await page.fill('#loginpassword','Chandan123');
    
    await page.locator('#loginpassword').fill('Chandan123');
    await page.locator("[onclick='logIn()']").click();

    // By using getBy
    await page.getByRole('button', { name: 'Log in' }).click();
    await page.getByRole('textbox', { name: 'Username' }).fill('Chandanpixel');
    await page.getByPlaceholder('Password').fill('Chandan123');
    await page.getByRole('button', { name: 'Log in' }).click();

    // // By using text
    // await page.getByText('Log in').click();
    // await page.getByText('Username').fill('Chandanpixel');
    // await page.getByText('Password').fill('Chandan123');
    // await page.getByText('Log in').click();

    // // By using label
    // await page.getByLabel('Username').fill('Chandanpixel');
    // await page.getByLabel('Password').fill('Chandan123');
    // await page.getByRole('button', { name: 'Log in' }).click();

    // // By using title
    // await page.getByTitle('Username').fill('Chandanpixel');
    // await page.getByTitle('Password').fill('Chandan123');
    // await page.getByRole('button', { name: 'Log in' }).click();

    // // By using test id
    // await page.getByTestId('username-input').fill('Chandanpixel');
    // await page.getByTestId('password-input').fill('Chandan123');
    // await page.getByRole('button', { name: 'Log in' }).click();

    // // By using placeholder
    // await page.getByPlaceholder('Username').fill('Chandanpixel');
    // await page.getByPlaceholder('Password').fill('Chandan123');
    // await page.getByRole('button', { name: 'Log in' }).click();

    // // By using nth
    // await page.locator('.form-control').nth(0).fill('Chandanpixel');
    // await page.locator('.form-control').nth(1).fill('Chandan123');
    // await page.getByRole('button', { name: 'Log in' }).click();

    // // By using first and last
    // await page.locator('.form-control').first().fill('Chandanpixel');
    // await page.locator('.form-control').last().fill('Chandan123');
    // await page.getByRole('button', { name: 'Log in' }).click();

    // // By using filter
    // await page.locator('.form-control').filter({ hasText: 'Username' }).fill('Chandanpixel');
    // await page.locator('.form-control').filter({ hasText: 'Password' }).fill('Chandan123');
    // await page.getByRole('button', { name: 'Log in' }).click();

  // verify the title after login
  await expect(page).toHaveTitle("STORE");

  // verify the URL after login
  await expect(page).toHaveURL("https://www.demoblaze.com/index.html");

  //verify the logout button is visible after login
  const logoutButton = page.locator("//a[@id='logout2']");
  await expect(logoutButton).toBeVisible();
  await logoutButton.click();
  await page.close();
  
    })

   // counting the number of links on the page
    test('Counting the number of links' ,async ({page}) => {
        await page.goto("https://www.demoblaze.com/index.html");
        const links =await page.$$('a');
        console.log("Number of links on the page: " + links.length);
    })

    // Locating multiple elements and print the text of all the links on the page
    
    test('Locating multiple element' ,async ({page}) => {
        await page.goto("https://www.demoblaze.com/index.html");
        const links =await page.$$('a');

        for (const link of links) {
            const linktext = await link.textContent();

            console.log(linktext);
        }
    })

    // capture all the product names on the page and print them in console
    test('Capturing all the product names' ,async ({page}) => {
        await page.goto("https://www.demoblaze.com/index.html");
        // Wait for the product links to be loaded
        await page.waitForSelector("//div[@id='tbodyid']//div/h4/a");
        const productNames = await page.$$("//div[@id='tbodyid']//div/h4/a");        

        for (const product of productNames) {
            const productName = await product.textContent();
            console.log(productName?.trim());
        }
    })
