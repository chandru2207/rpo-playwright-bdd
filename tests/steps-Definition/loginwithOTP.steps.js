import { createBdd } from 'playwright-bdd';
import { test } from '../fixtures/fixture';
import { connectDB, getOTP, disconnectDB } from '../../utlis/db';
const { Given, When, Then } = createBdd(test);


Given('User on the login Page and click login with OTP', async ({ loginpage }) => {
  await loginpage.navigate();
  await loginpage.loginpage();
  await loginpage.clickOTPurl();
});

When('User enter the valid phone {string} and click on Send OTP', async ({ loginpage, page }, phone) => {
  await loginpage.loginwithOTP(phone);
  await page.waitForTimeout(2000);
});

When('User enter the valid OTP for {string} and click on verify button', async ({ loginpage }, phone) => {
  await connectDB();
  const otp = await getOTP(phone);
  await disconnectDB();
  await loginpage.verifyOTP(otp);
});
