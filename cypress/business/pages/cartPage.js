class CartPage {
  get cartItems() {
    return cy.get('.cart_item');
  }

  getRemoveButton(productId) {
    return cy.get(`#remove-${productId}`);
  }

  removeProduct(productId) {
    this.getRemoveButton(productId).click();
  }
}

const cartPage = new CartPage();
export { cartPage };