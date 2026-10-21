migrate(
  (app) => {
    const users = app.findCollectionByNameOrId('_pb_users_auth_')
    const propertiesCol = app.findCollectionByNameOrId('properties')

    // Obter o usuário vendedor principal da conta (dannemaiaph@gmail.com)
    let sellerUser
    try {
      sellerUser = app.findAuthRecordByEmail('_pb_users_auth_', 'dannemaiaph@gmail.com')
    } catch (_) {
      // Se não existir (em replay do zero sem seed anterior), cria defensivamente
      sellerUser = new Record(users)
      sellerUser.setEmail('dannemaiaph@gmail.com')
      sellerUser.setPassword('Skip@Pass')
      sellerUser.setVerified(true)
      sellerUser.set('name', 'Danne Maia')
      app.save(sellerUser)
    }

    // 5 imóveis reais extraídos dos posts do Facebook da Corretora MODELO
    const realProperties = [
      {
        title: 'Sala comercial estratégica para clínicas e escritórios',
        description:
          'Já imaginou sua empresa onde todos gostariam de estar? Esse imóvel reúne localização estratégica e estrutura para clínicas, escritórios e operações administrativas.\n\nLocalização estratégica em Castanhal/PA com excelente visibilidade e conveniência para clientes e colaboradores.\n\nContatos: Corretor Lima — WhatsApp (91) 98806-8000.\n#InvestimentoInteligente #OportunidadeÚnica',
        type: 'comercial',
        price: 0,
        city: 'Castanhal',
        state: 'PA',
        neighborhood: 'Centro',
        address: 'Travessa Primeiro de Maio, 1975',
        bedrooms: 0,
        bathrooms: 1,
        area: 45,
        parking_spots: 1,
        seller: sellerUser.id,
        status: 'disponivel',
      },
      {
        title: 'Residencial Foz do Iguaçu — Bairro do Marco, Belém/PA',
        description:
          'More no endereço que valoriza seu patrimônio e sua qualidade de vida. O Residencial Foz do Iguaçu está localizado no Bairro do Marco, uma das regiões mais valorizadas de Belém, próximo de escolas, supermercados, farmácias, restaurantes, hospitais e das principais vias da cidade. Mais mobilidade. Mais praticidade. Mais tempo para viver com sua família.\n\nCaracterísticas do empreendimento:\n• Apartamentos de 2 e 3 quartos\n• Varanda privativa com vista privilegiada\n• Área de lazer completa\n• Piscina adulto e infantil\n• Academia equipada\n• Espaço Kids exclusivo\n• Salão de festas moderno\n• Quadra poliesportiva\n• Segurança 24 horas\n• Excelente potencial de valorização\n\nSite oficial: https://modelocorretora.com/foz-do-iguacu\n\nAgende sua visita com o Corretor Lima — WhatsApp: (91) 98806-8000.',
        type: 'apartamento',
        price: 0,
        city: 'Belém',
        state: 'PA',
        neighborhood: 'Marco',
        address: 'Bairro do Marco',
        bedrooms: 2,
        bathrooms: 2,
        area: 68,
        parking_spots: 1,
        seller: sellerUser.id,
        status: 'disponivel',
      },
      {
        title: 'Casa com acabamento de alto padrão — Bairro Cariri',
        description:
          'É fácil dizer que uma casa é bonita. Mais interessante é explicar por quê. Aqui começa nos detalhes: a pia dos banheiros e os nichos recebem porcelanato esculpido; as portas e janelas são em vidro temperado; a casa conta com cerca elétrica; a sala se integra à cozinha; o pátio abre espaço para conversa, descanso, crianças brincando e um almoço demorado. No fim, é isso que transforma acabamento em experiência.\n\nLocalização: Bairro Cariri, próximo ao condomínio Quinta do Bosque em Castanhal/PA.\n\nContato: Corretor Lima — WhatsApp (91) 98806-8000.',
        type: 'casa',
        price: 0,
        city: 'Castanhal',
        state: 'PA',
        neighborhood: 'Cariri',
        address: 'Próximo ao Quinta do Bosque',
        bedrooms: 3,
        bathrooms: 2,
        area: 120,
        parking_spots: 2,
        seller: sellerUser.id,
        status: 'disponivel',
      },
      {
        title: 'Conjunto Vila Bela — 2 quartos (terreno 8x20m)',
        description:
          'Sua próxima conquista pode ter endereço. Conheça o CONJUNTO VILA BELA, em Castanhal/PA: uma oportunidade para quem deseja sair do aluguel, construir patrimônio ou dar um passo maior na vida.\n\nOpção 1 — R$ 280 mil:\n• 2 quartos\n• 2 banheiros\n• Terreno 8 x 20 m (160 m²)\n\nDiferenciais do empreendimento:\n• Portão eletrônico\n• Cerca elétrica\n• Portas em Blindex\n• Balcão em granito\n• Localização estratégica (próximo ao escritório da Valle)\n\nImóveis financiáveis pela Caixa Econômica Federal, sujeitos à análise e aprovação de crédito. Atendimento com correspondente Caixa autorizado.\n\nFale agora com o Corretor Lima — WhatsApp: (91) 98806-8000.',
        type: 'casa',
        price: 280000,
        city: 'Castanhal',
        state: 'PA',
        neighborhood: 'Vila Bela',
        address: 'Próximo ao escritório da Valle',
        bedrooms: 2,
        bathrooms: 2,
        area: 70,
        parking_spots: 2,
        seller: sellerUser.id,
        status: 'disponivel',
      },
      {
        title: 'Conjunto Vila Bela — 3 quartos com suíte (terreno 8x25m)',
        description:
          'Sua próxima conquista pode ter endereço. Conheça o CONJUNTO VILA BELA, em Castanhal/PA: uma oportunidade para quem deseja sair do aluguel, construir patrimônio ou dar um passo maior na vida.\n\nOpção 2 — R$ 350 mil:\n• 3 quartos (sendo 1 suíte)\n• 2 banheiros\n• Terreno 8 x 25 m (200 m²)\n\nDiferenciais do empreendimento:\n• Portão eletrônico\n• Cerca elétrica\n• Portas em Blindex\n• Balcão em granito\n• Localização estratégica (próximo ao escritório da Valle)\n\nImóveis financiáveis pela Caixa Econômica Federal, sujeitos à análise e aprovação de crédito. Atendimento com correspondente Caixa autorizado.\n\nFale agora com o Corretor Lima — WhatsApp: (91) 98806-8000.',
        type: 'casa',
        price: 350000,
        city: 'Castanhal',
        state: 'PA',
        neighborhood: 'Vila Bela',
        address: 'Próximo ao escritório da Valle',
        bedrooms: 3,
        bathrooms: 2,
        area: 88,
        parking_spots: 2,
        seller: sellerUser.id,
        status: 'disponivel',
      },
    ]

    for (const item of realProperties) {
      try {
        app.findFirstRecordByData('properties', 'title', item.title)
        // Já existe, não duplica
      } catch (_) {
        const rec = new Record(propertiesCol)
        for (const key of Object.keys(item)) {
          rec.set(key, item[key])
        }
        app.save(rec)
      }
    }
  },
  (app) => {
    // down: reverter anúncios reais se necessário
    const titles = [
      'Sala comercial estratégica para clínicas e escritórios',
      'Residencial Foz do Iguaçu — Bairro do Marco, Belém/PA',
      'Casa com acabamento de alto padrão — Bairro Cariri',
      'Conjunto Vila Bela — 2 quartos (terreno 8x20m)',
      'Conjunto Vila Bela — 3 quartos com suíte (terreno 8x25m)',
    ]
    for (const t of titles) {
      try {
        const rec = app.findFirstRecordByData('properties', 'title', t)
        app.delete(rec)
      } catch (_) {}
    }
  },
)
