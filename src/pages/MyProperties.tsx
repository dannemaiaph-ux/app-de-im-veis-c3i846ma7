import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { Seo } from '@/components/Seo'
import { Property, Message } from '@/types/property'
import { propertyService } from '@/services/propertyService'
import { messageService } from '@/services/messageService'
import { formatCurrency, getTypeLabel, getStatusBadge } from '@/lib/formatters'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent } from '@/components/ui/card'
import { ImageOptimizer } from '@/components/ImageOptimizer'
import {
  Building2,
  PlusCircle,
  Edit,
  Trash2,
  Eye,
  MessageSquare,
  AlertCircle,
  Calendar,
  Phone,
  UserCheck,
  CheckCircle2,
  Clock,
} from 'lucide-react'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'

export default function MyProperties() {
  const { user, isAuthenticated, isLoading: authLoading } = useAuth()
  const navigate = useNavigate()

  const [properties, setProperties] = useState<Property[]>([])
  const [receivedMessages, setReceivedMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [actionSuccess, setActionSuccess] = useState<string | null>(null)

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate('/login?redirect=/meus-anuncios')
    }
  }, [authLoading, isAuthenticated, navigate])

  const loadData = async () => {
    if (!user) return
    try {
      setLoading(true)
      setError(null)
      const [propsData, msgsData] = await Promise.all([
        propertyService.listBySeller(user.id),
        messageService.listReceived(),
      ])
      setProperties(propsData)
      setReceivedMessages(msgsData)
    } catch (err: any) {
      console.error('Error loading seller dashboard:', err)
      setError('Não foi possível carregar seus anúncios e mensagens.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (user) {
      loadData()
    }
  }, [user])

  const handleDeleteProperty = async (id: string) => {
    try {
      await propertyService.delete(id)
      setProperties((prev) => prev.filter((p) => p.id !== id))
      setActionSuccess('Anúncio excluído com sucesso.')
      setTimeout(() => setActionSuccess(null), 4000)
    } catch (err: any) {
      console.error('Error deleting property:', err)
      setError('Falha ao excluir anúncio. Tente novamente.')
    }
  }

  const handleUpdateStatus = async (
    property: Property,
    newStatus: 'disponivel' | 'negociando' | 'vendido',
  ) => {
    try {
      const updated = await propertyService.update(property.id, { status: newStatus })
      setProperties((prev) =>
        prev.map((p) => (p.id === property.id ? { ...p, status: newStatus } : p)),
      )
      setActionSuccess(`Status alterado para "${getStatusBadge(newStatus).label}".`)
      setTimeout(() => setActionSuccess(null), 3000)
    } catch (err: any) {
      console.error('Error updating status:', err)
      setError('Falha ao atualizar status.')
    }
  }

  return (
    <div className="container max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <Seo
        title="Meus anúncios | Corretora MODELO"
        description="Painel do anunciante da Corretora MODELO: gerencie seus imóveis publicados e as mensagens recebidas."
        path="/meus-anuncios"
      />
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Painel do Anunciante</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Gerencie seus anúncios publicados e veja as mensagens enviadas por compradores
            interessados.
          </p>
        </div>

        <Button asChild className="gap-2 shadow-sm font-semibold shrink-0">
          <Link to="/anunciar">
            <PlusCircle className="h-4 w-4" />
            Criar Novo Anúncio
          </Link>
        </Button>
      </div>

      {actionSuccess && (
        <div className="p-4 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center gap-2 text-sm">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{actionSuccess}</span>
        </div>
      )}

      {error && (
        <div className="p-4 rounded-xl bg-destructive/10 text-destructive border border-destructive/20 flex items-center gap-2 text-sm">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Main Tabs */}
      <Tabs defaultValue="anuncios" className="space-y-6">
        <TabsList className="grid w-full sm:w-auto grid-cols-2">
          <TabsTrigger value="anuncios" className="gap-2">
            <Building2 className="h-4 w-4" />
            Meus Anúncios ({properties.length})
          </TabsTrigger>
          <TabsTrigger value="mensagens" className="gap-2 relative">
            <MessageSquare className="h-4 w-4" />
            Mensagens Recebidas ({receivedMessages.length})
            {receivedMessages.length > 0 && (
              <span className="ml-1 inline-flex h-2 w-2 rounded-full bg-primary" />
            )}
          </TabsTrigger>
        </TabsList>

        {/* Tab 1: Meus Anúncios */}
        <TabsContent value="anuncios" className="space-y-4">
          {loading ? (
            <div className="py-12 text-center text-muted-foreground">
              Carregando seus anúncios...
            </div>
          ) : properties.length === 0 ? (
            <div className="border border-dashed rounded-2xl p-12 text-center space-y-4 max-w-md mx-auto">
              <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center mx-auto text-muted-foreground">
                <Building2 className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold text-base">Você ainda não tem imóveis anunciados</h3>
                <p className="text-xs text-muted-foreground mt-1">
                  Comece a anunciar agora mesmo de forma rápida e gratuita.
                </p>
              </div>
              <Button asChild size="sm">
                <Link to="/anunciar">Anunciar Meu Primeiro Imóvel</Link>
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {properties.map((property) => {
                const statusBadge = getStatusBadge(property.status)
                const imageUrl = propertyService.getImageUrl(property)
                // Count messages for this property
                const propMessages = receivedMessages.filter((m) => m.property === property.id)

                return (
                  <Card
                    key={property.id}
                    className="overflow-hidden border shadow-xs hover:border-primary/40 transition-colors"
                  >
                    <CardContent className="p-4 sm:p-5 flex flex-col md:flex-row gap-5 items-start md:items-center justify-between">
                      <div className="flex gap-4 items-start sm:items-center flex-1">
                        <Link
                          to={`/imovel/${property.id}`}
                          className="shrink-0 w-24 h-20 sm:w-32 sm:h-24 rounded-lg overflow-hidden bg-muted"
                        >
                          <ImageOptimizer
                            src={imageUrl}
                            alt={property.title}
                            className="w-full h-full"
                            position={
                              imageUrl.includes('casa-venda-n.estrela')
                                ? 'object-left'
                                : 'object-center'
                            }
                            loading="lazy"
                            widths={[128, 256, 400]}
                            sizes="128px"
                          />
                        </Link>

                        <div className="space-y-1.5 flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge variant="outline" className="text-xs">
                              {getTypeLabel(property.type)}
                            </Badge>
                            <Badge className={`${statusBadge.color} border text-xs`}>
                              {statusBadge.label}
                            </Badge>
                            {propMessages.length > 0 && (
                              <Badge variant="secondary" className="text-xs gap-1">
                                <MessageSquare className="h-3 w-3" />
                                {propMessages.length} mensagem(ns)
                              </Badge>
                            )}
                          </div>

                          <Link to={`/imovel/${property.id}`}>
                            <h3 className="font-semibold text-base hover:text-primary transition-colors truncate">
                              {property.title}
                            </h3>
                          </Link>

                          <p className="text-xs text-muted-foreground">
                            {property.neighborhood ? `${property.neighborhood}, ` : ''}
                            {property.city} - {property.state} • Cadastrado em{' '}
                            {new Date(property.created).toLocaleDateString('pt-BR')}
                          </p>

                          <p className="text-base font-bold text-foreground">
                            {formatCurrency(property.price)}
                          </p>
                        </div>
                      </div>

                      {/* Action buttons */}
                      <div className="flex flex-wrap md:flex-col lg:flex-row gap-2 shrink-0 w-full md:w-auto pt-2 md:pt-0 border-t md:border-0 justify-end">
                        <Button asChild variant="outline" size="sm" className="gap-1.5">
                          <Link to={`/imovel/${property.id}`}>
                            <Eye className="h-3.5 w-3.5" />
                            Ver
                          </Link>
                        </Button>

                        <Button asChild variant="outline" size="sm" className="gap-1.5">
                          <Link to={`/imovel/${property.id}/editar`}>
                            <Edit className="h-3.5 w-3.5" />
                            Editar
                          </Link>
                        </Button>

                        {/* Status switcher quick dropdown */}
                        {property.status === 'disponivel' && (
                          <Button
                            variant="secondary"
                            size="sm"
                            className="text-xs"
                            onClick={() => handleUpdateStatus(property, 'negociando')}
                          >
                            Marcar Negociando
                          </Button>
                        )}
                        {property.status === 'negociando' && (
                          <Button
                            variant="secondary"
                            size="sm"
                            className="text-xs text-emerald-700 bg-emerald-50 hover:bg-emerald-100"
                            onClick={() => handleUpdateStatus(property, 'vendido')}
                          >
                            Marcar Vendido
                          </Button>
                        )}
                        {property.status === 'vendido' && (
                          <Button
                            variant="secondary"
                            size="sm"
                            className="text-xs"
                            onClick={() => handleUpdateStatus(property, 'disponivel')}
                          >
                            Reativar
                          </Button>
                        )}

                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-destructive hover:bg-destructive/10"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Excluir anúncio?</AlertDialogTitle>
                              <AlertDialogDescription>
                                Tem certeza de que deseja remover "{property.title}"? Esta ação não
                                pode ser desfeita e todas as fotos associadas serão excluídas.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancelar</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => handleDeleteProperty(property.id)}
                                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                              >
                                Excluir Anúncio
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}
        </TabsContent>

        {/* Tab 2: Mensagens Recebidas */}
        <TabsContent value="mensagens" className="space-y-4">
          {loading ? (
            <div className="py-12 text-center text-muted-foreground">Carregando mensagens...</div>
          ) : receivedMessages.length === 0 ? (
            <div className="border border-dashed rounded-2xl p-12 text-center space-y-3 max-w-md mx-auto">
              <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center mx-auto text-muted-foreground">
                <MessageSquare className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-base">Nenhuma mensagem recebida ainda</h3>
              <p className="text-xs text-muted-foreground">
                Quando compradores demonstrarem interesse nos seus anúncios, as mensagens aparecerão
                aqui.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {receivedMessages.map((msg) => (
                <Card key={msg.id} className="border shadow-xs">
                  <CardContent className="p-5 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b pb-3">
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm text-foreground">
                            {msg.buyer_name || 'Comprador Interessado'}
                          </span>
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
                        {msg.buyer_phone && (
                          <p className="text-xs text-primary flex items-center gap-1 font-medium">
                            <Phone className="h-3 w-3" /> {msg.buyer_phone}
                          </p>
                        )}
                      </div>

                      {msg.expand?.property && (
                        <Link
                          to={`/imovel/${msg.expand.property.id}`}
                          className="text-xs font-semibold text-primary hover:underline flex items-center gap-1"
                        >
                          <Building2 className="h-3.5 w-3.5" />
                          {msg.expand.property.title}
                        </Link>
                      )}
                    </div>

                    <div className="rounded-lg bg-muted/40 p-3 text-sm leading-relaxed whitespace-pre-line text-foreground">
                      {msg.content}
                    </div>

                    <div className="flex items-center justify-between pt-1 text-xs text-muted-foreground">
                      <span>Mensagem direta recebida pela Corretora MODELO</span>
                      {msg.buyer_phone && (
                        <Button
                          asChild
                          variant="outline"
                          size="sm"
                          className="h-8 text-xs gap-1 border-emerald-300 text-emerald-700 hover:bg-emerald-50"
                        >
                          <a
                            href={`https://wa.me/55${msg.buyer_phone.replace(/\D/g, '')}?text=${encodeURIComponent(
                              `Olá! Vi sua mensagem de interesse no imóvel através da Corretora MODELO (www.corretoramodelo.com).`,
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Phone className="h-3 w-3" />
                            Responder no WhatsApp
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
      </Tabs>
    </div>
  )
}
