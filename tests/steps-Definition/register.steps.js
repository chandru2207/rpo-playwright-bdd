import { createBdd } from "playwright-bdd";
import { test } from '../fixtures/fixture';
import { expect } from "@playwright/test";
const { Given, When, Then } = createBdd(test);


Given('User on the Register page {string}', async ({ registerpage }, url) => {
    await registerpage.navigate(url);
});

When('User leaves blank Name field', async ({ registerpage }) => {
    await registerpage.fillName('');
});

When('User enters Phone {string}', async ({ registerpage }, Phone) => {
    await registerpage.fillPhone(Phone);
});

When('User enters Password {string}', async ({ registerpage }, Password) => {
    await registerpage.fillPassword(Password);
});

When('User click on the Register button', async ({ registerpage }) => {
    await registerpage.clickRegister();
});

Then('User should get the error message', async ({ registerpage }, message) => {
    await expect(registerpage.error).toHaveText(message);
});
