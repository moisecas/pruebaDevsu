class CartPage {
  /**
   * Valida que el carrito tenga la cantidad esperada y los nombres de productos.
   * Esto evita avanzar al checkout si el flujo no agrego correctamente los articulos.
   */
  assertProductsAreDisplayed(productNames) {
    cy.url().should('include', '/cart.html');
    cy.get('[data-test="cart-list"] .cart_item').should('have.length', productNames.length);

    productNames.forEach((name) => {
      cy.contains('[data-test="inventory-item-name"]', name).should('be.visible');
    });
  }

  /** Continua al formulario de checkout. */
  proceedToCheckout() {
    cy.get('[data-test="checkout"]').click();
    cy.url().should('include', '/checkout-step-one.html');
  }
}

export default new CartPage();
