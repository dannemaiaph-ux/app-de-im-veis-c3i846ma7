import React from 'react'
import { Link } from 'react-router-dom'
import { Property } from '@/types/property'
import { propertyService } from '@/services/propertyService'
import { formatCurrency, formatArea, getTypeLabel, getStatusBadge } from '@/lib/formatters'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Bed, Bath, Square, Car, MapPin, Sparkles } from 'lucide-react'

interface PropertyCardProps {
  property: Property
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  const imageUrl = propertyService.getImageUrl(property)
  const statusBadge = getStatusBadge(property.status)

  return (
    <Card className="group overflow-hidden rounded-xl border border-border/70 hover:border-primary/40 hover:shadow-lg transition-all duration-300 flex flex-col bg-card">
      <Link
        to={`/imovel/${property.id}`}
        className="relative block aspect-[16/10] overflow-hidden bg-muted"
      >
        <img
          src={imageUrl}
          alt={property.title}
          className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
            imageUrl.includes('casa-venda-n.estrela') ? 'object-left' : 'object-center'
          }`}
          loading="lazy"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {property.destaque && (
            <Badge className="bg-amber-500 hover:bg-amber-600 text-white border-transparent font-semibold shadow-xs flex items-center gap-1">
              <Sparkles className="h-3 w-3" />
              Destaque
            </Badge>
          )}
          <Badge className="bg-background/90 text-foreground backdrop-blur-xs font-semibold shadow-xs">
            {getTypeLabel(property.type)}
          </Badge>
          {(property.is_caixa_partner ||
            property.description?.includes('Correspondente Caixa')) && (
            <Badge className="bg-cyan-600 hover:bg-cyan-700 text-white border-transparent text-[11px] font-semibold">
              Financiamento Caixa
            </Badge>
          )}{' '}
          {property.status !== 'disponivel' && (
            <Badge className={`${statusBadge.color} border shadow-xs`}>{statusBadge.label}</Badge>
          )}
        </div>
        <div className="absolute bottom-3 right-3">
          <span className="inline-block bg-background/95 backdrop-blur-xs text-foreground px-3 py-1 rounded-lg font-bold text-sm shadow-md">
            {formatCurrency(property.price)}
          </span>
        </div>
      </Link>

      <CardContent className="p-4 flex-1 flex flex-col justify-between">
        <div className="space-y-2">
          <div className="flex items-center text-xs text-muted-foreground gap-1">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-primary" />
            <span className="truncate">
              {property.neighborhood ? `${property.neighborhood}, ` : ''}
              {property.city} - {property.state}
            </span>
          </div>

          <Link to={`/imovel/${property.id}`}>
            <h3 className="font-semibold text-base leading-snug line-clamp-2 hover:text-primary transition-colors">
              {property.title}
            </h3>
          </Link>

          <p className="text-xs text-muted-foreground line-clamp-2">{property.description}</p>
        </div>

        {/* Feature icons */}
        <div className="pt-3 mt-3 border-t grid grid-cols-4 gap-1 text-center text-muted-foreground text-xs">
          {property.bedrooms !== undefined && property.bedrooms > 0 ? (
            <div className="flex flex-col items-center gap-0.5" title="Quartos">
              <Bed className="h-4 w-4 text-foreground/70" />
              <span>
                {property.bedrooms} qto{property.bedrooms > 1 ? 's' : ''}
              </span>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-0.5 opacity-40">
              <Bed className="h-4 w-4" />
              <span>-</span>
            </div>
          )}

          {property.bathrooms !== undefined && property.bathrooms > 0 ? (
            <div className="flex flex-col items-center gap-0.5" title="Banheiros">
              <Bath className="h-4 w-4 text-foreground/70" />
              <span>{property.bathrooms} banh</span>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-0.5 opacity-40">
              <Bath className="h-4 w-4" />
              <span>-</span>
            </div>
          )}

          {property.parking_spots !== undefined && property.parking_spots > 0 ? (
            <div className="flex flex-col items-center gap-0.5" title="Vagas de garagem">
              <Car className="h-4 w-4 text-foreground/70" />
              <span>
                {property.parking_spots} vaga{property.parking_spots > 1 ? 's' : ''}
              </span>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-0.5 opacity-40">
              <Car className="h-4 w-4" />
              <span>-</span>
            </div>
          )}

          {property.area !== undefined && property.area > 0 ? (
            <div className="flex flex-col items-center gap-0.5" title="Área útil / total">
              <Square className="h-4 w-4 text-foreground/70" />
              <span>{formatArea(property.area)}</span>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-0.5 opacity-40">
              <Square className="h-4 w-4" />
              <span>-</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
