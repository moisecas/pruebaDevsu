class CheckoutOverviewPage {
  /**
   * Valida que el resumen muestre los productos y bloques de informacion esperados.
   * Esta validacion funciona como checkpoint antes de finalizar la compra.
   */
  assertOverviewIsDisplayed(expectedQuantity) {
    cy.get('[data-test="inventory-item"]').should('have.length', expectedQuantity);
    cy.get('[data-test="payment-info-label"]').should('be.visible');
    cy.get('[data-test="shipping-info-label"]').should('be.visible');
    cy.get('[data-test="total-info-label"]').should('be.visible');
  }

  /** Finaliza la compra. */
  finishPurchase() {
    cy.get('[data-test="finish"]').click();
  }
}

export default new CheckoutOverviewPage();
