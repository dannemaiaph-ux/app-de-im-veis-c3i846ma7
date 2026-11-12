import React from 'react'
import { Link } from 'react-router-dom'
import { Seo } from '@/components/Seo'
import { Button } from '@/components/ui/button'
import { ArrowLeft, ShieldCheck } from 'lucide-react'

const CONTROLLER = {
  name: 'MODELO IMÓVEIS E INVESTIMENTOS LTDA',
  cnpj: 'CNPJ 03.797.549/0001-47',
  address: 'Travessa Primeiro de Maio, 1975 — Centro, Castanhal/PA, CEP 68743-040',
  email: 'contato@corretoramodelo.com',
  phone: '5591988068000',
}

export default function PrivacyPolicy() {
  return (
    <div className="container max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <Seo
        title="Política de Privacidade | Corretora MODELO"
        description="Como a Corretora MODELO coleta, usa e protege seus dados pessoais, em conformidade com a LGPD (Lei 13.709/2018)."
        path="/politica-de-privacidade"
      />
      <Button variant="ghost" size="sm" asChild className="gap-2 text-muted-foreground">
        <Link to="/">
          <ArrowLeft className="h-4 w-4" />
          Voltar ao site
        </Link>
      </Button>

      <header className="space-y-2 border-b pb-5">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-800 text-xs font-semibold">
          <ShieldCheck className="h-3.5 w-3.5" />
          LGPD — Lei 13.709/2018
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Política de Privacidade</h1>
        <p className="text-sm text-muted-foreground">
          Última atualização: novembro de 2026. Esta política explica como tratamos seus dados
          pessoais ao usar o site da Corretora MODELO.
        </p>
      </header>

      <div className="space-y-6 text-sm leading-relaxed text-foreground/90">
        <section className="space-y-2">
          <h2 className="text-lg font-bold">1. Quem é o controlador dos seus dados</h2>
          <p>
            Os dados informados neste site são tratados por <strong>{CONTROLLER.name}</strong>, com
            sede em {CONTROLLER.address}.
          </p>
          <p>
            Contato para assuntos de privacidade:{' '}
            <a href={`mailto:${CONTROLLER.email}`} className="text-primary underline">
              {CONTROLLER.email}
            </a>{' '}
            — WhatsApp{' '}
            <a href={`https://wa.me/${CONTROLLER.phone}`} className="text-primary underline">
              (91) 98806-8000
            </a>
            .
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold">2. Quais dados coletamos</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong>Dados de cadastro:</strong> nome completo, e-mail e senha (armazenada de forma
              criptografada).
            </li>
            <li>
              <strong>Dados de contato e interesse:</strong> nome, WhatsApp e a mensagem enviada
              sobre um imóvel.
            </li>
            <li>
              <strong>Dados dos imóveis anunciados:</strong> informações e fotos do imóvel que você
              publicar.
            </li>
            <li>
              <strong>Dados de navegação:</strong> páginas visitadas, dispositivo e origem do
              acesso, coletados por ferramentas de análise e de publicidade.
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold">3. Para que usamos seus dados</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>Criar e gerenciar sua conta na plataforma.</li>
            <li>Conectar você ao anunciante do imóvel de seu interesse.</li>
            <li>Responder solicitações de consultoria e enviar informações sobre imóveis.</li>
            <li>Medir o desempenho do site e das nossas campanhas publicitárias.</li>
            <li>Cumprir obrigações legais e regulatórias, inclusive as do CRECI.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold">4. Base legal</h2>
          <p>
            Tratamos seus dados com base no seu <strong>consentimento</strong> (art. 7º, I), na{' '}
            <strong>execução de contrato ou procedimentos preliminares</strong> (art. 7º, V), no{' '}
            <strong>legítimo interesse</strong> para segurança e melhoria do serviço (art. 7º, IX) e
            no <strong>cumprimento de obrigação legal</strong> (art. 7º, II).
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold">5. Com quem compartilhamos</h2>
          <p>
            Seus dados podem ser compartilhados com o anunciante do imóvel sobre o qual você
            demonstrou interesse, com prestadores de serviço de hospedagem e banco de dados que
            operam a plataforma, e com ferramentas de análise e publicidade (Google e Meta), sempre
            limitados à finalidade descrita nesta política. Não vendemos dados pessoais.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold">6. Cookies e tecnologias de medição</h2>
          <p>
            Utilizamos cookies próprios e de terceiros (Google Analytics e Meta Pixel) para entender
            como o site é usado e para mensurar campanhas. Você pode bloquear cookies nas
            configurações do seu navegador; algumas funcionalidades podem deixar de funcionar
            corretamente.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold">7. Por quanto tempo guardamos</h2>
          <p>
            Mantemos os dados de cadastro enquanto sua conta estiver ativa e os dados de contato
            pelo prazo necessário ao atendimento e ao cumprimento de obrigações legais. Depois
            disso, são eliminados ou anonimizados.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold">8. Seus direitos</h2>
          <p>Você pode, a qualquer momento, solicitar:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>confirmação de que tratamos seus dados e acesso a eles;</li>
            <li>correção de dados incompletos, inexatos ou desatualizados;</li>
            <li>anonimização, bloqueio ou eliminação de dados desnecessários;</li>
            <li>portabilidade a outro fornecedor;</li>
            <li>eliminação dos dados tratados com consentimento;</li>
            <li>informação sobre compartilhamentos realizados;</li>
            <li>revogação do consentimento.</li>
          </ul>
          <p>
            Para exercer qualquer direito, escreva para{' '}
            <a href={`mailto:${CONTROLLER.email}`} className="text-primary underline">
              {CONTROLLER.email}
            </a>
            . Responderemos em até 15 dias.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold">9. Segurança</h2>
          <p>
            Adotamos medidas técnicas e administrativas para proteger seus dados, incluindo
            transmissão criptografada (HTTPS), controle de acesso e armazenamento em servidores com
            backup. Nenhum sistema é totalmente imune a incidentes; caso ocorra algum relevante,
            comunicaremos os titulares afetados e a ANPD, conforme a lei.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold">10. Alterações desta política</h2>
          <p>
            Podemos atualizar esta política para refletir mudanças no serviço ou na legislação. A
            data de atualização no topo indica a versão vigente.
          </p>
        </section>
      </div>

      <div className="border-t pt-6 text-xs text-muted-foreground">
        <p>
          {CONTROLLER.name} — {CONTROLLER.cnpj}. Documento elaborado em conformidade com a Lei Geral
          de Proteção de Dados Pessoais (Lei nº 13.709/2018).
        </p>
      </div>
    </div>
  )
}
