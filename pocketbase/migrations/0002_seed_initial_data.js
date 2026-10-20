migrate(
  (app) => {
    const users = app.findCollectionByNameOrId('_pb_users_auth_')
    const propertiesCol = app.findCollectionByNameOrId('properties')

    // 1. Seed primary user (as required by instructions: dannemaiaph@gmail.com with password Skip@Pass)
    let user1
    try {
      user1 = app.findAuthRecordByEmail('_pb_users_auth_', 'dannemaiaph@gmail.com')
    } catch (_) {
      user1 = new Record(users)
      user1.setEmail('dannemaiaph@gmail.com')
      user1.setPassword('Skip@Pass')
      user1.setVerified(true)
      user1.set('name', 'Danne Maia')
      app.save(user1)
    }

    // 2. Seed a second user (e.g. buyer or second seller)
    let user2
    try {
      user2 = app.findAuthRecordByEmail('_pb_users_auth_', 'carlos.imoveis@exemplo.com')
    } catch (_) {
      user2 = new Record(users)
      user2.setEmail('carlos.imoveis@exemplo.com')
      user2.setPassword('Skip@Pass')
      user2.setVerified(true)
      user2.set('name', 'Carlos Alberto Silva')
      app.save(user2)
    }

    // 3. Seed properties
    const sampleProperties = [
      {
        title: 'Apartamento Moderno nos Jardins com Varanda Gourmet',
        description:
          'Lindo apartamento totalmente reformado, com 3 suítes, varanda integrada, ar condicionado em todos os cômodos e fino acabamento em porcelanato. Condomínio com lazer completo: piscina aquecida, academia de ponta e espaço pet. Excelente localização próximo a restaurantes e metrô.',
        type: 'apartamento',
        price: 1350000,
        city: 'São Paulo',
        state: 'SP',
        neighborhood: 'Jardins',
        address: 'Rua Oscar Freire, 1200',
        bedrooms: 3,
        bathrooms: 4,
        area: 142,
        parking_spots: 2,
        seller: user1.id,
        status: 'disponivel',
      },
      {
        title: 'Casa Contemporânea em Condomínio Fechado',
        description:
          'Casa espetacular com conceito aberto, piscina com borda infinita, área gourmet completa com churrasqueira e forno de pizza. 4 suítes sendo 1 master com closet e banheira de hidromassagem. Garagem para 4 carros e placas solares instaladas.',
        type: 'casa',
        price: 2450000,
        city: 'Campinas',
        state: 'SP',
        neighborhood: 'Alphaville Campinas',
        address: 'Alameda dos Ipês, 45',
        bedrooms: 4,
        bathrooms: 5,
        area: 360,
        parking_spots: 4,
        seller: user1.id,
        status: 'disponivel',
      },
      {
        title: 'Cobertura Duplex com Vista Panorâmica para o Mar',
        description:
          'Cobertura exclusiva de frente para a praia. Terraço com deck de madeira, piscina privativa e vista de 360 graus. 3 dormitórios, sendo 2 suítes, sala ampla em dois ambientes e cozinha planejada. 3 vagas demarcadas e portaria 24h.',
        type: 'cobertura',
        price: 3200000,
        city: 'Santos',
        state: 'SP',
        neighborhood: 'Gonzaga',
        address: 'Av. Presidente Wilson, 800',
        bedrooms: 3,
        bathrooms: 4,
        area: 280,
        parking_spots: 3,
        seller: user2.id,
        status: 'disponivel',
      },
      {
        title: 'Terreno Plano Pronto para Construir em Loteamento Nobre',
        description:
          'Excelente lote de esquina com topografia totalmente plana, 500m², liberado para construção imediata. Loteamento fechado com segurança armada 24h, clube com quadras de tênis de saibro, lago e bosque privativo.',
        type: 'terreno',
        price: 420000,
        city: 'Ribeirão Preto',
        state: 'SP',
        neighborhood: 'Jardim Botânico',
        address: 'Rua das Palmeiras, Lote 12',
        bedrooms: 0,
        bathrooms: 0,
        area: 500,
        parking_spots: 0,
        seller: user1.id,
        status: 'disponivel',
      },
      {
        title: 'Sala Comercial Pronta para Consultório ou Escritório',
        description:
          'Conjunto comercial mobiliado em edifício corporativo de alto padrão. Recepção montada, 2 salas de atendimento, copa e 2 lavabos. Edifício com controle de acesso biométrico, auditório e café no térreo.',
        type: 'comercial',
        price: 580000,
        city: 'Curitiba',
        state: 'PR',
        neighborhood: 'Batel',
        address: 'Av. do Batel, 1550',
        bedrooms: 0,
        bathrooms: 2,
        area: 68,
        parking_spots: 1,
        seller: user2.id,
        status: 'disponivel',
      },
      {
        title: 'Chácara com Pomar, Piscina e Casa Sede Tradicional',
        description:
          'Refúgio perfeito para finais de semana e descanso. Terreno de 2.500m² com casa aconchegante de tijolo à vista, varanda espaçosa com redes, fogão a lenha, campo de futebol e galinheiro. Fácil acesso asfaltado.',
        type: 'chacara',
        price: 790000,
        city: 'Atibaia',
        state: 'SP',
        neighborhood: 'Usina',
        address: 'Estrada das Flores, km 4',
        bedrooms: 3,
        bathrooms: 2,
        area: 2500,
        parking_spots: 6,
        seller: user1.id,
        status: 'disponivel',
      },
    ]

    for (const item of sampleProperties) {
      try {
        app.findFirstRecordByData('properties', 'title', item.title)
      } catch (_) {
        const rec = new Record(propertiesCol)
        for (const key of Object.keys(item)) {
          rec.set(key, item[key])
        }
        app.save(rec)
      }
    }

    // 4. Seed an initial sample message of interest
    const messagesCol = app.findCollectionByNameOrId('messages')
    try {
      const propRecord = app.findFirstRecordByData('properties', 'title', sampleProperties[0].title)
      try {
        app.findFirstRecordByData('messages', 'buyer_name', 'Carlos Alberto Silva')
      } catch (_) {
        const msg = new Record(messagesCol)
        msg.set('property', propRecord.id)
        msg.set('sender', user2.id)
        msg.set('seller', user1.id)
        msg.set(
          'content',
          'Olá! Gostaria de saber se o valor do condomínio inclui água e gás, e se é possível agendar uma visita no sábado pela manhã.',
        )
        msg.set('buyer_name', 'Carlos Alberto Silva')
        msg.set('buyer_phone', '(11) 98765-4321')
        app.save(msg)
      }
    } catch (_) {}
  },
  (app) => {
    // down: rollback seed
    try {
      const records = app.findRecordsByFilter('properties', "city != ''", '-created', 100, 0)
      for (const r of records) {
        app.delete(r)
      }
    } catch (_) {}
  },
)
