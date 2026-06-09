import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import LoginPage from '../../support/pages/saucedemo/LoginPage';
import ProductsPage from '../../support/pages/saucedemo/ProductsPage';
import CartPage from '../../support/pages/saucedemo/CartPage';
import CheckoutInformationPage from '../../support/pages/saucedemo/CheckoutInformationPage';
import CheckoutOverviewPage from '../../support/pages/saucedemo/CheckoutOverviewPage';
import CheckoutCompletePage from '../../support/pages/saucedemo/CheckoutCompletePage';

let selectedProducts = [];

Given('que ingreso a SauceDemo con el usuario {string} y password {string}', (username, password) => {
  LoginPage.visit();
  LoginPage.login(username, password);
  LoginPage.assertInventoryPageIsDisplayed();
});

When('agrego los productos al carrito:', (dataTable) => {
  selectedProducts = dataTable.hashes();

  selectedProducts.forEach(({ slug }) => {
    ProductsPage.addProductToCart(slug);
  });
});

When('visualizo el carrito con los productos seleccionados', () => {
  const productNames = selectedProducts.map(({ producto }) => producto);

  ProductsPage.goToCart(selectedProducts.length);
  CartPage.assertProductsAreDisplayed(productNames);
  CartPage.proceedToCheckout();
});

When('completo el formulario de compra', () => {
  cy.fixture('checkoutData').then((checkoutData) => {
    CheckoutInformationPage.fillCheckoutForm(checkoutData);
    CheckoutInformationPage.continueCheckout();
  });
});

When('finalizo la compra desde el resumen', () => {
  CheckoutOverviewPage.assertOverviewIsDisplayed(selectedProducts.length);
  CheckoutOverviewPage.finishPurchase();
});

Then('debo ver la confirmacion {string}', (expectedMessage) => {
  CheckoutCompletePage.validateOrderConfirmation(expectedMessage);
});