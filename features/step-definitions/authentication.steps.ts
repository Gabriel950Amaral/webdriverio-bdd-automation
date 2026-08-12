import { Given, Then, When } from '@wdio/cucumber-framework';
import { expect } from '@wdio/globals';

import { users } from '../../data/testData.js';
import LoginPage from '../../pages/LoginPage.js';
import ProductsPage from '../../pages/ProductsPage.js';

Given('que o usuario acessa a pagina de autenticacao', async () => {
  await LoginPage.open();
});

Given('que o usuario esta autenticado', async () => {
  await LoginPage.open();
  await LoginPage.login(users.standard.username, users.standard.password);
  await ProductsPage.waitForCatalog();
});

When('realiza login com credenciais validas', async () => {
  await LoginPage.login(users.standard.username, users.standard.password);
});

When('tenta realizar login com credenciais invalidas', async () => {
  await LoginPage.login(users.invalid.username, users.invalid.password);
});

When('tenta realizar login com usuario bloqueado', async () => {
  await LoginPage.login(users.lockedOut.username, users.lockedOut.password);
});

Then('deve visualizar o catalogo de produtos', async () => {
  await expect(browser).toHaveUrl(expect.stringContaining('/inventory.html'));
  await expect(await ProductsPage.getTitle()).toBe('Products');
});

Then('deve visualizar uma mensagem informando que usuario ou senha sao invalidos', async () => {
  await expect(LoginPage.errorMessage).toBeDisplayed();
  await expect(await LoginPage.getErrorMessage()).toContain('Username and password do not match');
});

Then('deve visualizar uma mensagem informando que o usuario esta bloqueado', async () => {
  await expect(LoginPage.errorMessage).toBeDisplayed();
  await expect(await LoginPage.getErrorMessage()).toContain('Sorry, this user has been locked out');
});
