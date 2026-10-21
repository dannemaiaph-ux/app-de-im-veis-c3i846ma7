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

    const title = 'Monte Carlo Home Resort — Castanhal/PA'
    const imagesList = ['monte-carlo-capa', 'monte-carlo-portaria', 'monte-carlo-ficha']

    const description =
      'Um projeto exclusivo e de tirar o fôlego, o Monte Carlo Home Resort promete transformar a vida das pessoas da região, proporcionando estrutura e lazer inigualáveis, esporte, diversão e gastronomia.\n\n' +
      'Viva a experiência definitiva de morar em um condomínio fechado de casas com padrão e estrutura de Resort internacional no coração de Castanhal/PA. Conforto, segurança, sofisticação e momentos inesquecíveis para você e toda a sua família.\n\n' +
      'Destaques e infraestrutura do projeto:\n' +
      '• Estrutura de Resort com 10 piscinas\n' +
      '• Casas triplex com até 5 suítes\n' +
      '• 2 garagens cobertas por unidade\n' +
      '• Empreendimento exclusivo com 116 unidades\n' +
      '• Complexo de esporte, diversão, lazer e gastronomia completo\n' +
      '• Portaria e condomínio fechado com segurança 24 horas\n\n' +
      'Condições e valores sob consulta. Informações exclusivas, agendamento e consultoria especializada com a Corretora MODELO:\n' +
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
          "title ~ 'Monte Carlo Home Resort'",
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
      propertyRecord.set('price', 0)
      propertyRecord.set('city', 'Castanhal')
      propertyRecord.set('state', 'PA')
      propertyRecord.set('neighborhood', 'Castanhal')
      propertyRecord.set('address', 'Castanhal/PA')
      propertyRecord.set('bedrooms', 5)
      propertyRecord.set('bathrooms', 5)
      propertyRecord.set('parking_spots', 2)
      propertyRecord.set('seller', sellerUser.id)
      propertyRecord.set('status', 'disponivel')
      propertyRecord.set('purpose', 'venda')
      propertyRecord.set('is_caixa_partner', false)
      propertyRecord.set('destaque', true)
      app.save(propertyRecord)
    } else {
      propertyRecord.set('description', description)
      propertyRecord.set('type', 'casa')
      propertyRecord.set('price', 0)
      propertyRecord.set('city', 'Castanhal')
      propertyRecord.set('state', 'PA')
      propertyRecord.set('neighborhood', 'Castanhal')
      propertyRecord.set('address', 'Castanhal/PA')
      propertyRecord.set('bedrooms', 5)
      propertyRecord.set('bathrooms', 5)
      propertyRecord.set('parking_spots', 2)
      propertyRecord.set('seller', sellerUser.id)
      propertyRecord.set('status', 'disponivel')
      propertyRecord.set('purpose', 'venda')
      propertyRecord.set('is_caixa_partner', false)
      propertyRecord.set('destaque', true)
      app.save(propertyRecord)
    }

    // Persistir as chaves de imagens reservadas e campos via SQL
    app
      .db()
      .newQuery(
        'UPDATE properties SET images = {:imgs}, price = 0, bedrooms = 5, bathrooms = 5, parking_spots = 2, is_caixa_partner = 0, destaque = 1 WHERE id = {:id}',
      )
      .bind({ imgs: JSON.stringify(imagesList), id: propertyRecord.id })
      .execute()
  },
  (app) => {
    try {
      const rec = app.findFirstRecordByData(
        'properties',
        'title',
        'Monte Carlo Home Resort — Castanhal/PA',
      )
      app.delete(rec)
    } catch (_) {}
  },
)
