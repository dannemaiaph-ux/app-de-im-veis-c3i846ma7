import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { Seo } from '@/components/Seo'
import { Message } from '@/types/property'
import { messageService } from '@/services/messageService'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { MessageSquare, Building2, Phone, Clock, ArrowRight, AlertCircle } from 'lucide-react'

export default function Messages() {
  const { user, isAuthenticated, isLoading: authLoading } = useAuth()
  const navigate = useNavigate()

  const [receivedMessages, setReceivedMessages] = useState<Message[]>([])
  const [sentMessages, setSentMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate('/login?redirect=/mensagens')
    }
  }, [authLoading, isAuthenticated, navigate])

  useEffect(() => {
    async function loadMessages() {
      if (!user) return
      try {
        setLoading(true)
        setError(null)
        const [received, sent] = await Promise.all([
          messageService.listReceived(),
          messageService.listSent(),
        ])
        setReceivedMessages(received)
        setSentMessages(sent)
      } catch (err: any) {
        console.error('Error loading messages:', err)
        setError('Não foi possível carregar suas conversas.')
      } finally {
        setLoading(false)
      }
    }

    if (user) {
      loadMessages()
    }
  }, [user])

  return (
    <div className="container max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <Seo
        title="Mensagens | Corretora MODELO"
        description="Acompanhe as mensagens trocadas sobre imóveis anunciados na Corretora MODELO."
        path="/mensagens"
      />
      <div className="border-b pb-6">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Minhas Mensagens</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Acompanhe o histórico de mensagens trocadas sobre imóveis anunciados e interesses
          enviados.
        </p>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-destructive/10 text-destructive border border-destructive/20 flex items-center gap-2 text-sm">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <Tabs defaultValue="recebidas" className="space-y-6">
        <TabsList className="grid w-full sm:w-auto grid-cols-2">
          <TabsTrigger value="recebidas" className="gap-2">
            <MessageSquare className="h-4 w-4" />
            Recebidas dos meus anúncios ({receivedMessages.length})
          </TabsTrigger>
          <TabsTrigger value="enviadas" className="gap-2">
            <ArrowRight className="h-4 w-4" />
            Interesses enviados ({sentMessages.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="recebidas" className="space-y-4">
          {loading ? (
            <div className="py-12 text-center text-muted-foreground">
              Carregando mensagens recebidas...
            </div>
          ) : receivedMessages.length === 0 ? (
            <div className="border border-dashed rounded-2xl p-12 text-center space-y-3 max-w-md mx-auto">
              <MessageSquare className="h-8 w-8 text-muted-foreground mx-auto" />
              <h3 className="font-semibold text-base">Nenhuma mensagem recebida</h3>
              <p className="text-xs text-muted-foreground">
                As mensagens enviadas por interessados nos seus imóveis aparecerão aqui.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {receivedMessages.map((msg) => (
                <Card
                  key={msg.id}
                  className={`border shadow-xs transition-colors ${
                    !msg.is_read ? 'border-primary/50 bg-primary/[0.02]' : ''
                  }`}
                >
                  <CardContent className="p-5 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b pb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm block">
                            {msg.buyer_name || 'Comprador'}
                          </span>
                          {!msg.is_read && (
                            <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-primary text-primary-foreground">
                              Nova
                            </span>
                          )}
                        </div>
                        {msg.buyer_phone && (
                          <span className="text-xs text-primary flex items-center gap-1 font-medium">
                            <Phone className="h-3 w-3" /> {msg.buyer_phone}
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {new Date(msg.created).toLocaleDateString('pt-BR', {
                          day: '2-digit',
                          month: '2-digit',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    </div>

                    {msg.expand?.property && (
                      <Link
                        to={`/imovel/${msg.expand.property.id}`}
                        className="text-xs font-semibold text-primary hover:underline flex items-center gap-1.5"
                      >
                        <Building2 className="h-3.5 w-3.5" />
                        Imóvel: {msg.expand.property.title}
                      </Link>
                    )}

                    <div className="rounded-lg bg-muted/40 p-3 text-sm leading-relaxed whitespace-pre-line">
                      {msg.content}
                    </div>

                    <div className="pt-2 flex items-center justify-between">
                      <div>
                        {!msg.is_read && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 text-xs text-muted-foreground hover:text-foreground"
                            onClick={async () => {
                              try {
                                await messageService.markAsRead(msg.id)
                                setReceivedMessages((prev) =>
                                  prev.map((m) => (m.id === msg.id ? { ...m, is_read: true } : m)),
                                )
                              } catch {
                                /* intentionally ignored */
                              }
                            }}
                          >
                            Marcar como lida
                          </Button>
                        )}
                      </div>

                      {msg.buyer_phone && (
                        <Button
                          asChild
                          variant="outline"
                          size="sm"
                          className="h-8 text-xs gap-1 border-emerald-300 text-emerald-700 hover:bg-emerald-50"
                        >
                          <a
                            href={`https://wa.me/55${msg.buyer_phone.replace(/\D/g, '')}?text=${encodeURIComponent(
                              `Olá! Vi sua mensagem sobre o anúncio na Corretora MODELO (www.corretoramodelo.com).`,
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Phone className="h-3 w-3" />
                            Responder via WhatsApp
                          </a>
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="enviadas" className="space-y-4">
          {loading ? (
            <div className="py-12 text-center text-muted-foreground">
              Carregando mensagens enviadas...
            </div>
          ) : sentMessages.length === 0 ? (
            <div className="border border-dashed rounded-2xl p-12 text-center space-y-3 max-w-md mx-auto">
              <MessageSquare className="h-8 w-8 text-muted-foreground mx-auto" />
              <h3 className="font-semibold text-base">Nenhum interesse enviado ainda</h3>
              <p className="text-xs text-muted-foreground">
                Ao demonstrar interesse em imóveis do catálogo, suas mensagens ficarão registradas
                aqui.
              </p>
              <Button asChild size="sm">
                <Link to="/">Explorar Imóveis</Link>
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {sentMessages.map((msg) => (
                <Card key={msg.id} className="border shadow-xs">
                  <CardContent className="p-5 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b pb-3">
                      <div>
                        <span className="text-xs text-muted-foreground block">
                          Mensagem enviada para o vendedor
                        </span>
                        <span className="font-semibold text-sm">
                          {msg.expand?.seller?.name || 'Vendedor do Imóvel'}
                        </span>
                      </div>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {new Date(msg.created).toLocaleDateString('pt-BR', {
                          day: '2-digit',
                          month: '2-digit',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    </div>

                    {msg.expand?.property && (
                      <Link
                        to={`/imovel/${msg.expand.property.id}`}
                        className="text-xs font-semibold text-primary hover:underline flex items-center gap-1.5"
                      >
                        <Building2 className="h-3.5 w-3.5" />
                        Imóvel: {msg.expand.property.title}
                      </Link>
                    )}

                    <div className="rounded-lg bg-primary/5 border border-primary/10 p-3 text-sm leading-relaxed whitespace-pre-line text-foreground">
                      {msg.content}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
