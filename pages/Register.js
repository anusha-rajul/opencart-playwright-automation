export class Register{
    constructor(page) {
        this.page = page;
        
        this.myAccBtn = page.getByRole('button', { name: 'My Account' })
        this.registerBtn = page.getByRole('link', { name: 'Register' })
        this.firstName = page.getByRole('textbox', { name: '* First Name' })
        this.lastName = page.getByRole('textbox', { name: '* Last Name' })
        this.email = page.getByRole('textbox', { name: '* E-Mail' })
        this.password = page.getByRole('textbox', { name: '* Password' })
        this.agreeBtn = page.locator('input[name="agree"]')
        this.continueBtn = page.getByRole('button', { name: 'Continue' })

        this.successMessage = page.getByRole('heading', { name: 'Your Account Has Been Created!' })
        this.duplicateEmailAlert = page.getByText('Warning: E-Mail Address is already registered!')
        this.policyAlert = page.getByText('Warning: You must agree to Privacy Policy!')
    }

    async gotoRegPage() {
        await this.page.goto('http://localhost/opencart/upload/');
        await this.myAccBtn.click();
        await this.registerBtn.click();
    }

    async registerUser(firstName, lastName, email, password, agreePolicy = true) {
        await this.firstName.fill(firstName);
        await this.lastName.fill(lastName);
        await this.email.fill(email)
        await this.password.fill(password)
        if (agreePolicy) {
            await this.agreeBtn.check();
        }
        await this.continueBtn.click();
    }

}