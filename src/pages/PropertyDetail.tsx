import React, { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { Property } from '@/types/property'
import { propertyService } from '@/services/propertyService'
import { useAuth } from '@/context/AuthContext'
import { formatCurrency, formatArea, getTypeLabel, getStatusBadge } from '@/lib/formatters'
import { InterestModal } from '@/components/InterestModal'
import { ImageOptimizer } from '@/components/ImageOptimizer'
import { Seo } from '@/components/Seo'
import { trackEvent } from '@/lib/tracking'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Bed,
  Bath,
  Square,
  Car,
  MapPin,
  Calendar,
  Share2,
  ArrowLeft,
  Edit,
  Building,
  ShieldCheck,
  Check,
  AlertCircle,
  Sparkles,
} from 'lucide-react'

export default function PropertyDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { user } = useAuth()
  const [property, setProperty] = useState<Property | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    async function fetchProperty() {
      if (!id) return
      try {
        setLoading(true)
        setError(null)
        const data = await propertyService.getById(id)
        setProperty(data)
        trackEvent('ViewContent', {
          content_ids: [data.id],
          content_name: data.title,
          content_type: 'property',
          value: data.price || undefined,
          currency: 'BRL',
        })
      } catch (err: any) {
        console.error('Error fetching property:', err)
        setError('Imóvel não encontrado ou anúncio removido.')
      } finally {
        setLoading(false)
      }
    }
    fetchProperty()
  }, [id])

  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: property?.title,
          text: `Confira este imóvel em ${property?.city}: ${property?.title}`,
          url: window.location.href,
        })
        .catch(() => {})
    } else {
      navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    }
  }

  if (loading) {
    return (
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-[450px] w-full rounded-2xl" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-32 w-full" />
          </div>
          <Skeleton className="h-64 rounded-xl" />
        </div>
      </div>
    )
  }

  if (error || !property) {
    return (
      <div className="container max-w-md mx-auto px-4 py-20 text-center space-y-4">
        <div className="h-14 w-14 rounded-full bg-destructive/10 text-destructive flex items-center justify-center mx-auto">
          <AlertCircle className="h-7 w-7" />
        </div>
        <h2 className="text-xl font-bold">Imóvel não encontrado</h2>
        <p className="text-sm text-muted-foreground">
          {error || 'O anúncio pode ter sido removido.'}
        </p>
        <Button asChild className="mt-4">
          <Link to="/">Voltar para a página inicial</Link>
        </Button>
      </div>
    )
  }

  const images = propertyService.getAllImageUrls(property)
  const isOwner = user?.id === property.seller
  const statusBadge = getStatusBadge(property.status)

  return (
    <div className="container max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <Seo
        title={`${property.title} | Corretora MODELO`}
        description={`${property.title} em ${property.neighborhood ? property.neighborhood + ', ' : ''}${property.city} - ${property.state}. ${formatCurrency(property.price)}. ${getTypeLabel(property.type)} com ${property.bedrooms || 0} quarto(s), ${property.area || 0} m². Fale com a Corretora MODELO.`}
        path={`/imovel/${property.id}`}
        image={images[0]}
      />
      {/* Top Breadcrumb & Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate(-1)}
          className="gap-2 text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar
        </Button>

        <div className="flex items-center gap-2">
          {isOwner && (
            <Button asChild variant="outline" size="sm" className="gap-1.5">
              <Link to={`/imovel/${property.id}/editar`}>
                <Edit className="h-4 w-4" />
                Editar Meu Anúncio
              </Link>
            </Button>
          )}

          <Button variant="secondary" size="sm" onClick={handleShare} className="gap-1.5">
            {copied ? (
              <Check className="h-4 w-4 text-emerald-600" />
            ) : (
              <Share2 className="h-4 w-4" />
            )}
            {copied ? 'Link Copiado!' : 'Compartilhar'}
          </Button>
        </div>
      </div>

      {/* Title & Price Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b pb-6">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            {property.destaque && (
              <Badge className="bg-amber-500 hover:bg-amber-600 text-white border-transparent font-semibold shadow-xs flex items-center gap-1">
                <Sparkles className="h-3 w-3" />
                Imóvel em Destaque
              </Badge>
            )}
            <Badge className="bg-primary/10 text-primary hover:bg-primary/20 border-transparent font-semibold">
              {getTypeLabel(property.type)}
            </Badge>
            <Badge className={`${statusBadge.color} border`}>{statusBadge.label}</Badge>
          </div>{' '}
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-foreground">
            {property.title}
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground flex items-center gap-1.5">
            <MapPin className="h-4 w-4 text-primary shrink-0" />
            {property.address ? `${property.address}, ` : ''}
            {property.neighborhood ? `${property.neighborhood}, ` : ''}
            {property.city} - {property.state}
          </p>
        </div>

        <div className="text-left md:text-right shrink-0">
          <span className="text-xs uppercase text-muted-foreground tracking-wider font-semibold block">
            Valor de Venda
          </span>
          <span className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            {formatCurrency(property.price)}
          </span>
          {property.price > 0 && property.area && property.area > 0 && (
            <span className="text-xs text-muted-foreground block mt-0.5">
              ~ {formatCurrency(Math.round(property.price / property.area))}/m²
            </span>
          )}
        </div>
      </div>

      {/* Image Gallery */}
      <div className="space-y-3">
        <div className="relative aspect-[16/9] md:aspect-[21/9] w-full rounded-2xl overflow-hidden bg-muted shadow-md border">
          <ImageOptimizer
            src={images[selectedImageIndex] || images[0]}
            alt={property.title}
            className="w-full h-full"
            position={
              (images[selectedImageIndex] || images[0])?.includes('casa-venda-n.estrela')
                ? 'object-left'
                : 'object-center'
            }
            loading="eager"
            priority={selectedImageIndex === 0}
            widths={[640, 960, 1280, 1600]}
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 90vw, 1152px"
          />
        </div>

        {images.length > 1 && (
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin">
            {images.map((img, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedImageIndex(idx)}
                className={`relative shrink-0 w-24 h-16 sm:w-32 sm:h-20 rounded-lg overflow-hidden border-2 transition-all ${
                  selectedImageIndex === idx
                    ? 'border-primary ring-2 ring-primary/20 scale-95'
                    : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <ImageOptimizer
                  src={img}
                  alt={`Foto ${idx + 1} de ${property.title}`}
                  className="w-full h-full"
                  position={img?.includes('casa-venda-n.estrela') ? 'object-left' : 'object-center'}
                  loading="lazy"
                  widths={[128, 256, 400]}
                  sizes="128px"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Main Layout: Details left, Seller Card right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-4">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-8">
          {/* Key Features Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-2xl bg-card border shadow-xs">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-primary/10 text-primary">
                <Bed className="h-5 w-5" />
              </div>
              <div>
                <span className="text-xs text-muted-foreground block">Quartos</span>
                <span className="text-base font-bold text-foreground">
                  {property.bedrooms !== undefined && property.bedrooms > 0
                    ? property.bedrooms
                    : 'Não informado'}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-primary/10 text-primary">
                <Bath className="h-5 w-5" />
              </div>
              <div>
                <span className="text-xs text-muted-foreground block">Banheiros</span>
                <span className="text-base font-bold text-foreground">
                  {property.bathrooms !== undefined && property.bathrooms > 0
                    ? property.bathrooms
                    : 'Não informado'}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-primary/10 text-primary">
                <Car className="h-5 w-5" />
              </div>
              <div>
                <span className="text-xs text-muted-foreground block">Vagas</span>
                <span className="text-base font-bold text-foreground">
                  {property.parking_spots !== undefined && property.parking_spots > 0
                    ? property.parking_spots
                    : 'Não informado'}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-primary/10 text-primary">
                <Square className="h-5 w-5" />
              </div>
              <div>
                <span className="text-xs text-muted-foreground block">Área Útil</span>
                <span className="text-base font-bold text-foreground">
                  {property.area !== undefined && property.area > 0
                    ? formatArea(property.area)
                    : 'Não informado'}
                </span>
              </div>
            </div>
          </div>

          {/* Description */}
          {/* Caixa Correspondent Banner if applicable */}
          {(property.is_caixa_partner ||
            property.description?.includes('Correspondente Caixa')) && (
            <div className="rounded-2xl border border-amber-500/30 bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent p-5 shadow-xs space-y-2">
              <div className="flex items-center gap-2">
                <Badge className="bg-amber-500 text-white hover:bg-amber-600 font-bold text-xs uppercase tracking-wide">
                  Correspondente Caixa Autorizado
                </Badge>
                <span className="text-xs text-muted-foreground">CRECI PJ J1315</span>
              </div>
              <h4 className="text-sm sm:text-base font-bold text-foreground">
                Financiamento Facilitado com a Corretora MODELO
              </h4>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Este imóvel conta com assessoria completa para simulação, análise e aprovação de
                crédito imobiliário diretamente com a Caixa Econômica Federal. Atendimento
                personalizado do início ao fim!
              </p>
            </div>
          )}

          {/* Description */}
          <div className="space-y-4 rounded-2xl bg-card border p-6 shadow-xs">
            <h3 className="text-xl font-bold tracking-tight">Descrição do Imóvel</h3>
            <p className="text-muted-foreground leading-relaxed whitespace-pre-line text-sm sm:text-base">
              {property.description}
            </p>
          </div>

          {/* Location details */}
          <div className="space-y-4 rounded-2xl bg-card border p-6 shadow-xs">
            <h3 className="text-xl font-bold tracking-tight">Localização</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground block text-xs">Cidade / Estado</span>
                <span className="font-semibold">
                  {property.city} - {property.state}
                </span>
              </div>
              {property.neighborhood && (
                <div>
                  <span className="text-muted-foreground block text-xs">Bairro</span>
                  <span className="font-semibold">{property.neighborhood}</span>
                </div>
              )}
              {property.address && (
                <div className="sm:col-span-2">
                  <span className="text-muted-foreground block text-xs">Endereço / Referência</span>
                  <span className="font-semibold">{property.address}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Contact / Seller Card */}
        <div className="space-y-6">
          <div className="rounded-2xl border bg-card p-6 shadow-sm space-y-6 sticky top-20">
            <div>
              <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                Interessado neste imóvel?
              </span>
              <h3 className="text-lg font-bold mt-1">Converse com o anunciante</h3>
              <p className="text-xs text-muted-foreground mt-1">
                Tire dúvidas, peça fotos extras ou agende uma visita diretamente pela plataforma.
              </p>
            </div>

            <Separator />

            {/* Seller profile info */}
            <div className="flex items-center gap-3">
              <Avatar className="h-12 w-12 border">
                <AvatarFallback className="bg-primary/10 text-primary font-bold">
                  {property.expand?.seller?.name
                    ? property.expand.seller.name.slice(0, 2).toUpperCase()
                    : 'VD'}
                </AvatarFallback>
              </Avatar>
              <div className="space-y-0.5">
                <span className="text-xs text-muted-foreground block">Anunciante</span>
                <span className="font-semibold text-sm block">
                  {property.expand?.seller?.name || 'Vendedor'}
                </span>
                <span className="text-[11px] text-emerald-600 flex items-center gap-1 font-medium">
                  <ShieldCheck className="h-3.5 w-3.5" /> Anunciante autenticado
                </span>
              </div>
            </div>

            {/* Direct WhatsApp Contact Button (Corretor Lima) */}
            <a
              href={`https://wa.me/5591988068000?text=${encodeURIComponent(
                `Olá Corretor Lima! Tenho interesse no imóvel "${property.title}" (${property.city} - ${property.state}). Gostaria de mais detalhes e de agendar uma conversa.`,
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-md transition-all hover:scale-[1.01]"
            >
              Falar no WhatsApp (91) 98806-8000
            </a>

            {/* Interest Modal Trigger for internal app messaging */}
            <InterestModal property={property} />

            <div className="text-[11px] text-muted-foreground text-center space-y-1 pt-2">
              <p>
                Segurança Corretora MODELO: CRECI PJ J1315 • Resp. Técnico Ocivaldo Lima CRECI 3167.
              </p>
              <p>Anúncio publicado em {new Date(property.created).toLocaleDateString('pt-BR')}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
