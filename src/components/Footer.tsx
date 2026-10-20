import React from 'react'
import { Link } from 'react-router-dom'
import { Building2, Heart, ShieldCheck, Sparkles, MessageCircle } from 'lucide-react'

export const Footer: React.FC = () => {
  return (
    <footer className="border-t bg-muted/30 mt-auto">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-3 md:col-span-2">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Building2 className="h-4 w-4" />
              </div>
              <span className="font-bold text-lg tracking-tight text-foreground">
                Imob<span className="text-primary">Fácil</span>
              </span>
            </div>
            <p className="text-sm text-muted-foreground max-w-md">
              A plataforma simplificada para quem deseja vender, comprar ou encontrar o imóvel ideal
              diretamente com os anunciantes, com rapidez, transparência e sem burocracia.
            </p>
            <div className="flex items-center gap-4 text-xs text-muted-foreground pt-2">
              <span className="flex items-center gap-1">
                <ShieldCheck className="h-4 w-4 text-emerald-600" /> Anúncios verificados
              </span>
              <span className="flex items-center gap-1">
                <MessageCircle className="h-4 w-4 text-blue-600" /> Contato direto pelo app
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
          <p>© {new Date().getFullYear()} ImobFácil — Todos os direitos reservados.</p>
          <p className="flex items-center gap-1">
            Conectando compradores e vendedores com segurança e facilidade.
          </p>
        </div>
      </div>
    </footer>
  )
}
