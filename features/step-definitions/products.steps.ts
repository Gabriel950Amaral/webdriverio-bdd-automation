import { Then, When } from '@wdio/cucumber-framework';
import { expect } from '@wdio/globals';

import ProductsPage from '../../pages/ProductsPage.js';

When('ordena os produtos por {string}', async (sortOption: string) => {
  await ProductsPage.sortBy(sortOption);
});

Then('deve visualizar o produto {string} com preco {string}', async (productName: string, expectedPrice: string) => {
  const productNames = await ProductsPage.getProductNames();
  const productPrice = await ProductsPage.getProductPrice(productName);

  await expect(productNames).toContain(productName);
  await expect(productPrice).toBe(expectedPrice);
});

Then('os produtos devem ser exibidos em ordem alfabetica decrescente', async () => {
  const productNames = await ProductsPage.getProductNames();
  const expectedProductNames = [...productNames].sort((current, next) => next.localeCompare(current));

  await expect(productNames).toEqual(expectedProductNames);
});
