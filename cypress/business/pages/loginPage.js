import { basePage } from '../../core/basePage.js';

class LoginPage {
  get usernameInput() {
    return cy.get('#user-name');
  }

  get passwordInput() {
    return cy.get('#password');
  }

  get loginButton() {
    return cy.get('#login-button');
  }

  get errorMessage() {
    return cy.get('[data-test="error"]');
  }

  visit() {
    basePage.visit('/');
  }

  enterUsername(username) {
    this.usernameInput.type(username);
  }

  enterPassword(password) {
    this.passwordInput.type(password);
  }

  clickLogin() {
    this.loginButton.click();
  }

  login(username, password) {
    this.enterUsername(username);
    this.enterPassword(password);
    this.clickLogin();
  }

  getErrorMessage() {
    return this.errorMessage;
  }
}

const loginPage = new LoginPage();
export { loginPage };
