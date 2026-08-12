type CustomerInformation = {
  firstName: string;
  lastName: string;
  postalCode: string;
};

class CheckoutPage {
  private get firstNameInput() {
    return $('[data-test="firstName"]');
  }

  private get lastNameInput() {
    return $('[data-test="lastName"]');
  }

  private get postalCodeInput() {
    return $('[data-test="postalCode"]');
  }

  private get continueButton() {
    return $('[data-test="continue"]');
  }

  private get finishButton() {
    return $('[data-test="finish"]');
  }

  private get completeHeader() {
    return $('[data-test="complete-header"]');
  }

  async fillCustomerInformation(customer: CustomerInformation) {
    await this.firstNameInput.setValue(customer.firstName);
    await this.lastNameInput.setValue(customer.lastName);
    await this.postalCodeInput.setValue(customer.postalCode);
    await this.continueButton.click();
  }

  async finishCheckout() {
    await this.finishButton.click();
  }

  async getCompletionMessage() {
    return this.completeHeader.getText();
  }
}

export default new CheckoutPage();
