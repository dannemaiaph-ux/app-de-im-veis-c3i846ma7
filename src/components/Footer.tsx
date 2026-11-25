import React from 'react'
import { Link } from 'react-router-dom'
// Logotipo SEMPRE em alta resolução (arquivo original 1254x1254, sem resize/srcset):
// logotipo é identidade da marca e não deve passar pelo caminho otimizado do ImageOptimizer.
import iconeModelo from '@/assets/1254x1254px-icone-844e5.jpg'
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  ShieldCheck,
  Globe,
  Instagram,
  Facebook,
  Award,
  ExternalLink,
} from 'lucide-react'

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t bg-slate-950 text-slate-100 mt-auto">
      {/* Top Banner / WhatsApp Highlight Bar */}
      <div className="bg-gradient-to-r from-cyan-950 via-slate-900 to-emerald-950 border-b border-cyan-900/30">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 shrink-0">
              <MessageCircle className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">
                Fale agora com nosso time pelo WhatsApp
              </p>
              <p className="text-xs text-slate-400">
                Atendimento rápido para compra, venda e financiamento Caixa
              </p>
            </div>
          </div>
          <a
            href="https://wa.me/5591988068000?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20Corretora%20MODELO%20e%20gostaria%20de%20tirar%20d%C3%BAvidas."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm shadow-md transition-all hover:scale-[1.02] active:scale-[0.98] shrink-0"
          >
            <MessageCircle className="h-4 w-4" />
            (91) 98806-8000
          </a>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Coluna 1: Empresa & Institucional */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#072430] p-1 shadow-md border border-cyan-500/50 shrink-0 overflow-hidden ring-1 ring-cyan-400/20">
                <img
                  src={iconeModelo}
                  alt="Ícone Corretora MODELO"
                  width={48}
                  height={48}
                  className="h-full w-full object-contain select-none rounded-lg"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-base tracking-tight text-white">
                  Corretora <span className="text-cyan-400 font-black">MODELO</span>
                </span>
                <span className="text-[10px] text-cyan-300 font-bold uppercase tracking-wider">
                  Imóveis &amp; Investimentos
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Mais de 20 anos transformando sonhos em endereços no Pará. Consultoria imobiliária com
              ética, transparência e resultados.
            </p>

            <div className="flex flex-col gap-1.5">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-cyan-950/70 border border-cyan-800/50 text-cyan-300 text-xs font-semibold">
                <Award className="h-4 w-4 text-cyan-400 shrink-0" />
                <span>CRECI PJ J1315 • Caixa Econômica Federal</span>
              </div>
              <p className="text-[11px] text-slate-400 pl-1">
                Resp. Técnico: Ocivaldo Lima (CRECI 3167)
              </p>
            </div>

            <div className="space-y-1 pt-1">
              <span className="text-xs font-semibold text-slate-300 block">
                Siga-nos nas redes sociais
              </span>
              <div className="flex items-center gap-2 pt-1">
                <a
                  href="https://www.instagram.com/corretoramodelo/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-8 w-8 rounded-lg bg-slate-900 hover:bg-cyan-950 border border-slate-800 hover:border-cyan-700 flex items-center justify-center text-slate-400 hover:text-cyan-300 transition-colors"
                  aria-label="Instagram da Corretora MODELO"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <a
                  href="https://www.facebook.com/Corretoramodelocastanhal"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-8 w-8 rounded-lg bg-slate-900 hover:bg-cyan-950 border border-slate-800 hover:border-cyan-700 flex items-center justify-center text-slate-400 hover:text-cyan-300 transition-colors"
                  aria-label="Facebook da Corretora MODELO"
                >
                  <Facebook className="h-4 w-4" />
                </a>
                <a
                  href="https://modelocorretora.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-8 w-8 rounded-lg bg-slate-900 hover:bg-cyan-950 border border-slate-800 hover:border-cyan-700 flex items-center justify-center text-slate-400 hover:text-cyan-300 transition-colors"
                  aria-label="Site institucional da Corretora MODELO"
                >
                  <Globe className="h-4 w-4" />
                </a>
              </div>
              <p className="text-[11px] text-slate-500">
                Acompanhe nossas novidades e oportunidades exclusivas
              </p>
            </div>
          </div>

          {/* Coluna 2: Navegação Institucional */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider text-cyan-400">
              Navegação
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <Link
                  to="/sobre"
                  className="hover:text-cyan-300 transition-colors flex items-center gap-1.5 font-medium text-white"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                  Sobre a Corretora
                </Link>
              </li>
              <li>
                <Link
                  to="/"
                  className="hover:text-cyan-300 transition-colors flex items-center gap-1.5"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-600" />
                  Buscar Imóveis
                </Link>
              </li>
              <li>
                <Link
                  to="/anunciar"
                  className="hover:text-cyan-300 transition-colors flex items-center gap-1.5"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-600" />
                  Anunciar meu Imóvel
                </Link>
              </li>
              <li>
                <Link
                  to="/sobre#equipe"
                  className="hover:text-cyan-300 transition-colors flex items-center gap-1.5"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-600" />
                  Nossa Equipe de Corretores
                </Link>
              </li>
              <li>
                <Link
                  to="/sobre#processo"
                  className="hover:text-cyan-300 transition-colors flex items-center gap-1.5"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-600" />
                  Como Trabalhamos
                </Link>
              </li>
              <li>
                <Link
                  to="/sobre#faq"
                  className="hover:text-cyan-300 transition-colors flex items-center gap-1.5"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-600" />
                  Perguntas Frequentes (FAQ)
                </Link>
              </li>
            </ul>
          </div>

          {/* Coluna 3: Contato */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider text-cyan-400">
              Contato
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-300">
              <li>
                <a
                  href="https://wa.me/5591988068000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-emerald-400 transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>(91) 98806-8000 (WhatsApp)</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:9130868000"
                  className="flex items-center gap-2 hover:text-cyan-300 transition-colors"
                >
                  <Phone className="h-4 w-4 text-cyan-400 shrink-0" />
                  <span>(91) 3086-8000 (Fixo)</span>
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>Travessa Primeiro de Maio, 1975 — Centro, Castanhal/PA, CEP 68743-040</span>
              </li>
              <li className="flex items-center gap-2 text-slate-400">
                <ShieldCheck className="h-4 w-4 text-cyan-400 shrink-0" />
                <span>Atuação em Belém, Castanhal e região</span>
              </li>
              <li>
                <a
                  href="https://maps.google.com/?q=Travessa+Primeiro+de+Maio+1975+Castanhal+PA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-cyan-400 hover:text-cyan-300 text-[11px] underline"
                >
                  Abrir no Google Maps <ExternalLink className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Coluna 4: Horários e Correspondente Caixa */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider text-cyan-400">
              Horários de Atendimento
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex items-start gap-2">
                <Clock className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold block text-white">Segunda a Sexta</span>
                  <span className="text-slate-400">8:00 às 18:00</span>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold block text-white">Sábados</span>
                  <span className="text-slate-400">8:00 às 12:00</span>
                </div>
              </li>
            </ul>

            <div className="pt-2">
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-bold text-cyan-400 uppercase">
                    Correspondente Bancário
                  </p>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800/60 font-mono font-bold">
                    CRECI PJ J1315
                  </span>
                </div>
                <p className="text-xs text-slate-300 font-semibold">Ocivaldo Lima — CRECI 3167</p>
                <p className="text-[11px] text-slate-400">Correspondente Caixa Econômica Federal</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <div className="space-y-1">
            <p>© {currentYear} MODELO IMÓVEIS E INVESTIMENTOS LTDA — CNPJ 03.797.549/0001-47</p>
            <p className="text-[11px] text-slate-500">
              Corretora MODELO (
              <a
                href="https://www.corretoramodelo.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-400 hover:underline font-medium"
              >
                www.corretoramodelo.com
              </a>
              ) — Todos os direitos reservados.
            </p>
          </div>
          <div className="flex items-center gap-3 text-[11px] text-slate-400">
            <Link to="/politica-de-privacidade" className="hover:text-cyan-300 transition-colors">
              Política de Privacidade
            </Link>
            <span>•</span>
            <Link to="/termos-de-uso" className="hover:text-cyan-300 transition-colors">
              Termos de Uso
            </Link>
            <span>•</span>
            <a
              href="mailto:dannemaiaph@gmail.com?subject=Direitos%20LGPD"
              className="hover:text-cyan-300 transition-colors"
            >
              Direitos LGPD
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
