Feature: Compra E2E en SauceDemo
  Como candidato QA Automation
  Quiero automatizar un flujo completo de compra
  Para validar autenticacion, carrito, checkout y confirmacion final

  Scenario: Finalizar compra con dos productos usando usuario standard
    Given que ingreso a SauceDemo con el usuario "standard_user" y password "secret_sauce"
    When agrego los productos al carrito:
      | producto                | slug                    |
      | Sauce Labs Backpack     | sauce-labs-backpack     |
      | Sauce Labs Bike Light   | sauce-labs-bike-light   |
    And visualizo el carrito con los productos seleccionados
    And completo el formulario de compra
    And finalizo la compra desde el resumen
    Then debo ver la confirmacion "THANK YOU FOR YOUR ORDER!"
