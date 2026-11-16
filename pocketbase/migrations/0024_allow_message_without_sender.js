migrate(
  (app) => {
    const messages = app.findCollectionByNameOrId('messages')
    const sender = messages.fields.getByName('sender')

    // Permite mensagem de interessado sem cadastro (visitante informa só nome e
    // WhatsApp). Mensagens de usuários logados continuam com sender preenchido.
    if (sender) {
      sender.required = false
      app.save(messages)
    }
  },
  (app) => {
    try {
      const messages = app.findCollectionByNameOrId('messages')
      const sender = messages.fields.getByName('sender')
      if (sender) {
        sender.required = true
        app.save(messages)
      }
    } catch (_) {}
  },
)
