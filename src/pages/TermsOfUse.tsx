import React from 'react'
import { Link } from 'react-router-dom'
import { Seo } from '@/components/Seo'
import { Button } from '@/components/ui/button'
import { ArrowLeft, FileText } from 'lucide-react'

export default function TermsOfUse() {
  return (
    <div className="container max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <Seo
        title="Termos de Uso | Corretora MODELO"
        description="Condições de uso da plataforma de imóveis da Corretora MODELO: cadastro, anúncios, responsabilidades e regras de utilização."
        path="/termos-de-uso"
      />
      <Button variant="ghost" size="sm" asChild className="gap-2 text-muted-foreground">
        <Link to="/">
          <ArrowLeft className="h-4 w-4" />
          Voltar ao site
        </Link>
      </Button>

      <header className="space-y-2 border-b pb-5">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-800 text-xs font-semibold">
          <FileText className="h-3.5 w-3.5" />
          Condições de uso
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Termos de Uso</h1>
        <p className="text-sm text-muted-foreground">
          Última atualização: novembro de 2026. Ao usar esta plataforma você concorda com as
          condições abaixo.
        </p>
      </header>

      <div className="space-y-6 text-sm leading-relaxed text-foreground/90">
        <section className="space-y-2">
          <h2 className="text-lg font-bold">1. Objeto</h2>
          <p>
            Esta plataforma é operada por <strong>MODELO IMÓVEIS E INVESTIMENTOS LTDA</strong> e tem
            por finalidade aproximar pessoas interessadas em comprar, vender ou investir em imóveis
            na região de Castanhal, Belém e demais municípios do Pará.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold">2. Cadastro</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>O cadastro é gratuito e exige informações verdadeiras, exatas e atualizadas.</li>
            <li>
              O usuário é responsável pela guarda de sua senha e por todas as ações realizadas em
              sua conta.
            </li>
            <li>É vedado o cadastro por menores de 18 anos sem representação legal.</li>
            <li>Contas com informações falsas podem ser suspensas ou excluídas.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold">3. Anúncios de imóveis</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              O usuário que publica um anúncio declara ser o proprietário do imóvel ou estar
              autorizado por ele a anunciá-lo.
            </li>
            <li>
              As informações e imagens publicadas devem corresponder exatamente ao imóvel ofertado,
              sob pena de responsabilização civil e criminal por propaganda enganosa.
            </li>
            <li>
              A Corretora MODELO pode revisar, suspender ou remover anúncios que violem estes
              termos, que apresentem indícios de fraude ou que estejam em desacordo com a
              legislação.
            </li>
            <li>
              O anúncio deve ser atualizado ou removido quando o imóvel deixar de estar disponível.
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold">4. Papel da Corretora MODELO</h2>
          <p>
            A plataforma é um canal de aproximação entre as partes. A Corretora MODELO atua como
            intermediadora imobiliária, nos termos da legislação e das normas do CRECI, e não
            responde pelas obrigações assumidas diretamente entre comprador e vendedor. Toda
            negociação deve ser formalizada em instrumento próprio, com verificação documental e
            jurídica.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold">5. Conduta do usuário</h2>
          <p>É proibido:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>usar a plataforma para fins ilícitos ou fraudulentos;</li>
            <li>publicar conteúdo ofensivo, discriminatório ou de terceiros sem autorização;</li>
            <li>enviar mensagens em massa ou com finalidade de spam;</li>
            <li>
              tentar acessar áreas restritas, dados de outros usuários ou comprometer a segurança do
              sistema.
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold">6. Propriedade intelectual</h2>
          <p>
            A marca, o logotipo, o layout e o conteúdo próprio desta plataforma pertencem à
            Corretora MODELO e não podem ser reproduzidos sem autorização. Ao publicar fotos e
            textos, o usuário autoriza sua exibição na plataforma, mantendo a titularidade do
            conteúdo.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold">7. Limitação de responsabilidade</h2>
          <p>
            Empregamos esforços para manter a plataforma disponível e correta, mas não garantimos
            funcionamento ininterrupto nem a exatidão de informações fornecidas por terceiros. A
            decisão de compra, venda ou investimento é de responsabilidade exclusiva do usuário, que
            deve realizar as devidas verificações.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold">8. Privacidade</h2>
          <p>
            O tratamento de dados pessoais é regido pela nossa{' '}
            <Link to="/politica-de-privacidade" className="text-primary underline">
              Política de Privacidade
            </Link>
            , que integra estes termos.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold">9. Alterações e cancelamento</h2>
          <p>
            Podemos alterar estes termos mediante publicação de nova versão nesta página. O usuário
            pode encerrar sua conta a qualquer momento; a Corretora MODELO pode suspendê-la em caso
            de violação destes termos, comunicando o motivo.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold">10. Legislação e foro</h2>
          <p>
            Estes termos são regidos pelas leis brasileiras. Eventuais controvérsias serão
            resolvidas no foro do domicílio do consumidor, quando aplicável o Código de Defesa do
            Consumidor, ou no foro da comarca de Castanhal/PA nos demais casos.
          </p>
        </section>
      </div>

      <div className="border-t pt-6 text-xs text-muted-foreground">
        <p>
          MODELO IMÓVEIS E INVESTIMENTOS LTDA — CNPJ 03.797.549/0001-47. Corretora MODELO.
          Responsável técnico: Ocivaldo Lima, CRECI 3167. CRECI PJ J1315.
        </p>
      </div>
    </div>
  )
}
