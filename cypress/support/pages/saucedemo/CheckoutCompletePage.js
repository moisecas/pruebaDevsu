class CheckoutCompletePage {
  confirmationMessage() {
    return cy.get('[data-test="complete-header"]');
  }

  /**
   * Valida la confirmación final solicitada en el enunciado.
   * Se normaliza el texto para evitar fallos por signos de puntuación,
   * espacios extras o diferencias entre mayúsculas/minúsculas.
   */
  validateOrderConfirmation(expectedMessage) {
    const normalizeMessage = (message) =>
      message
        .trim()
        .replace(/[!.,]/g, '')
        .replace(/\s+/g, ' ')
        .toUpperCase();

    this.confirmationMessage()
      .invoke('text')
      .then((actualText) => {
        expect(normalizeMessage(actualText)).to.eq(
          normalizeMessage(expectedMessage)
        );
      });
  }
}

export default new CheckoutCompletePage();