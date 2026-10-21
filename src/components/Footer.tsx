import React from 'react'
import { Link } from 'react-router-dom'
import { ShieldCheck, MessageCircle, Globe, Mail } from 'lucide-react'

export const Footer: React.FC = () => {
  return (
    <footer className="border-t bg-muted/30 mt-auto">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-3 md:col-span-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950 p-1 border border-cyan-800/40 shadow-xs shrink-0 overflow-hidden">
                <img
                  src="/logo-modelo.png"
                  alt="Corretora MODELO"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-base sm:text-lg tracking-tight text-foreground">
                  Corretora <span className="text-primary font-black">MODELO</span>
                </span>
                <span className="text-[10px] text-cyan-600 dark:text-cyan-400 font-bold uppercase tracking-wider">
                  Imóveis & Investimentos
                </span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground max-w-md">
              A plataforma oficial da Corretora MODELO para você comprar, vender e investir nos
              melhores imóveis com assessoria de confiança, rapidez e transparência total.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground pt-2">
              <a
                href="https://www.corretoramodelo.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-primary hover:text-cyan-600 font-medium transition-colors"
              >
                <Globe className="h-3.5 w-3.5 text-cyan-600" /> www.corretoramodelo.com
              </a>
              <span className="flex items-center gap-1">
                <ShieldCheck className="h-4 w-4 text-emerald-600" /> Imóveis e investidores
                verificados
              </span>
              <span className="flex items-center gap-1">
                <MessageCircle className="h-4 w-4 text-cyan-600" /> Contato direto pelo app
              </span>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-3">Navegação</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link to="/" className="hover:text-primary transition-colors">
                  Buscar Imóveis
                </Link>
              </li>
              <li>
                <Link to="/anunciar" className="hover:text-primary transition-colors">
                  Anunciar meu Imóvel
                </Link>
              </li>
              <li>
                <Link to="/meus-anuncios" className="hover:text-primary transition-colors">
                  Painel do Vendedor
                </Link>
              </li>
              <li>
                <Link to="/mensagens" className="hover:text-primary transition-colors">
                  Mensagens de Interesse
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-3">Tipos de Imóveis</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link to="/?type=apartamento" className="hover:text-primary transition-colors">
                  Apartamentos
                </Link>
              </li>
              <li>
                <Link to="/?type=casa" className="hover:text-primary transition-colors">
                  Casas e Sobrados
                </Link>
              </li>
              <li>
                <Link to="/?type=cobertura" className="hover:text-primary transition-colors">
                  Coberturas
                </Link>
              </li>
              <li>
                <Link to="/?type=comercial" className="hover:text-primary transition-colors">
                  Salas Comerciais
                </Link>
              </li>
              <li>
                <Link to="/?type=terreno" className="hover:text-primary transition-colors">
                  Lotes e Terrenos
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t flex flex-col sm:flex-row items-center justify-between text-xs text-muted-foreground gap-4">
          <p>
            © {new Date().getFullYear()} Corretora MODELO (
            <a
              href="https://www.corretoramodelo.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline font-medium"
            >
              www.corretoramodelo.com
            </a>
            ) — Todos os direitos reservados.
          </p>
          <p className="flex items-center gap-1 text-muted-foreground">
            Sua referência em negócios imobiliários e investimentos com segurança.
          </p>
        </div>
      </div>
    </footer>
  )
}
