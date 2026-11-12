migrate(
  (app) => {
    const properties = app.findCollectionByNameOrId('properties')

    // Campo para ocultar do site público imóveis sem informação suficiente
    // (sem foto real ou sem preço). O registro continua existindo no painel
    // do anunciante, mas não aparece na listagem pública.
    if (!properties.fields.getByName('oculto')) {
      properties.fields.add(
        new BoolField({
          name: 'oculto',
          required: false,
        }),
      )
    }

    app.save(properties)

    try {
      properties.addIndex('idx_prop_oculto', false, 'oculto', '')
      app.save(properties)
    } catch (_) {}

    // 1. Oculta os 4 imóveis que ainda exibem foto genérica de banco de imagens
    //    (sem foto real do imóvel). Vale a regra: sem foto real, não vai ao ar.
    app
      .db()
      .newQuery(
        `UPDATE properties SET oculto = 1
         WHERE title LIKE '%Sala comercial%'
            OR title LIKE '%Cariri%'
            OR (title LIKE '%Vila Bela%' AND title LIKE '%2 quartos%')
            OR (title LIKE '%Vila Bela%' AND title LIKE '%3 quartos%')`,
      )
      .execute()

    // 2. Destaque apenas nos 3 imóveis com foto real e preço definido.
    //    Com todos marcados, o selo deixava de destacar qualquer coisa.
    app.db().newQuery('UPDATE properties SET destaque = 0').execute()

    app
      .db()
      .newQuery(
        `UPDATE properties SET destaque = 1
         WHERE title LIKE '%Monte Carlo%'
            OR title LIKE '%Novo Estrela%'
            OR title LIKE '%Japim%'`,
      )
      .execute()

    // 3. A sala comercial exibia o endereço do escritório da corretora
    //    como se fosse o endereço do imóvel anunciado.
    app
      .db()
      .newQuery(
        `UPDATE properties SET address = ''
         WHERE title LIKE '%Sala comercial%'`,
      )
      .execute()
  },
  (app) => {
    try {
      app.db().newQuery('UPDATE properties SET oculto = 0').execute()
    } catch (_) {}

    try {
      const properties = app.findCollectionByNameOrId('properties')
      const field = properties.fields.getByName('oculto')
      if (field) properties.fields.remove(field)
      app.save(properties)
    } catch (_) {}
  },
)
