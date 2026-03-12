Install playwright --- npm init playwright
Install node jS in your system 

// Start Project 
1. Open a file  -- create a folder 

2. import -import { test, expect } from '@playwright/test';

3.write the first code - 
test('Login the page' ,async ({page}) => {

await page.goto("https://www.demoblaze.com/index.html");
const title= await page.title();
console.log(title);
await expect(page).toHaveTitle("STORE");
await expect(page).toHaveURL("https://www.demoblaze.com/index.html");
})

playwright.congig > file is describes the in which browswer we need to execute our tests,
report, timeouts  and test directory 

4.To run the test 
1.npx playwright test --project=chromium --headed  FirstTest.spec.js
2.npx playwright test                 runs all tests on all browsers in headless mode
3.npx playwright test  MyTest1.spec.js            runs a specific test file
4.npx playwright test  MyTest1.spec.js  MyTest2.spec.js           runs the files specified
5.npx playwright test -g "test title"             runs test with the title
6.npx playwright test --project=chromium      runs on specific browser
7.npx playwright test --headed        runs tests in headed mode
8.npx playwright test --debug         debug tests
9.npx playwright test example.spec.js --debug           debug specific test file

--- To run particular testfile -- npx playwright test tests/UIBasics.specs.ts
--- To run in debug mode -- npx playwright test tests/UIBasics.spec.ts --debug

5.To open HTML generate report - npx playwright show-report

// Locators  ---- Locatig elements in playwright

CSS  - tagname#id  or #id

class attribute 
CSS - tagname.classname or .classname

based on attribute
CSS -[attribute='value']

---- Codegen tool---
to record the automate by using Codegen tool 
npx playwright codegen http:/google.com - openig the url 
npx playwright codegen -o tests/codegen.spec.ts  - create a folder and write the code inside the folder 

// Assertions
1) expect(page).toHaveURL()   Page has URL
2) expect(page).toHaveTitle()   Page has title
3) expect(locator).toBeVisible()  Element is visible
4) expect(locator).toBeEnabled()  Control is enabled
5) expect(locator).toBeChecked()  Radio/Checkbox is checked
6) expect(locator).toHaveAttribute() Element has attribute
7) expect(locator).toHaveText()  Element matches text
8) expect(locator).toContainText()  Element contains text
9) expect(locator).toHaveValue(value) Input has a value
10) expect(locator).toHaveCount()  List of elements has given length





