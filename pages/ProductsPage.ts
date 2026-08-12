class ProductsPage {
  private get title() {
    return $('[data-test="title"]');
  }

  private get productItems() {
    return $$('[data-test="inventory-item"]');
  }

  private get sortSelect() {
    return $('[data-test="product-sort-container"]');
  }

  private get cartBadge() {
    return $('[data-test="shopping-cart-badge"]');
  }

  private get cartLink() {
    return $('[data-test="shopping-cart-link"]');
  }

  async waitForCatalog() {
    await this.title.waitForDisplayed();
  }

  async getTitle() {
    return this.title.getText();
  }

  async getProductNames() {
    const items = await this.productItems;
    const names: string[] = [];

    for (const item of items) {
      names.push(await item.$('[data-test="inventory-item-name"]').getText());
    }

    return names;
  }

  async getProductPrices() {
    const items = await this.productItems;
    const prices: string[] = [];

    for (const item of items) {
      prices.push(await item.$('[data-test="inventory-item-price"]').getText());
    }

    return prices;
  }

  async getProductPrice(productName: string) {
    const item = await this.findProductItem(productName);
    return item.$('[data-test="inventory-item-price"]').getText();
  }

  async sortBy(option: string) {
    await this.sortSelect.selectByVisibleText(option);
  }

  async addProductToCart(productName: string) {
    const item = await this.findProductItem(productName);
    await item.$('button').click();
  }

  async getCartBadgeText() {
    await this.cartBadge.waitForDisplayed();
    return this.cartBadge.getText();
  }

  async openCart() {
    await this.cartLink.click();
  }

  private async findProductItem(productName: string) {
    const items = await this.productItems;

    for (const item of items) {
      const name = await item.$('[data-test="inventory-item-name"]').getText();

      if (name === productName) {
        return item;
      }
    }

    throw new Error(`Product not found: ${productName}`);
  }
}

export default new ProductsPage();
