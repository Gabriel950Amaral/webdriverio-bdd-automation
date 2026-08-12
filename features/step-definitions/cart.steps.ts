import { Given, Then, When } from '@wdio/cucumber-framework';
import { expect } from '@wdio/globals';

import CartPage from '../../pages/CartPage.js';
import ProductsPage from '../../pages/ProductsPage.js';

Given('possui o produto {string} no carrinho', async (productName: string) => {
  await ProductsPage.addProductToCart(productName);
  await ProductsPage.openCart();
});

When('adiciona o produto {string} ao carrinho', async (productName: string) => {
  await ProductsPage.addProductToCart(productName);
});

When('acessa o carrinho', async () => {
  await ProductsPage.openCart();
});

Then('o badge do carrinho deve exibir {string}', async (expectedQuantity: string) => {
  await expect(await ProductsPage.getCartBadgeText()).toBe(expectedQuantity);
});

Then('deve visualizar o produto {string} no carrinho', async (productName: string) => {
  await expect(await CartPage.hasProduct(productName)).toBe(true);
});
