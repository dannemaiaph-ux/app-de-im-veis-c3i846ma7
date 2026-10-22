migrate(
  (app) => {
    // Atualizar o anúncio Monte Carlo Home Resort — Castanhal/PA (ID fjwl32uy0fc5vte)
    // Preservar todos os campos estabelecidos:
    // - Preço: R$ 895.000 (895000)
    // - Endereço: Rodovia BR-316, Castanhal, PA
    // - Área: 231.15 m²
    // - Destaque: true (1)
    // - Ordem exata das 8 fotos na galeria:
    //   1. capa (monte-carlo-capa)
    //   2. portaria (monte-carlo-portaria)
    //   3. ficha do projeto (monte-carlo-ficha)
    //   4. Car Wash (monte-carlo-carwash)
    //   5. Bar Molhado (monte-carlo-barmolhado)
    //   6. Aqua Play (monte-carlo-aquaplay)
    //   7. Piscina (monte-carlo-piscina)
    //   8. Piscina e casas (monte-carlo-piscina-casas)

    const updatedImages = JSON.stringify([
      'monte-carlo-capa',
      'monte-carlo-portaria',
      'monte-carlo-ficha',
      'monte-carlo-carwash',
      'monte-carlo-barmolhado',
      'monte-carlo-aquaplay',
      'monte-carlo-piscina',
      'monte-carlo-piscina-casas',
    ])

    let rec
    try {
      rec = app.findRecordById('properties', 'fjwl32uy0fc5vte')
    } catch (_) {
      try {
        rec = app.findFirstRecordByFilter('properties', "title ~ 'Monte Carlo Home Resort'")
      } catch (_) {
        rec = null
      }
    }

    if (rec) {
      rec.set('price', 895000)
      rec.set('address', 'Rodovia BR-316, Castanhal, PA')
      rec.set('area', 231.15)
      rec.set('bedrooms', 5)
      rec.set('bathrooms', 5)
      rec.set('parking_spots', 2)
      rec.set('destaque', true)
      app.save(rec)

      app
        .db()
        .newQuery(
          'UPDATE properties SET images = {:imgs}, price = 895000, address = {:address}, area = 231.15, bedrooms = 5, bathrooms = 5, parking_spots = 2, destaque = 1 WHERE id = {:id}',
        )
        .bind({
          imgs: updatedImages,
          address: 'Rodovia BR-316, Castanhal, PA',
          id: rec.id,
        })
        .execute()
    } else {
      app
        .db()
        .newQuery(
          "UPDATE properties SET images = {:imgs}, price = 895000, address = {:address}, area = 231.15, bedrooms = 5, bathrooms = 5, parking_spots = 2, destaque = 1 WHERE title LIKE '%Monte Carlo Home Resort%'",
        )
        .bind({
          imgs: updatedImages,
          address: 'Rodovia BR-316, Castanhal, PA',
        })
        .execute()
    }
  },
  (app) => {
    const previousImages = JSON.stringify([
      'monte-carlo-capa',
      'monte-carlo-portaria',
      'monte-carlo-ficha',
      'monte-carlo-carwash',
      'monte-carlo-barmolhado',
      'monte-carlo-aquaplay',
    ])

    app
      .db()
      .newQuery(
        "UPDATE properties SET images = {:imgs} WHERE id = 'fjwl32uy0fc5vte' OR title LIKE '%Monte Carlo Home Resort%'",
      )
      .bind({ imgs: previousImages })
      .execute()
  },
)
