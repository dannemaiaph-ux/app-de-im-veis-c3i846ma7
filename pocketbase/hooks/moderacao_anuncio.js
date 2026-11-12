// Moderação de anúncios — garantia no servidor.
// Todo anúncio criado por alguém que não é a conta da corretora entra como
// "em_analise", independentemente do que o cliente envie. A conta da corretora
// (dona dos anúncios oficiais) publica direto.
onRecordCreateRequest((e) => {
  try {
    const CORRETORA_ACCOUNT_ID = 'cxaeubjpfkf7zsr'
    const auth = e.auth
    const isCorretora = auth && auth.id === CORRETORA_ACCOUNT_ID

    if (!isCorretora) {
      e.record.set('status', 'em_analise')
      e.record.set('destaque', false)
      e.record.set('oculto', false)
    }
  } catch (err) {
    console.log('moderacao_anuncio erro: ' + err)
  }
  return e.next()
}, 'properties')
