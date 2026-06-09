PRUEBA TECNICA QA AUTOMATION - CYPRESS + CUCUMBER + POM
Autor: Moises Castro

1. OPCIONES DESARROLLADAS

AUTOMATIZACION E2E
- Opcion seleccionada: Opcion 2
- Sitio: https://www.saucedemo.com/
- Framework: Cypress + Cucumber/Gherkin
- Arquitectura: POM - Page Object Model
- Flujo cubierto:
  1. Autenticarse con standard_user / secret_sauce
  2. Agregar dos productos al carrito
  3. Visualizar el carrito
  4. Completar formulario de compra
  5. Finalizar compra hasta confirmacion THANK YOU FOR YOUR ORDER

APIS
- Opcion seleccionada: Opcion 3
- API: Swagger PetStore
- Base URL: https://petstore.swagger.io/v2
- Framework: Cypress + Cucumber/Gherkin
- Arquitectura: capa de servicio API reutilizable
- Flujo cubierto:
  1. Crear usuario
  2. Buscar usuario creado
  3. Actualizar nombre y correo
  4. Buscar usuario actualizado
  5. Eliminar usuario
  6. Validar que el usuario eliminado ya no exista

2. ESTRUCTURA DEL PROYECTO

cypress/e2e/features/e2e
- saucedemo_purchase.feature

cypress/e2e/features/api
- petstore_user_crud.feature

cypress/e2e/step_definitions
- saucedemo_purchase.steps.js
- petstore_user_api.steps.js

cypress/support/pages/saucedemo
- LoginPage.js
- ProductsPage.js
- CartPage.js
- CheckoutInformationPage.js
- CheckoutOverviewPage.js
- CheckoutCompletePage.js

cypress/support/api
- PetstoreUserApi.js

cypress/fixtures
- checkoutData.json
- petstoreUser.json

3. REQUISITOS PREVIOS

- Node.js 18 o superior
- npm
- Google Chrome o navegador compatible
- Acceso a internet para ejecutar pruebas contra SauceDemo y PetStore

4. INSTALACION LOCAL

Desde la raiz del proyecto ejecutar:

npm install

5. EJECUCION DE TODAS LAS PRUEBAS

npm test

Tambien se puede ejecutar:

npm run cy:run

6. EJECUCION SOLO E2E

npm run test:e2e

7. EJECUCION SOLO APIS

npm run test:api

8. ABRIR CYPRESS EN MODO INTERACTIVO

npm run cy:open

9. REPORTES Y EVIDENCIAS

Despues de ejecutar las pruebas se genera reporte HTML en:

cypress/reports/index.html

Cypress tambien puede generar videos y screenshots en:

cypress/videos
cypress/screenshots

10. LIMPIAR REPORTES ANTES DE UNA NUEVA EJECUCION

npm run clean:reports

11. SUBIR A GITHUB

Crear un repositorio publico en GitHub y ejecutar desde la raiz del proyecto:

git init
git add .
git commit -m "Prueba tecnica QA Automation Cypress POM Gherkin"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/qa-automation-cypress-pom-gherkin.git
git push -u origin main

Luego enviar una sola URL del repositorio que contenga ambos ejercicios.
