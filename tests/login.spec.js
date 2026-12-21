import { test, expect } from '@playwright/test';
import { Login } from '../pages/Login';
const invalidUserData = require('../test-data/invalidLoginData.json')

test('Login with valid inputs', async ({ page }) => {
    let login = new Login(page);

    await login.gotoLoginPage();
    await login.login('anu@gmail.com', 'anusha12')
    
    await expect(login.loginSuccess).toBeVisible();

});

for (const data of invalidUserData) {
    test(`Login with ${data.scenario}`, async ({ page }) => {
        let login = new Login(page);

        await login.gotoLoginPage();
        await login.login(data.email, data.password);

        await expect(login.loginErrorMessage).toBeVisible()
    })
}

test('logout', async ({ page }) => {
    let login = new Login(page);

    await login.gotoLoginPage();
    await login.login('xyz1@gmail.com', 'lkjhgf')
    await login.logout()

    await expect(login.logoutMessage).toBeVisible()
})



// 1. tests/register.spec.js (3 tests)
// 	• OP-T1: Valid user registration
// 	• OP-T5: Duplicate email validation error
// 	• OP-T10: Missing Privacy Policy checkbox validation error

// 2. tests/login_logout.spec.js (3 tests)
// 	• OP-T17: Valid login
// 	• OP-T18 & OP-T19: Data-driven invalid login tests (using a JSON file)
// 	• OP-T29: User logout and session termination

// 3. tests/search.spec.js (2 tests)
// 	• OP-T44: Exact product name search (MacBook / Apple Cinema 30")
// 	• OP-T48: Invalid product search warning message

// 4. tests/cart.spec.js (3 tests)
// 	• OP-T61: Add product to cart from Home page
// 	• OP-T65 & OP-T69: Update cart quantity and assert dynamic price recalculation
// 	• OP-T66: Product with required options redirects to Product Details page

// 5. tests/wishlist_reviews.spec.js (2 tests)
// 	• OP-T51 & OP-T54: Add product to Wishlist and move to Cart
// 	• OP-T102 & OP-T104: Product review form validation and successful submission

// 6. tests/checkout.spec.js (2 tests)
// 	• OP-T83 & OP-T84: Logged-in user checkout flow and cart total verification
// 	• OP-T85: Guest checkout flow