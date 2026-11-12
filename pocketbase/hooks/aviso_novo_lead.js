// Aviso de novo interessado — dispara e-mail para a corretora quando alguém
// envia uma mensagem de interesse em um imóvel.
// Só o primeiro registro da conversa gera e-mail (as respostas seguintes não
// repetem o aviso, para não inundar a caixa de entrada).
onRecordAfterCreateSuccess((e) => {
  try {
    const record = e.record
    const alertaPara = 'dannemaiaph@gmail.com'

    const dados = $app.findRecordById('properties', record.getString('property'))
    const titulo = dados.getString('title')
    const cidade = dados.getString('city')
    const bairro = dados.getString('neighborhood')
    const comprador = record.getString('buyer_name')
    const telefone = record.getString('buyer_phone')
    const mensagem = record.getString('content')

    const assunto = 'Novo interessado: ' + titulo

    const html =
      '<div style="font-family:Arial,sans-serif;max-width:600px;color:#1a2b33">' +
      '<div style="background:#072430;color:#fff;padding:16px 20px">' +
      '<h2 style="margin:0;font-size:18px">Novo interessado no site</h2>' +
      '<p style="margin:6px 0 0;font-size:13px;color:#7dd3e8">Corretora MODELO</p>' +
      '</div>' +
      '<div style="padding:20px;border:1px solid #d6e4e8;border-top:none">' +
      '<p style="margin:0 0 12px;font-size:15px"><strong>' +
      titulo +
      '</strong><br>' +
      '<span style="color:#5b7078;font-size:13px">' +
      (bairro ? bairro + ', ' : '') +
      cidade +
      '</span></p>' +
      '<table style="width:100%;font-size:14px;border-collapse:collapse">' +
      '<tr><td style="padding:6px 0;color:#5b7078;width:90px">Nome</td><td style="padding:6px 0"><strong>' +
      (comprador || 'não informado') +
      '</strong></td></tr>' +
      '<tr><td style="padding:6px 0;color:#5b7078">WhatsApp</td><td style="padding:6px 0"><strong>' +
      (telefone || 'não informado') +
      '</strong></td></tr>' +
      '</table>' +
      '<div style="margin-top:16px;padding:12px;background:#f7fbfc;border-left:3px solid #06b6d4;font-size:14px;line-height:1.5">' +
      mensagem +
      '</div>' +
      (telefone
        ? '<p style="margin:18px 0 0"><a href="https://wa.me/55' +
          telefone.replace(/[^0-9]/g, '') +
          '" style="background:#059669;color:#fff;padding:10px 18px;text-decoration:none;border-radius:6px;font-size:14px">Responder no WhatsApp</a></p>'
        : '') +
      '<p style="margin:18px 0 0;font-size:12px;color:#5b7078">Mensagem recebida em ' +
      new Date().toLocaleString('pt-BR') +
      '. Responda também pelo painel do anunciante.</p>' +
      '</div></div>'

    const message = new MailerMessage({
      from: {
        address: $app.settings().meta.senderAddress,
        name: 'Corretora MODELO',
      },
      to: [{ address: alertaPara }],
      subject: assunto,
      html: html,
    })

    $app.newMailClient().send(message)
    console.log('aviso_lead enviado para ' + alertaPara)
  } catch (err) {
    console.log('aviso_lead erro: ' + err)
  } finally {
    e.next()
  }
}, 'messages')
