class ChangePasswordPage {
    constructor(page) {
        this.page = page;
        this.newpass = page.getByPlaceholder('Enter New Password');
        this.confirmpass = page.getByPlaceholder('Confirm Password');
        this.savebtn = page.getByRole('button', { name: 'Save' });
        this.errorloctor = '.MuiFormHelperText-root.Mui-error.MuiFormHelperText-sizeMedium.MuiFormHelperText-contained.mui-1if7nh2';
        this.error = page.locator(".MuiFormHelperText-root.Mui-error.MuiFormHelperText-sizeMedium.MuiFormHelperText-contained.mui-1if7nh2");
        //this.confirmerror = page.locator('p[id=":r1k:-helper-text"]');
        this.dialog = page.locator('div[role="dialog"]');
        this.okButton = this.dialog.getByRole('button', { name: 'Okay' });
        // this.successalert = page.locator('//div[@class="change-ps-model"] // p');
        // this.successokay = page.getByText('Okay');
    }

    async changePasswordurl() {
        await this.page.goto('https://dev.rpo.ae/en/settings/change-password');
    }

    async fillNewPassword(Newpassword) {
        await this.newpass.fill(Newpassword);
    }

    async fillConfirmPasswrod(ConfirmPassword) {
        await this.confirmpass.fill(ConfirmPassword);
    }

    async clickSave() {
        await this.savebtn.click();
    }

    async clickOkay() {
        await this.okButton.click();
    }
}

export { ChangePasswordPage };