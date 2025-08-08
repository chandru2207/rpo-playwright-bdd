import { test as Base } from 'playwright-bdd';
import { LoginPage } from '../../pages/login';
import { ProfilePage } from '../../pages/profile';
import { ChangePasswordPage } from '../../pages/changepassword';
import { ResgisterPage } from '../../pages/register';


export const test = Base.extend({
    loginpage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await use(loginPage);
    },
    profilepage: async ({ page }, use) => {
        const profilePage = new ProfilePage(page);
        await use(profilePage);
    },
    passwordpage: async ({ page }, use) => {
        const ChangePassPage = new ChangePasswordPage(page);
        await use(ChangePassPage);
    },
    registerpage: async ({ page }, use) => {
        const registerPage = new ResgisterPage(page);
        await use(registerPage);
    }
});