migrate(
  (app) => {
    // Atualizar o registro do Residencial Foz do Iguaçu adicionando as 3 novas fotos reais
    // Ordem desejada: ['foz-fachada', 'foz-academia', 'foz-churrasqueira', 'foz-varanda-piscina', 'foz-salao-festas', 'foz-piscina-quadra']
    const desiredPhotos = [
      'foz-fachada',
      'foz-academia',
      'foz-churrasqueira',
      'foz-varanda-piscina',
      'foz-salao-festas',
      'foz-piscina-quadra',
    ]

    try {
      const records = app.findRecordsByFilter(
        'properties',
        "title ~ 'Residencial Foz do Iguaçu'",
        '',
        1,
        0,
      )

      if (records.length > 0) {
        const record = records[0]
        let currentImages = []
        try {
          const raw = record.getString('images')
          if (raw) {
            currentImages = JSON.parse(raw)
          }
        } catch (_) {
          currentImages = record.getStringSlice('images') || []
        }

        // Se já tiver as 6 fotos desejadas, a migration é no-op (idempotente)
        const alreadyHasAll =
          Array.isArray(currentImages) &&
          desiredPhotos.every((photo) => currentImages.includes(photo)) &&
          currentImages.length >= desiredPhotos.length

        if (!alreadyHasAll) {
          app
            .db()
            .newQuery(
              "UPDATE properties SET images = {:imgs} WHERE title LIKE '%Residencial Foz do Iguaçu%'",
            )
            .bind({ imgs: JSON.stringify(desiredPhotos) })
            .execute()
        }
      }
    } catch (_) {}
  },
  (app) => {
    // Reverter para as 3 fotos anteriores
    const prevPhotos = JSON.stringify(['foz-fachada', 'foz-academia', 'foz-churrasqueira'])
    app
      .db()
      .newQuery(
        "UPDATE properties SET images = {:imgs} WHERE title LIKE '%Residencial Foz do Iguaçu%'",
      )
      .bind({ imgs: prevPhotos })
      .execute()
  },
)
