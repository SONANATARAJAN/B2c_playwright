const {test, expect} = require('@playwright/test');
const { log } = require('node:console');

test("Login Page",async({page})=> {
  await page.goto("https://localhost:10005/app/login");
  log("Login page opened successfully")
  log("The URL")
  log(await page.url())
  await page.locator("input[placeholder='Enter username']").type("superadmin");
  log("Username entered successfully")
  await page.getByPlaceholder("Enter password").type("superadmin");
  log("Password entered successfully")
  await page.locator("button[type='submit']").click();
  log("Login button clicked successfully")
  
} )
 