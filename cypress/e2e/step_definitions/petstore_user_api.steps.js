import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import PetstoreUserApi from '../../support/api/PetstoreUserApi';

let user;
let response;

Given('que genero los datos de un usuario unico para PetStore', () => {
  cy.fixture('petstoreUser').then((data) => {
    const uniqueSuffix = Date.now();

    // Usuario dinamico para evitar colisiones en una API publica y compartida.
    user = {
      ...data,
      id: uniqueSuffix,
      username: `${data.usernamePrefix}_${uniqueSuffix}`,
      email: `${data.usernamePrefix}_${uniqueSuffix}@${data.emailDomain}`
    };
  });
});

When('creo el usuario en PetStore', () => {
  PetstoreUserApi.createUser(user).then((apiResponse) => {
    response = apiResponse;
  });
});

Then('la respuesta de creacion debe ser exitosa', () => {
  expect(response.status).to.eq(200);
  expect(response.body).to.have.property('message');
});

When('consulto el usuario creado por username', () => {
  PetstoreUserApi.getUserByUsername(user.username).then((apiResponse) => {
    response = apiResponse;
  });
});

Then('la informacion consultada debe coincidir con el usuario creado', () => {
  expect(response.status).to.eq(200);
  expect(response.body.username).to.eq(user.username);
  expect(response.body.email).to.eq(user.email);
  expect(response.body.firstName).to.eq(user.firstName);
});

When('actualizo el nombre y correo del usuario', () => {
  user.firstName = 'Moises Actualizado';
  user.email = `updated_${user.email}`;

  PetstoreUserApi.updateUser(user.username, user).then((apiResponse) => {
    response = apiResponse;
  });
});

Then('la respuesta de actualizacion debe ser exitosa', () => {
  expect(response.status).to.eq(200);
  expect(response.body).to.have.property('message');
});

When('consulto nuevamente el usuario por username', () => {
  PetstoreUserApi.getUserByUsername(user.username).then((apiResponse) => {
    response = apiResponse;
  });
});

Then('la informacion consultada debe reflejar los cambios realizados', () => {
  expect(response.status).to.eq(200);
  expect(response.body.username).to.eq(user.username);
  expect(response.body.firstName).to.eq('Moises Actualizado');
  expect(response.body.email).to.eq(user.email);
});

When('elimino el usuario por username', () => {
  PetstoreUserApi.deleteUser(user.username).then((apiResponse) => {
    response = apiResponse;
  });
});

Then('la respuesta de eliminacion debe ser exitosa', () => {
  expect(response.status).to.eq(200);
  expect(response.body.message).to.eq(user.username);
});

Then('el usuario eliminado ya no debe estar disponible', () => {
  PetstoreUserApi.getUserByUsername(user.username, false).then((apiResponse) => {
    expect(apiResponse.status).to.eq(404);
    expect(apiResponse.body.message).to.eq('User not found');
  });
});
