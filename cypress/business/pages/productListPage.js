class ProductListPage {
  get shoppingCartLink() {
    return cy.get('.shopping_cart_link');
  }

  getAddToCartButton(productId) {
    return cy.get(`#add-to-cart-${productId}`);
  }

  addProductToCart(productId) {
    this.getAddToCartButton(productId).click();
  }

  openCart() {
    this.shoppingCartLink.click();
  }
}

const productListPage = new ProductListPage();
export { productListPage };