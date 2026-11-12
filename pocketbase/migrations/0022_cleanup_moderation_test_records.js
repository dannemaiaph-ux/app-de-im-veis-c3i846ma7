// Limpeza pontual: remove o registro de teste criado ao validar a moderação de
// anúncios (um usuário comum tentando publicar como "disponível"). Idempotente:
// se já não existir, não faz nada.
migrate(
  (app) => {
    try {
      const records = app.findRecordsByFilter('properties', "title ~ 'TESTE moderacao'", '', 10, 0)
      for (let i = 0; i < records.length; i++) {
        app.delete(records[i])
      }
    } catch (_) {}

    try {
      const users = app.findRecordsByFilter('users', "name = 'Teste Moderacao'", '', 10, 0)
      for (let i = 0; i < users.length; i++) {
        app.delete(users[i])
      }
    } catch (_) {}
  },
  () => {},
)
