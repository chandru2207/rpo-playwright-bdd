class ResgisterPage {
    constructor(page) {
        this.page = page;
        this.namefield = page.getByPlaceholder('Enter your name');
        this.phonefield = page.locator('#phoneNumber');
        this.passwordfield = page.getByPlaceholder('Password');
        this.registerbtn = page.getByRole('button', { name: 'Register' });
        this.error = page.locator('.MuiFormHelperText-root.Mui-error.MuiFormHelperText-sizeMedium.MuiFormHelperText-contained.mui-1if7nh2');
    }

    async navigate(url){
        await this.page.goto(url);
    }

    async fillName(Name){
        await this.namefield.fill(Name);
    }

    async fillPhone(Phone){
        await this.phonefield.fill(Phone);
    }

    async fillPassword(Password){
        await this.passwordfield.fill(Password);
    }

    async clickRegister(){
        await this.registerbtn.click();
    }

}

export { ResgisterPage };