import { chromium, test } from "@playwright/test";

test('Test to Launch the browser', async () => {

    // Create a browser instance
    const browser = await chromium.launch({
        headless: false, // Set to true for headless mode
        slowMo: 50,      // Slow down actions for better visibility
        args: ["--start-maximized"] // Launch browser maximized
        });
 
    // Create a browser Context

    const context = await browser.newContext();

    // Create a new page

    const page = await context.newPage();

    // load the URL

    await page.goto("https://www.qa.asp-access.com");

    const url = page.url();
    console.log("Page URL:", page.url());


    // Get the Title of the Page 
    console.log('Title of the page is ${ await page.title() }');


//    await page.close
//    await context.close



})