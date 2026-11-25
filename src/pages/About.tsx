import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ShieldCheck,
  CheckCircle2,
  Award,
  Users,
  Compass,
  FileCheck2,
  Search,
  KeyRound,
  MessageCircle,
  Phone,
  MapPin,
  Clock,
  Sparkles,
  ArrowRight,
  ExternalLink,
  Star,
  Building,
  Check,
  ChevronDown,
} from 'lucide-react'
// Logotipo em alta resolução (arquivo original 1254x1254, sem resize/srcset):
// logotipo é identidade da marca e não deve passar pelo caminho otimizado do ImageOptimizer.
import iconeModelo from '@/assets/1254x1254px-icone-844e5.jpg'
import { Button } from '@/components/ui/button'
import { trackEvent } from '@/lib/tracking'
import douglasPhoto from '@/assets/corretor-douglas-e9558.jpeg'
import herminioPhoto from '@/assets/herminio-cc331.jpeg'
import monalisaPhoto from '@/assets/monalisa-61c25.jpeg'
import ocivaldoPhoto from '@/assets/lima-6bcc7.jpeg'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

interface TeamMember {
  name: string
  creci: string
  role: string
  experience: string
  photo: string
  photoPosition?: string
  photoScale?: string
  isLeader?: boolean
  bankingBadge?: string
  whatsapp: string
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Ocivaldo Lima',
    creci: 'CRECI 3167',
    role: 'Gestor de Imóveis',
    experience: '+20 anos de experiência no mercado imobiliário paraense',
    photo: ocivaldoPhoto,
    photoPosition: 'object-top',
    isLeader: true,
    bankingBadge: 'Correspondente Caixa Econômica Federal',
    whatsapp: '5591988068000',
  },
  {
    name: 'Douglas Santos',
    creci: 'CRECI 10891',
    role: 'Corretor Parceiro',
    experience: 'Especialista em empreendimentos residenciais',
    photo: douglasPhoto,
    photoPosition: 'object-[center_20%]',
    photoScale: '',
    whatsapp: '5591987042882',
  },
  {
    name: 'Monaliza Araújo',
    creci: 'CRECI 9845',
    role: 'Corretora Parceira',
    experience: 'Consultoria personalizada e atendimento exclusivo',
    photo: monalisaPhoto,
    photoPosition: 'object-[center_20%]',
    photoScale: '',
    whatsapp: '5591996198599',
  },
  {
    name: 'Herminio Pontes',
    creci: 'CRECI 7375',
    role: 'Corretor Parceiro',
    experience: 'Focado em investimentos e oportunidades comerciais',
    photo: herminioPhoto,
    photoPosition: 'object-top',
    whatsapp: '5591988727131',
  },
]

const DIFFERENTIALS = [
  {
    title: 'Consultoria estratégica do início ao fim',
    description: 'Acompanhamento personalizado em cada etapa da sua jornada',
  },
  {
    title: 'Acesso a oportunidades exclusivas',
    description: 'Empreendimentos selecionados e condições especiais',
  },
  {
    title: 'Análise de valorização e infraestrutura',
    description: 'Dados técnicos para decisões seguras e rentáveis',
  },
  {
    title: 'Financiamento e seguros integrados',
    description: 'Tudo em um só lugar, com transparência total',
  },
  {
    title: 'Expertise em Belém, Castanhal e região',
    description: 'Conhecimento profundo do mercado paraense',
  },
]

const PROCESS_STEPS = [
  {
    number: '1',
    title: 'Descoberta e diagnóstico',
    description: 'Entendemos seu objetivo, perfil financeiro e prazos.',
  },
  {
    number: '2',
    title: 'Curadoria e visitas',
    description: 'Apresentamos opções alinhadas e conduzimos visitas.',
  },
  {
    number: '3',
    title: 'Financiamento e segurança',
    description: 'Simulação, documentação e seguros oferecidos por especialistas.',
  },
  {
    number: '4',
    title: 'Assinatura e pós-entrega',
    description: 'Acompanhamento até as chaves — e suporte contínuo.',
  },
]

const TESTIMONIALS = [
  {
    quote:
      'Encontramos nosso lar em Belém com uma condição que não víamos em outros lugares. A equipe nos guiou com calma e clareza.',
    author: 'Maria Silva',
    city: 'Belém - PA',
    initial: 'M',
  },
  {
    quote:
      'Como investidor, avaliei riscos e valorização com dados. Fechei meu loteamento com confiança total.',
    author: 'João Santos',
    city: 'Castanhal - PA',
    initial: 'J',
  },
  {
    quote:
      'O financiamento foi muito mais simples do que eu imaginava. Suporte completo até a entrega das chaves.',
    author: 'Ana Costa',
    city: 'Belém - PA',
    initial: 'A',
  },
]

const FAQS = [
  {
    question: 'Como funciona a consultoria da Corretora MODELO?',
    answer:
      'Nosso processo inicia com um diagnóstico aprofundado do seu objetivo (moradia ou investimento), capacidade financeira e região de preferência. A partir disso, fazemos a curadoria técnica dos imóveis e conduzimos todas as etapas até o pós-entrega.',
  },
  {
    question: 'Há custo pela consultoria?',
    answer:
      'Não há custo inicial de consultoria para quem busca comprar ou financiar um imóvel conosco. Nossos honorários são remunerados conforme a regulamentação do CRECI e as incorporadoras parceiras.',
  },
  {
    question: 'Vocês atendem apenas Belém e Castanhal?',
    answer:
      'Temos atuação consolidada em Belém, Castanhal e toda a Região Metropolitana e Nordeste Paraense, incluindo Ananindeua, Benevides, Santa Izabel e balneários próximos.',
  },
  {
    question: 'Quais documentos preciso para simulação de financiamento?',
    answer:
      'Para a simulação preliminar precisamos apenas de documento de identificação (RG/CNH), CPF e comprovante de renda recente. Como correspondente oficial Caixa Econômica Federal através do corretor Ocivaldo Lima (CRECI 3167), agilizamos toda a análise de crédito.',
  },
  {
    question: 'Trabalham com imóveis de alto e médio padrão?',
    answer:
      'Sim! Trabalhamos com casas em condomínio fechado, apartamentos de médio e alto padrão, coberturas, loteamentos planejados e oportunidades para investidores institucionais ou pessoas físicas.',
  },
]

export const About: React.FC = () => {
  useEffect(() => {
    document.title = 'Sobre a Corretora MODELO | Imóveis e Investimentos'
  }, [])

  // Form state para o bloco "Encontre seu imóvel ideal"
  const [leadForm, setLeadForm] = useState({
    objective: '',
    city: '',
    budget: '',
    name: '',
    email: '',
    phone: '',
  })
  const [formSent, setFormSent] = useState(false)

  const handleSubmitLead = (e: React.FormEvent) => {
    e.preventDefault()
    trackEvent('Lead', {
      content_name: 'Formulário de consultoria',
      objective: leadForm.objective || 'nao_informado',
      city: leadForm.city || 'nao_informado',
      budget: leadForm.budget || 'nao_informado',
    })
    // Redireciona para o WhatsApp com os dados preenchidos
    const msg = `Olá! Gostaria de uma consultoria personalizada da Corretora MODELO:\n- Nome: ${leadForm.name}\n- Objetivo: ${leadForm.objective || 'Morar/Investir'}\n- Cidade: ${leadForm.city || 'Belém/Castanhal'}\n- Faixa de orçamento: ${leadForm.budget || 'A definir'}\n- E-mail: ${leadForm.email}\n- WhatsApp: ${leadForm.phone}`
    const url = `https://wa.me/5591988068000?text=${encodeURIComponent(msg)}`
    setFormSent(true)
    window.open(url, '_blank')
  }

  return (
    <div className="space-y-16 lg:space-y-24 pb-20">
      {/* 1. HERO INSTITUCIONAL */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white pt-16 pb-20 sm:pt-24 sm:pb-28 border-b border-cyan-900/30">
        {/* Glow de fundo */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-cyan-500/10 blur-3xl pointer-events-none rounded-full" />

        <div className="container max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-8 relative z-10">
          <div className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 text-xs sm:text-sm font-semibold tracking-wide shadow-xs">
            <img
              src={iconeModelo}
              alt="Ícone Corretora MODELO"
              width={16}
              height={16}
              className="h-4 w-4 rounded-xs object-contain"
              loading="eager"
              decoding="async"
            />
            <span>Corretora MODELO | Imóveis e Investimentos</span>
            <span className="hidden sm:inline text-cyan-500">•</span>
            <span className="px-2 py-0.5 rounded-full bg-cyan-400/20 text-cyan-200 text-xs font-bold">
              CRECI PJ J1315
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.15] text-white">
            Seu lar, seu patrimônio:{' '}
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-cyan-300 to-teal-200">
              consultoria imobiliária que transforma sonhos em endereços
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Com mais de duas décadas no mercado paraense, unimos estratégia, ética e cuidado para
            guiar você até o imóvel ideal — com condições exclusivas, financiamento descomplicado e
            acompanhamento de ponta a ponta.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Button
              asChild
              size="lg"
              className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold px-7 shadow-lg shadow-cyan-500/20"
            >
              <Link to="/#imoveis">Descobrir meu imóvel ideal</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-slate-700 bg-slate-900/60 hover:bg-slate-800 text-white font-medium"
            >
              <a
                href="https://wa.me/5591988068000?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20consultoria%20gratuita%20com%20a%20Corretora%20MODELO."
                target="_blank"
                rel="noopener noreferrer"
              >
                Agendar consultoria gratuita
              </a>
            </Button>
          </div>

          {/* Estatísticas do Hero */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-10 sm:pt-14 border-t border-slate-800/80 max-w-4xl mx-auto">
            <div className="space-y-1">
              <span className="block text-2xl sm:text-4xl font-extrabold text-cyan-400">+20</span>
              <span className="text-xs sm:text-sm text-slate-400 font-medium">Anos no Pará</span>
            </div>
            <div className="space-y-1">
              <div className="flex flex-col items-center justify-center">
                <span className="text-xl sm:text-2xl font-black text-cyan-400 leading-tight">
                  CRECI PJ J1315
                </span>
                <span className="text-xs text-cyan-300/80 font-medium">
                  Resp. Técnico CRECI 3167
                </span>
              </div>
              <span className="text-xs sm:text-sm text-slate-400 font-medium block">
                Registros Oficiais
              </span>
            </div>
            <div className="space-y-1">
              <span className="block text-2xl sm:text-4xl font-extrabold text-cyan-400">500+</span>
              <span className="text-xs sm:text-sm text-slate-400 font-medium">
                Famílias Atendidas
              </span>
            </div>
            <div className="space-y-1">
              <span className="block text-2xl sm:text-4xl font-extrabold text-cyan-400">100%</span>
              <span className="text-xs sm:text-sm text-slate-400 font-medium">Transparência</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ARQUITETOS DE SONHOS + DIFERENCIAIS + CARD OCIVALDO LIMA */}
      <section className="container max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Arquitetos de sonhos.{' '}
            <span className="text-primary bg-gradient-to-r from-primary to-cyan-600 bg-clip-text text-transparent">
              Guardiões do seu patrimônio.
            </span>
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Somos mais que uma corretora. Nosso trabalho é entender sua história, alinhar objetivos
            e proteger seu investimento. Unimos curadoria de empreendimentos, análise de
            valorização, consultoria financeira e suporte jurídico para você decidir com serenidade
            e precisão.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
          {/* Lista com os 5 diferenciais */}
          <div className="lg:col-span-7 space-y-5">
            {DIFFERENTIALS.map((diff, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-4 rounded-xl border border-border/60 bg-card/60 hover:border-cyan-500/40 hover:bg-card transition-all"
              >
                <div className="h-9 w-9 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground text-sm sm:text-base">{diff.title}</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                    {diff.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Card em Destaque do Líder Técnico Ocivaldo Lima */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl bg-gradient-to-b from-slate-900 to-slate-950 p-8 text-white shadow-2xl border border-cyan-800/40 overflow-hidden text-center space-y-5">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl" />

              {/* Foto com moldura ciano */}
              <div className="relative mx-auto w-36 h-36 rounded-full p-1 bg-gradient-to-tr from-cyan-500 to-emerald-400 shadow-xl">
                <img
                  src={ocivaldoPhoto}
                  alt="Ocivaldo Lima"
                  width={144}
                  height={144}
                  className="w-full h-full rounded-full object-cover object-top"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div>
                <h3 className="text-2xl font-black text-white">Ocivaldo Lima</h3>
                <div className="flex flex-wrap items-center justify-center gap-2 mt-1">
                  <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-cyan-950 border border-cyan-700/60 text-cyan-300 font-bold text-xs uppercase tracking-wide">
                    <Award className="h-3.5 w-3.5" />
                    CRECI 3167
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-slate-800 border border-slate-700 text-slate-300 font-semibold text-xs">
                    Corretora MODELO • CRECI PJ J1315
                  </div>
                </div>
                <p className="text-xs text-cyan-400 font-semibold mt-1.5">
                  Gestor de Imóveis &amp; Responsável Técnico
                </p>
              </div>

              {/* BADGE DESTACADA DO CORRESPONDENTE CAIXA (Exigida pelo usuário) */}
              <div className="p-3.5 rounded-2xl bg-gradient-to-r from-blue-950/80 via-cyan-950/80 to-slate-900 border border-cyan-500/40 shadow-inner space-y-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-cyan-300">
                  <ShieldCheck className="h-4 w-4 text-cyan-400" />
                  Correspondente Bancário Autorizado
                </span>
                <p className="text-sm font-bold text-white">Caixa Econômica Federal</p>
                <p className="text-[11px] text-slate-300 leading-tight">
                  Simulação, aprovação e condução direta de crédito imobiliário na Caixa com
                  agilidade.
                </p>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed italic">
                &ldquo;Líder técnico com mais de 20 anos de experiência no mercado imobiliário
                paraense.&rdquo;
              </p>

              <a
                href="https://wa.me/5591988068000?text=Ol%C3%A1%20Ocivaldo!%20Gostaria%20de%20falar%20sobre%20financiamento%20Caixa%20ou%20im%C3%B3veis."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs shadow-lg transition-all hover:scale-[1.02]"
              >
                <MessageCircle className="h-4 w-4" />
                Falar com Ocivaldo no WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. EQUIPE DE CORRETORES PARCEIROS */}
      <section id="equipe" className="container max-w-7xl mx-auto px-4 sm:px-6 scroll-mt-24">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase">
            <Users className="h-3.5 w-3.5" />
            Nossa Equipe
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Nossos Corretores Parceiros
          </h2>
          <p className="text-sm text-muted-foreground">
            Profissionais credenciados com atendimento humanizado, profundo conhecimento local e
            compromisso com o seu patrimônio.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM_MEMBERS.map((member) => (
            <div
              key={member.name}
              className={`rounded-2xl border bg-card p-6 flex flex-col items-center text-center space-y-4 shadow-sm hover:shadow-md transition-all ${
                member.isLeader ? 'ring-2 ring-cyan-500/40 border-cyan-500/50' : 'border-border'
              }`}
            >
              <div className="relative">
                <div className="w-24 h-24 rounded-full overflow-hidden ring-4 ring-muted shadow-sm">
                  <img
                    src={member.photo}
                    alt={member.name}
                    width={96}
                    height={96}
                    className={`w-full h-full rounded-full object-cover ${
                      member.photoPosition || 'object-center'
                    } ${member.photoScale || ''}`}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                {member.isLeader && (
                  <span
                    title="Líder Técnico & Correspondente Caixa"
                    className="absolute -bottom-1 -right-1 h-7 w-7 rounded-full bg-cyan-600 text-white flex items-center justify-center shadow-md text-xs font-bold"
                  >
                    ★
                  </span>
                )}
              </div>

              <div className="space-y-1">
                <h3 className="font-extrabold text-foreground text-base">{member.name}</h3>
                <p className="text-xs text-muted-foreground font-medium">{member.role}</p>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 text-[11px] font-bold">
                  {member.creci}
                </span>
              </div>

              {member.bankingBadge && (
                <div className="w-full py-1.5 px-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-800 dark:text-emerald-300 text-[11px] font-semibold">
                  {member.bankingBadge}
                </div>
              )}

              <p className="text-xs text-muted-foreground leading-relaxed flex-1">
                {member.experience}
              </p>

              <a
                href={`https://wa.me/${member.whatsapp}?text=${encodeURIComponent(
                  `Olá ${member.name}! Vim pelo site da Corretora MODELO e gostaria de atendimento.`,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs shadow-xs transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* 4. PROCESSO EM 4 ETAPAS */}
      <section
        id="processo"
        className="bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white py-16 sm:py-24 border-y border-cyan-900/30 scroll-mt-20"
      >
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
              Seu caminho, de forma clara e acompanhada
            </h2>
            <p className="text-sm sm:text-base text-slate-300">
              Processo transparente em 4 etapas simples
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {PROCESS_STEPS.map((step, idx) => (
              <div
                key={step.number}
                className="relative flex flex-col items-center text-center space-y-3 p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-lg"
              >
                <div className="h-12 w-12 rounded-full bg-cyan-500 text-slate-950 font-black text-lg flex items-center justify-center shadow-lg shadow-cyan-500/30 mb-1">
                  {step.number}
                </div>
                <h3 className="font-bold text-white text-base">{step.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center pt-4">
            <Button
              asChild
              size="lg"
              className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold px-8 shadow-lg shadow-cyan-500/20"
            >
              <a
                href="https://wa.me/5591988068000?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20minha%20avalia%C3%A7%C3%A3o%20gratuita."
                target="_blank"
                rel="noopener noreferrer"
              >
                Agende sua avaliação gratuita
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* 5. FORMULÁRIO ENCONTRE SEU IMÓVEL IDEAL */}
      <section className="container max-w-4xl mx-auto px-4 sm:px-6">
        <div className="rounded-3xl border border-border bg-card p-6 sm:p-10 shadow-xl space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
              Encontre seu imóvel ideal
            </h2>
            <p className="text-sm text-muted-foreground">
              Preencha o formulário e receba uma curadoria personalizada
            </p>
          </div>

          <form onSubmit={handleSubmitLead} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">Qual seu objetivo?</label>
                <select
                  aria-label="Qual seu objetivo?"
                  value={leadForm.objective}
                  onChange={(e) => setLeadForm({ ...leadForm, objective: e.target.value })}
                  className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-hidden focus:ring-2 focus:ring-ring"
                >
                  <option value="">Selecione uma opção</option>
                  <option value="Quero Morar">Quero Morar (Primeiro imóvel ou upgrade)</option>
                  <option value="Quero Investir">
                    Quero Investir (Rentabilidade e valorização)
                  </option>
                  <option value="Financiar/Segurar">Financiamento Caixa / Seguros</option>
                  <option value="Vender meu imóvel">Vender meu imóvel</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">Cidade de interesse</label>
                <select
                  aria-label="Cidade de interesse"
                  value={leadForm.city}
                  onChange={(e) => setLeadForm({ ...leadForm, city: e.target.value })}
                  className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-hidden focus:ring-2 focus:ring-ring"
                >
                  <option value="">Selecione uma cidade</option>
                  <option value="Castanhal - PA">Castanhal - PA</option>
                  <option value="Belém - PA">Belém - PA</option>
                  <option value="Ananindeua - PA">Ananindeua - PA</option>
                  <option value="Outra região do Pará">Outra região do Pará</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-foreground">Faixa de orçamento</label>
              <select
                aria-label="Faixa de orçamento"
                value={leadForm.budget}
                onChange={(e) => setLeadForm({ ...leadForm, budget: e.target.value })}
                className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-hidden focus:ring-2 focus:ring-ring"
              >
                <option value="">Selecione sua faixa</option>
                <option value="Até R$ 200.000">Até R$ 200.000 (Minha Casa Minha Vida)</option>
                <option value="R$ 200.000 a R$ 450.000">
                  R$ 200.000 a R$ 450.000 (Médio Padrão)
                </option>
                <option value="R$ 450.000 a R$ 800.000">R$ 450.000 a R$ 800.000 (Premium)</option>
                <option value="Acima de R$ 800.000">
                  Acima de R$ 800.000 (Alto Padrão / Loteamentos)
                </option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">Nome completo</label>
                <input
                  type="text"
                  required
                  placeholder="Seu nome"
                  value={leadForm.name}
                  onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })}
                  className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-hidden focus:ring-2 focus:ring-ring"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">E-mail</label>
                <input
                  type="email"
                  required
                  placeholder="seu@email.com"
                  value={leadForm.email}
                  onChange={(e) => setLeadForm({ ...leadForm, email: e.target.value })}
                  className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-hidden focus:ring-2 focus:ring-ring"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-foreground">WhatsApp</label>
              <input
                type="tel"
                required
                placeholder="(91) 99999-9999"
                value={leadForm.phone}
                onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })}
                className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-hidden focus:ring-2 focus:ring-ring"
              />
            </div>

            <p className="text-[11px] text-muted-foreground text-center">
              Usaremos seus dados apenas para preparar sua proposta personalizada. Você pode
              cancelar a qualquer momento.
            </p>

            {/* Box resumo de contatos da empresa */}
            <div className="p-4 rounded-2xl bg-muted/50 border border-border/60 text-xs text-muted-foreground space-y-1">
              <p className="font-semibold text-foreground">Entre em contato conosco:</p>
              <p>
                <strong>WhatsApp:</strong> (91) 9 8806-8000
              </p>
              <p>
                <strong>Telefone Fixo:</strong> (91) 3086-8000
              </p>
              <p>
                <strong>Endereço:</strong> Travessa Primeiro de Maio, 1975 — Bairro Centro,
                Castanhal/PA
              </p>
              <p>
                <strong>CEP:</strong> 68743-040
              </p>
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-sm shadow-md"
            >
              Receber minha consultoria gratuita
            </Button>
          </form>
        </div>
      </section>

      {/* 6. GARANTIAS DA CONSULTORIA (substitui os depoimentos fictícios, que
          não podem ser usados em tráfego pago) */}
      <section className="container max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            O que está incluído na consultoria
          </h2>
          <p className="text-sm text-muted-foreground">
            Compromissos que assumimos com você do primeiro contato até a entrega das chaves
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'Curadoria sem custo',
              text: 'A seleção dos imóveis e a consultoria inicial não têm custo para quem compra ou financia.',
            },
            {
              title: 'Financiamento acompanhado',
              text: 'Correspondente Caixa Econômica Federal: simulação, documentação e análise de crédito acompanhadas de perto.',
            },
            {
              title: 'Suporte até as chaves',
              text: 'Acompanhamento na vistoria, assinatura e pós-entrega, com registro no CRECI.',
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-border bg-card p-6 sm:p-8 space-y-3 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="h-10 w-10 rounded-full bg-cyan-500/10 text-cyan-700 flex items-center justify-center">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-foreground text-base">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. PERGUNTAS FREQUENTES (FAQ ACCORDION) */}
      <section id="faq" className="container max-w-4xl mx-auto px-4 sm:px-6 scroll-mt-20">
        <div className="text-center space-y-3 mb-10">
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Perguntas Frequentes
          </h2>
          <p className="text-sm text-muted-foreground">
            Esclarecemos suas principais dúvidas sobre nossos serviços e atendimento
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-3">
          {FAQS.map((faq, idx) => (
            <AccordionItem
              key={idx}
              value={`item-${idx}`}
              className="border border-border rounded-xl px-4 bg-card shadow-xs"
            >
              <AccordionTrigger className="text-left font-semibold text-sm sm:text-base hover:text-primary transition-colors py-4">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-xs sm:text-sm text-muted-foreground leading-relaxed pb-4 pt-1">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* 8. CTA FINAL COM SELOS */}
      <section className="container max-w-7xl mx-auto px-4 sm:px-6">
        <div className="rounded-3xl bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border border-cyan-800/40 text-white p-8 sm:p-14 text-center space-y-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-cyan-500/10 blur-3xl rounded-full pointer-events-none" />

          <div className="space-y-3 max-w-3xl mx-auto relative z-10">
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight">
              Vamos transformar seu plano em <span className="text-cyan-400">endereço?</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-300">
              Fale com um especialista e receba todas as informações necessárias — sem custo e sem
              pressão.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 relative z-10">
            <Button
              asChild
              size="lg"
              className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold px-7 shadow-lg shadow-cyan-500/20"
            >
              <a
                href="https://wa.me/5591988068000?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20consultoria%20gratuita."
                target="_blank"
                rel="noopener noreferrer"
              >
                Agendar consultoria gratuita
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-slate-700 bg-slate-900/60 hover:bg-slate-800 text-white font-medium"
            >
              <a
                href="https://wa.me/5591988068000?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20falar%20com%20um%20corretor."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400" />
                Falar pelo WhatsApp agora
              </a>
            </Button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 pt-4 text-xs text-slate-400 border-t border-slate-800/80 max-w-2xl mx-auto relative z-10">
            <span className="flex items-center gap-1.5 font-semibold text-slate-200">
              <Award className="h-4 w-4 text-cyan-400" /> CRECI PJ J1315
            </span>
            <span className="flex items-center gap-1.5">
              <Award className="h-4 w-4 text-cyan-400" /> CRECI 3167 (Ocivaldo Lima)
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-cyan-400" /> +20 anos no Pará
            </span>
            <span className="flex items-center gap-1.5">
              <Check className="h-4 w-4 text-cyan-400" /> LGPD Protegido
            </span>
          </div>
        </div>
      </section>

      {/* 9. NOSSA LOCALIZAÇÃO */}
      <section className="container max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Nossa Localização
          </h2>
          <p className="text-sm text-muted-foreground">Visite nosso escritório em Castanhal</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Mapa interativo (Embed Google Maps centrado em Castanhal / Travessa Primeiro de Maio 1975) */}
          <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-border shadow-sm min-h-[340px] bg-muted relative">
            <iframe
              title="Localização Corretora MODELO"
              src="https://maps.google.com/maps?q=Travessa+Primeiro+de+Maio,+1975+-+Centro,+Castanhal+-+PA,+68743-040&t=&z=16&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full min-h-[340px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Dados do endereço */}
          <div className="lg:col-span-5 rounded-2xl border border-border bg-card p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-sm">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 text-xs font-semibold">
                <MapPin className="h-3.5 w-3.5" />
                Sede Castanhal
              </div>

              <div>
                <h3 className="text-xl font-bold text-foreground">Como Chegar</h3>
                <p className="text-xs text-muted-foreground mt-1">
                  Atendimento presencial em espaço preparado com conforto e sigilo.
                </p>
              </div>

              <div className="space-y-2 text-sm text-foreground">
                <p className="font-semibold">Travessa Primeiro de Maio, 1975</p>
                <p className="text-muted-foreground">Bairro Centro — Castanhal / PA</p>
                <p className="text-muted-foreground">CEP: 68743-040</p>
              </div>

              <div className="pt-2 border-t border-border/60 space-y-1.5 text-xs text-muted-foreground">
                <p className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-cyan-600 shrink-0" />
                  <span>Segunda a Sexta: 8:00 às 18:00</span>
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-cyan-600 shrink-0" />
                  <span>Sábado: 8:00 às 12:00</span>
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-muted/60 border border-border/80 space-y-3">
              <div>
                <p className="text-xs font-bold text-foreground">Agende sua visita</p>
                <p className="text-[11px] text-muted-foreground">
                  Venha conhecer nosso escritório e conversar pessoalmente com nossa equipe de
                  especialistas.
                </p>
              </div>
              <a
                href="https://wa.me/5591988068000?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20visita%20ao%20escrit%C3%B3rio%20em%20Castanhal."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-semibold text-xs shadow-xs transition-colors"
              >
                Agendar visita presencial
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
