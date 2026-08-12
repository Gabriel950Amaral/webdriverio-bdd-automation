class CartPage {
  private get cartItems() {
    return $$('[data-test="inventory-item"]');
  }

  private get checkoutButton() {
    return $('[data-test="checkout"]');
  }

  async hasProduct(productName: string) {
    const names = await this.getProductNames();
    return names.includes(productName);
  }

  async getProductNames() {
    const items = await this.cartItems;
    const names: string[] = [];

    for (const item of items) {
      names.push(await item.$('[data-test="inventory-item-name"]').getText());
    }

    return names;
  }

  async startCheckout() {
    await this.checkoutButton.click();
  }
}

export default new CartPage();
