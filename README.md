# opencart-playwright-automation

OpenCart E-Commerce Test Automation (Playwright)

An automated end-to-end UI testing framework built using Playwright for the OpenCart e-commerce web application. This project automates core customer journeys mapped directly to manual test cases managed in Zephyr Essential and Jira.


Automated Test Coverage (15 Tests)


1. User Registration (tests/register.spec.js)

• OP-T1: Valid user registration with unique credentials
• OP-T5: Duplicate email registration validation error
• OP-T10: Missing Privacy Policy agreement checkbox validation error

2. Login & Logout (tests/login_logout.spec.js)

• OP-T17: Valid user login and redirection to My Account
• OP-T18 & OP-T19: Data-driven invalid login validation using external JSON test data
• OP-T29: User logout and session termination verification

3. Product Search (tests/search.spec.js)

• OP-T44: Exact product name search validation (MacBook, Apple Cinema 30")
• OP-T48: Non-existing product search warning message verification

4. Shopping Cart (tests/cart.spec.js)

• OP-T61: Add standard product to shopping cart from the Home page
• OP-T65 & OP-T69: Update product quantity in cart and assert dynamic price recalculation
• OP-T66: Verify products with required options redirect to the Product Details page

5. Wishlist & Product Reviews (tests/wishlist_reviews.spec.js)

• OP-T51 & OP-T54: Add product to Wishlist and move it to the Shopping Cart
• OP-T102 & OP-T104: Product review form validation and successful submission

6. Checkout (tests/checkout.spec.js)

• OP-T83 & OP-T84: End-to-end logged-in user checkout flow and order total verification
• OP-T85: End-to-end guest checkout flow validation
