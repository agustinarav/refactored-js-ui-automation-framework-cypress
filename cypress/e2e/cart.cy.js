import { loginPage } from '../business/pages/loginPage.js';
import { productListPage } from '../business/pages/productListPage.js';
import { cartPage } from '../business/pages/cartPage.js';
import UserFactory from '../business/factories/userFactory.js';

describe('Shopping Cart', () => {
  it('removes a product from the shopping cart', () => {
    const user = UserFactory.createUser('standard');

    loginPage.visit();
    loginPage.login(user.username, user.password);

    productListPage.addProductToCart('sauce-labs-backpack');
    productListPage.openCart();
    cartPage.removeProduct('sauce-labs-backpack');

    cartPage.cartItems.should('not.exist');
  });
});