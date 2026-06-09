class ProductsPage {
  /**
   * Agrega un producto al carrito a partir del slug usado por SauceDemo.
   * Ejemplo: sauce-labs-backpack -> add-to-cart-sauce-labs-backpack.
   */
  addProductToCart(productSlug) {
    cy.get(`[data-test="add-to-cart-${productSlug}"]`).click();
    cy.get(`[data-test="remove-${productSlug}"]`).should('be.visible');
  }

  /** Valida el contador del carrito y navega a la pantalla de carrito. */
  goToCart(expectedQuantity) {
    cy.get('[data-test="shopping-cart-link"]')
      .should('contain.text', String(expectedQuantity))
      .click();
  }
}

export default new ProductsPage();
