import { createBdd } from "playwright-bdd";
import { test } from "../fixtures/fixture";
import { expect } from "@playwright/test";
import { connectDB, getOTP } from "../../utlis/db";
import { disconnect } from "process";
const { Given, Then, When } = createBdd(test);

Given('User on the login Page', async ({ loginpage, page }) => {
  await loginpage.navigate();
  await loginpage.loginpage();
});

When('User enter the valid phone {string} and password {string}', async ({ loginpage }, phone, password) => {
  await loginpage.login(phone, password);
});

When('User click on the login button', async ({ loginpage }) => {
  await loginpage.clickLogin();

});

Then('User should get the success message - {string}', async ({ loginpage, page }, message) => {
  await expect(page.locator(loginpage.success).first()).toContainText(message);
});

When('User click on the login button with blank fields', async ({ loginpage }) => {
  await loginpage.login('', '');
  await loginpage.clickLogin();
});

Then('User should get the error messages - {string} and {string}', async ({ loginpage, page }, error1, error2) => {
  const expectedErrors = [error1, error2]
  const errors = await page.$$(loginpage.errorlocator);

  for (const expectedError of expectedErrors) {
    let found = false;
    for (let error of errors) {
      const errortext = await error.textContent();
      if (errortext && errortext.includes(expectedError)) {
        found = true;
        break;
      }
    }
    await expect(found).toBeTruthy();
  }
});

Then('User should redirect to the Home Page', async ({ loginpage, page }) => {
  await expect(loginpage.successtext).toBeVisible();
  // await page.context().storageState({path: 'playwright/.auth/user.json'});
});
