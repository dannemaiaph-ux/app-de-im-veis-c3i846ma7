migrate(
  (app) => {
    const users = app.findCollectionByNameOrId('_pb_users_auth_')
    const propertiesCol = app.findCollectionByNameOrId('properties')

    // Obter ou criar o vendedor principal (dannemaiaph@gmail.com / Corretor Ocivaldo Lima)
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

    const title = 'Casa no Conjunto Japim — Castanhal/PA'
    const reservedImages = [
      'japim-fachada',
      'japim-entrada',
      'japim-bancada',
      'japim-integrado',
      'japim-area-externa',
    ]

    const description =
      'Imóvel certo, no lugar certo, com a pessoa certa!\n\n' +
      'Excelente casa à venda no Conjunto Japim (Bairro do Japim), em Castanhal/PA. Imóvel ideal para quem busca conforto, praticidade e segurança em um dos bairros mais tradicionais de Castanhal, com atendimento personalizado e transparência do início ao fim.\n\n' +
      'Destaques e características do imóvel:\n' +
      '• Fachada e muro modernos e bem cuidados\n' +
      '• Entrada com porta de vidro temperado e piso claro\n' +
      '• Ambientes internos integrados com ótima ventilação e luminosidade natural\n' +
      '• Cozinha com bancada elegante em revestimento marmorizado\n' +
      '• Banheiro social bem acabado com piso claro\n' +
      '• Telhado cerâmico tradicional e resistente\n' +
      '• Área externa ampla com pátio e área coberta com telhas para lazer\n\n' +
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
      propertyRecord = null
    }

    if (!propertyRecord) {
      propertyRecord = new Record(propertiesCol)
      propertyRecord.set('title', title)
      propertyRecord.set('description', description)
      propertyRecord.set('type', 'casa')
      propertyRecord.set('price', 0)
      propertyRecord.set('city', 'Castanhal')
      propertyRecord.set('state', 'PA')
      propertyRecord.set('neighborhood', 'Conjunto Japim')
      propertyRecord.set('address', 'Conjunto Japim (Bairro do Japim)')
      propertyRecord.set('bedrooms', 0)
      propertyRecord.set('bathrooms', 1)
      propertyRecord.set('area', 0)
      propertyRecord.set('parking_spots', 1)
      propertyRecord.set('seller', sellerUser.id)
      propertyRecord.set('status', 'disponivel')
      app.save(propertyRecord)
    } else {
      propertyRecord.set('description', description)
      propertyRecord.set('status', 'disponivel')
      propertyRecord.set('seller', sellerUser.id)
      app.save(propertyRecord)
    }

    // Persistir as chaves de imagens reservadas via SQL
    app
      .db()
      .newQuery('UPDATE properties SET images = {:imgs} WHERE id = {:id}')
      .bind({ imgs: JSON.stringify(reservedImages), id: propertyRecord.id })
      .execute()
  },
  (app) => {
    try {
      const rec = app.findFirstRecordByData(
        'properties',
        'title',
        'Casa no Conjunto Japim — Castanhal/PA',
      )
      app.delete(rec)
    } catch (_) {}
  },
)
