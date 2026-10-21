migrate(
  (app) => {
    const users = app.findCollectionByNameOrId('_pb_users_auth_')
    const propertiesCol = app.findCollectionByNameOrId('properties')

    // Obter ou vincular ao usuário anunciante da corretora
    let sellerUser
    try {
      sellerUser = app.findAuthRecordByEmail('_pb_users_auth_', 'dannemaiaph@gmail.com')
    } catch (_) {
      try {
        const anyUser = app.findRecordsByFilter('_pb_users_auth_', '', '-created', 1, 0)
        if (anyUser.length > 0) {
          sellerUser = anyUser[0]
        } else {
          sellerUser = new Record(users)
          sellerUser.setEmail('dannemaiaph@gmail.com')
          sellerUser.setPassword('Skip@Pass')
          sellerUser.setVerified(true)
          sellerUser.set('name', 'Danne Maia')
          app.save(sellerUser)
        }
      } catch (_) {
        sellerUser = new Record(users)
        sellerUser.setEmail('dannemaiaph@gmail.com')
        sellerUser.setPassword('Skip@Pass')
        sellerUser.setVerified(true)
        sellerUser.set('name', 'Danne Maia')
        app.save(sellerUser)
      }
    }

    const title = 'Casa no Bairro Novo Estrela — Castanhal/PA'
    const imagesList = ['novo-estrela-fachada', 'novo-estrela-interior', 'novo-estrela-varanda']

    const description =
      'Imóvel certo, no lugar certo, com a pessoa certa!\n\n' +
      'Excelente casa à venda no Bairro Novo Estrela, em Castanhal/PA. Imóvel ideal para quem busca conforto, praticidade e segurança em uma excelente localização, com acabamento refinado e todo o suporte da Corretora MODELO.\n\n' +
      'Características e diferenciais do imóvel:\n' +
      '• Área útil de 80 m²\n' +
      '• 2 quartos amplos e arejados\n' +
      '• 2 banheiros\n' +
      '• Cozinha integrada moderna e funcional\n' +
      '• Garagem coberta com telhado cerâmico tradicional e resistente\n' +
      '• Área de serviço completa com tanque duplo e revestimento geométrico\n' +
      '• Muros altos com cerca elétrica para máxima segurança\n' +
      '• Acabamento de primeira com piso em porcelanato marmorizado e portas de vidro temperado corrediças\n' +
      '• Fachada moderna e imponente com revestimento em granito e portões escuros\n\n' +
      'Pode ser financiado pela Caixa Econômica Federal!\n\n' +
      'Correspondente Caixa Aqui — Financiamento Facilitado:\n' +
      'A Corretora MODELO é correspondente bancário autorizado da Caixa Econômica Federal. Cuidamos de todo o processo de simulação preliminar, análise e aprovação de crédito imobiliário para você, com agilidade e total transparência.\n\n' +
      'Agende sua visita e conheça de perto:\n' +
      'Corretor Lima — WhatsApp: (91) 98806-8000\n' +
      'CRECI PJ J1315 • Castanhal/PA'

    // Verificar se já existe (idempotência)
    let propertyRecord
    try {
      propertyRecord = app.findFirstRecordByData('properties', 'title', title)
    } catch (_) {
      try {
        propertyRecord = app.findFirstRecordByFilter(
          'properties',
          "title ~ 'Casa no Bairro Novo Estrela'",
        )
      } catch (_) {
        propertyRecord = null
      }
    }

    if (!propertyRecord) {
      propertyRecord = new Record(propertiesCol)
      propertyRecord.set('title', title)
      propertyRecord.set('description', description)
      propertyRecord.set('type', 'casa')
      propertyRecord.set('price', 260000)
      propertyRecord.set('city', 'Castanhal')
      propertyRecord.set('state', 'PA')
      propertyRecord.set('neighborhood', 'Novo Estrela')
      propertyRecord.set('address', 'Bairro Novo Estrela, Castanhal/PA')
      propertyRecord.set('bedrooms', 2)
      propertyRecord.set('bathrooms', 2)
      propertyRecord.set('area', 80)
      propertyRecord.set('parking_spots', 1)
      propertyRecord.set('seller', sellerUser.id)
      propertyRecord.set('status', 'disponivel')
      propertyRecord.set('purpose', 'venda')
      propertyRecord.set('is_caixa_partner', true)
      propertyRecord.set('destaque', true)
      app.save(propertyRecord)
    } else {
      propertyRecord.set('description', description)
      propertyRecord.set('type', 'casa')
      propertyRecord.set('price', 260000)
      propertyRecord.set('city', 'Castanhal')
      propertyRecord.set('state', 'PA')
      propertyRecord.set('neighborhood', 'Novo Estrela')
      propertyRecord.set('address', 'Bairro Novo Estrela, Castanhal/PA')
      propertyRecord.set('bedrooms', 2)
      propertyRecord.set('bathrooms', 2)
      propertyRecord.set('area', 80)
      propertyRecord.set('parking_spots', 1)
      propertyRecord.set('seller', sellerUser.id)
      propertyRecord.set('status', 'disponivel')
      propertyRecord.set('purpose', 'venda')
      propertyRecord.set('is_caixa_partner', true)
      propertyRecord.set('destaque', true)
      app.save(propertyRecord)
    }

    // Persistir as chaves de imagens reservadas via SQL
    app
      .db()
      .newQuery(
        'UPDATE properties SET images = {:imgs}, price = 260000, area = 80, bedrooms = 2, bathrooms = 2, parking_spots = 1, is_caixa_partner = 1, destaque = 1 WHERE id = {:id}',
      )
      .bind({ imgs: JSON.stringify(imagesList), id: propertyRecord.id })
      .execute()
  },
  (app) => {
    try {
      const rec = app.findFirstRecordByData(
        'properties',
        'title',
        'Casa no Bairro Novo Estrela — Castanhal/PA',
      )
      app.delete(rec)
    } catch (_) {}
  },
)
