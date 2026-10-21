migrate(
  (app) => {
    // Garantir que todos os 6 registros existentes fiquem com destaque = true
    app
      .db()
      .newQuery(
        `UPDATE properties 
         SET destaque = 1 
         WHERE title LIKE '%Sala comercial%'`,
      )
      .execute()
  },
  () => {},
)
