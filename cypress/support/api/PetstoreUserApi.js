class PetstoreUserApi {
  constructor() {
    this.baseUrl = Cypress.env('petstoreBaseUrl');
  }

  /** Crea un usuario en PetStore usando POST /user. */
  createUser(user) {
    return cy.request({
      method: 'POST',
      url: `${this.baseUrl}/user`,
      body: user
    });
  }

  /** Consulta un usuario por username usando GET /user/{username}. */
  getUserByUsername(username, failOnStatusCode = true) {
    return cy.request({
      method: 'GET',
      url: `${this.baseUrl}/user/${username}`,
      failOnStatusCode
    });
  }

  /** Actualiza el usuario usando PUT /user/{username}. */
  updateUser(username, user) {
    return cy.request({
      method: 'PUT',
      url: `${this.baseUrl}/user/${username}`,
      body: user
    });
  }

  /** Elimina el usuario usando DELETE /user/{username}. */
  deleteUser(username) {
    return cy.request({
      method: 'DELETE',
      url: `${this.baseUrl}/user/${username}`
    });
  }
}

export default new PetstoreUserApi();
