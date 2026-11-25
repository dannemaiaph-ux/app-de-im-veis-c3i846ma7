import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
// Logotipo em alta resolução (arquivo original 1254x1254, sem resize/srcset):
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
import { Building2, AlertCircle, UserPlus, CheckCircle2 } from 'lucide-react'

export default function Register() {
  const navigate = useNavigate()
  const { register } = useAuth()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [passwordConfirm, setPasswordConfirm] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !password) {
      setError('Por favor, preencha todos os campos obrigatórios.')
      return
    }

    if (password.length < 8) {
      setError('A senha deve ter no mínimo 8 caracteres.')
      return
    }

    if (password !== passwordConfirm) {
      setError('A confirmação de senha não confere.')
      return
    }

    try {
      setLoading(true)
      setError(null)
      await register(name.trim(), email.trim(), password)
      navigate('/')
    } catch (err: any) {
      console.error('Registration error:', err)
      const msg =
        err?.data?.data?.email?.message ||
        err?.message ||
        'Falha ao criar conta. O e-mail já pode estar em uso.'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container max-w-md mx-auto px-4 py-16">
      <Seo
        title="Criar conta | Corretora MODELO"
        description="Cadastre-se gratuitamente na plataforma da Corretora MODELO para anunciar seu imóvel ou receber oportunidades em Castanhal, Belém e região."
        path="/cadastro"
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
            Criar Conta na Corretora MODELO
          </CardTitle>
          <CardDescription>
            Cadastre-se na plataforma www.corretoramodelo.com para anunciar imóveis com fotos ou
            investir com segurança.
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
              <Label htmlFor="name">Seu Nome Completo *</Label>
              <Input
                id="name"
                required
                placeholder="Ex: Maria Fernandes"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="email">E-mail *</Label>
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
              <Label htmlFor="password">Senha (mínimo 8 caracteres) *</Label>
              <Input
                id="password"
                type="password"
                autoComplete="new-password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="passwordConfirm">Confirmar Senha *</Label>
              <Input
                id="passwordConfirm"
                type="password"
                autoComplete="new-password"
                required
                placeholder="••••••••"
                value={passwordConfirm}
                onChange={(e) => setPasswordConfirm(e.target.value)}
              />
            </div>

            <div className="space-y-1 text-xs text-muted-foreground pt-1">
              <p className="flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> Gratuito para buscar e
                para anunciar
              </p>
              <p className="flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> Mensagens diretas sem
                intermediários
              </p>
            </div>

            <Button type="submit" disabled={loading} className="w-full gap-2 font-semibold">
              <UserPlus className="h-4 w-4" />
              {loading ? 'Criando Conta...' : 'Cadastrar-se'}
            </Button>
          </form>
        </CardContent>

        <CardFooter className="flex flex-col space-y-2 text-center text-sm border-t pt-4">
          <p className="text-muted-foreground">
            Já tem uma conta cadastrada?{' '}
            <Link to="/login" className="text-primary font-semibold hover:underline">
              Entrar
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  )
}
