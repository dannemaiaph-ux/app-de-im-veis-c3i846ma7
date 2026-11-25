migrate(
  (app) => {
    // Fotos reais do Residencial Vila Bela (Bairro Sales Jardins), enviadas pelo usuário.
    // Como as fotos são do mesmo residencial, as 3 fotos entram como galeria nos DOIS
    // anúncios do Conjunto Vila Bela em Castanhal/PA. As chaves são identificadores
    // mapeados no propertyService para os assets locais importados (WebP).
    const photos = JSON.stringify([
      'vila-bela-fachada',
      'vila-bela-cozinha',
      'vila-bela-area-externa',
    ])
    // (chaves mapeadas em src/services/propertyService.ts → LOCAL_IMAGES_MAP)

    app
      .db()
      .newQuery("UPDATE properties SET images = {:imgs} WHERE title LIKE '%Vila Bela%'")
      .bind({ imgs: photos })
      .execute()

    // Com foto real própria, os dois anúncios voltam a aparecer no site público
    // (regra estabelecida na 0020: sem foto real, não vai ao ar).
    app.db().newQuery("UPDATE properties SET oculto = 0 WHERE title LIKE '%Vila Bela%'").execute()

    // Complemento leve das descrições: cozinha integrada com bancada em granito e
    // área de lazer coberta com churrasqueira — sem inventar dados.
    const records = app.findRecordsByFilter('properties', "title ~ 'Vila Bela'", '', 0, 0)
    for (const record of records) {
      let description = record.getString('description') || ''
      if (!description.includes('bancada em granito')) {
        description +=
          '\n\nCozinha integrada com bancada em granito e área de lazer coberta com churrasqueira.'
        record.set('description', description)
        app.save(record)
      }
    }
  },
  (app) => {
    // Reverte: volta ao estado anterior (sem fotos, oculto e descrição original)
    app
      .db()
      .newQuery("UPDATE properties SET images = '[]' WHERE title LIKE '%Vila Bela%'")
      .execute()

    app
      .db()
      .newQuery(
        `UPDATE properties SET oculto = 1
         WHERE (title LIKE '%Vila Bela%' AND title LIKE '%2 quartos%')
            OR (title LIKE '%Vila Bela%' AND title LIKE '%3 quartos%')`,
      )
      .execute()

    const records = app.findRecordsByFilter('properties', "title ~ 'Vila Bela'", '', 0, 0)
    for (const record of records) {
      const description = record.getString('description') || ''
      const complement =
        '\n\nCozinha integrada com bancada em granito e área de lazer coberta com churrasqueira.'
      if (description.endsWith(complement)) {
        record.set('description', description.slice(0, -complement.length))
        app.save(record)
      }
    }
  },
)
