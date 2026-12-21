export class Login {
    constructor(page) {
        this.page = page;

        this.myAccBtn = page.getByRole('button', { name: 'My Account' })
        this.loginBtn = page.getByRole('link', { name: 'Login' })
        this.email = page.getByRole('textbox', { name: 'E-Mail Address' })
        this.password = page.getByRole('textbox', { name: 'Password' })
        this.submitBtn = page.getByRole('button', { name: 'Login' })
        this.logoutBtn = page.getByRole('link',{name:'Logout'})

        this.loginSuccess = page.locator('#content h1',{hasText:'My Account'})
        this.loginErrorMessage = page.getByText("Warning: No match for E-Mail Address and/or Password.")
        this.logoutMessage = page.getByRole('heading', {name: 'Account Logout', exact: true})

    }

    async gotoLoginPage() {
        await this.page.goto('http://localhost/opencart/upload/');
        await this.myAccBtn.click();
        await this.loginBtn.click();
    }

    async login(email, password) {
        await this.email.fill(email);
        await this.password.fill(password);
        await this.submitBtn.click();

    }

    async logout() {
        await this.myAccBtn.click();
        await this.logoutBtn.click()
    }
}