migrate(
  (app) => {
    // Atualizar o registro da "Casa no Conjunto Japim — Castanhal/PA" com a ordem das imagens:
    // Fotos reais: 'japim-fachada', 'japim-entrada', 'japim-bancada'
    // Placeholders restantes mantidos ao final: 'japim-integrado', 'japim-area-externa'
    const japimImages = JSON.stringify([
      'japim-fachada',
      'japim-entrada',
      'japim-bancada',
      'japim-integrado',
      'japim-area-externa',
    ])

    app
      .db()
      .newQuery(
        "UPDATE properties SET images = {:imgs} WHERE title LIKE '%Casa no Conjunto Japim%'",
      )
      .bind({ imgs: japimImages })
      .execute()
  },
  (app) => {
    // Reverter caso necessário
    const previousImages = JSON.stringify([
      'japim-fachada',
      'japim-entrada',
      'japim-bancada',
      'japim-integrado',
      'japim-area-externa',
    ])
    app
      .db()
      .newQuery(
        "UPDATE properties SET images = {:imgs} WHERE title LIKE '%Casa no Conjunto Japim%'",
      )
      .bind({ imgs: previousImages })
      .execute()
  },
)
