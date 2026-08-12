class LoginPage {
  private get usernameInput() {
    return $('[data-test="username"]');
  }

  private get passwordInput() {
    return $('[data-test="password"]');
  }

  private get loginButton() {
    return $('[data-test="login-button"]');
  }

  get errorMessage() {
    return $('[data-test="error"]');
  }

  async open() {
    await browser.url('/');
    await browser.execute(() => {
      window.localStorage.clear();
      window.sessionStorage.clear();
    });
  }

  async login(username: string, password: string) {
    await this.usernameInput.setValue(username);
    await this.passwordInput.setValue(password);
    await this.loginButton.click();
  }

  async getErrorMessage() {
    return this.errorMessage.getText();
  }
}

export default new LoginPage();
