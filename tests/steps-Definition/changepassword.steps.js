import { createBdd } from 'playwright-bdd';
import { test } from '.././fixtures/fixture';
import { expect } from '@playwright/test';
const { Given, When, Then } = createBdd(test);

Given('User on the change password Page', async ({ passwordpage }) => {
  await passwordpage.changePasswordurl();
});

When('User leaves blank new password', async ({ passwordpage }) => {
  await passwordpage.fillNewPassword('');
});

When('User leaves blank confirm password', async ({ passwordpage }) => {
  await passwordpage.fillConfirmPasswrod('');
});

When('User click on the save button', async ({ passwordpage }) => {
  await passwordpage.clickSave();
});

Then('User should get the error message - {string} and {string}', async ({ passwordpage, page }, newpasserror, confpasserror) => {
  const expectedErrors = [newpasserror, confpasserror];
  const errors = await page.$$(passwordpage.errorloctor);
  for (const expectedError of expectedErrors) {
    let found = false;
    for (const error of errors) {
      let text = await error.textContent();
      if (text && text.includes(expectedError)) {
        found = true;
        break;
      }
    }
    await expect(found).toBeTruthy();
  }
});

When('User enters new password {string}', async ({ passwordpage }, password) => {
  await passwordpage.fillNewPassword(password);
});

When('User enters different confirm password {string}', async ({ passwordpage }, password) => {
  await passwordpage.fillConfirmPasswrod(password);
});

Then('User should get the error message - {string}', async ({ passwordpage }, message) => {
  await expect(passwordpage.error).toContainText(message);
});

When('User enters the invalid new password {string}', async ({ passwordpage }, password) => {
  await passwordpage.fillNewPassword(password);
});

When('User enters the invalid confirm password {string}', async ({ passwordpage }, password) => {
  await passwordpage.fillConfirmPasswrod(password);
});

When('User enters the valid new password {string}', async ({ passwordpage }, password) => {
  await passwordpage.fillNewPassword(password);
});

When('User enters the valid confirm password {string}', async ({ passwordpage }, password) => {
  await passwordpage.fillConfirmPasswrod(password);
});

Then('User should get the success dialog - {string}', async ({passwordpage}, message) => {
  await expect(passwordpage.dialog).toContainText('Your Password has been changed Successfully, login again!');
});

When('User click on Okay', async ({ passwordpage }) => {
  await passwordpage.clickOkay();
});

Then('User should redirect to the login page - {string}', async ({ page }, url) => {
  await expect(page).toHaveURL(new RegExp(url));
});
