class CartPage {

  removeProduct(productId) {
    cy.get(`#remove-${productId}`).click();
  }

  getCartItems() {
    return cy.get('.cart_item');
  }

}

const cartPage = new CartPage();
export { cartPage };