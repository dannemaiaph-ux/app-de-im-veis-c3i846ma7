migrate(
  (app) => {
    const propertiesCol = app.findCollectionByNameOrId('properties')

    // 1. Adicionar campo bool destaque se não existir
    // Nota: nunca marcar required: true em BoolField pois rejeitaria false no PocketBase
    if (!propertiesCol.fields.getByName('destaque')) {
      propertiesCol.fields.add(
        new BoolField({
          name: 'destaque',
          required: false,
        }),
      )
    }

    app.save(propertiesCol)

    // 2. Adicionar índice para ordenação/busca por destaque
    try {
      propertiesCol.addIndex('idx_prop_destaque', false, 'destaque', '')
      app.save(propertiesCol)
    } catch (_) {}

    // 3. Backfill idempotente: marcar destaque = true (1) nos 6 anúncios reais da Corretora MODELO
    // Todos os 6 anúncios atuais da Corretora MODELO no banco
    app
      .db()
      .newQuery(
        `UPDATE properties 
         SET destaque = 1 
         WHERE title LIKE '%Vila Bela%' 
            OR title LIKE '%Cariri%' 
            OR title LIKE '%Foz do Iguaçu%' 
            OR title LIKE '%Sala comercial%' 
            OR title LIKE '%Japim%' 
            OR description LIKE '%Castanhal%'`,
      )
      .execute()
  },
  (app) => {
    try {
      const propertiesCol = app.findCollectionByNameOrId('properties')
      const destaqueField = propertiesCol.fields.getByName('destaque')
      if (destaqueField) {
        propertiesCol.fields.remove(destaqueField)
        app.save(propertiesCol)
      }
    } catch (_) {}
  },
)
