import React, { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
// Logotipo SEMPRE em alta resolução (arquivo original 1254x1254, sem resize/srcset):
// logotipo é identidade da marca e não deve passar pelo caminho otimizado do ImageOptimizer.
import iconeModelo from '@/assets/1254x1254px-icone-844e5.jpg'
import { useAuth } from '@/context/AuthContext'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  Home,
  PlusCircle,
  Building2,
  MessageSquare,
  LogOut,
  User as UserIcon,
  Menu,
  X,
  Search,
} from 'lucide-react'

export const Navbar: React.FC = () => {
  const { user, isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const getUserInitials = () => {
    if (user?.name) {
      return user.name
        .split(' ')
        .map((n) => n[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()
    }
    return user?.email ? user.email.slice(0, 2).toUpperCase() : 'U'
  }

  const isActive = (path: string) => location.pathname === path

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 shadow-xs">
      <div className="container max-w-7xl mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
        {/* Brand / Logo */}
        <Link
          to="/"
          className="flex items-center gap-2.5 sm:gap-3.5 group transition-opacity hover:opacity-95"
          aria-label="Ir para página inicial da Corretora MODELO"
        >
          {/* Ícone oficial otimizado: medalhão arredondado com borda sutil e fundo contrastante para perfeita nitidez do escudo e detalhe ciano */}
          <div className="relative flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-[#072430] p-1 shadow-md border border-cyan-500/40 shrink-0 overflow-hidden group-hover:border-cyan-400 group-hover:shadow-cyan-950/30 transition-all ring-1 ring-white/10">
            <img
              src={iconeModelo}
              alt="Ícone Corretora MODELO"
              className="h-full w-full object-contain select-none rounded-lg"
              loading="eager"
            />
          </div>
          <div className="flex flex-col justify-center">
            <span className="font-extrabold text-base sm:text-lg leading-tight tracking-tight text-foreground flex items-center gap-1">
              Corretora <span className="text-primary font-black">MODELO</span>
            </span>
            <span className="text-[10px] sm:text-[11px] text-cyan-600 dark:text-cyan-400 font-bold uppercase tracking-wider">
              Imóveis &amp; Investimentos
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1">
          <Link
            to="/"
            className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-1.5 ${
              isActive('/')
                ? 'bg-primary/10 text-primary font-semibold'
                : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
            }`}
          >
            <Home className="h-4 w-4" />
            Explorar Imóveis
          </Link>

          <Link
            to="/sobre"
            className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-1.5 ${
              isActive('/sobre')
                ? 'bg-primary/10 text-primary font-semibold'
                : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
            }`}
          >
            <Building2 className="h-4 w-4" />
            Sobre a Corretora
          </Link>

          {isAuthenticated && (
            <>
              <Link
                to="/meus-anuncios"
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-1.5 ${
                  isActive('/meus-anuncios')
                    ? 'bg-primary/10 text-primary font-semibold'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                }`}
              >
                <Building2 className="h-4 w-4" />
                Meus Anúncios
              </Link>
              <Link
                to="/mensagens"
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-1.5 ${
                  isActive('/mensagens')
                    ? 'bg-primary/10 text-primary font-semibold'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                }`}
              >
                <MessageSquare className="h-4 w-4" />
                Mensagens
              </Link>
            </>
          )}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="https://wa.me/5591988068000?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20Corretora%20MODELO%20e%20gostaria%20de%20atendimento."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800 transition-colors"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            (91) 98806-8000
          </a>

          <Button asChild variant="default" size="sm" className="gap-1.5 shadow-sm font-medium">
            <Link to="/anunciar">
              <PlusCircle className="h-4 w-4" />
              Anunciar Imóvel
            </Link>
          </Button>

          {isAuthenticated ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="relative h-9 w-9 rounded-full p-0 ring-1 ring-border"
                >
                  <Avatar className="h-9 w-9">
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold text-xs">
                      {getUserInitials()}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <div className="flex flex-col space-y-1 p-2">
                  <p className="text-sm font-semibold leading-none">
                    {user?.name || 'Minha Conta'}
                  </p>
                  <p className="text-xs leading-none text-muted-foreground truncate">
                    {user?.email}
                  </p>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link to="/meus-anuncios" className="cursor-pointer">
                    <Building2 className="mr-2 h-4 w-4" />
                    Meus Anúncios
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/mensagens" className="cursor-pointer">
                    <MessageSquare className="mr-2 h-4 w-4" />
                    Mensagens Recebidas
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={handleLogout}
                  className="text-destructive cursor-pointer"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Sair da Conta
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="flex items-center gap-2">
              <Button asChild variant="ghost" size="sm">
                <Link to="/login">Entrar</Link>
              </Button>
              <Button asChild variant="outline" size="sm">
                <Link to="/cadastro">Cadastre-se</Link>
              </Button>
            </div>
          )}
        </div>

        {/* Mobile menu trigger */}
        <div className="flex md:hidden items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Abrir menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b bg-background px-4 pt-3 pb-6 space-y-3 animate-in slide-in-from-top-2 duration-200">
          {/* Brand highlight inside mobile menu */}
          <div className="flex items-center gap-3 pb-3 border-b border-border/60">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#072430] p-1 shadow-sm border border-cyan-500/40 shrink-0 overflow-hidden ring-1 ring-white/10">
              <img
                src={iconeModelo}
                alt="Ícone Corretora MODELO"
                width={44}
                height={44}
                className="h-full w-full object-contain rounded-lg"
                decoding="async"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-sm leading-tight text-foreground">
                Corretora <span className="text-primary font-black">MODELO</span>
              </span>
              <span className="text-[10px] text-cyan-600 dark:text-cyan-400 font-bold uppercase tracking-wider">
                Imóveis &amp; Investimentos
              </span>
            </div>
          </div>

          <nav className="flex flex-col space-y-1">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium hover:bg-muted"
            >
              <Search className="h-4 w-4" />
              Explorar Imóveis
            </Link>
            <Link
              to="/sobre"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium hover:bg-muted"
            >
              <Building2 className="h-4 w-4" />
              Sobre a Corretora
            </Link>
            {isAuthenticated ? (
              <>
                <Link
                  to="/meus-anuncios"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium hover:bg-muted"
                >
                  <Building2 className="h-4 w-4" />
                  Meus Anúncios
                </Link>
                <Link
                  to="/mensagens"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium hover:bg-muted"
                >
                  <MessageSquare className="h-4 w-4" />
                  Mensagens Recebidas
                </Link>
              </>
            ) : null}
          </nav>

          <div className="pt-2 border-t flex flex-col gap-2">
            <a
              href="https://wa.me/5591988068000"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-2 px-3 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-sm transition-colors"
            >
              Falar no WhatsApp: (91) 98806-8000
            </a>

            <Button
              asChild
              className="w-full justify-center gap-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Link to="/anunciar">
                <PlusCircle className="h-4 w-4" />
                Anunciar Imóvel
              </Link>
            </Button>

            {isAuthenticated ? (
              <Button
                variant="outline"
                className="w-full justify-center text-destructive border-destructive/30"
                onClick={() => {
                  setMobileMenuOpen(false)
                  handleLogout()
                }}
              >
                <LogOut className="h-4 w-4 mr-2" />
                Sair da Conta ({user?.name || user?.email})
              </Button>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Button asChild variant="outline" onClick={() => setMobileMenuOpen(false)}>
                  <Link to="/login">Entrar</Link>
                </Button>
                <Button asChild variant="secondary" onClick={() => setMobileMenuOpen(false)}>
                  <Link to="/cadastro">Cadastre-se</Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
