import React, { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
// Logotipo SEMPRE em alta resolução (arquivo original 1254x1254, sem resize/srcset):
// logotipo é identidade da marca e não deve passar pelo caminho otimizado do ImageOptimizer.
import iconeModelo from '@/assets/1254x1254px-icone-844e5.jpg'
import { useAuth } from '@/context/AuthContext'
import { Seo } from '@/components/Seo'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { AlertCircle, LogIn, ArrowRight } from 'lucide-react'

export default function Login() {
  const [searchParams] = useSearchParams()
  const redirect = searchParams.get('redirect') || '/'
  const navigate = useNavigate()
  const { login } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim() || !password) {
      setError('Por favor, informe seu e-mail e senha.')
      return
    }

    try {
      setLoading(true)
      setError(null)
      await login(email.trim(), password)
      navigate(redirect)
    } catch (err: any) {
      console.error('Login error:', err)
      setError('E-mail ou senha incorretos. Verifique suas credenciais.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container max-w-md mx-auto px-4 py-16">
      <Seo
        title="Entrar | Corretora MODELO"
        description="Acesse sua conta na plataforma de imóveis da Corretora MODELO para gerenciar seus anúncios e mensagens."
        path="/login"
      />
      <Card className="border shadow-md">
        <CardHeader className="space-y-1 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#072430] p-1.5 border border-cyan-500/40 shadow-lg mx-auto mb-2 ring-1 ring-cyan-400/20">
            <img
              src={iconeModelo}
              alt="Ícone Corretora MODELO"
              width={64}
              height={64}
              className="h-full w-full object-contain select-none rounded-xl"
              decoding="async"
            />
          </div>
          <CardTitle className="text-2xl font-bold tracking-tight">
            Entrar na Corretora MODELO
          </CardTitle>
          <CardDescription>
            Acesse sua conta na plataforma oficial www.corretoramodelo.com para gerenciar anúncios e
            mensagens.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          {error && (
            <div className="p-3 text-xs rounded-lg bg-destructive/10 text-destructive border border-destructive/20 flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="email">E-mail</Label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                required
                placeholder="seu.email@exemplo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Senha</Label>
              </div>
              <Input
                id="password"
                type="password"
                autoComplete="current-password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <Button type="submit" disabled={loading} className="w-full gap-2 font-semibold">
              <LogIn className="h-4 w-4" />
              {loading ? 'Entrando...' : 'Entrar na Conta'}
            </Button>
          </form>

          <p className="pt-3 border-t text-[11px] text-muted-foreground text-center leading-relaxed">
            Problemas para entrar? Fale com a equipe pelo WhatsApp (91) 98806-8000.
          </p>
        </CardContent>

        <CardFooter className="flex flex-col space-y-2 text-center text-sm border-t pt-4">
          <p className="text-muted-foreground">
            Ainda não tem uma conta?{' '}
            <Link
              to="/cadastro"
              className="text-primary font-semibold hover:underline inline-flex items-center gap-0.5"
            >
              Cadastre-se grátis <ArrowRight className="h-3 w-3" />
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  )
}
