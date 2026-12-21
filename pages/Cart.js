export class Cart {
    constructor(page) {
        this.page = page;
        this.addToCartBtn = page.locator('button[title="Add to Cart"]').nth(1)
        this.homepageLogo = page.locator('#logo img')

        this.OpenCartPageBtn = page.getByRole('link', { name: 'Shopping Cart', description: 'Shopping Cart' })
        this.productQuantity = page.locator('input[name="quantity"]')
        this.updateBtn = page.getByRole('button', { name: 'Update' })
        this.totalAmount = page.getByRole('cell', { name: '$1,802.00' })
        this.totalamountOncartPage = page.locator("#checkout-total tr").last().locator('td').last();


        this.addToCartBtnWithOptions = page.locator('button[title="Add to Cart"]').nth(3)
        this.requiredOptions = page.getByLabel('Select')
        this.addToCartOnProductDetailsPage = page.locator('#button-cart')

        
        this.successMessage = page.getByText('Success: You have added iPhone to your shopping cart!')
        this.successMsgOnDetailsPage = page.getByText('Success: You have added Canon EOS 5D to your shopping cart!')
        this.quantityUpdateMessage = page.getByText('Success: You have modified your shopping cart!')

    }

    async goToHomePage() {
        await this.homepageLogo.click();
    }

    async addToCart() {
        await this.addToCartBtn.click();
    } 

    async gotoCartPage() {
        await this.OpenCartPageBtn.click();
    }

    async updateQuantity(quantity) {
        await this.productQuantity.fill(quantity);
        await this.updateBtn.click();
    }

    async addToCartFromDetailsPage() {
        await this.addToCartBtnWithOptions.click();
        await this.requiredOptions.selectOption({label:'Blue'});
        await this.addToCartOnProductDetailsPage.click();
    }

    async getTotalAmount() {
        return (await this.totalamountOncartPage.innerText()).trim();
    }
}