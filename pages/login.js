class LoginPage {
    constructor(page) {
        this.page = page;
        this.loginurl = page.locator('div[class="Login"]');
        this.phone = page.locator('#phoneNumber');
        this.password = page.getByPlaceholder('Password');
        this.loginbtn = page.locator('button[type="button"]').nth(1);
        this.success = page.locator('#notistack-snackbar');
        this.loginwithOTPurl = page.getByText('Login with OTP');
        this.sendOTP = page.getByText('Send OTP');
        this.OTPfield = page.getByPlaceholder('Enter OTP');
        this.verify = page.getByText('Verify').last();
        this.errorlocator = 'p[class="MuiFormHelperText-root Mui-error MuiFormHelperText-sizeMedium MuiFormHelperText-contained mui-1if7nh2"]';
        this.successtext = page.getByText('Buy your property')
    }


    async navigate() {
        await this.page.goto('/');
    }

    async loginpage() {
        await this.loginurl.click();
    }

    async login(phone, password) {
        await this.phone.fill(phone);
        await this.password.fill(password);
    }

    async loginwithOTP(phone) {
        await this.phone.fill(phone);
        await this.sendOTP.click();
    }

    async verifyOTP(otp) {
        await this.OTPfield.fill(otp);
        await this.verify.click();
    }

    async clickLogin() {
        await this.loginbtn.click();
    }

    async clickOTPurl() {
        await this.loginwithOTPurl.click();
    }

}

export { LoginPage };