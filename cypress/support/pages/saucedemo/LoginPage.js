class LoginPage {
  /**
   * Abre la pagina base configurada en cypress.config.js.
   * Se mantiene en el Page Object para centralizar la navegacion del login.
   */
  visit() {
    cy.visit('/');
  }

  /**
   * Autentica un usuario en SauceDemo.
   * El password se oculta del log para evitar exponer credenciales en reportes.
   */
  login(username, password) {
    cy.get('[data-test="username"]').clear().type(username);
    cy.get('[data-test="password"]').clear().type(password, { log: false });
    cy.get('[data-test="login-button"]').click();
  }

  /** Valida que el login fue exitoso y que el usuario quedo en inventario. */
  assertInventoryPageIsDisplayed() {
    cy.url().should('include', '/inventory.html');
    cy.get('[data-test="title"]').should('contain.text', 'Products');
  }
}

export default new LoginPage();
