migrate(
  (app) => {
    // 6 anúncios REAIS preservados obrigatoriamente:
    // 1. "Sala comercial estratégica para clínicas e escritórios"
    // 2. "Residencial Foz do Iguaçu — Bairro do Marco, Belém/PA"
    // 3. "Casa com acabamento de alto padrão — Bairro Cariri"
    // 4. "Conjunto Vila Bela — 2 quartos (terreno 8x20m)"
    // 5. "Conjunto Vila Bela — 3 quartos com suíte (terreno 8x25m)"
    // 6. "Casa no Conjunto Japim — Castanhal/PA"

    const sampleTitles = [
      'Apartamento Moderno nos Jardins com Varanda Gourmet',
      'Casa Contemporânea em Condomínio Fechado',
      'Cobertura Duplex com Vista Panorâmica para o Mar',
      'Terreno Plano Pronto para Construir em Loteamento Nobre',
      'Sala Comercial Pronta para Consultório ou Escritório',
      'Chácara com Pomar, Piscina e Casa Sede Tradicional',
    ]

    for (const title of sampleTitles) {
      try {
        const records = app.findRecordsByFilter('properties', `title = {:title}`, '', 10, 0, {
          title,
        })
        for (const prop of records) {
          // Remover mensagens associadas ao imóvel de exemplo
          try {
            const msgs = app.findRecordsByFilter('messages', `property = {:pId}`, '', 100, 0, {
              pId: prop.id,
            })
            for (const msg of msgs) {
              app.delete(msg)
            }
          } catch (_) {}

          // Remover o imóvel de exemplo
          app.delete(prop)
        }
      } catch (_) {}
    }

    // Remover mensagens de exemplo enviadas pelo usuário de teste fictício "Carlos Alberto Silva"
    try {
      const testMsgs = app.findRecordsByFilter(
        'messages',
        "buyer_name = 'Carlos Alberto Silva'",
        '',
        50,
        0,
      )
      for (const m of testMsgs) {
        app.delete(m)
      }
    } catch (_) {}
  },
  (app) => {
    // No rollback needed for sample cleanup
  },
)
