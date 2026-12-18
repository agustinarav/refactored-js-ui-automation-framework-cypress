class BasePage {

  visit(url) {
    cy.visit(url);
  }

}

const basePage = new BasePage();
export { basePage };