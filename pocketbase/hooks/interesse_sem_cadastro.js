// Mensagem de interesse sem cadastro.
// O visitante informa apenas nome, WhatsApp e a mensagem — sem criar conta,
// que era o maior ponto de abandono do funil. A mensagem cai na caixa do
// anunciante e dispara o aviso por e-mail normalmente.
routerAdd('POST', '/backend/v1/interesse', (e) => {
  try {
    const body = e.requestInfo().body || {}
    const propertyId = (body.property || '').toString()
    const nome = (body.nome || '').toString().trim().slice(0, 120)
    const telefone = (body.telefone || '').toString().trim().slice(0, 40)
    const mensagem = (body.mensagem || '').toString().trim().slice(0, 2000)

    if (!propertyId) throw new BadRequestError('Imóvel não informado.')
    if (!nome) throw new BadRequestError('Informe seu nome.')
    if (!telefone) throw new BadRequestError('Informe seu WhatsApp.')
    if (!mensagem) throw new BadRequestError('Escreva uma mensagem.')

    const imovel = $app.findRecordById('properties', propertyId)
    const vendedor = imovel.getString('seller')
    if (!vendedor) throw new BadRequestError('Anúncio sem responsável.')

    const messages = $app.findCollectionByNameOrId('messages')
    const registro = new Record(messages)
    registro.set('property', propertyId)
    registro.set('seller', vendedor)
    registro.set('content', mensagem)
    registro.set('buyer_name', nome)
    registro.set('buyer_phone', telefone)

    $app.save(registro)

    return e.json(200, { ok: true, id: registro.id })
  } catch (err) {
    if (err && err.status) throw err
    console.log('interesse_sem_cadastro erro: ' + err)
    throw new BadRequestError('Não foi possível registrar seu interesse. Tente novamente.')
  }
})
