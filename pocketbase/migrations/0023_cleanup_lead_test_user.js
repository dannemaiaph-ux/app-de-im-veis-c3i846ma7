// Limpeza pontual: remove o usuário de teste usado para validar o aviso de lead.
// Idempotente — se já não existir, não faz nada.
migrate(
  (app) => {
    try {
      const users = app.findRecordsByFilter('users', "name = 'Lead Teste Aviso'", '', 10, 0)
      for (let i = 0; i < users.length; i++) {
        app.delete(users[i])
      }
    } catch (_) {}
  },
  () => {},
)
