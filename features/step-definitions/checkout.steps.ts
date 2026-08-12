import { Then, When } from '@wdio/cucumber-framework';
import { expect } from '@wdio/globals';

import { checkoutCustomer } from '../../data/testData.js';
import CartPage from '../../pages/CartPage.js';
import CheckoutPage from '../../pages/CheckoutPage.js';

When('finaliza o checkout com dados validos', async () => {
  await CartPage.startCheckout();
  await CheckoutPage.fillCustomerInformation(checkoutCustomer);
  await CheckoutPage.finishCheckout();
});

Then('deve visualizar a confirmacao do pedido', async () => {
  await expect(await CheckoutPage.getCompletionMessage()).toBe('Thank you for your order!');
});
