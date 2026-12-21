import { test, expect } from '@playwright/test';
import { Cart } from '../pages/Cart';

test('Add to cart', async ({ page }) => {
  let cart = new Cart(page);
  await cart.goToHomePage();
  await cart.addToCart();

  await expect(cart.successMessage).toBeVisible()
});

test('Update cart quantity', async ({ page }) => {
  let cart = new Cart(page);

  await cart.goToHomePage();
  await cart.addToCart();

  await cart.gotoCartPage();
  await cart.updateQuantity("3");

  await expect(cart.quantityUpdateMessage).toBeVisible();
  await expect(cart.totalAmount).toBeVisible()
})

test('Product with required options redirects to Product Details page', async ({ page }) => {
  let cart = new Cart(page);

  await cart.goToHomePage();
  
  await cart.addToCartFromDetailsPage();
  
  await expect(cart.successMsgOnDetailsPage).toBeVisible()
})

