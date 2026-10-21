migrate(
  (app) => {
    // Atualizar as fotos da Casa no Bairro Novo Estrela — Castanhal/PA:
    // A galeria passa a contar com 6 fotos reais na ordem recomendada:
    // 1. 'novo-estrela-fachada': Fachada/capa limpa
    // 2. 'novo-estrela-interior': Interior da sala com piso marmorizado
    // 3. 'novo-estrela-varanda': Varanda e garagem coberta com telhado cerâmico
    // 4. 'novo-estrela-cozinha': Cozinha/área com bancada em granito preto, pia em inox e parede 3D
    // 5. 'novo-estrela-varanda-2': Varanda/garagem coberta com piso marmorizado, coluna cinza e janela alumínio
    // 6. 'novo-estrela-tanque': Área externa coberta com tanque duplo de concreto e parede amarela/geométrica
    //
    // Preservando todos os demais campos:
    // preco: 260.000, area: 80, bedrooms: 2, bathrooms: 2, parking_spots: 1, is_caixa_partner: true, destaque: true, status: 'disponivel'

    const updatedImages = JSON.stringify([
      'novo-estrela-fachada',
      'novo-estrela-interior',
      'novo-estrela-varanda',
      'novo-estrela-cozinha',
      'novo-estrela-varanda-2',
      'novo-estrela-tanque',
    ])

    let rec
    try {
      rec = app.findFirstRecordByFilter('properties', "title ~ 'Casa no Bairro Novo Estrela'")
    } catch (_) {
      try {
        rec = app.findRecordById('properties', '57fdhgf13b8dwj8')
      } catch (_) {}
    }

    if (rec) {
      rec.set('price', 260000)
      rec.set('area', 80)
      rec.set('bedrooms', 2)
      rec.set('bathrooms', 2)
      rec.set('parking_spots', 1)
      rec.set('status', 'disponivel')
      rec.set('is_caixa_partner', true)
      rec.set('destaque', true)
      app.save(rec)

      app
        .db()
        .newQuery(
          'UPDATE properties SET images = {:imgs}, price = 260000, area = 80, bedrooms = 2, bathrooms = 2, parking_spots = 1, is_caixa_partner = 1, destaque = 1 WHERE id = {:id}',
        )
        .bind({ imgs: updatedImages, id: rec.id })
        .execute()
    } else {
      app
        .db()
        .newQuery(
          "UPDATE properties SET images = {:imgs}, price = 260000, area = 80, bedrooms = 2, bathrooms = 2, parking_spots = 1, is_caixa_partner = 1, destaque = 1 WHERE title LIKE '%Casa no Bairro Novo Estrela%'",
        )
        .bind({ imgs: updatedImages })
        .execute()
    }
  },
  (app) => {
    const previousImages = JSON.stringify([
      'novo-estrela-fachada',
      'novo-estrela-interior',
      'novo-estrela-varanda',
    ])

    app
      .db()
      .newQuery(
        "UPDATE properties SET images = {:imgs} WHERE title LIKE '%Casa no Bairro Novo Estrela%'",
      )
      .bind({ imgs: previousImages })
      .execute()
  },
)
