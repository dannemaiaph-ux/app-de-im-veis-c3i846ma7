migrate(
  (app) => {
    // 1. Atualizar a Casa no Conjunto Japim — Castanhal/PA:
    // - Preço: 181.000 (era 0 / sob consulta)
    // - Quartos: 2 (era 0)
    // - Banheiros: 1 (já era 1, garantir 1)
    // - Destaque: true
    // - Galeria com 6 fotos reais na ordem exata:
    //   ['japim-fachada', 'japim-entrada', 'japim-bancada', 'japim-quarto', 'japim-servico', 'japim-area-externa']
    //   (japim-integrado removido pois não tem foto real)
    // - Descrição atual mantida e complementada com as características informadas:
    //   "2 quartos, 1 banheiro, pátio, garagem, quintal e área de serviço."

    const updatedImages = JSON.stringify([
      'japim-fachada',
      'japim-entrada',
      'japim-bancada',
      'japim-quarto',
      'japim-servico',
      'japim-area-externa',
    ])

    const updatedDescription =
      'Imóvel certo, no lugar certo, com a pessoa certa!\n\n' +
      'Excelente casa à venda no Conjunto Japim (Bairro do Japim), em Castanhal/PA. Imóvel ideal para quem busca conforto, praticidade e segurança em um dos bairros mais tradicionais de Castanhal, com atendimento personalizado e transparência do início ao fim.\n\n' +
      'Características do imóvel: 2 quartos, 1 banheiro, pátio, garagem, quintal e área de serviço.\n\n' +
      'Destaques e diferenciais:\n' +
      '• Fachada e muro modernos e bem cuidados\n' +
      '• Entrada com porta de vidro temperado e piso claro\n' +
      '• Ambientes internos com piso de porcelanato marmoreado, ótima ventilação e luminosidade natural\n' +
      '• Cozinha com bancada elegante em revestimento marmorizado\n' +
      '• Banheiro social bem acabado com piso claro\n' +
      '• Área de serviço coberta com tanque duplo\n' +
      '• Telhado cerâmico tradicional e resistente\n' +
      '• Área externa ampla com quintal gramado e varanda coberta com piso refinado\n\n' +
      'Correspondente Caixa Aqui — Financiamento Facilitado:\n' +
      'A Corretora MODELO é correspondente bancário autorizado da Caixa Econômica Federal. Cuidamos de todo o processo de simulação preliminar, análise e aprovação de crédito imobiliário para você, com agilidade e total transparência.\n\n' +
      'Agende sua visita e conheça de perto:\n' +
      'Corretor Lima — WhatsApp: (91) 98806-8000\n' +
      'CRECI PJ J1315 • Castanhal/PA'

    // Buscar o registro pelo título ou id
    let rec
    try {
      rec = app.findFirstRecordByFilter('properties', "title ~ 'Casa no Conjunto Japim'")
    } catch (_) {
      try {
        rec = app.findRecordById('properties', 'm7dwqhteto63603')
      } catch (_) {}
    }

    if (rec) {
      rec.set('price', 181000)
      rec.set('bedrooms', 2)
      rec.set('bathrooms', 1)
      rec.set('destaque', true)
      rec.set('description', updatedDescription)
      app.save(rec)

      // Atualizar images via SQL (array JSON)
      app
        .db()
        .newQuery('UPDATE properties SET images = {:imgs} WHERE id = {:id}')
        .bind({ imgs: updatedImages, id: rec.id })
        .execute()
    } else {
      // Fallback update por título direto
      app
        .db()
        .newQuery(
          "UPDATE properties SET price = 181000, bedrooms = 2, bathrooms = 1, destaque = 1, description = {:desc}, images = {:imgs} WHERE title LIKE '%Casa no Conjunto Japim%'",
        )
        .bind({ desc: updatedDescription, imgs: updatedImages })
        .execute()
    }
  },
  (app) => {
    // Reverter para os valores anteriores caso necessário
    const revertImages = JSON.stringify([
      'japim-fachada',
      'japim-entrada',
      'japim-bancada',
      'japim-integrado',
      'japim-area-externa',
    ])
    app
      .db()
      .newQuery(
        "UPDATE properties SET price = 0, bedrooms = 0, images = {:imgs} WHERE title LIKE '%Casa no Conjunto Japim%'",
      )
      .bind({ imgs: revertImages })
      .execute()
  },
)
