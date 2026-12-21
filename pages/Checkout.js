import { expect } from "@playwright/test";

export class Checkout {
    constructor(page) {
        this.page = page;

        this.checkoutButton = page.locator('a.btn-primary', { hasText: 'Checkout' });
        this.checkoutHeading = page.locator('#content h1', { hasText: 'Checkout' });
        this.guestCheckoutOption = page.getByLabel('Guest Checkout');
        this.shippingAddress = page.locator('#input-shipping-address');

 
        this.shippingMethods = page.locator('#button-shipping-methods');
        this.flatShippingRadio = page.locator('#input-shipping-method-flat-flat');
        this.shippingContinueBtn = page.locator('#button-shipping-method');

  
        this.paymentMethods = page.locator('#button-payment-methods');
        this.paymentMethodRadio = page.locator('#input-payment-method-cod-cod');
        this.paymentContinueBtn = page.locator('#button-payment-method');

        this.confirmOrderBtn = page.getByRole('button', { name: 'Confirm Order' });
        this.totalAmountOnCheckoutPage = page.locator('tfoot tr').last().locator('td').last();

        // // Guest Checkout fields (matches payment_* or shipping_* automatically)
        this.firstName = page.locator('#input-firstname');
        this.lastName = page.locator('#input-lastname');
        this.email = page.locator('#input-email');
        this.address = page.locator('input[name="payment_address_1"], input[name="shipping_address_1"]').first();
        this.city = page.locator('input[name="payment_city"], input[name="shipping_city"]').first();
        this.postCode = page.locator('input[name="payment_postcode"], input[name="shipping_postcode"]').first();
        this.country = page.locator('select[name="payment_country_id"], select[name="shipping_country_id"]').first();
        this.state = page.locator('select[name="payment_zone_id"], select[name="shipping_zone_id"]').first();
        this.continueBtn = page.locator('#button-register');

        this.confirmMessage = page.getByRole('heading', { name: 'Your order has been placed!' });
    }

    async gotoHomePage() {
        await this.page.goto('http://localhost/opencart/upload/');
    }

    async gotoCheckoutPage() {
        await this.checkoutButton.click();
    }

  

    async checkout() {
        await this.shippingAddress.waitFor({ state: 'visible' });
        await this.shippingAddress.selectOption({ index: 1 });
        await this.page.waitForLoadState('networkidle');

        // Retry shipping modal until OpenCart closes it
        await expect(async () => {
            if (await this.page.locator('#modal-shipping').isHidden()) {
                await this.shippingMethods.click();
            }
            await this.flatShippingRadio.check();
            await this.shippingContinueBtn.click();
            await expect(this.page.locator('#modal-shipping')).toBeHidden({ timeout: 2000 });
        }).toPass();

        // Retry payment modal until OpenCart closes it
        await expect(async () => {
            if (await this.page.locator('#modal-payment').isHidden()) {
                await this.paymentMethods.click();
            }
            await this.paymentMethodRadio.check();
            await this.paymentContinueBtn.click();
            await expect(this.page.locator('#modal-payment')).toBeHidden({ timeout: 2000 });
        }).toPass();

        await this.confirmOrderBtn.click();
    }

    async userInfo(firstName, lastName, email) {
         await this.guestCheckoutOption.check();
        await this.firstName.fill(firstName);
        await this.lastName.fill(lastName);
        await this.email.fill(email);
        await this.address.fill('123 MG Road');
        await this.city.fill('Solapur');
        await this.country.selectOption('99');
        await this.state.locator('option[value="1493"]').waitFor({ state: 'attached' });
        await this.state.selectOption('1493');
        await this.postCode.fill('413005');

        await this.continueBtn.click();
        await expect(this.page.locator('.alert-success')).toBeVisible();

        // Retry shipping modal until OpenCart closes it
        await expect(async () => {
            if (await this.page.locator('#modal-shipping').isHidden()) {
                await this.shippingMethods.click();
            }
            await this.flatShippingRadio.check();
            await this.shippingContinueBtn.click();
            await expect(this.page.locator('#modal-shipping')).toBeHidden({ timeout: 2000 });
        }).toPass();

        // Retry payment modal until OpenCart closes it
        await expect(async () => {
            if (await this.page.locator('#modal-payment').isHidden()) {
                await this.paymentMethods.click();
            }
            await this.paymentMethodRadio.check();
            await this.paymentContinueBtn.click();
            await expect(this.page.locator('#modal-payment')).toBeHidden({ timeout: 2000 });
        }).toPass();

        await this.confirmOrderBtn.click();
    }
}
