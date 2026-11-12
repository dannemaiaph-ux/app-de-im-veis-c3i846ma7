migrate(
  (app) => {
    const properties = app.findCollectionByNameOrId('properties')

    // Novo status de moderação: todo anúncio criado por terceiros entra como
    // "em_analise" e só aparece no site depois da aprovação da corretora.
    const statusField = properties.fields.getByName('status')
    if (statusField && statusField.values.indexOf('em_analise') === -1) {
      statusField.values.push('em_analise')
    }

    app.save(properties)

    // O padrão do campo passa a ser "em_analise". A conta da corretora continua
    // publicando direto (o front envia o status explicitamente).
    app
      .db()
      .newQuery("UPDATE properties SET status = 'em_analise' WHERE status IS NULL OR status = ''")
      .execute()
  },
  (app) => {
    try {
      const properties = app.findCollectionByNameOrId('properties')
      const statusField = properties.fields.getByName('status')
      if (statusField) {
        statusField.values = statusField.values.filter((v) => v !== 'em_analise')
      }
      app.save(properties)
    } catch (_) {}
  },
)
