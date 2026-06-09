Feature: API PetStore - Gestion de usuarios
  Como candidato QA Automation
  Quiero automatizar el ciclo de vida de un usuario en PetStore
  Para validar creacion, consulta, actualizacion y eliminacion mediante servicios REST

  Scenario: Crear, consultar, actualizar y eliminar un usuario
    Given que genero los datos de un usuario unico para PetStore
    When creo el usuario en PetStore
    Then la respuesta de creacion debe ser exitosa
    When consulto el usuario creado por username
    Then la informacion consultada debe coincidir con el usuario creado
    When actualizo el nombre y correo del usuario
    Then la respuesta de actualizacion debe ser exitosa
    When consulto nuevamente el usuario por username
    Then la informacion consultada debe reflejar los cambios realizados
    When elimino el usuario por username
    Then la respuesta de eliminacion debe ser exitosa
    And el usuario eliminado ya no debe estar disponible
