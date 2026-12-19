import { BasePage } from './BasePage';
import { loginLocators } from '../locators/loginLocators';

const loginData = require('../test-data/login.json');

export class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.userIdInput = page.getByRole(
      loginLocators.userId.role,
      { name: loginLocators.userId.name },
    );
    this.passwordInput = page.locator(loginLocators.passwordInput);
    this.submitButton = page.locator(loginLocators.submitButton);
  }

  async open(path = loginData.loginPath) {
    await super.open(path);
  }

  async login(
    userId = loginData.userId,
    password = loginData.password,
  ) {
    await this.userIdInput.fill(userId);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  async waitForSuccessfulLogin() {
    await this.page.waitForURL(/home/);
  }
}
