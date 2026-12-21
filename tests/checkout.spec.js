import { test, expect } from '@playwright/test'
import { Login } from '../pages/Login';
import { Cart } from '../pages/Cart';
import { Checkout } from '../pages/Checkout';


test('Checkout for loggedin user', async ({ page }) => {
    let login = new Login(page);
    let cart = new Cart(page);
    let checkout = new Checkout(page)


    await login.gotoLoginPage();
    await login.login('anu@gmail.com', 'anusha12');

    await expect(login.loginSuccess).toBeVisible();


    await cart.goToHomePage();
    await cart.addToCart();

    await expect(cart.successMessage).toBeVisible();

    await cart.gotoCartPage();
    let cartTotal = await cart.getTotalAmount();

    await checkout.gotoCheckoutPage();

    await expect(checkout.checkoutHeading).toBeVisible();
    await expect(checkout.guestCheckoutOption).toBeHidden();
    await expect(checkout.totalAmountOnCheckoutPage).toHaveText(cartTotal)


    await checkout.checkout();
    await expect(checkout.confirmMessage).toBeVisible()
    
})


test('checkout for guest user', async ({ page }) => {

    let checkout = new Checkout(page);
    let cart = new Cart(page)

    let uniqueEmail = `abc${Date.now()}@gmail.com`;

    await checkout.gotoHomePage();
    await cart.addToCart();
    await expect(cart.successMessage).toBeVisible();

    await cart.gotoCartPage();
    let cartTotal = await cart.getTotalAmount();

    await checkout.gotoCheckoutPage();

    await expect(checkout.checkoutHeading).toBeVisible();
    await expect(checkout.guestCheckoutOption).toBeVisible();
    await expect(checkout.totalAmountOnCheckoutPage).toHaveText(cartTotal)

    await checkout.userInfo('anusha', 'abc', uniqueEmail);
    

    await expect(checkout.confirmMessage).toBeVisible();
})






