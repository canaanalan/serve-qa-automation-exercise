import { Page, expect } from '@playwright/test';

export class InventoryPage {
  constructor(private page: Page) {}

  async sortLowToHigh() {
    await this.page.locator('[data-test="product-sort-container"]').selectOption('lohi');
  }

  async addFleeceJacketToCart() {
    await this.page.locator('[data-test="add-to-cart-sauce-labs-fleece-jacket"]').click();
  }

  async addOnesieToCart() {
    await this.page.locator('[data-test="add-to-cart-sauce-labs-onesie"]').click();
  }

  async openCart() {
    await this.page.locator('[data-test="shopping-cart-link"]').click();
  }

  async removeOnesieFromCart() {
    await this.page.locator('[data-test="remove-sauce-labs-onesie"]').click();
  }

  async expectCartItemCount(count: number) {
    await expect(this.page.locator('[data-test="inventory-item"]')).toHaveCount(count);
  }s

}