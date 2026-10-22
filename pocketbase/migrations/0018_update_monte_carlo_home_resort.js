migrate(
  (app) => {
    // Atualizar o anúncio Monte Carlo Home Resort — Castanhal/PA (ID fjwl32uy0fc5vte)
    // 1. Preço: R$ 895.000 (895000)
    // 2. Endereço: Rodovia BR-316, Castanhal, PA
    // 3. Área privativa: 231.15 m²
    // 4. Quartos/suítes: 5, banheiros: 5, vagas: 2
    // 5. Destaque: true
    // 6. Galeria completa com 6 fotos: [monte-carlo-capa, monte-carlo-portaria, monte-carlo-ficha, monte-carlo-carwash, monte-carlo-barmolhado, monte-carlo-aquaplay]

    const updatedImages = JSON.stringify([
      'monte-carlo-capa',
      'monte-carlo-portaria',
      'monte-carlo-ficha',
      'monte-carlo-carwash',
      'monte-carlo-barmolhado',
      'monte-carlo-aquaplay',
    ])

    const updatedDescription =
      'Um projeto exclusivo e de tirar o fôlego, o Monte Carlo Home Resort promete transformar a vida das pessoas da região, proporcionando estrutura e lazer inigualáveis, esporte, diversão e gastronomia.\n\n' +
      'À venda por R$ 895.000, na Rodovia BR-316, Castanhal/PA, o condomínio reúne 116 unidades residenciais distribuídas em 12 quadras. Cada casa oferece três pavimentos de pura sofisticação e conforto, ideal para quem busca uma vida de alto padrão.\n\n' +
      'UNIDADES RESIDENCIAIS — As casas são um show à parte. Cada uma delas, com 231,15 m² de área privativa, foi pensada para oferecer o máximo de conforto e funcionalidade, distribuídas em três pavimentos:\n' +
      '• Pavimento Térreo: varanda, sala de estar/jantar/cozinha, área de serviço e um gabinete com banheiro.\n' +
      '• Primeiro Pavimento: três suítes, cada uma com seu banheiro e varandas exclusivas.\n' +
      '• Segundo Pavimento: sala de leitura, banheiro e uma área de lazer com deck e jacuzzi.\n' +
      'Além disso, cada casa conta com duas vagas de estacionamento privativas, localizadas próximas à sala de estar/jantar.\n\n' +
      'ÁREAS DE LAZER — O Monte Carlo Home Resort é um verdadeiro paraíso para quem valoriza momentos de lazer e bem-estar, com três áreas de lazer completas:\n' +
      '• Área de Lazer 01: piscina recreativa, churrascaria gourmet, quadra de beach tennis, bar molhado, piscina semiolímpica, prainha, espaço gourmet, sauna, coworking e muito mais.\n' +
      '• Área de Lazer 02: espaço mulher, lounge bar/jogos, várias piscinas recreativas, churrascaria gourmet, espaço kids e áreas verdes.\n' +
      '• Área de Lazer 03: salão de eventos, restaurante/clube do vinho, academia, campo de grama para fut-7, quadras de tênis e beach tennis, sauna/SPA, playground, pet play e pista de caminhada.\n' +
      'O empreendimento possui ainda espaços de administração, portaria com controle de acesso e áreas verdes cuidadosamente planejadas.\n\n' +
      'DIFERENCIAIS:\n' +
      '• Segurança: portaria com controle rigoroso de entrada e saída de veículos e pedestres.\n' +
      '• Conforto: plantas das casas adaptáveis às suas necessidades e gostos pessoais.\n' +
      '• Lazer completo: infraestrutura que atende a todas as idades e preferências.\n' +
      '• Localização privilegiada: fácil acesso pela BR-316, em uma região em crescimento e valorização.\n\n' +
      'Escolher viver no Monte Carlo Home Resort é optar por uma vida onde o conforto, a segurança e o lazer estão sempre em primeiro lugar. É um investimento em qualidade de vida, em um ambiente exclusivo e sofisticado, perfeito para você e sua família.\n\n' +
      'Informações exclusivas, agendamento e consultoria especializada com a Corretora MODELO:\n' +
      'Corretor Lima — WhatsApp: (91) 98806-8000\n' +
      'CRECI PJ J1315 • Castanhal/PA'

    let rec
    try {
      rec = app.findRecordById('properties', 'fjwl32uy0fc5vte')
    } catch (_) {
      try {
        rec = app.findFirstRecordByFilter('properties', "title ~ 'Monte Carlo Home Resort'")
      } catch (_) {
        rec = null
      }
    }

    if (rec) {
      rec.set('price', 895000)
      rec.set('address', 'Rodovia BR-316, Castanhal, PA')
      rec.set('area', 231.15)
      rec.set('bedrooms', 5)
      rec.set('bathrooms', 5)
      rec.set('parking_spots', 2)
      rec.set('destaque', true)
      rec.set('description', updatedDescription)
      app.save(rec)

      app
        .db()
        .newQuery(
          'UPDATE properties SET images = {:imgs}, price = 895000, address = {:address}, area = 231.15, bedrooms = 5, bathrooms = 5, parking_spots = 2, destaque = 1, description = {:desc} WHERE id = {:id}',
        )
        .bind({
          imgs: updatedImages,
          address: 'Rodovia BR-316, Castanhal, PA',
          desc: updatedDescription,
          id: rec.id,
        })
        .execute()
    } else {
      app
        .db()
        .newQuery(
          "UPDATE properties SET images = {:imgs}, price = 895000, address = {:address}, area = 231.15, bedrooms = 5, bathrooms = 5, parking_spots = 2, destaque = 1, description = {:desc} WHERE title LIKE '%Monte Carlo Home Resort%'",
        )
        .bind({
          imgs: updatedImages,
          address: 'Rodovia BR-316, Castanhal, PA',
          desc: updatedDescription,
        })
        .execute()
    }
  },
  (app) => {
    const previousImages = JSON.stringify([
      'monte-carlo-capa',
      'monte-carlo-portaria',
      'monte-carlo-ficha',
    ])

    app
      .db()
      .newQuery(
        "UPDATE properties SET images = {:imgs}, price = 0, address = 'Castanhal/PA', area = 0 WHERE title LIKE '%Monte Carlo Home Resort%'",
      )
      .bind({ imgs: previousImages })
      .execute()
  },
)
