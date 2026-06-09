class CheckoutInformationPage {
  /**
   * Completa los datos obligatorios del comprador.
   * Los datos vienen de fixture para separarlos del codigo de automatizacion.
   */
  fillCheckoutForm({ firstName, lastName, postalCode }) {
    cy.get('[data-test="firstName"]').clear().type(firstName);
    cy.get('[data-test="lastName"]').clear().type(lastName);
    cy.get('[data-test="postalCode"]').clear().type(postalCode);
  }

  /** Avanza al resumen de compra. */
  continueCheckout() {
    cy.get('[data-test="continue"]').click();
    cy.url().should('include', '/checkout-step-two.html');
  }
}

export default new CheckoutInformationPage();
