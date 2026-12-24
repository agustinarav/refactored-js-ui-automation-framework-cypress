import { loginPage } from '../business/pages/loginPage.js';
import UserFactory from '../business/factories/userFactory.js';

describe('User Login', () => {
  function expectLoginError(message) {
    loginPage.getErrorMessage()
      .should('be.visible')
      .and('contain', message);
  }

  beforeEach(() => {
    loginPage.visit();
  });

  it('Successful login with valid credentials', () => {

    const user = UserFactory.createUser('standard');

    loginPage.login(user.username, user.password);

    cy.url().should('include', '/inventory.html');

  });

  it('Login with invalid credentials', () => {

    const user = UserFactory.createUser('invalid');

    loginPage.login(user.username, user.password);

    expectLoginError('Username and password do not match');

  });

  it('Login with a blocked user account', () => {

    const user = UserFactory.createUser('locked');

    loginPage.login(user.username, user.password);

    expectLoginError('Sorry, this user has been locked out');

  });

});

