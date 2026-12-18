class ProductListPage {

  addProductToCart(productId) {
    cy.get(`#add-to-cart-${productId}`).click();
  }

  openCart() {
    cy.get('.shopping_cart_link').click();
  }

}

const productListPage = new ProductListPage();
export { productListPage };