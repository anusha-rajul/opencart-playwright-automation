import { test, expect } from '@playwright/test';
import { Wishlist } from '../pages/Wishlist';
import { Login } from '../pages/Login';

test.beforeEach('Login with valid credentials', async ({ page }) => {
   let login = new Login(page);

  await login.gotoLoginPage();
  await login.login('anu@gmail.com', 'anusha12');

  await expect(login.loginSuccess).toBeVisible()
})

test('Add to Wishlist and then add to', async ({ page }) => {
  let wishlist = new Wishlist(page);
 

  await wishlist.gotoHomePage();

  await wishlist.addToWishlist();
  await expect(wishlist.successMsg).toBeVisible();

  await wishlist.gotoWishlistPage();
  await expect(wishlist.successOnAddingToCart).toBeVisible()

});

test('Submit Review successfully', async ({ page }) => {
  let wishlist = new Wishlist(page);
  await wishlist.gotoHomePage();
  await wishlist.gotoDetailsPage();
  await wishlist.submitReview('kshfisnflkjfuoiefleiffmo oiweufwemfopeueporipeo', true);

  await expect(wishlist.reviewSuccessMsg).toBeVisible();
})

test('Error on sumbitting empty review form', async ({ page }) => {
  let wishlist = new Wishlist(page);
  await wishlist.gotoHomePage();
  await wishlist.gotoDetailsPage();
  await wishlist.submitReview('', false)

  await expect(wishlist.reviewTextError).toBeVisible();
  await expect(wishlist.reviewRatingError).toBeVisible();

})


