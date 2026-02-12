const { test, expect } = require("@playwright/test");
const { log } = require("node:console");

test("Login Page", async ({ page }) => {
  await page.goto("https://localhost:10005/app/login");
  log("Login page opened successfully");
  log("The URL");
  log(await page.url());
  await page
    .locator("input[placeholder='Enter username']")
    .type("superadmin");
  log("Username entered successfully");
  await page.getByPlaceholder("Enter password").type("superadmin");
  log("Password entered successfully");
  await page.locator("button[type='submit']").click();
  log("Login button clicked successfully");
  await expect(page).toHaveURL(/FMPage/);
  log("Login successful, navigated to the expected URL");
  //await page.screenshot({path: 'screenshots/login-page.png', fullPage: true});
  await page.locator("//button[normalize-space()='Object Type']").click();
  log("Object Type button clicked successfully");
  await page.locator("(//input[@type='checkbox'])[1]").click();
  log("First checkbox clicked successfully");
  await page.locator("button[class='columns-btn cygnet-dt-button-styles'] svg").click();
  log("Search button clicked successfully");
  await page.waitForTimeout(3000);
  await page.locator("//div[@class='cygnet-status-badge cygnet-status-badge-filter badge-Device badge-Default']//span[@class='cygnet-badge-icon']//*[name()='svg']",).click();
  log("Status badge icon clicked successfully");
  await page.locator("//button[normalize-space()='Object Type']").click();
  await page.locator("(//input[@type='checkbox'])[2]").click();
  log("Second checkbox clicked successfully");
  await page.locator("button[class='columns-btn cygnet-dt-button-styles'] svg").click();
  log("Search button clicked successfully");
   await page.waitForTimeout(3000);
  await page.locator("//div[@class='cygnet-dt-multiselect-values']//span[@class='cygnet-badge-icon']").click();
  log("Status badge icon clicked successfully");
  await page.locator("//button[normalize-space()='Object Type']").click();
  await page.locator("(//input[@type='checkbox'])[3]").click();
  log("Third checkbox clicked successfully");
  await page.locator("button[class='columns-btn cygnet-dt-button-styles'] svg").click();
  log("Search button clicked successfully");
  await page.waitForTimeout(3000);

  await page.locator("//div[@class='cygnet-dt-multiselect-values']//span[@class='cygnet-badge-icon']").click();
  log("Status badge icon clicked successfully");
  await page.locator("//button[normalize-space()='Object Type']").click();
  await page.locator("(//input[@type='checkbox'])[4]").click();
  log("Fourth checkbox clicked successfully");
  await page.locator("button[class='columns-btn cygnet-dt-button-styles'] svg").click();
  log("Search button clicked successfully");
  await page.waitForTimeout(3000);



  await page.locator("//div[@class='cygnet-dt-multiselect-values']//span[@class='cygnet-badge-icon']").click();
  log("Status badge icon clicked successfully");
  await page.locator("//button[normalize-space()='Object Type']").click();
  await page.locator("(//input[@type='checkbox'])[5]").click();
  log("Fifth checkbox clicked successfully");
  await page.locator("button[class='columns-btn cygnet-dt-button-styles'] svg").click();
  log("Search button clicked successfully");
    await page.locator("//div[@class='cygnet-dt-multiselect-values']//span[@class='cygnet-badge-icon']").click();
log("Status badge icon clicked successfully");
 
//domain Filter
await page.locator("//span[@class='fault-dropdown-arrow ']//*[name()='svg']").click();

 log("Domain filter dropdown clicked successfully");

// const domainItemsa = page.$$("//div[@class='fault-custom-dropdown-menu drop-down']/div")

// for(let i=0; i<(await domainItemsa).length;i++){
//    const domainItemText=await  domainItemsa[i].textContent()
//   log(`Domain filter item ${i+1}: ${domainItemText.trim()}`);
// }

const domainItems = page.locator("//div[@class='fault-custom-dropdown-menu drop-down']/div");

await domainItems.first().waitFor();

const count = await domainItems.count();

for (let i = 0; i < count; i++) {
  const text = await domainItems.nth(i).textContent();
  log(`Domain filter item ${i + 1}: ${text.trim()}`);
}





  await page.getByText('S', { exact: true }).click();
  await page.getByText('Logout').click();
  await page.getByRole('button', { name: 'Yes' }).click();


});
