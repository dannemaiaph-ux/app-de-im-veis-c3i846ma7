import React, { useState } from 'react'
import { Property } from '@/types/property'
import { useAuth } from '@/context/AuthContext'
import { messageService } from '@/services/messageService'
import { trackEvent } from '@/lib/tracking'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { MessageSquare, Send, CheckCircle2, AlertCircle } from 'lucide-react'
import { Link } from 'react-router-dom'

interface InterestModalProps {
  property: Property
  onSuccess?: () => void
  triggerButton?: React.ReactNode
}

export const InterestModal: React.FC<InterestModalProps> = ({
  property,
  onSuccess,
  triggerButton,
}) => {
  const { user, isAuthenticated } = useAuth()
  const [open, setOpen] = useState(false)
  const [buyerName, setBuyerName] = useState(user?.name || '')
  const [buyerPhone, setBuyerPhone] = useState('')
  const [content, setContent] = useState(
    `Olá! Tenho interesse no imóvel "${property.title}". Gostaria de mais informações e de verificar a disponibilidade para uma visita.`,
  )
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [sentSuccess, setSentSuccess] = useState(false)

  const isOwner = user?.id === property.seller

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!content.trim()) {
      setError('Por favor, escreva uma mensagem.')
      return
    }

    try {
      setLoading(true)
      setError(null)
      await messageService.send({
        propertyId: property.id,
        sellerId: property.seller,
        content: content.trim(),
        buyerName: buyerName.trim() || undefined,
        buyerPhone: buyerPhone.trim() || undefined,
      })
      trackEvent('Lead', {
        content_name: 'Interesse no imóvel',
        content_ids: [property.id],
        content_type: 'property',
        value: property.price || undefined,
        currency: 'BRL',
      })
      setSentSuccess(true)
      if (onSuccess) onSuccess()
    } catch (err: any) {
      console.error('Error sending interest message:', err)
      setError(err?.message || 'Falha ao enviar mensagem. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  const handleOpenChange = (newOpen: boolean) => {
    setOpen(newOpen)
    if (!newOpen) {
      // Reset state after close
      setTimeout(() => {
        setSentSuccess(false)
        setError(null)
      }, 300)
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        {triggerButton || (
          <Button size="lg" className="w-full gap-2 font-semibold shadow-md">
            <MessageSquare className="h-5 w-5" />
            Demonstrar Interesse
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-xl">Demonstrar Interesse</DialogTitle>
          <DialogDescription>
            Envie uma mensagem direta para o anunciante sobre este imóvel.
          </DialogDescription>
        </DialogHeader>

        {!isAuthenticated ? (
          <div className="py-6 space-y-4 text-center">
            <div className="h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto">
              <MessageSquare className="h-6 w-6" />
            </div>
            <div className="space-y-1">
              <h4 className="font-semibold text-foreground">
                Entre na sua conta para contatar o vendedor
              </h4>
              <p className="text-sm text-muted-foreground">
                Para manter a segurança das negociações, é necessário estar conectado.
              </p>
            </div>
            <div className="flex gap-2 justify-center pt-2">
              <Button asChild variant="outline" onClick={() => setOpen(false)}>
                <Link to="/login">Entrar</Link>
              </Button>
              <Button asChild onClick={() => setOpen(false)}>
                <Link to="/cadastro">Criar Conta Grátis</Link>
              </Button>
            </div>
          </div>
        ) : isOwner ? (
          <div className="py-6 text-center space-y-3">
            <AlertCircle className="h-10 w-10 text-amber-500 mx-auto" />
            <h4 className="font-semibold">Este anúncio é seu!</h4>
            <p className="text-sm text-muted-foreground">
              Você é o proprietário cadastrado para este imóvel e não pode enviar mensagem de
              interesse a si mesmo.
            </p>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Fechar
            </Button>
          </div>
        ) : sentSuccess ? (
          <div className="py-6 text-center space-y-4">
            <div className="h-14 w-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <div className="space-y-1">
              <h4 className="text-lg font-bold text-foreground">Mensagem enviada com sucesso!</h4>
              <p className="text-sm text-muted-foreground max-w-sm mx-auto">
                O vendedor foi notificado e poderá responder diretamente na sua caixa de mensagens.
              </p>
            </div>
            <div className="flex gap-3 justify-center pt-2">
              <Button variant="outline" onClick={() => setOpen(false)}>
                Continuar Navegando
              </Button>
              <Button asChild onClick={() => setOpen(false)}>
                <Link to="/mensagens">Ver Minhas Conversas</Link>
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 pt-2">
            {error && (
              <div className="p-3 text-xs rounded-lg bg-destructive/10 text-destructive border border-destructive/20 flex items-center gap-2">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="p-3 rounded-lg bg-muted/60 border text-xs space-y-1">
              <span className="font-semibold block text-foreground truncate">{property.title}</span>
              <span className="text-muted-foreground">
                {property.city} - {property.state} • {property.neighborhood || 'Localização'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="buyerName" className="text-xs">
                  Seu nome
                </Label>
                <Input
                  id="buyerName"
                  placeholder="Seu nome completo"
                  value={buyerName}
                  onChange={(e) => setBuyerName(e.target.value)}
                  className="h-9 text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="buyerPhone" className="text-xs">
                  Telefone / WhatsApp (opcional)
                </Label>
                <Input
                  id="buyerPhone"
                  placeholder="(00) 00000-0000"
                  value={buyerPhone}
                  onChange={(e) => setBuyerPhone(e.target.value)}
                  className="h-9 text-sm"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="content" className="text-xs">
                Mensagem para o anunciante *
              </Label>
              <Textarea
                id="content"
                rows={4}
                required
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Escreva sua dúvida, proposta ou disponibilidade para visita..."
                className="resize-none text-sm"
              />
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit" disabled={loading} className="gap-2">
                <Send className="h-4 w-4" />
                {loading ? 'Enviando...' : 'Enviar Mensagem'}
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}
