import { basePage } from '../../../core/basePage.js';

class LoginPage {

visit() {
  basePage.visit('/');
}

  enterUsername(username) {
    cy.get('#user-name').type(username);
  }

  enterPassword(password) {
    cy.get('#password').type(password);
  }

  clickLogin() {
    cy.get('#login-button').click();
  }

  login(username, password) {
    this.enterUsername(username);
    this.enterPassword(password);
    this.clickLogin();
  }

  getErrorMessage() {
    return cy.get('[data-test="error"]');
  }

}

const loginPage = new LoginPage();
export { loginPage };
