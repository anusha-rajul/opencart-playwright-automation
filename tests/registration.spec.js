import { test, expect } from '@playwright/test';
import { Register } from '../pages/Register';

test('Register with valid inputs', async ({ page }) => {
    let register = new Register(page);
    let uniqueEmail = `anusha${Date.now()}@gmail.com`
    await register.gotoRegPage();
    await register.registerUser('anusha', 'anushaa', uniqueEmail, 'anusha12',true);

    await expect(register.successMessage).toBeVisible()
    
});

test('Duplicate email validation error', async ({ page }) => {
    let register = new Register(page);
    await register.gotoRegPage();
    await register.registerUser('anusha', 'abc', 'anu@gmail.com', 'anusha12',true)
    
    await expect(register.duplicateEmailAlert).toBeVisible();
})

test('Error when Privacy Policy not selected', async ({ page }) => {
    let register = new Register(page);
    let uniqueEmail = `anusha${Date.now()}@gmail.com`

    await register.gotoRegPage();
    await register.registerUser('anusha', 'xyz', uniqueEmail, 'anushaa', false)
    
    await expect(register.policyAlert).toBeVisible()
})
