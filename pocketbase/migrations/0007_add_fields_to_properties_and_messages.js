migrate(
  (app) => {
    // 1. Atualizar a coleção properties
    const propertiesCol = app.findCollectionByNameOrId('properties')

    // Campo purpose (finalidade): venda | aluguel
    if (!propertiesCol.fields.getByName('purpose')) {
      propertiesCol.fields.add(
        new SelectField({
          name: 'purpose',
          required: false,
          values: ['venda', 'aluguel'],
          maxSelect: 1,
        }),
      )
    }

    // Campo is_caixa_partner (convênio / financiamento Caixa)
    // Atenção: nunca colocar required: true em BoolField pois rejeitaria false
    if (!propertiesCol.fields.getByName('is_caixa_partner')) {
      propertiesCol.fields.add(
        new BoolField({
          name: 'is_caixa_partner',
          required: false,
        }),
      )
    }

    // Salvar alterações de properties
    app.save(propertiesCol)

    // Adicionar índices úteis
    try {
      propertiesCol.addIndex('idx_prop_purpose', false, 'purpose', '')
      propertiesCol.addIndex('idx_prop_caixa', false, 'is_caixa_partner', '')
      app.save(propertiesCol)
    } catch (_) {}

    // 2. Atualizar a coleção messages
    const messagesCol = app.findCollectionByNameOrId('messages')

    // Campo is_read (lido)
    if (!messagesCol.fields.getByName('is_read')) {
      messagesCol.fields.add(
        new BoolField({
          name: 'is_read',
          required: false,
        }),
      )
    }

    // Permitir update da mensagem para marcar como lida pelo destinatário (seller ou sender)
    messagesCol.updateRule =
      "@request.auth.id != '' && (sender = @request.auth.id || seller = @request.auth.id)"

    app.save(messagesCol)

    try {
      messagesCol.addIndex('idx_msg_is_read', false, 'is_read', '')
      app.save(messagesCol)
    } catch (_) {}

    // Backfill defensivo nos anúncios existentes para purpose = 'venda' e is_caixa_partner
    app
      .db()
      .newQuery("UPDATE properties SET purpose = 'venda' WHERE purpose IS NULL OR purpose = ''")
      .execute()

    // Para os que mencionam Caixa na descrição, marcar is_caixa_partner = 1
    app
      .db()
      .newQuery(
        "UPDATE properties SET is_caixa_partner = 1 WHERE (description LIKE '%Caixa%' OR description LIKE '%caixa%') AND (is_caixa_partner IS NULL OR is_caixa_partner = 0)",
      )
      .execute()
  },
  (app) => {
    try {
      const propertiesCol = app.findCollectionByNameOrId('properties')
      const purposeField = propertiesCol.fields.getByName('purpose')
      if (purposeField) propertiesCol.fields.remove(purposeField)
      const caixaField = propertiesCol.fields.getByName('is_caixa_partner')
      if (caixaField) propertiesCol.fields.remove(caixaField)
      app.save(propertiesCol)
    } catch (_) {}

    try {
      const messagesCol = app.findCollectionByNameOrId('messages')
      const isReadField = messagesCol.fields.getByName('is_read')
      if (isReadField) messagesCol.fields.remove(isReadField)
      messagesCol.updateRule = null
      app.save(messagesCol)
    } catch (_) {}
  },
)
