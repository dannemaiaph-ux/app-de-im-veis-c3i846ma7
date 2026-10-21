migrate(
  (app) => {
    // Atualizar o registro do Residencial Foz do Iguaçu com as 3 fotos reais
    // As chaves são identificadores mapeados no propertyService para os assets locais importados
    const photos = JSON.stringify(['foz-fachada', 'foz-academia', 'foz-churrasqueira'])
    app
      .db()
      .newQuery(
        "UPDATE properties SET images = {:imgs} WHERE title LIKE '%Residencial Foz do Iguaçu%'",
      )
      .bind({ imgs: photos })
      .execute()
  },
  (app) => {
    app
      .db()
      .newQuery(
        "UPDATE properties SET images = '[]' WHERE title LIKE '%Residencial Foz do Iguaçu%'",
      )
      .execute()
  },
)
