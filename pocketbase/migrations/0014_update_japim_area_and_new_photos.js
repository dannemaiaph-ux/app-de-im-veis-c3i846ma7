migrate(
  (app) => {
    // Atualizar a Casa no Conjunto Japim — Castanhal/PA:
    // 1. Área útil: 76 m²
    // 2. Imagens: 7 fotos reais na ordem exata solicitada:
    //    ['japim-fachada', 'japim-entrada', 'japim-sala', 'japim-bancada', 'japim-quarto', 'japim-quarto-2', 'japim-servico', 'japim-area-externa']
    //    - 'japim-fachada': nova foto da fachada externa (muro bege com granito preto e nº 271)
    //    - 'japim-entrada': entrada existente
    //    - 'japim-sala': nova foto do corredor/sala interna (portas madeira, porcelanato marmorizado claro)
    //    - 'japim-bancada': bancada da cozinha existente
    //    - 'japim-quarto': foto de quarto existente
    //    - 'japim-quarto-2': nova foto de quarto vazio (porcelanato marmorizado, parede cinza, janela)
    //    - 'japim-servico': área de serviço existente
    //    - 'japim-area-externa': área externa/quintal existente
    // 3. Preço mantido em 181.000, quartos 2, banheiros 1, status disponivel, destaque true
    // 4. Descrição com acréscimo natural da área útil de 76 m²

    const updatedImages = JSON.stringify([
      'japim-fachada',
      'japim-entrada',
      'japim-sala',
      'japim-bancada',
      'japim-quarto',
      'japim-quarto-2',
      'japim-servico',
      'japim-area-externa',
    ])

    const updatedDescription =
      'Imóvel certo, no lugar certo, com a pessoa certa!\n\n' +
      'Excelente casa à venda no Conjunto Japim (Bairro do Japim), em Castanhal/PA. Imóvel ideal para quem busca conforto, praticidade e segurança em um dos bairros mais tradicionais de Castanhal, com atendimento personalizado e transparência do início ao fim.\n\n' +
      'Características do imóvel: 2 quartos, 1 banheiro, pátio, garagem, quintal e área de serviço. Área útil de 76 m².\n\n' +
      'Destaques e diferenciais:\n' +
      '• Fachada e muro modernos e bem cuidados (nº 271)\n' +
      '• Entrada com porta de vidro temperado e piso claro\n' +
      '• Ambientes internos com piso de porcelanato marmoreado, ótima ventilação e luminosidade natural\n' +
      '• Cozinha com bancada elegante em revestimento marmorizado\n' +
      '• Quartos amplos com acabamento refinado\n' +
      '• Banheiro social bem acabado com piso claro\n' +
      '• Área de serviço coberta com tanque duplo\n' +
      '• Telhado cerâmico tradicional e resistente\n' +
      '• Área externa ampla com quintal gramado e varanda coberta com piso refinado\n\n' +
      'Correspondente Caixa Aqui — Financiamento Facilitado:\n' +
      'A Corretora MODELO é correspondente bancário autorizado da Caixa Econômica Federal. Cuidamos de todo o processo de simulação preliminar, análise e aprovação de crédito imobiliário para você, com agilidade e total transparência.\n\n' +
      'Agende sua visita e conheça de perto:\n' +
      'Corretor Lima — WhatsApp: (91) 98806-8000\n' +
      'CRECI PJ J1315 • Castanhal/PA'

    let rec
    try {
      rec = app.findFirstRecordByFilter('properties', "title ~ 'Casa no Conjunto Japim'")
    } catch (_) {
      try {
        rec = app.findRecordById('properties', 'm7dwqhteto63603')
      } catch (_) {}
    }

    if (rec) {
      rec.set('area', 76)
      rec.set('price', 181000)
      rec.set('bedrooms', 2)
      rec.set('bathrooms', 1)
      rec.set('destaque', true)
      rec.set('description', updatedDescription)
      app.save(rec)

      app
        .db()
        .newQuery('UPDATE properties SET area = 76, images = {:imgs} WHERE id = {:id}')
        .bind({ imgs: updatedImages, id: rec.id })
        .execute()
    } else {
      app
        .db()
        .newQuery(
          "UPDATE properties SET area = 76, price = 181000, bedrooms = 2, bathrooms = 1, destaque = 1, description = {:desc}, images = {:imgs} WHERE title LIKE '%Casa no Conjunto Japim%'",
        )
        .bind({ desc: updatedDescription, imgs: updatedImages })
        .execute()
    }
  },
  (app) => {
    const previousImages = JSON.stringify([
      'japim-fachada',
      'japim-entrada',
      'japim-bancada',
      'japim-quarto',
      'japim-servico',
      'japim-area-externa',
    ])

    app
      .db()
      .newQuery(
        "UPDATE properties SET area = 0, images = {:imgs} WHERE title LIKE '%Casa no Conjunto Japim%'",
      )
      .bind({ imgs: previousImages })
      .execute()
  },
)
