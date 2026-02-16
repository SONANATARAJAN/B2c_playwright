const { test, expect } = require("@playwright/test");

async function loaderWait(page) {
  const loader = page.locator(
    "//div[@class='cygnet-wait-text' and text()='Please wait…']",
  );
  try {
    await loader.waitFor({ state: "hidden" });
  } catch (e) {}
}

   test("should login successfully", async ({ page }) => {
    await page.goto("https://localhost:10005/app/login", {
      waitUntil: "networkidle",
    });
    await expect(page.getByRole("button", { name: "Login" })).toBeVisible();
    await page.getByPlaceholder("Enter username").type("superadmin");
    await page.getByPlaceholder("Enter password").type("superadmin");
    await page.getByRole("button", { name: "Login" }).click();
    await expect(page).toHaveURL(/FMPage/);

    const sidebar = page.locator("//nav[@class='sidebar-nav']/div");
    const sidebarSize = await sidebar.count();
    for (let i = 3; i <= sidebarSize; i++) {
      await page.hover(`//nav[@class='sidebar-nav']/div[${i}]`);
      const childDropDown = page.locator(
        "//div[@class='dropdown-children']//a/span[2]",
      );
      const childDropDownSize = await childDropDown.count();

      for (let j = 1; j <= childDropDownSize; j++) {
        await page.hover(`//nav[@class='sidebar-nav']/div[${i}]`);
        await page
          .locator(`(//div[@class='dropdown-children']//a/span[2])[${j}]`)
          .click();
        await loaderWait(page);
        //div[@class='dropdown-group']//div[@class='dropdown-submenu']/div
        
      }
    }
  });

  test("Alarm Filtering", async ({ page }) => {
    await page.goto("https://localhost:10005/app/login", {
      waitUntil: "networkidle",
    });
    await expect(page.getByRole("button", { name: "Login" })).toBeVisible();
    await page.getByPlaceholder("Enter username").type("superadmin");
    await page.getByPlaceholder("Enter password").type("superadmin");
    await page.getByRole("button", { name: "Login" }).click();
    await expect(page).toHaveURL(/FMPage/);
      await loaderWait(page);

   await page.locator(".fa.fa-exclamation-triangle").hover();
   await page.locator("//span[normalize-space()='Alarms']").click();
    await loaderWait(page);
    //Click on the Object Type Filter
    await page.locator("//button[normalize-space()='Object Type']").click();


    const objectTypeOptions = page.locator("//div[@class='cygnet-dt-dropdown-content ']/div[@class='cygnet-dt-dropdown-item cygnet-dt-dropdown-item--checkbox']/label");
    const objectTypeOptionsCount = await objectTypeOptions.count();
            await page.locator("//button[normalize-space()='Object Type']").click();


    for (let i = 1; i <= objectTypeOptionsCount; i++) {
          await page.locator("//button[normalize-space()='Object Type']").click();

      const optionLabel = await page.locator(`(//div[@class='cygnet-dt-dropdown-content ']/div[@class='cygnet-dt-dropdown-item cygnet-dt-dropdown-item--checkbox']/label)[${i}]`).textContent();
      console.log(`Toggling Object Type Filter: ${optionLabel.trim()}`);
      await page.locator(`(//div[@class='cygnet-dt-dropdown-content ']/div[@class='cygnet-dt-dropdown-item cygnet-dt-dropdown-item--checkbox']/input)[${i}]`).click();
      await page.locator("circle[cx='11']").click();
      await loaderWait(page);

      await page.locator("//div[@class='cygnet-dt-multiselect-values']/div/span[@class='cygnet-badge-icon']").click()

    }

  });
 
