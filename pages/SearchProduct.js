export class SearchProduct {
    constructor(page) {
        this.page = page;

        this.searchBox = page.getByRole('textbox', { name: 'Search' })
        this.submitBtn = page.getByRole('banner').getByRole('button').filter({ hasText: /^$/ })
        this.noProductMessage = page.getByText('There is no product that matches the search criteria.')
    }

    async gotoHomePage() {
        await this.page.goto('http://localhost/opencart/upload/')
    }

    async productSearch(productName) {
        await this.searchBox.fill(productName);
        await this.submitBtn.click();
    }

    getProductLink(productName) {
        return this.page.locator('h4').getByRole('link',{name: productName, exact:true}).first()
    }
}