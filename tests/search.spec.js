import { test, expect } from '@playwright/test';
import { SearchProduct } from '../pages/SearchProduct';

test('Search for existing product', async ({ page }) => {
    let search = new SearchProduct(page);

    await search.gotoHomePage();
    await search.productSearch('MacBook');

    await expect(search.getProductLink("MacBook")).toBeVisible()
});

test.only('Search for non-existing product', async ({ page }) => {
    let search = new SearchProduct(page);

    await search.gotoHomePage();
    await search.productSearch("kjhdksj");

    await expect(search.noProductMessage).toBeVisible()

})