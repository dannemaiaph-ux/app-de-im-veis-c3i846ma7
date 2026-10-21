import React, { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import logoModelo from '@/assets/modeloimoveisinvestimento-logotrans-3dfd9.png'
import { useAuth } from '@/context/AuthContext'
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
import { Building2, AlertCircle, LogIn, ArrowRight } from 'lucide-react'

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

  const handleFillDemoAdmin = () => {
    setEmail('dannemaiaph@gmail.com')
    setPassword('Skip@Pass')
  }

  const handleFillDemoBuyer = () => {
    setEmail('carlos.imoveis@exemplo.com')
    setPassword('Skip@Pass')
  }

  return (
    <div className="container max-w-md mx-auto px-4 py-16">
      <Card className="border shadow-md">
        <CardHeader className="space-y-1 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white p-2 border border-slate-200/80 shadow-md mx-auto mb-2">
            <img
              src={logoModelo}
              alt="Logo Corretora MODELO"
              className="h-full w-full object-contain select-none"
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

          {/* Demo account quick login box */}
          <div className="pt-2 border-t text-xs text-muted-foreground space-y-2">
            <span className="font-semibold block text-foreground">
              Contas de teste para demonstração:
            </span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleFillDemoAdmin}
                className="p-2 rounded border bg-muted/40 hover:bg-muted text-left transition-colors"
              >
                <span className="font-medium block text-foreground">Danne Maia</span>
                <span className="text-[10px] text-muted-foreground">dannemaiaph@gmail.com</span>
              </button>
              <button
                type="button"
                onClick={handleFillDemoBuyer}
                className="p-2 rounded border bg-muted/40 hover:bg-muted text-left transition-colors"
              >
                <span className="font-medium block text-foreground">Carlos Silva</span>
                <span className="text-[10px] text-muted-foreground">
                  carlos.imoveis@exemplo.com
                </span>
              </button>
            </div>
            <p className="text-[11px] text-center text-muted-foreground pt-1">
              Senha padrão: <code className="bg-muted px-1 py-0.5 rounded">Skip@Pass</code>
            </p>
          </div>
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
