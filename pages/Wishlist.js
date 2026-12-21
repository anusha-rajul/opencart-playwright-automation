export class Wishlist{
    constructor(page) {
        this.page = page;

        this.addToWishlistBtn = page.locator('button[title="Add to Wish List"]').first()
        this.wishlistPageBtn = page.locator('#wishlist-total')
        this.addToCartBtn = page.locator('tr').filter({hasText:'MacBook'}).getByRole('button', { name: 'Add to Cart' }).first()
        this.homepageLogo = page.locator('#logo img')
        this.closeAlertBtn = page.locator('#alert .btn-close');

        //reviews 
        this.productTitle = page.locator('#content').getByText('iPhone', { exact: true })
        this.reviewsTab = page.getByRole('tab', { name: 'Reviews' })
        this.reviewTextBox = page.getByRole('textbox', { name: '* Your Review' })
        this.radioButton = page.getByRole('radio').nth(2);
        this.continueButton = page.getByRole('button', { name: 'Continue' })
        

        this.successMsg = page.getByText('Success: You have added MacBook to your wish list!')
        this.successOnAddingToCart = page.getByText('Success: You have added MacBook to your shopping cart!')
        this.reviewSuccessMsg = page.getByText('Thank you for your review. It has been submitted to the webmaster for approval.')

        this.reviewTextError = page.getByText('Review Text must be between 25 and 1000 characters!');
        this.reviewRatingError = page.getByText('Please select a review rating!');
    }

    async gotoHomePage() {
        await this.homepageLogo.click();
    }

    async addToWishlist() {
        await this.addToWishlistBtn.click();
        
    }
    
    async gotoWishlistPage() {
           if (await this.closeAlertBtn.isVisible()) {
            await this.closeAlertBtn.click();
        }
        await this.wishlistPageBtn.click();
        await this.addToCartBtn.click();
    }

    async gotoDetailsPage() {
        await this.productTitle.click();
    }

    async submitReview(reviewValue, radioBtn=true) {
        await this.reviewsTab.click();
        await this.reviewTextBox.fill(reviewValue)
        if (radioBtn) {
            await this.radioButton.check();
        }
        await this.continueButton.click();
    }
}