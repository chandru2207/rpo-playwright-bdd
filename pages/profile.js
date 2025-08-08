
class ProfilePage {
    constructor(page) {
        this.page = page;
        this.editicon = page.locator('a[href="/settings/edit-profile"]');
        this.profile = page.locator('label[class="profile-image-upload"]');
        this.email = page.getByPlaceholder('Enter your email');
        this.save = page.getByRole('button', { name: 'Save' });
    }

    async navigate(url) {
        await this.page.goto(url);
    }

    async clickedit() {
        await this.editicon.click();
    }

    async uploadImage(image) {
        await this.profile.setInputFiles(image);
    }

    async updateEmail(Email) {
        await this.email.fill(Email);
    }

    async clickSave() {
        await this.save.click();
    }

}

export { ProfilePage };