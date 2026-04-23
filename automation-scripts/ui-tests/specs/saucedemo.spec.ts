import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { InventoryPage } from '../pages/inventoryPage';

test('standard user can sort items, add two products, and remove one from cart', async ({ page }) => {
  // Confirms the standard user can complete the requested cart flow from login
  // through sorting, adding items, and removing one item from the cart.

  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const username = process.env.UI_USERNAME || 'standard_user';
  const password = process.env.UI_PASSWORD || 'secret_sauce';

  await loginPage.goto();
  await loginPage.login(username, password);

  await expect(page).toHaveURL(/inventory/);

  await inventoryPage.sortLowToHigh();
  await inventoryPage.addFleeceJacketToCart();
  await inventoryPage.addOnesieToCart();

  await inventoryPage.openCart();
  await inventoryPage.expectCartItemCount(2);

  await inventoryPage.removeOnesieFromCart();
});